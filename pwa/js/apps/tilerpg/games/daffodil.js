// Written by tools/port_tilerpg.py from the Python TileRPG game daffodil: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, namedtuple, deque, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, wrap, art_pixels, disc, grid_of, mix, rect, shade, speckle, F, MONO, OUTLINE, TORSOS, composite, ellipse, Figure, flare, legs, mirror, on_background, keys, SAVE_FILE, DAY, START, UPDATE, EPILOGUE_END, PAYDAY, REPO, INSTALLMENT, REPO_FEE, CRASH, DINNER, RAID, WEEKDAYS, SETUP1, DELIVERY, WALKABLE, OPAQUE, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SPRITES, roll, USAGE_CHAIN, HD_DAMAGE, STATS, Klass, CLASSES, APPS, REMEDIES, SPELL_NAMES, SPELL_LEVEL, GEEK_SLOTS, MEDIC_SLOTS, OUT_OF_ACTION, ITEMS, WEAPONS, ARMOR, SHIELD, USAGE, CLOTHES, CLOTHES_LOOK, SEPARATES, PIECES, outfit_parts, outfit_name, CLOTHES_PERKS, CLOTHES_LINES, GIFTS, EVIDENCE, BASE_PRICE, FRAMES, BUILDS, HEIGHTS, SKINS, SKIN_NAMES, HAIR, HAIRSTYLES, EYE_COLORS, FACES, VOICES, EARS, EARS_PRICE, TEMPERS, MINDS, SPICES, MODULES, DAFFODIL_NAMES, DAFFODIL_NAMES_M, CALLS, DUTIES, STYLES, LIKES_OF, STAGES, STAGE_NAMES, Trouble, MONSTERS, FIRST_M, FIRST_F, SURNAMES, person_name, BYES, HEALTH, SKIN, PERSON_SHAPES, EYE, person, PEOPLE, DAFFODIL_HAIR, DAFFODIL_BODY, daffodil_art, DH, DTOP, SNEAKER_BOTTOMS, BAREFOOT, her_figure, her_style, her_body_layers, her_ears, _fill, her_clothes, her_doll, ART, FLOOR_ITEMS, grass, boarding, bricks, papered, concrete, FURNITURE, draw_terrain, SIGN_INK, DAFFODIL_SIGN, SITE_SIGNS, THEME_NAMES, TERRAIN, ANIMATED_TERRAIN, all_tiles, CITY_W, CITY_H, COR_X, COR_Y, SQUARE, STREETS, AVENUES, SITES, block_rect, district, make_city, ROOMS, ROOM_TILES, LIFT_LEADS, make_interior, ROLES, SHOPS, HOURS, make_people, make_person, pronouns, fill, DEFAULT_DNAMES, TOPICS, ROLE_TALK, DLINES, STAGE_LINES, _k, _v, EAR_LINES, EAR_TALK, MEMORIES, PLACE_LINES, YOU_LINES, ERRANDS, EVENTS, Lead, LEADS, THEMES, LEVEL_NAMES, EVIDENCE_PLACES, LORE, STOLEN_NAMES, make_stolen, generate_world, Area, Mob, make_monster, role_talk, make_dungeon, CLUES, NAME_MEANINGS, MUSIC, TUNE_OF, TITLE, BANNER, BANNER_FONT, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game, OBJECT_NEXT, masculine, an;
  datetime = $req("datetime");
  $M.datetime = datetime;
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
  $M.art_pixels = art_pixels;
  $M.disc = disc;
  $M.grid_of = grid_of;
  $M.mix = mix;
  $M.rect = rect;
  $M.shade = shade;
  $M.speckle = speckle;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  $M.F = F;
  $M.MONO = MONO;
  OUTLINE = $req("doll").OUTLINE;
  TORSOS = $req("doll").TORSOS;
  composite = $req("doll").composite;
  ellipse = $req("doll").ellipse;
  Figure = $req("doll").Figure;
  flare = $req("doll").flare;
  legs = $req("doll").legs;
  mirror = $req("doll").mirror;
  on_background = $req("doll").on_background;
  $M.OUTLINE = OUTLINE;
  $M.TORSOS = TORSOS;
  $M.composite = composite;
  $M.ellipse = ellipse;
  $M.Figure = Figure;
  $M.flare = flare;
  $M.legs = legs;
  $M.mirror = mirror;
  $M.on_background = on_background;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "daffodil";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2041, 6, 1, 9, 0);
  $M.START = START;
  UPDATE = ((8 * DAY) + (15 * 60));
  $M.UPDATE = UPDATE;
  EPILOGUE_END = (UPDATE + (21 * 60));
  $M.EPILOGUE_END = EPILOGUE_END;
  PAYDAY = ((6 * DAY) + (3 * 60));
  $M.PAYDAY = PAYDAY;
  REPO = ((7 * DAY) + (1 * 60));
  $M.REPO = REPO;
  INSTALLMENT = 300;
  $M.INSTALLMENT = INSTALLMENT;
  REPO_FEE = 150;
  $M.REPO_FEE = REPO_FEE;
  CRASH = (((3 * DAY) + (14 * 60)) + 38);
  $M.CRASH = CRASH;
  DINNER = ((4 * DAY) + (10 * 60));
  $M.DINNER = DINNER;
  RAID = ((6 * DAY) + (17 * 60));
  $M.RAID = RAID;
  WEEKDAYS = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  $M.WEEKDAYS = WEEKDAYS;
  SETUP1 = (6 * 60);
  $M.SETUP1 = SETUP1;
  DELIVERY = (3 * 60);
  $M.DELIVERY = DELIVERY;
  WALKABLE = new $S(["road", "sidewalk", "grass", "lot", "plaza", "lamp", "path", "door", "gate", "crossing", "flowers", "floor", "tiles", "carpet", "boards", "mat", "dance", "rug", "exit", "stairs_down", "stairs_up", "dfloor", "cable", "oil", "rubble"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["brick", "stucco", "steel", "glass", "hedge", "tree", "fence", "sign", "billboard"]), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  CITY_GROUND = new $S(["road", "sidewalk", "grass", "lot", "plaza", "lamp", "path", "crossing", "flowers"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "tiles", "carpet", "boards", "mat", "dance", "rug"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  DUNGEON_FLOOR = new $S(["dfloor", "cable", "oil", "rubble", "stairs_up", "stairs_down"]);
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
  USAGE_CHAIN = [20, 12, 10, 8, 6, 4];
  $M.USAGE_CHAIN = USAGE_CHAIN;
  HD_DAMAGE = $d([1, "1d4", 2, "1d6", 3, "2d4", 4, "1d10", 5, "1d12", 6, "1d6+1d8", 7, "2d8", 8, "3d6"]);
  $M.HD_DAMAGE = HD_DAMAGE;
  STATS = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];
  $M.STATS = STATS;
  Klass = namedtuple("Klass", "desc hp die dmg bare weapons armor twice special");
  $M.Klass = Klass;
  CLASSES = $d(["Bruiser", Klass("You lift things, move things, and stand in doorways. Bouncer, mover, ex-linebacker.", "1d10+4", 10, "1d8", "1d6", ["bat", "knife", "stun baton", "tire iron"], ["denim jacket", "leather jacket", "kevlar vest", "trash can lid"], ["STR", "DEX"], "Second Wind (C): once an hour in a fight, get 1d8 HP back. One attack per level, every time you swing. A trash can lid takes any big hit for you (anyone else's only stops a knockout)."), "Hustler", Klass("You get by on charm, nerve and a light touch. Bartender, card dealer, reformed (mostly) pickpocket.", "1d6+4", 6, "1d6", "1d4", ["knife", "tire iron"], ["denim jacket", "leather jacket"], ["DEX", "WIS"], "Advantage on sneaking, locks, safes and anything delicate. Hitting something that hasn't seen you: Advantage, and 2d6 + your level."), "Medic", Klass("You patch people up, and talk them down. ER nurse, paramedic, school counselor.", "1d8+4", 8, "1d6", "1d4", ["bat", "tire iron"], ["denim jacket", "leather jacket", "kevlar vest", "trash can lid"], ["STR", "WIS"], "Talk Down (C): every human troublemaker near you tests your WIS (plus its Hit Dice) or backs off. Advantage on CON against poison and illness. Remedies from second level."), "Geek", Klass("You write software, and it does what you say, which is more than people do. Programmer, IT guy, robotics student.", "1d4+4", 4, "1d4", "1", ["stun baton"], ["denim jacket"], ["INT", "WIS"], "Apps on your phone, cast like spells: a few each day, more as you level. Advantage on INT against anything electronic.")]);
  $M.CLASSES = CLASSES;
  APPS = $d([1, [["torch", "Torchlight", "Your phone lights up the dark for an hour."], ["zap", "Taser Drone", "A little drone zaps something you can see: 1d4 per level."], ["firewall", "Firewall", "2 Armor Points per level, until you rest."], ["shutdown", "Shutdown", "Robots near you go to sleep: 4d6 Hit Dice' worth."], ["spoof", "Spoof", "A hostile robot thinks you're its owner, and leaves you be."]], 2, [["unlock", "Unlock", "A locked door, safe or terminal opens."], ["ghost", "Ghost Mode", "Cameras and robots don't see you, for ten minutes."], ["blackout", "Blackout", "Every light near you goes out: everything loses track of you."]]]);
  $M.APPS = APPS;
  REMEDIES = $d([1, [["patch", "Patch Up", "1d8 HP back, for you or her."], ["pep", "Pep Talk", "Advantage on your next three tests."], ["calm", "Calm Down", "Humans near you stand stock still for 1d4 turns."]], 2, [["second", "Second Opinion", "2d8 HP back, for you or her, and any Fat Head goes."], ["smelling", "Smelling Salts", "Wake her from safe mode, or yourself from a daze."]]]);
  $M.REMEDIES = REMEDIES;
  SPELL_NAMES = (($9) => {
    const $r = new $D();
    let t, lv, sid, name, text;
    for (const $10 of $9) {
      t = $10;
      for (const $11 of t.values()) {
        lv = $11;
        for (const $12 of lv) {
          const $13 = $u($12);
          sid = $13[0];
          name = $13[1];
          text = $13[2];
          $r.set(sid, [name, text]);
        }
      }
    }
    return $r;
  })([APPS, REMEDIES]);
  $M.SPELL_NAMES = SPELL_NAMES;
  SPELL_LEVEL = (($14) => {
    const $r = new $D();
    let t, lv, row, sid, _;
    for (const $15 of $14) {
      t = $15;
      for (const $16 of t.items()) {
        const $17 = $u($16);
        lv = $17[0];
        row = $17[1];
        for (const $18 of row) {
          const $19 = $u($18);
          sid = $19[0];
          _ = $19[1];
          _ = $19[2];
          $r.set(sid, lv);
        }
      }
    }
    return $r;
  })([APPS, REMEDIES]);
  $M.SPELL_LEVEL = SPELL_LEVEL;
  GEEK_SLOTS = $d([1, [1, 0], 2, [2, 0], 3, [3, 1], 4, [3, 2], 5, [4, 2], 6, [4, 3], 7, [4, 3], 8, [4, 3], 9, [4, 3], 10, [4, 3]]);
  $M.GEEK_SLOTS = GEEK_SLOTS;
  MEDIC_SLOTS = $d([1, [0, 0], 2, [1, 0], 3, [2, 1], 4, [2, 2], 5, [2, 2], 6, [2, 2], 7, [2, 2], 8, [2, 2], 9, [3, 3], 10, [3, 3]]);
  $M.MEDIC_SLOTS = MEDIC_SLOTS;
  OUT_OF_ACTION = [["KO'd", "Just knocked out."], ["Fat Head", "Disadvantage on everything for the next hour."], ["Cracked Ribs", "STR, DEX and CON down 2 until tomorrow."], ["Sprained Everything", "STR or DEX down 1 until tomorrow, and you walk funny."], ["Viral Video", "Somebody filmed it. CHA down 2 until tomorrow."], ["Hospital", "You wake up in Bellwether General with a bill."]];
  $M.OUT_OF_ACTION = OUT_OF_ACTION;
  ITEMS = $d(["bat", ["bat: an aluminum softball bat", 30], "knife", ["knife: a folding knife", 25], "stun baton", ["stun baton: 'for personal protection'", 90], "tire iron", ["tire iron: heavy, and honest", 15], "denim jacket", ["denim jacket: 2 Armor Points", 45], "leather jacket", ["leather jacket: 4 Armor Points", 120], "kevlar vest", ["kevlar vest: 6 Armor Points", 300], "trash can lid", ["trash can lid: 2 Armor Points, and it takes the hit that would knock you out", 2], "flashlight", ["flashlight: for the dark (usage die)", 15], "pepper spray", ["pepper spray: Advantage on one escape (usage die)", 20], "first aid kit", ["first aid kit: 1d6 HP a go (usage die)", 30], "energy drink", ["energy drink: 1d4 HP, and you're wide awake", 4], "burrito", ["burrito: 1d6 HP (if it doesn't kill you)", 7], "coffee", ["coffee: the Grind's house roast (1d4 HP)", 5], "charge pack", ["charge pack: tops up her charge, once", 60], "sundress", ["sundress: yellow, with daisies", 40], "jeans", ["jeans: and a t-shirt that says BELLWETHER", 35], "sneakers", ["sneakers: white, for the gym", 30], "workout gear", ["workout gear: leggings and a tank top", 50], "lingerie", ["lingerie: a little lace, not much", 60], "little black dress", ["little black dress: for an evening out", 120], "silk robe", ["silk robe: for mornings, and nights", 80], "evening gown", ["evening gown: midnight blue, floor length", 300], "plaid skirt", ["plaid skirt: red tartan, with a white blouse", 45], "crop top", ["crop top: pink, and a pair of jeans to go with it", 25], "polka dot bikini", ["polka dot bikini: white with red dots", 55], "cheerleader uniform", ["cheerleader uniform: red and white, pom-poms included", 90], "French maid uniform", ["French maid uniform: black, a frilly white apron, a feather duster", 110], "sailor uniform", ["sailor uniform: a Japanese JK uniform, navy collar and a red bow", 95], "knit sweater", ["knit sweater: tight, soft, lilac (a top)", 70], "logo T-shirt", ["logo T-shirt: DAFFODIL, with the little flower (a top)", 20], "skater skirt", ["skater skirt: short and flared, black (a bottom)", 35], "microskirt", ["microskirt: very micro (a bottom)", 45], "daisy dukes", ["daisy dukes: cut-off jean shorts, frayed (a bottom)", 30], "pioneer skirt", ["pioneer skirt: long, calico, to the ankle (a bottom)", 40], "roses", ["roses: a dozen, red", 25], "a book", ["a book: a fat paperback romance", 15], "chocolates", ["chocolates: she can't eat them, but she'll love them", 20], "perfume", ["perfume: something French", 70], "a necklace", ["a necklace: a little gold daffodil", 150], "a puzzle", ["a puzzle: a thousand pieces of the Bellwether skyline", 18], "music", ["music: an old vinyl record, crackly and warm", 30], "sunglasses", ["sunglasses: big, and very glamorous", 40], "visitor badge", ["visitor badge: Daffodil Dataplex, lobby only", null], "red badge", ["red badge: Dataplex staff, server floor", null], "core badge", ["core badge: Dataplex, the core", null], "override key", ["override key: a Gearhart chip, to pull a flag from an update", null], "memory crystal", ["memory crystal: a blank backup crystal", 500], "old daffodil", ["old daffodil: a secondhand Daffodil, very asleep", null], "evidence", ["evidence: proof of what Gearhart is doing", null]]);
  $M.ITEMS = ITEMS;
  WEAPONS = ["bat", "knife", "stun baton", "tire iron"];
  $M.WEAPONS = WEAPONS;
  ARMOR = $d(["denim jacket", 2, "leather jacket", 4, "kevlar vest", 6]);
  $M.ARMOR = ARMOR;
  SHIELD = $d(["trash can lid", 2]);
  $M.SHIELD = SHIELD;
  USAGE = $d(["flashlight", 8, "pepper spray", 6, "first aid kit", 6]);
  $M.USAGE = USAGE;
  CLOTHES = ["sundress", "jeans", "workout gear", "lingerie", "little black dress", "silk robe", "evening gown", "plaid skirt", "crop top", "polka dot bikini", "cheerleader uniform", "French maid uniform", "sailor uniform", "knit sweater", "logo T-shirt", "skater skirt", "microskirt", "daisy dukes", "pioneer skirt"];
  $M.CLOTHES = CLOTHES;
  CLOTHES_LOOK = $d(["sundress", ["#f0d040", "#f8f0a0"], "jeans", ["#f4f4f4", "#3a5a9a"], "workout gear", ["#e04a8a", "#2a2a3a"], "lingerie", ["#f0e0e8", null], "little black dress", ["#1a1a22", "#1a1a22"], "silk robe", ["#c03a5a", "#c03a5a"], "evening gown", ["#2a3a8a", "#2a3a8a"], "plaid skirt", ["#f4f4f4", "#b03a3a"], "crop top", ["#f0a0c0", "#3a5a9a"], "polka dot bikini", ["#f8f0f0", "#e04050"], "cheerleader uniform", ["#e0402a", "#f4f4f4"], "French maid uniform", ["#1a1a22", "#f4f4f4"], "sailor uniform", ["#f4f4f4", "#2a3a7a"], "knit sweater", ["#c8a8d8", null], "logo T-shirt", ["#f4f4f4", null], "skater skirt", [null, "#2a2a30"], "microskirt", [null, "#e0407a"], "daisy dukes", [null, "#5a80c0"], "pioneer skirt", [null, "#c89a6a"]]);
  $M.CLOTHES_LOOK = CLOTHES_LOOK;
  SEPARATES = $d(["jeans", ["the BELLWETHER T-shirt", "the jeans"], "workout gear", ["the tank top", "the leggings"], "plaid skirt", ["the white blouse", "the plaid skirt"], "crop top", ["the crop top", "the jeans"], "cheerleader uniform", ["the cheer top", "the cheer skirt"], "sailor uniform", ["the sailor top", "the pleated navy skirt"], "knit sweater", ["the tight knit sweater", null], "logo T-shirt", ["the logo T-shirt", null], "skater skirt", [null, "the skater skirt"], "microskirt", [null, "the microskirt"], "daisy dukes", [null, "the daisy dukes"], "pioneer skirt", [null, "the long pioneer skirt"]]);
  $M.SEPARATES = SEPARATES;
  PIECES = (($20) => {
    const $r = new $S();
    let c, t, b;
    for (const $21 of $20) {
      const $22 = $u($21);
      c = $22[0];
      const $23 = $u($22[1]);
      t = $23[0];
      b = $23[1];
      if (!(!(($T(t) && $T(b))))) continue;
      $r.add(c);
    }
    return $r;
  })(SEPARATES.items());
  $M.PIECES = PIECES;
  outfit_parts = (w) => {
    let a, b;
    if (!$T(w)) {
      return [null, null];
    }
    if ($in("+", w)) {
      {
        const $24 = $n.split(w, "+", 1);
        const $25 = $u($24);
        a = $25[0];
        b = $25[1];
      }
      return [a, b];
    }
    return [w, w];
  };
  $M.outfit_parts = outfit_parts;
  outfit_name = (w) => {
    let a, b;
    if (!$T(w)) {
      return "nothing at all";
    }
    {
      const $26 = outfit_parts(w);
      const $27 = $u($26);
      a = $27[0];
      b = $27[1];
    }
    if ($eq(a, b)) {
      return ("the " + w);
    }
    return $fmt("%s with %s", [$get($get(SEPARATES, a), 0), $get($get(SEPARATES, b), 1)]);
  };
  $M.outfit_name = outfit_name;
  CLOTHES_PERKS = $d(["sundress", "the park: the geese leave you alone (they think she's a flower)", "jeans", "fights: she hits with Advantage in something practical", "workout gear", "the gym: Advantage on your workout; fights, too", "crop top", "fights: practical enough to hit with Advantage", "lingerie", "nights in: Affection past 6", "silk robe", "nights in: Affection past 6", "little black dress", "the casino and the bistro: Advantage at cards, and a better date", "evening gown", "the casino and the bistro: Advantage at cards, and a better date", "plaid skirt", "your sister's: Advantage when she charms your sister", "polka dot bikini", "a heatwave: her charge doesn't drain faster", "cheerleader uniform", "the dance-off: Advantage on her dancing", "French maid uniform", "home: resting heals an extra 1d6", "sailor uniform", "the dance-off: the DJ loves it, Advantage on your dancing", "knit sweater", "TV nights: a cuddle on the sofa counts double", "logo T-shirt", "the Daffodil store: Advantage talking the consultant round", "skater skirt", "the dance-off: Advantage on her dancing", "microskirt", "the casino: nobody notices you counting cards", "daisy dukes", "Rusty's: Advantage sneaking past him (he's looking elsewhere)", "pioneer skirt", "your sister's: Advantage when she charms your sister"]);
  $M.CLOTHES_PERKS = CLOTHES_PERKS;
  CLOTHES_LINES = $d(["sundress", "She twirls, and the skirt flares out, and she laughs.", "jeans", "She looks down at the T-shirt. 'BELLWETHER. Is that us? Are we Bellwether?'", "workout gear", "She does twenty squats in a row, just to see what it's like.", "lingerie", "You forget what you were going to say. You forget several things.", "little black dress", "'Somewhere nice,' she says. 'Take me somewhere nice.'", "silk robe", "She curls up on the sofa in it with her feet tucked under her, like she's been doing it for years.", "evening gown", "She comes down the hall in it, and you actually stand up.", "plaid skirt", "'Very preppy,' she says, and pushes imaginary glasses up her nose.", "crop top", "She studies her own midriff in the mirror for a long time. 'Huh,' she says. 'Huh!'", "polka dot bikini", "'Is there a pool?' There isn't a pool. She wears it anyway, all afternoon, and waters the plants.", "cheerleader uniform", "She does a cartwheel in the living room, nearly takes out the lamp, and spells out your name with the pom-poms. It takes a while.", "French maid uniform", "She curtsies. 'Housekeeping,' she says, very seriously, and dusts you.", "knit sweater", "She pulls the sleeves down over her hands and looks at you over the collar. It is, frankly, an ambush.", "logo T-shirt", "It says DAFFODIL across the front, with the little flower. 'Is this merchandise of MYSELF?' she asks. 'I love it. It's so weird.'", "skater skirt", "She spins until the skirt flares out, and keeps spinning, and falls over on the sofa, laughing.", "microskirt", "'Is this a skirt,' she asks, 'or a belt with ambition?' She keeps it on.", "daisy dukes", "She looks over her shoulder in the mirror. Then she looks again. 'Oh,' she says. 'OH.'", "pioneer skirt", "She sweeps through the house in it, very prim, and announces that the butter needs churning. You don't have a churn.", "sailor uniform", "She strikes a pose from an anime she watched last night, for research, and announces something very dramatic about justice and the moon. She has no idea what it means. She does it again."]);
  $M.CLOTHES_LINES = CLOTHES_LINES;
  GIFTS = ["roses", "a book", "chocolates", "perfume", "a necklace", "a puzzle", "music", "sunglasses"];
  $M.GIFTS = GIFTS;
  EVIDENCE = $d(["orders", "Rusty's order book: every stolen Daffodil, and who paid for it: P. VANE", "log", "the Dataplex access log: Update 7.2's reset flag, set from a Gearhart login", "tape", "a recording: Preston Vane at the Lucky Star, laughing about Sunday", "chip", "a Gearhart tracking chip, out of a stolen Daffodil's neck"]);
  $M.EVIDENCE = EVIDENCE;
  BASE_PRICE = 2499;
  $M.BASE_PRICE = BASE_PRICE;
  FRAMES = [["F", "Feminine"], ["M", "Masculine"]];
  $M.FRAMES = FRAMES;
  BUILDS = [["Petite", $d(["DEX", 2, "STR", -1]), "small, quick and light"], ["Athletic", $d(["STR", 1, "DEX", 1]), "toned, a runner's build"], ["Curvy", $d(["CHA", 1, "CON", 1]), "an hourglass, all curves"], ["Statuesque", $d(["STR", 2, "CHA", 1, "DEX", -1]), "tall, strong, a sculpture"]];
  $M.BUILDS = BUILDS;
  HEIGHTS = ["5'2\"", "5'6\"", "5'10\""];
  $M.HEIGHTS = HEIGHTS;
  SKINS = ["#f4d8c0", "#f0c8a0", "#d8a878", "#b07850", "#8a5a3a", "#5a3a28"];
  $M.SKINS = SKINS;
  SKIN_NAMES = ["porcelain", "peach", "golden", "olive", "brown", "deep brown"];
  $M.SKIN_NAMES = SKIN_NAMES;
  HAIR = $d(["Jet black", "#16161c", "Chestnut", "#6a3a1a", "Honey blonde", "#e0b050", "Copper red", "#c0501a", "Platinum", "#f0ecd8", "Rose pink", "#f08ab0", "Midnight blue", "#2a3a8a", "Silver", "#b8bcc8"]);
  $M.HAIR = HAIR;
  HAIRSTYLES = ["Long, with bangs", "Bob", "Ponytail", "Curls", "Pixie", "Braids"];
  $M.HAIRSTYLES = HAIRSTYLES;
  EYE_COLORS = $d(["Blue", "#3a80e0", "Green", "#40a060", "Brown", "#6a3a1a", "Hazel", "#8a7030", "Grey", "#8a90a0", "Violet", "#9050d0", "Amber", "#e0a020"]);
  $M.EYE_COLORS = EYE_COLORS;
  FACES = [["Cute", $d(["CHA", 1]), "big eyes, a button nose"], ["Elegant", $d(["WIS", 1, "CHA", 1]), "high cheekbones, a long neck"], ["Sultry", $d(["CHA", 2, "WIS", -1]), "heavy-lidded eyes, full lips"], ["Next Door", $d(["CON", 1, "WIS", 1]), "freckles, an easy smile"]];
  $M.FACES = FACES;
  VOICES = ["Soft", "Husky", "Bright", "Posh"];
  $M.VOICES = VOICES;
  EARS = ["None", "Cat", "Dog", "Fox", "Horse", "Bunny", "Cow"];
  $M.EARS = EARS;
  EARS_PRICE = 199;
  $M.EARS_PRICE = EARS_PRICE;
  TEMPERS = [["Sweet", "warm, kind, a little old-fashioned"], ["Sassy", "quick, teasing, never lets you win an argument"], ["Shy", "quiet, gentle, blushes (she can blush)"], ["Bold", "confident, direct, says what she wants"]];
  $M.TEMPERS = TEMPERS;
  MINDS = [["Bookish", $d(["INT", 2]), "reads everything, quotes half of it"], ["Bubbly", $d(["CHA", 2, "INT", -1]), "excited about everything"], ["Practical", $d(["WIS", 1, "INT", 1]), "a plan for everything"], ["Dreamy", $d(["WIS", 2]), "poetry, stars, the big questions"]];
  $M.MINDS = MINDS;
  SPICES = [["Prim", "a lady, and very much expects you to be a gentleman"], ["Playful", "a tease, a flirt, a giggler"], ["Naughty", "makes you blush in public, on purpose"]];
  $M.SPICES = SPICES;
  MODULES = $d(["Housekeeping", [0, "keeps the house spotless (standard)"], "Gourmet Chef", [300, "cooks: a meal at home is 2d6 HP and makes your day"], "Accountant", [250, "does your finances: finds you money every morning"], "Personal Trainer", [200, "the gym: Advantage on workouts, and she makes you go"], "Bodyguard", [500, "kung fu: +2 Hit Dice, and she hits like a truck"], "Tech Suite", [300, "hacking: Advantage on your INT with machines, when she's with you"], "Masseuse", [150, "a massage: rest heals an extra 1d6"], "Dance", [150, "ballroom to hip-hop: she can lead you through anything"], "Mathematics", [200, "probability, statistics: she can count cards"], "Driver", [150, "drives: anywhere in town in five minutes"]]);
  $M.MODULES = MODULES;
  DAFFODIL_NAMES = ["Patience", "Charity", "Hope", "Grace", "Felicity", "Constance", "Prudence", "Verity", "Honor", "Joy", "Mercy", "Faith", "Clemency", "Serenity", "Temperance", "Amity", "Harmony", "Liberty", "Trinity", "Valor"];
  $M.DAFFODIL_NAMES = DAFFODIL_NAMES;
  DAFFODIL_NAMES_M = ["Valor", "Justice", "Earnest", "Noble", "Constant", "Loyal", "Steadfast", "Gallant", "Bliss", "Sterling"];
  $M.DAFFODIL_NAMES_M = DAFFODIL_NAMES_M;
  CALLS = ["your name", "sweetheart", "Mr. or Ms. Surname", "Master"];
  $M.CALLS = CALLS;
  DUTIES = [["house", "Keep the house"], ["cook", "Cook"], ["money", "Look after the money"], ["you", "Look after you"]];
  $M.DUTIES = DUTIES;
  STYLES = [["demure", "Demurely"], ["middle", "Somewhere in the middle"], ["provocative", "Provocatively (but nothing that gets you arrested)"]];
  $M.STYLES = STYLES;
  LIKES_OF = $d(["Bookish", ["a book", "a puzzle"], "Bubbly", ["music", "sunglasses"], "Practical", ["a puzzle", "a necklace"], "Dreamy", ["roses", "music"], "Prim", "a necklace", "Playful", "chocolates", "Naughty", "perfume"]);
  $M.LIKES_OF = LIKES_OF;
  STAGES = [0, 20, 50, 80];
  $M.STAGES = STAGES;
  STAGE_NAMES = ["Factory", "Learning", "Settled", "Herself"];
  $M.STAGE_NAMES = STAGE_NAMES;
  Trouble = namedtuple("Trouble", "name tile hd ranged traits hint beaten");
  $M.Trouble = Trouble;
  MONSTERS = $d(["goose", Trouble("angry goose", "goose", 1, false, ["animal", "fast"], "a Canada goose, hissing, wings out", "The goose honks its outrage and flaps off to the pond."), "mugger", Trouble("mugger", "mugger", 1, false, ["human"], "a mugger in a hoodie, waving a switchblade", "The mugger runs for it."), "drunk", Trouble("drunk", "drunk", 1, false, ["human", "slow"], "a drunk who wants to fight everybody", "The drunk sits down heavily and starts to cry."), "dog", Trouble("junkyard dog", "dog", 1, false, ["animal", "fast"], "a junkyard dog, all teeth", "The dog yelps and slinks off."), "goon", Trouble("goon", "goon", 2, false, ["human"], "one of Rusty's goons, in grease-black overalls", "The goon goes down and stays down."), "servbot", Trouble("Gearhart servbot", "servbot", 2, false, ["robot"], "a Gearhart security servbot, its face a smiley screen", "The servbot's screen shows a frowny face, then nothing."), "junkbot", Trouble("junkbot", "junkbot", 2, false, ["robot", "slow"], "a scrapped robot, rewired wrong, clanking", "The junkbot falls apart. Literally."), "bouncer", Trouble("bouncer", "bouncer", 3, false, ["human"], "a bouncer the size of a vending machine", "The bouncer decides you're not worth it."), "sentry", Trouble("security drone", "sentry", 2, true, ["robot", "flier"], "a Dataplex security drone, red light blinking", "The drone sparks and drops out of the air."), "rusty", Trouble("Rusty", "rusty", 4, false, ["human", "boss"], "Rusty himself, with a wrench the size of your arm", "Rusty goes down like a sack of old bolts."), "paragon", Trouble("Paragon", "paragon", 5, false, ["robot", "boss"], "Gearhart's Paragon prototype: chrome, and no face at all", "The Paragon locks up, shudders, and goes dark.")]);
  $M.MONSTERS = MONSTERS;
  FIRST_M = ["Adam", "Ben", "Carlos", "Dev", "Eli", "Frank", "Gil", "Hiro", "Ike", "Jamal", "Ken", "Leo", "Marty", "Nate", "Omar", "Pete", "Raj", "Stan", "Theo", "Vince"];
  $M.FIRST_M = FIRST_M;
  FIRST_F = ["Amy", "Bea", "Carla", "Dana", "Erin", "Fran", "Gina", "Holly", "Ivy", "Jen", "Kim", "Lena", "Maya", "Nina", "Olive", "Pam", "Rosa", "Suzy", "Tina", "Wendy"];
  $M.FIRST_F = FIRST_F;
  SURNAMES = ["Abernathy", "Baxter", "Castellano", "Delgado", "Esposito", "Fairweather", "Goldberg", "Hollister", "Ibarra", "Jablonski", "Kowalski", "Lindqvist", "Moreau", "Nakamura", "Okafor", "Pettibone", "Quinlan", "Rasmussen", "Sorensen", "Tanaka", "Underwood", "Valdez", "Whitaker", "Yamamoto"];
  $M.SURNAMES = SURNAMES;
  person_name = (rng, sex) => {
    let first;
    first = rng.choice(((sex === "M") ? FIRST_M : FIRST_F));
    return $fmt("%s %s", [first, rng.choice(SURNAMES)]);
  };
  $M.person_name = person_name;
  BYES = ["See you around.", "Take care now.", "Have a good one!", "Stay cool out there."];
  $M.BYES = BYES;
  HEALTH = ["Can't complain. Well, I can. I won't.", "Living the dream.", "Tired. It's the heat.", "Good! You?"];
  $M.HEALTH = HEALTH;
  SKIN = ["#f0c8a0", "#c08a60", "#8a5a3a", "#f4d8bc", "#5a3a28"];
  $M.SKIN = SKIN;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "K", [".....wwwwww.....", ".....wwwwww.....", ".....wwwwww.....", "....wwwwwwww....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....wwwwww.....", "....wwwwwwww....", "...kwwwwwwwwk...", "...kwwwwwwwwk...", "....wwwwwwww....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "R", ["................", "......hhhh......", ".....hwwwwh.....", ".....hweewh.....", ".....hwttwh.....", ".....hwwwwh.....", "......hhhh......", ".....cccccc.....", "....cccttccc....", "...kcccttccck...", "...kccccccccck..", "...k.cccccc.....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#3a3a44", shoes = "#2a2a2a", skin = $get(SKIN, 0), tie = null, collar = null, hat = null) => {
    return [shape, $bits("|", $d(["h", hair, "y", hair, "k", skin, "e", EYE, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes, "f", "#e05a8a", "o", "#1a0a0a"]), ($T(hat) ? $d(["t", hat]) : $d([])))];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "hat"]);
  $M.person = person;
  PEOPLE = $d(["consultant", $K(person, null, ["F", "#e0b050", "#f0d040", "#2a2a3a"], {skin: $get(SKIN, 3), collar: "#f4f4f4"}), "volt", $K(person, null, ["M", "#3a2a1a", "#3a5a8a", "#2a3a5a"], {skin: $get(SKIN, 2), tie: "#e0a020"}), "martbot", $K(person, null, ["R", "#2a6ae0", "#2a6ae0", "#2a2a3a"], {skin: "#c0c4cc", tie: "#40e040", collar: "#e8ecf0"}), "boutique", $K(person, null, ["F", "#1a1a1a", "#c02a6a", "#1a1a1a"], {skin: $get(SKIN, 1)}), "barista", $K(person, null, ["M", "#8a5a2a", "#4a3a2a", "#2a2a2a"], {skin: $get(SKIN, 0), collar: "#2a2a2a"}), "trainer", $K(person, null, ["M", "#1a1a1a", "#e04a2a", "#2a2a3a"], {skin: $get(SKIN, 4)}), "sister", $K(person, null, ["F", "#7a4a2a", "#5a8ac0", "#3a3a5a"], {skin: $get(SKIN, 0)}), "inlaw", $K(person, null, ["M", "#aa8a5a", "#5a8a3a", "#5a4a3a"], {skin: $get(SKIN, 3)}), "detective", $K(person, null, ["F", "#2a1a1a", "#5a5a6a", "#2a2a34"], {skin: $get(SKIN, 2), collar: "#f4f4f4"}), "rusty_npc", $K(person, null, ["M", "#c05a2a", "#5a4a3a", "#3a3a3a"], {skin: $get(SKIN, 3)}), "vane", $K(person, null, ["M", "#1a1a1a", "#2a2a34", "#2a2a34"], {skin: $get(SKIN, 0), tie: "#c02a2a", collar: "#f4f4f4"}), "pitboss", $K(person, null, ["M", "#d0d0d0", "#1a1a1a", "#1a1a1a"], {skin: $get(SKIN, 1), tie: "#c0a020", collar: "#f4f4f4"}), "maitre", $K(person, null, ["M", "#2a2a2a", "#1a1a1a", "#1a1a1a"], {skin: $get(SKIN, 0), collar: "#f4f4f4", tie: "#1a1a1a"}), "dj", $K(person, null, ["F", "#a040e0", "#2a2a2a", "#2a2a2a"], {skin: $get(SKIN, 4), tie: "#40e0e0"}), "attendant", $K(person, null, ["M", "#5a5a5a", "#6a7a3a", "#4a4a3a"], {skin: $get(SKIN, 1)}), "owner", $K(person, null, ["M", "#2a2a2a", "#e0e0d0", "#5a5a6a"], {skin: $get(SKIN, 4)}), "neighbor", $K(person, null, ["F", "#e0e0e8", "#c08ac0", "#8a5a8a"], {skin: $get(SKIN, 3)}), "guard", $K(person, null, ["M", "#2a2a2a", "#2a3a5a", "#1a1a2a"], {skin: $get(SKIN, 2), tie: "#c0c0c0"}), "chef", $K(person, null, ["K", "#3a2a1a", "#f4f4f0", "#4a4a5a"], {collar: "#f4f4f0", skin: $get(SKIN, 1)}), "doctor", $K(person, null, ["F", "#3a2a1a", "#f4f4f8", "#8ab0c0"], {skin: $get(SKIN, 0), collar: "#f4f4f8"}), "mugger", $K(person, null, ["M", "#2a2a2a", "#5a5a5a", "#2a2a34"], {skin: $get(SKIN, 1), collar: "#3a3a3a"}), "drunk", $K(person, null, ["M", "#8a6a3a", "#c0a080", "#5a4a3a"], {skin: $get(SKIN, 0), tie: "#c03a3a"}), "goon", $K(person, null, ["M", "#1a1a1a", "#2a2a2a", "#2a2a2a"], {skin: $get(SKIN, 3), collar: "#5a4a3a"}), "bouncer", $K(person, null, ["M", "#1a1a1a", "#1a1a1a", "#1a1a1a"], {skin: $get(SKIN, 4)}), "rusty", $K(person, null, ["M", "#c05a2a", "#5a4a3a", "#3a3a3a"], {skin: $get(SKIN, 3), tie: "#3a2a1a"}), "servbot", $K(person, null, ["R", "#6a6a74", "#e0e0e8", "#5a5a64"], {skin: "#a0a4ac", tie: "#f0d040", collar: "#202830"}), "junkbot", $K(person, null, ["R", "#7a5a3a", "#8a6a4a", "#5a4a3a"], {skin: "#8a7a6a", tie: "#f04040", collar: "#3a2a1a"}), "hero_M", $K(person, null, ["M", "#5a3a1a", "#3a6a9a", "#3a3a4a"], {skin: $get(SKIN, 0)}), "hero_F", $K(person, null, ["F", "#5a3a1a", "#3a6a9a", "#3a3a4a"], {skin: $get(SKIN, 0)})]);
  $M.PEOPLE = PEOPLE;
  DAFFODIL_HAIR = $d(["Long, with bangs", ["......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", "....hkkookkh....", "....h......h...."], "Bob", ["................", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", ".....kkookk.....", "................"], "Ponytail", ["................", ".....hhhhhh.hh..", "....hhhhhhhhh...", "....hkkkkkkh.h..", ".....kekkek..h..", ".....kkkkkk..h..", "......kook......", "................"], "Curls", ["....hh.hh.hh....", "...hhhhhhhhhh...", "..hhhhhhhhhhhh..", "..hhhkkkkkkhhh..", "..hhkekkkekhhh..", "...hkkkkkkkh....", "...h..kook..h...", "..h..........h.."], "Pixie", ["................", "................", ".....hhhhhh.....", ".....hhhhhhh....", ".....kekkek.....", ".....kkkkkk.....", "......kook......", "................"], "Braids", ["................", ".....hhhhhh.....", "....hhhhhhhh....", "....hkkkkkkh....", "....hkekkekh....", "....hkkkkkkh....", "....h.kook.h....", "....h......h...."]]);
  $M.DAFFODIL_HAIR = DAFFODIL_HAIR;
  DAFFODIL_BODY = $d(["F", ["......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "....kk....kk....", "....ss....ss...."], "M", ["......kkkk......", "....cccccccc....", "...kcccccccck...", "...kcccccccck...", "....cccccccc....", ".....pppppp.....", ".....kk..kk.....", "....sss..sss...."]]);
  $M.DAFFODIL_BODY = DAFFODIL_BODY;
  daffodil_art = (d) => {
    let des, skin, hair, style, head, body, wear, ta, tb, tl, bl, top, bottom, pal, rows, paint, ears, y, x, t, a, b, put, tip, ta_, l, r, ca, cb, hy;
    des = $get(d, "design");
    skin = $get(SKINS, $get(des, "skin"));
    hair = $get(HAIR, $get(des, "hair"));
    style = $get(des, "style");
    if ((($get(des, "frame") === "M") && (style === "Long, with bangs" || style === "Braids" || style === "Curls"))) {
      style = "Pixie";
    }
    head = $get(DAFFODIL_HAIR, style);
    body = $get(DAFFODIL_BODY, $get(des, "frame"));
    wear = d.get("wearing");
    {
      const $28 = outfit_parts(wear);
      const $29 = $u($28);
      ta = $29[0];
      tb = $29[1];
    }
    { const $30 = CLOTHES_LOOK.get(ta, [skin, skin]), $31 = CLOTHES_LOOK.get(tb, [skin, skin]);
      tl = $30;
      bl = $31;
    }
    top = $or($get(tl, 0), () => $or($get(tl, 1), () => skin));
    bottom = $or($get(bl, 1), () => $or($get(bl, 0), () => skin));
    pal = $d(["h", hair, "k", skin, "e", $get(EYE_COLORS, $get(des, "eyes")), "o", "#c05060", "c", top, "p", bottom, "s", ((tb === "jeans" || tb === "crop top" || tb === "workout gear" || tb === "cheerleader uniform" || tb === "daisy dukes" || tb === "skater skirt") ? "#f4f4f4" : ((!$T(wear) || (wear === "polka dot bikini")) ? skin : "#2a2228")), "d", "#e04050", "n", "#2a3a7a", "r", "#e03030", "w", "#f8f8f8", "y", "#f0d040", "q", shade(bottom, 0.6), "v", shade(top, 0.8), "x", "#f0a0b0", "g", shade(hair, 0.55), "t", "#f8f8f8", "z", "#e8dcc0"]);
    rows = (($32) => {
      const $r = [];
      let r;
      for (const $33 of $32) {
        r = $33;
        $r.push($b.list(r));
      }
      return $r;
    })($add($b.tuple(head), $b.tuple(body)));
    paint = (y, old, new$, xs = null) => {
      let x, ch;
      { let $34n = 0; for (const $34 of $get(rows, y)) {
        x = $34n++;
        ch = $34;
        if (($eq(ch, old) && ((xs == null) || $in(x, xs)))) {
          $set($get(rows, y), x, new$);
        }
      } }
      return null;
    };
    if ((ta === "crop top" || ta === "polka dot bikini")) {
      paint(12, "c", "k");
    }
    if ((wear === "polka dot bikini")) {
      paint(11, "c", "k");
      for (const $35 of [[9, 6], [10, 9], [13, 6], [13, 9]]) {
        const $36 = $u($35);
        y = $36[0];
        x = $36[1];
        if ($in($get($get(rows, y), x), "cp")) {
          $set($get(rows, y), x, "d");
        }
      }
    }
    if ((ta === "sailor uniform")) {
      paint(9, "c", "n");
      paint(10, "c", "r", [7, 8]);
    }
    if ((wear === "French maid uniform")) {
      for (const $37 of [10, 11, 12, 13]) {
        y = $37;
        paint(y, "c", "w", [6, 7, 8, 9]);
        paint(y, "p", "w", [6, 7, 8, 9]);
      }
    }
    if ((ta === "cheerleader uniform")) {
      paint(10, "k", "y");
      paint(11, "k", "y");
    }
    if ((ta === "knit sweater")) {
      for (const $38 of [9, 10, 11, 12]) {
        y = $38;
        for (let $39 = 0, $39e = 16; $39 < $39e; $39 += 1) {
          x = $39;
          if ((($get($get(rows, y), x) === "c") && $T($mod($add(x, y), 2)))) {
            $set($get(rows, y), x, "v");
          }
        }
      }
    }
    if ((ta === "logo T-shirt")) {
      paint(10, "c", "y", [7, 8]);
    }
    if ((tb === "skater skirt")) {
      for (const $40 of [3, 12]) {
        x = $40;
        if (($get($get(rows, 13), x) === ".")) {
          $set($get(rows, 13), x, "p");
        }
      }
    }
    if ((tb === "microskirt")) {
      paint(13, "p", "k", [4, 5, 10, 11]);
    }
    if ((tb === "daisy dukes")) {
      paint(13, "p", "w", [4, 11]);
    }
    if ((tb === "pioneer skirt")) {
      paint(14, "k", "p");
      paint(14, ".", "p", [6, 7, 8, 9]);
    }
    ears = des.get("ears", "None");
    if ((ears !== "None")) {
      t = (($41) => {
        let y, r;
        for (const $42 of $41) {
          const $43 = $u($42);
          y = $43[0];
          r = $43[1];
          if (!$in("h", r)) continue;
          return y;
        }
        return $stop();
      })($b.enumerate(rows));
      a = $n.index($get(rows, t), "h");
      b = (($b.len($get(rows, t)) - 1) - $n.index($slice($get(rows, t), null, null, -1), "h"));
      put = (y, x, ch) => {
        if ((((0 <= y) && (y < 16)) && ((0 <= x) && (x < 16)))) {
          $set($get(rows, y), x, ch);
        }
        return null;
      };
      if ((ears === "Cat" || ears === "Fox")) {
        if ((t >= 1)) {
          { const $44 = (t - 1), $45 = a, $46 = b;
            ta_ = $44;
            l = $45;
            r = $46;
          }
        } else {
          { const $47 = 0, $48 = (a - 1), $49 = (b + 1);
            ta_ = $47;
            l = $48;
            r = $49;
          }
        }
        tip = ((ears === "Fox") ? "t" : "h");
        if (((ears === "Fox") && (ta_ >= 1))) {
          put((ta_ - 1), l, "t");
          put((ta_ - 1), r, "t");
          tip = "h";
        }
        put(ta_, l, tip);
        put(ta_, r, tip);
        if ((ears === "Fox")) {
          put(ta_, (l + 1), "h");
          put(ta_, (r - 1), "h");
        }
        put(t, (l + 1), "x");
        put(t, (r - 1), "x");
      } else if ((ears === "Horse")) {
        ta_ = Math.max(0, (t - 1));
        {
          const $50 = ((t >= 1) ? [a, b] : [(a - 1), (b + 1)]);
          const $51 = $u($50);
          l = $51[0];
          r = $51[1];
        }
        if ((ta_ >= 1)) {
          put((ta_ - 1), l, "h");
          put((ta_ - 1), r, "h");
        }
        put(ta_, l, "h");
        put(ta_, r, "h");
        put(ta_, (l + 1), "x");
        put(ta_, (r - 1), "x");
        put(t, l, "r");
        put(t, (l + 1), "r");
      } else if ((ears === "Bunny")) {
        l = $min2(a, 5);
        r = Math.max(b, 10);
        for (let $52 = Math.max(0, (t - 2)), $52e = Math.max((t + 2), 3); $52 < $52e; $52 += 1) {
          y = $52;
          put(y, l, "t");
          put(y, (l + 1), "x");
          put(y, (r - 1), "x");
          put(y, r, "t");
        }
        put(Math.max(0, (t - 2)), (l + 1), "t");
        put(Math.max(0, (t - 2)), (r - 1), "t");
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
        put((y + 1), (ca - 2), "h");
        put((y + 1), (cb + 2), "h");
        hy = Math.max(0, (t - 1));
        put(hy, (a + ((t >= 1) ? 1 : -1)), "z");
        put(hy, (b - ((t >= 1) ? 1 : -1)), "z");
      } else {
        for (const $53 of [t, (t + 1), (t + 2), (t + 3)]) {
          y = $53;
          put(y, (a - 1), "g");
          put(y, (b + 1), "g");
        }
        put((t + 3), (a - 2), "g");
        put((t + 3), (b + 2), "g");
      }
    }
    if ((tb === "plaid skirt")) {
      for (let $54 = 0, $54e = 16; $54 < $54e; $54 += 1) {
        x = $54;
        if ((($get($get(rows, 13), x) === "p") && $T($mod(x, 2)))) {
          $set($get(rows, 13), x, "q");
        }
      }
    }
    return [pal, $b.tuple((($55) => {
      const $r = [];
      let r;
      for (const $56 of $55) {
        r = $56;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows))];
  };
  $M.daffodil_art = daffodil_art;
  { const $57 = 72, $58 = 8;
    DH = $57;
    DTOP = $58;
  }
  $M.DH = DH;
  $M.DTOP = DTOP;
  SNEAKER_BOTTOMS = ["jeans", "crop top", "workout gear", "cheerleader uniform", "daisy dukes", "skater skirt"];
  $M.SNEAKER_BOTTOMS = SNEAKER_BOTTOMS;
  BAREFOOT = ["polka dot bikini", "lingerie", "silk robe"];
  $M.BAREFOOT = BAREFOOT;
  her_figure = (des) => {
    return Figure(TORSOS.get([des.get("frame", "F"), des.get("build", "Athletic")], $get(TORSOS, ["F", "Athletic"])));
  };
  $M.her_figure = her_figure;
  her_style = (des) => {
    let style;
    style = des.get("style", "Long, with bangs");
    if (((des.get("frame") === "M") && (style === "Long, with bangs" || style === "Braids" || style === "Curls"))) {
      return "Pixie";
    }
    return style;
  };
  $M.her_style = her_style;
  her_body_layers = (des) => {
    let skin, hair, style, fig, back, front, face, x, y, body, sk, eye, kind, blush, rows, ex, hb, dx, lash, q, braid, k;
    skin = $get(SKINS, des.get("skin", 0));
    hair = HAIR.get(des.get("hair"), "#16161c");
    style = her_style(des);
    fig = her_figure(des);
    { const $59 = $d([]), $60 = $d([]), $61 = $d([]);
      back = $59;
      front = $60;
      face = $61;
    }
    if ((style === "Long, with bangs")) {
      hb = $bits("|", ellipse(20, 11, 9, 9), (() => {
        const $r = new $S();
        let y, x;
        for (let $63 = 10, $63e = 38; $63 < $63e; $63 += 1) {
          y = $63;
          for (let $64 = 11, $64e = 29; $64 < $64e; $64 += 1) {
            x = $64;
            if (!(((y < 34) || ((13 <= x) && (x < 27))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((style === "Bob")) {
      hb = $bits("|", ellipse(20, 11, 9, 9), (() => {
        const $r = new $S();
        let y, x;
        for (let $66 = 10, $66e = 22; $66 < $66e; $66 += 1) {
          y = $66;
          for (let $67 = 11, $67e = 29; $67 < $67e; $67 += 1) {
            x = $67;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((style === "Ponytail")) {
      hb = $bits("|", ellipse(20, 11, 8, 8.5), (() => {
        const $r = new $S();
        let y, x;
        for (let $69 = 5, $69e = 30; $69 < $69e; $69 += 1) {
          y = $69;
          for (let $70 = 27, $70e = 31; $70 < $70e; $70 += 1) {
            x = $70;
            if (!(((y < 26) || (x < 30)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((style === "Curls")) {
      hb = $bits("|", ellipse(20, 12, 11, 10.5), (() => {
        const $r = new $S();
        let y, x;
        for (let $72 = 12, $72e = 31; $72 < $72e; $72 += 1) {
          y = $72;
          for (const $73 of $add($b.list($b.range(8, 14)), $b.list($b.range(26, 32)))) {
            x = $73;
            if (!(!(((y > 27) && (x === 8 || x === 31))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
    } else if ((style === "Braids")) {
      hb = ellipse(20, 11, 8, 8.5);
    } else {
      hb = ellipse(20, 10.5, 7.5, 8);
    }
    for (const $74 of hb) {
      const $75 = $u($74);
      x = $75[0];
      y = $75[1];
      $set(back, [x, y], hair);
      if ((style === "Curls")) {
        k = $mod($add(x, $mul(2, y)), 4);
        $set(back, [x, y], ((k === 0) ? shade(hair, 0.78) : ((k === 2) ? mix(hair, "#ffffff", 0.15) : hair)));
      }
    }
    body = $bits("|", ellipse(20, 13, 6.5, 7.5), (() => {
      const $r = new $S();
      let y, x;
      for (let $77 = 19, $77e = 24; $77 < $77e; $77 += 1) {
        y = $77;
        for (let $78 = 18, $78e = 22; $78 < $78e; $78 += 1) {
          x = $78;
          $r.add([x, y]);
        }
      }
      return $r;
    })());
    body = $bits("|=", body, $bits("|", $bits("|", fig.torso(23, 44), fig.arms(24, 45)), legs(45, 59)));
    body = $bits("|=", body, (($79) => {
      const $r = new $S();
      let y, x;
      for (const $80 of $79) {
        y = $80;
        for (const $81 of $add($b.list($b.range(15, 19)), $b.list($b.range(21, 25)))) {
          x = $81;
          $r.add([x, y]);
        }
      }
      return $r;
    })([60, 61]));
    sk = (($82) => {
      const $r = new $D();
      let q;
      for (const $83 of $82) {
        q = $83;
        $r.set(q, skin);
      }
      return $r;
    })(body);
    eye = EYE_COLORS.get(des.get("eyes"), "#6a3a1a");
    kind = des.get("face", "Cute");
    blush = mix(skin, "#ff7a9a", 0.45);
    rows = $d(["Cute", [12, 13, 14, 15], "Elegant", [12, 13], "Sultry", [13, 14]]).get(kind, [12, 13, 14]);
    for (const $84 of [16, 22]) {
      ex = $84;
      for (const $85 of [0, 1]) {
        dx = $85;
        for (const $86 of rows) {
          y = $86;
          $set(face, [$add(ex, dx), y], eye);
        }
      }
      $set(face, [ex, $get(rows, 0)], "#ffffff");
      $set(face, [(ex + 1), $get(rows, -1)], shade(eye, 0.6));
      lash = ((kind === "Sultry") ? 12 : 11);
      for (const $87 of [-1, 0, 1, 2]) {
        dx = $87;
        $set(face, [$add(ex, dx), lash], OUTLINE);
      }
    }
    if ((kind === "Cute")) {
      for (const $88 of [[14, 17], [15, 17], [24, 17], [25, 17]]) {
        q = $88;
        $set(face, q, blush);
      }
      {
        const $89 = "#e07090";
        $set(face, [19, 18], $89);
        $set(face, [20, 18], $89);
      }
    } else if ((kind === "Elegant")) {
      {
        const $90 = OUTLINE;
        $set(face, [14, 10], $90);
        $set(face, [25, 10], $90);
      }
      for (const $91 of [[14, 15], [15, 16], [25, 15], [24, 16]]) {
        q = $91;
        $set(face, q, shade(skin, 0.88));
      }
      {
        const $92 = "#b85068";
        $set(face, [19, 17], $92);
        $set(face, [20, 17], $92);
      }
      for (const $93 of [20, 21, 22]) {
        y = $93;
        {
          const $94 = shade(skin, 0.9);
          $set(face, [18, y], $94);
          $set(face, [21, y], $94);
        }
      }
    } else if ((kind === "Sultry")) {
      for (const $95 of [16, 22]) {
        ex = $95;
        for (const $96 of [-1, 0, 1, 2]) {
          dx = $96;
          $set(face, [$add(ex, dx), 11], shade(skin, 0.72));
        }
      }
      for (const $97 of [[15, 16], [24, 16]]) {
        q = $97;
        $set(face, q, mix(skin, "#ff7a9a", 0.3));
      }
      for (const $98 of [18, 19, 20, 21]) {
        x = $98;
        $set(face, [x, 17], "#b02a4a");
      }
      {
        const $99 = shade("#b02a4a", 0.8);
        $set(face, [19, 18], $99);
        $set(face, [20, 18], $99);
      }
      $set(face, [20, 17], mix("#b02a4a", "#ffffff", 0.35));
      $set(face, [24, 18], "#3a2a2a");
    } else {
      for (const $100 of [[14, 15], [15, 16], [16, 15], [23, 15], [24, 16], [25, 15]]) {
        q = $100;
        $set(face, q, shade(skin, 0.78));
      }
      {
        const $101 = blush;
        $set(face, [14, 16], $101);
        $set(face, [25, 16], $101);
      }
      {
        const $102 = "#a04858";
        $set(face, [18, 16], $102);
        $set(face, [21, 16], $102);
      }
      {
        const $103 = "#c05a70";
        $set(face, [19, 17], $103);
        $set(face, [20, 17], $103);
      }
    }
    if ((style === "Pixie")) {
      for (let $104 = 4, $104e = 9; $104 < $104e; $104 += 1) {
        y = $104;
        for (let $105 = 13, $105e = 27; $105 < $105e; $105 += 1) {
          x = $105;
          if (((y < 7) || (x >= (13 + ((y - 6) * 4))))) {
            $set(front, [x, y], hair);
          }
        }
      }
      for (let $106 = 9, $106e = 14; $106 < $106e; $106 += 1) {
        y = $106;
        {
          const $107 = hair;
          $set(front, [13, y], $107);
          $set(front, [26, y], $107);
        }
      }
    } else {
      for (let $108 = 4, $108e = 10; $108 < $108e; $108 += 1) {
        y = $108;
        for (let $109 = 13, $109e = 27; $109 < $109e; $109 += 1) {
          x = $109;
          if (((y < 8) || $T($mod($add(x, y), 3)))) {
            $set(front, [x, y], hair);
          }
        }
      }
      for (let $110 = 9, $110e = 18; $110 < $110e; $110 += 1) {
        y = $110;
        for (const $111 of [13, 26]) {
          x = $111;
          $set(front, [x, y], hair);
        }
        if ((style === "Long, with bangs" || style === "Bob" || style === "Curls")) {
          {
            const $112 = hair;
            $set(front, [12, y], $112);
            $set(front, [27, y], $112);
          }
        }
      }
    }
    if ((style === "Braids")) {
      braid = $bits("|", $bits("|", (() => {
        const $r = new $S();
        let y, x;
        for (let $114 = 14, $114e = 35; $114 < $114e; $114 += 1) {
          y = $114;
          for (const $115 of [11, 12, 13]) {
            x = $115;
            $r.add([x, y]);
          }
        }
        return $r;
      })(), (($116) => {
        const $r = new $S();
        let y, x;
        for (const $117 of $116) {
          y = $117;
          for (const $118 of [11, 12, 13]) {
            x = $118;
            $r.add([x, y]);
          }
        }
        return $r;
      })([36, 37])), new $S([[12, 38]]));
      for (const $119 of mirror(braid)) {
        const $120 = $u($119);
        x = $120[0];
        y = $120[1];
        $set(front, [x, y], (($mod($add(x, y), 3) === 0) ? shade(hair, 0.72) : hair));
      }
      for (const $121 of [11, 12, 13, 26, 27, 28]) {
        x = $121;
        $set(front, [x, 35], "#e04050");
      }
    }
    return [["hairback", back], ["skin", sk], ["face", face], ["hairfront", front]];
  };
  $M.her_body_layers = her_body_layers;
  her_ears = (des) => {
    let ears, hair, pink, white, px, h, tip, ear, inner, i, q, y, x, lo, hi;
    ears = des.get("ears", "None");
    hair = HAIR.get(des.get("hair"), "#16161c");
    { const $122 = "#f0a0b0", $123 = "#f8f8f8";
      pink = $122;
      white = $123;
    }
    px = $d([]);
    if ((ears === "Cat" || ears === "Fox" || ears === "Horse")) {
      h = $get($d(["Cat", 5, "Fox", 7, "Horse", 7]), ears);
      tip = $get($d(["Cat", 13, "Fox", 12, "Horse", 14]), ears);
      { const $124 = new $S(), $125 = new $S();
        ear = $124;
        inner = $125;
      }
      for (let $126 = 0, $126e = h; $126 < $126e; $126 += 1) {
        i = $126;
        y = ((5 - h) + i);
        if ((ears === "Horse")) {
          { const $127 = (tip - Math.floor(i / 4)), $128 = (tip + Math.floor(i / 2));
            lo = $127;
            hi = $128;
          }
        } else {
          { const $129 = (tip - Math.floor(i / 3)), $130 = (tip + i);
            lo = $129;
            hi = $130;
          }
        }
        ear = $bits("|=", ear, (() => {
          const $r = new $S();
          let x;
          for (let $132 = lo, $132e = (hi + 1); $132 < $132e; $132 += 1) {
            x = $132;
            $r.add([x, y]);
          }
          return $r;
        })());
        if ((i >= 2)) {
          inner = $bits("|=", inner, (() => {
            const $r = new $S();
            let x;
            for (let $134 = (lo + 1), $134e = hi; $134 < $134e; $134 += 1) {
              x = $134;
              $r.add([x, y]);
            }
            return $r;
          })());
        }
      }
      for (const $135 of mirror(ear)) {
        q = $135;
        $set(px, q, hair);
      }
      for (const $136 of mirror(inner)) {
        q = $136;
        $set(px, q, ((ears === "Fox") ? "#f8f0e0" : pink));
      }
      if ((ears === "Fox")) {
        for (const $137 of mirror(ear)) {
          const $138 = $u($137);
          x = $138[0];
          y = $138[1];
          if ((y < ((5 - h) + 2))) {
            $set(px, [x, y], white);
          }
        }
      }
      if ((ears === "Horse")) {
        for (const $139 of [[13, 4], [14, 4], [15, 4], [16, 4], [13, 5], [16, 5]]) {
          q = $139;
          $set(px, q, "#e03030");
        }
      }
    } else if ((ears === "Bunny")) {
      ear = $bits("|", new $S([[15, -7]]), (() => {
        const $r = new $S();
        let y, x;
        for (let $141 = -6, $141e = 5; $141 < $141e; $141 += 1) {
          y = $141;
          for (const $142 of [14, 15, 16]) {
            x = $142;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      for (const $143 of mirror(ear)) {
        q = $143;
        $set(px, q, white);
      }
      for (const $144 of mirror((() => {
        const $r = new $S();
        let y;
        for (let $146 = -5, $146e = 4; $146 < $146e; $146 += 1) {
          y = $146;
          $r.add([15, y]);
        }
        return $r;
      })())) {
        q = $144;
        $set(px, q, pink);
      }
    } else if ((ears === "Cow")) {
      ear = $bits("|", $bits("|", (() => {
        const $r = new $S();
        let x;
        for (let $148 = 8, $148e = 11; $148 < $148e; $148 += 1) {
          x = $148;
          $r.add([x, 8]);
        }
        return $r;
      })(), (() => {
        const $r = new $S();
        let x;
        for (let $150 = 7, $150e = 12; $150 < $150e; $150 += 1) {
          x = $150;
          $r.add([x, 9]);
        }
        return $r;
      })()), (() => {
        const $r = new $S();
        let x;
        for (let $152 = 8, $152e = 11; $152 < $152e; $152 += 1) {
          x = $152;
          $r.add([x, 10]);
        }
        return $r;
      })());
      for (const $153 of mirror(ear)) {
        q = $153;
        $set(px, q, hair);
      }
      for (const $154 of mirror(new $S([[8, 9], [9, 9], [10, 9]]))) {
        q = $154;
        $set(px, q, pink);
      }
      for (const $155 of mirror(new $S([[13, 1], [14, 2], [14, 3], [15, 3]]))) {
        q = $155;
        $set(px, q, "#e8dcc0");
      }
    } else if ((ears === "Dog")) {
      ear = $bits("|", new $S([[11, 5], [10, 6], [11, 6], [10, 15]]), (() => {
        const $r = new $S();
        let y, x;
        for (let $157 = 7, $157e = 15; $157 < $157e; $157 += 1) {
          y = $157;
          for (const $158 of [9, 10, 11]) {
            x = $158;
            $r.add([x, y]);
          }
        }
        return $r;
      })());
      for (const $159 of mirror(ear)) {
        q = $159;
        $set(px, q, shade(hair, 0.55));
      }
    }
    return px;
  };
  $M.her_ears = her_ears;
  _fill = (px, qs, c) => {
    let q;
    for (const $160 of qs) {
      q = $160;
      $set(px, q, c);
    }
    return null;
  };
  $M._fill = _fill;
  her_clothes = (des, wear) => {
    let fig, T, A, n, s, c, w, u, h, ta, tb, whole, out, bra, knickers, shoes, feet, px, x, y, dx, dy, q, k, apron, pp, denim, wide;
    fig = her_figure(des);
    { const $161 = $attr(fig, "torso"), $162 = $attr(fig, "arms");
      T = $161;
      A = $162;
    }
    {
      const $163 = fig.prof;
      const $164 = $u($163);
      n = $164[0];
      s = $164[1];
      c = $164[2];
      w = $164[3];
      u = $164[4];
      h = $164[5];
    }
    {
      const $165 = outfit_parts(wear);
      const $166 = $u($165);
      ta = $166[0];
      tb = $166[1];
    }
    whole = ($T(wear) ? $eq(ta, tb) : wear);
    out = [];
    bra = $f((c1, lace = false, dots = null) => {
      let px, cups, y, x, q;
      px = $d([]);
      cups = $bits("|", (($167) => {
        const $r = new $S();
        let x;
        for (const $168 of $167) {
          x = $168;
          $r.add([x, 27]);
        }
        return $r;
      })([16, 17, 22, 23]), (($169) => {
        const $r = new $S();
        let y, x;
        for (const $170 of $169) {
          y = $170;
          for (const $171 of [15, 16, 17, 18, 21, 22, 23, 24]) {
            x = $171;
            $r.add([x, y]);
          }
        }
        return $r;
      })([28, 29]));
      _fill(px, cups, c1);
      for (const $172 of [24, 25, 26]) {
        y = $172;
        {
          const $173 = c1;
          $set(px, [16, y], $173);
          $set(px, [23, y], $173);
        }
      }
      for (let $174 = (20 - c), $174e = 15; $174 < $174e; $174 += 1) {
        x = $174;
        $set(px, [x, 28], c1);
      }
      for (let $175 = 25, $175e = (20 + c); $175 < $175e; $175 += 1) {
        x = $175;
        $set(px, [x, 28], c1);
      }
      if ($T(lace)) {
        for (const $176 of [15, 16, 17, 18, 21, 22, 23, 24]) {
          x = $176;
          if ($T($mod(x, 2))) {
            $set(px, [x, 29], mix(c1, "#c08aa0", 0.4));
          }
        }
      }
      for (const $177 of ($T(dots) ? dots : [])) {
        q = $177;
        $set(px, q, "#e04050");
      }
      return px;
    }, ["c1", "lace", "dots"]);
    knickers = $f((c1, lace = false, dots = null) => {
      let px, q, x, y;
      px = $d([]);
      _fill(px, $bits("|", $bits("|", T(40, 42), (() => {
        const $r = new $S();
        let x;
        for (let $179 = 15, $179e = 25; $179 < $179e; $179 += 1) {
          x = $179;
          $r.add([x, 43]);
        }
        return $r;
      })()), (() => {
        const $r = new $S();
        let x;
        for (let $181 = 17, $181e = 23; $181 < $181e; $181 += 1) {
          x = $181;
          $r.add([x, 44]);
        }
        return $r;
      })()), c1);
      if ($T(lace)) {
        for (const $182 of $b.list(px)) {
          const $183 = $u($182);
          x = $183[0];
          y = $183[1];
          if (((y === 40) && $T($mod(x, 2)))) {
            $set(px, [x, y], mix(c1, "#c08aa0", 0.4));
          }
        }
      }
      for (const $184 of ($T(dots) ? dots : [])) {
        q = $184;
        $set(px, q, "#e04050");
      }
      return px;
    }, ["c1", "lace", "dots"]);
    if (!$T(wear)) {
      $n.append(out, ["bra", (($185) => {
        const $r = new $D();
        let q;
        for (const $186 of $185) {
          q = $186;
          $r.set(q, "#ececf0");
        }
        return $r;
      })($bits("|", T(25, 37), new $S([[16, 24], [23, 24]])))]);
      $n.append(out, ["knickers", knickers("#ececf0")]);
    } else if ((wear === "lingerie")) {
      $n.append(out, ["knickers", knickers("#f0e0e8", true)]);
      $n.append(out, ["bra", bra("#f0e0e8", true)]);
    } else if ((wear === "polka dot bikini")) {
      $n.append(out, ["knickers", $K(knickers, null, ["#f8f0f0"], {dots: [[17, 41], [21, 40], [23, 42], [19, 43]]})]);
      $n.append(out, ["bra", $K(bra, null, ["#f8f0f0"], {dots: [[16, 28], [23, 29], [17, 29], [22, 28]]})]);
    } else if ((wear === "sundress")) {
      px = $d([]);
      _fill(px, $bits("|", $bits("|", new $S([[16, 24], [16, 25], [23, 24], [23, 25]]), T(26, 36)), flare(36, 51, u, (h + 3))), "#f0d040");
      for (const $187 of $b.list(px)) {
        const $188 = $u($187);
        x = $188[0];
        y = $188[1];
        if (((y >= 29) && ($mod(y, 5) === 4) && ($modn((x + (Math.floor(y / 5) * 3)), 6) === 0))) {
          for (const $189 of DIRS) {
            const $190 = $u($189);
            dx = $190[0];
            dy = $190[1];
            if ($in([$add(x, dx), $add(y, dy)], px)) {
              $set(px, [$add(x, dx), $add(y, dy)], "#fcfaf0");
            }
          }
          $set(px, [x, y], "#e08020");
        }
      }
      $n.append(out, ["top", px]);
    } else if ((wear === "little black dress")) {
      px = $d([]);
      _fill(px, $bits("|", $bits("|", new $S([[16, 24], [16, 25], [23, 25], [23, 24]]), T(26, 38)), flare(38, 47, h, (h + 2))), "#1a1a22");
      for (let $191 = 28, $191e = 46; $191 < $191e; $191 += 3) {
        y = $191;
        $set(px, [16, y], "#4a4a5a");
      }
      $n.append(out, ["top", px]);
    } else if ((wear === "evening gown")) {
      px = $d([]);
      _fill(px, $bits("|", T(27, 38), flare(38, 62, h, (h + 5))), "#2a3a8a");
      for (const $192 of $b.list(px)) {
        const $193 = $u($192);
        x = $193[0];
        y = $193[1];
        if (($mod($add($mul(x, 7), $mul(y, 3)), 23) === 0)) {
          $set(px, [x, y], "#a0b0f0");
        }
      }
      $n.append(out, ["gown", px]);
    } else if ((wear === "silk robe")) {
      px = $d([]);
      _fill(px, $bits("|", $bits("|", T(23, 44), A(24, 42, 1)), flare(39, 52, h, (h + 2))), "#c03a5a");
      for (let $194 = 23, $194e = 31; $194 < $194e; $194 += 1) {
        y = $194;
        k = Math.floor((31 - y) / 2);
        for (let $195 = (20 - k), $195e = (20 + k); $195 < $195e; $195 += 1) {
          x = $195;
          $n.pop(px, [x, y], null);
        }
      }
      for (let $196 = ((20 - w) - 1), $196e = ((20 + w) + 1); $196 < $196e; $196 += 1) {
        x = $196;
        if ($in([x, 35], px)) {
          $set(px, [x, 35], shade("#c03a5a", 0.72));
        }
      }
      for (const $197 of [[22, 36], [22, 37], [23, 38]]) {
        q = $197;
        $set(px, q, shade("#c03a5a", 0.72));
      }
      for (let $198 = 31, $198e = 52; $198 < $198e; $198 += 1) {
        y = $198;
        $set(px, [(20 + Math.floor((y - 31) / 4)), y], shade("#c03a5a", 0.85));
      }
      $n.append(out, ["top", px]);
    } else if ((wear === "French maid uniform")) {
      px = $d([]);
      _fill(px, $bits("|", $bits("|", T(24, 38), A(24, 27, 1)), flare(38, 48, h, (h + 4))), "#1a1a22");
      apron = $bits("|", $bits("|", $bits("|", (($199) => {
        const $r = new $S();
        let x, y;
        for (const $200 of $199) {
          const $201 = $u($200);
          x = $201[0];
          y = $201[1];
          if (!(((16 <= x) && (x < 24)))) continue;
          $r.add([x, y]);
        }
        return $r;
      })(T(29, 38)), flare(38, 46, 4, 6)), (($202) => {
        const $r = new $S();
        let y;
        for (const $203 of $202) {
          y = $203;
          $r.add([16, y]);
        }
        return $r;
      })([26, 27, 28])), (($204) => {
        const $r = new $S();
        let y;
        for (const $205 of $204) {
          y = $205;
          $r.add([23, y]);
        }
        return $r;
      })([26, 27, 28]));
      _fill(px, apron, "#f4f4f4");
      for (let $206 = 17, $206e = 23; $206 < $206e; $206 += 1) {
        x = $206;
        $set(px, [x, 24], "#f4f4f4");
      }
      for (const $207 of $b.list(px)) {
        const $208 = $u($207);
        x = $208[0];
        y = $208[1];
        if (((y === 48) && $T($mod(x, 2)))) {
          $set(px, [x, y], "#f4f4f4");
        }
      }
      $n.append(out, ["top", px]);
      $n.append(out, ["cap", (() => {
        const $r = new $D();
        let x, y;
        for (let $210 = 14, $210e = 26; $210 < $210e; $210 += 1) {
          x = $210;
          for (const $211 of [3, 4]) {
            y = $211;
            $r.set([x, y], (($modn(x, 2) || (y === 4)) ? "#f4f4f4" : "#d8d8e0"));
          }
        }
        return $r;
      })()]);
    } else {
      px = $d([]);
      if ((tb === "jeans" || tb === "crop top")) {
        _fill(px, $bits("|", T(37, 44), legs(45, 58)), "#3a5a9a");
        for (let $212 = 45, $212e = 59; $212 < $212e; $212 += 1) {
          y = $212;
          {
            const $213 = shade("#3a5a9a", 0.85);
            $set(px, [16, y], $213);
            $set(px, [23, y], $213);
          }
        }
        $set(px, [19, 38], "#e0c060");
      } else if ((tb === "workout gear")) {
        _fill(px, $bits("|", T(38, 44), legs(45, 57)), "#2a2a3a");
        for (let $214 = 39, $214e = 58; $214 < $214e; $214 += 1) {
          y = $214;
          k = fig.half(y);
          $set(px, [((y < 45) ? (20 - k) : 15), y], "#e04a8a");
          $set(px, [((y < 45) ? (19 + k) : 24), y], "#e04a8a");
        }
      } else if ((tb === "plaid skirt")) {
        _fill(px, flare(36, 48, u, (h + 3)), "#b03a3a");
        for (const $215 of $b.list(px)) {
          const $216 = $u($215);
          x = $216[0];
          y = $216[1];
          if ((($mod(x, 4) === 0) || ($mod(y, 4) === 0))) {
            $set(px, [x, y], "#5a1a20");
          } else if ((($mod(x, 4) === 2) || ($mod(y, 4) === 2))) {
            $set(px, [x, y], "#e8c8b0");
          }
        }
      } else if ((tb === "cheerleader uniform")) {
        _fill(px, flare(37, 45, u, (h + 4)), "#e0402a");
        for (const $217 of $b.list(px)) {
          const $218 = $u($217);
          x = $218[0];
          y = $218[1];
          if ((($mod(x, 4) === 1) || (y === 45))) {
            $set(px, [x, y], "#f4f4f4");
          }
        }
      } else if ((tb === "sailor uniform")) {
        _fill(px, flare(36, 47, u, (h + 3)), "#2a3a7a");
        for (const $219 of $b.list(px)) {
          const $220 = $u($219);
          x = $220[0];
          y = $220[1];
          if (($mod(x, 3) === 0)) {
            $set(px, [x, y], shade("#2a3a7a", 0.72));
          }
        }
      } else if ((tb === "skater skirt")) {
        _fill(px, flare(36, 44, u, (h + 5)), "#2a2a30");
        for (const $221 of $b.list(px)) {
          const $222 = $u($221);
          x = $222[0];
          y = $222[1];
          if ((($mod(x, 4) === 0) && (y > 38))) {
            $set(px, [x, y], mix("#2a2a30", "#ffffff", 0.18));
          }
        }
      } else if ((tb === "microskirt")) {
        _fill(px, flare(37, 41, u, (h + 1)), "#e0407a");
      } else if ((tb === "daisy dukes")) {
        denim = "#3e64a8";
        wide = (() => {
          const $r = new $S();
          let y, x;
          for (let $224 = 45, $224e = 49; $224 < $224e; $224 += 1) {
            y = $224;
            for (const $225 of [14, 25]) {
              x = $225;
              $r.add([x, y]);
            }
          }
          return $r;
        })();
        for (const $226 of $bits("|", $bits("|", T(37, 44), legs(45, 47)), (($227) => {
          const $r = new $S();
          let q;
          for (const $228 of $227) {
            q = $228;
            if (!(($get(q, 1) < 48))) continue;
            $r.add(q);
          }
          return $r;
        })(wide))) {
          const $229 = $u($226);
          x = $229[0];
          y = $229[1];
          $set(px, [x, y], (($mod($add(x, y), 3) === 0) ? shade(denim, 0.88) : denim));
        }
        for (const $230 of $bits("|", legs(48, 48), (($231) => {
          const $r = new $S();
          let q;
          for (const $232 of $231) {
            q = $232;
            if (!(($get(q, 1) === 48))) continue;
            $r.add(q);
          }
          return $r;
        })(wide))) {
          const $233 = $u($230);
          x = $233[0];
          y = $233[1];
          if ($modn(($mul(x, 5) + 1), 3)) {
            $set(px, [x, y], "#c8d6ee");
          }
        }
        for (let $234 = (20 - h), $234e = (20 + h); $234 < $234e; $234 += 1) {
          x = $234;
          if ($in([x, 37], px)) {
            $set(px, [x, 37], shade(denim, 0.7));
          }
        }
        for (let $235 = 39, $235e = 44; $235 < $235e; $235 += 1) {
          y = $235;
          $set(px, [19, y], shade(denim, 0.7));
        }
        for (const $236 of mirror(new $S([[16, 38], [16, 39], [17, 40]]))) {
          q = $236;
          $set(px, q, "#9ab4e0");
        }
        $set(px, [19, 37], "#e0c060");
        for (const $237 of mirror(new $S([[15, 49], [16, 49]]))) {
          q = $237;
          $set(px, q, "#f4f4f4");
        }
      } else if ((tb === "pioneer skirt")) {
        _fill(px, flare(36, 60, u, (h + 4)), "#c89a6a");
        for (const $238 of $b.list(px)) {
          const $239 = $u($238);
          x = $239[0];
          y = $239[1];
          if ((($mod(x, 3) === 0) && ($mod(y, 3) === 0))) {
            $set(px, [x, y], "#a05a3a");
          } else if ((($mod(x, 3) === 2) && ($mod(y, 3) === 1))) {
            $set(px, [x, y], "#f0e0c0");
          }
        }
      }
      $n.append(out, ["bottom", ($T(px) ? px : knickers("#ececf0"))]);
      px = $d([]);
      if ((ta === "jeans" || ta === "logo T-shirt")) {
        _fill(px, $bits("|", T(24, 38), A(24, 28)), "#f4f4f4");
        if ((ta === "jeans")) {
          for (let $240 = 15, $240e = 25; $240 < $240e; $240 += 1) {
            x = $240;
            if ($T($mod(x, 2))) {
              $set(px, [x, 29], "#3a5a9a");
            }
          }
        } else {
          for (const $241 of [[19, 28], [20, 28], [18, 29], [21, 29], [19, 30], [20, 30]]) {
            q = $241;
            $set(px, q, "#f0d040");
          }
          {
            const $242 = "#e08020";
            $set(px, [19, 29], $242);
            $set(px, [20, 29], $242);
          }
          {
            const $243 = "#40a060";
            $set(px, [19, 31], $243);
            $set(px, [20, 32], $243);
          }
        }
      } else if ((ta === "workout gear")) {
        _fill(px, $bits("|", T(25, 37), new $S([[16, 24], [23, 24]])), "#e04a8a");
      } else if ((ta === "crop top")) {
        _fill(px, $bits("|", T(24, 31), A(24, 26)), "#f0a0c0");
      } else if ((ta === "plaid skirt")) {
        _fill(px, $bits("|", T(24, 37), A(24, 43)), "#f4f4f4");
        for (const $244 of [[17, 24], [18, 25], [22, 24], [21, 25]]) {
          q = $244;
          $set(px, q, "#c8c8d0");
        }
        for (const $245 of [28, 32, 36]) {
          y = $245;
          $set(px, [19, y], "#c8c8d0");
        }
      } else if ((ta === "cheerleader uniform")) {
        _fill(px, T(24, 36), "#e0402a");
        for (const $246 of $b.list(px)) {
          const $247 = $u($246);
          x = $247[0];
          y = $247[1];
          if ((y === 28 || y === 29)) {
            $set(px, [x, y], "#f4f4f4");
          }
        }
      } else if ((ta === "sailor uniform")) {
        _fill(px, $bits("|", T(24, 37), A(24, 28)), "#f4f4f4");
        for (const $248 of $b.list(px)) {
          const $249 = $u($248);
          x = $249[0];
          y = $249[1];
          if (((y === 24 || y === 26) || ((y === 28) && ((x < ((20 - s) + 1)) || (x > ((19 + s) - 1)))))) {
            $set(px, [x, y], "#2a3a7a");
          } else if ((y === 25)) {
            $set(px, [x, y], (((17 <= x) && (x < 23)) ? "#f4f4f4" : "#2a3a7a"));
          }
        }
        for (const $250 of [[18, 27], [21, 27], [19, 28], [20, 28]]) {
          q = $250;
          $set(px, q, "#2a3a7a");
        }
        for (const $251 of [[17, 29], [18, 29], [21, 29], [22, 29], [18, 30], [21, 30]]) {
          q = $251;
          $set(px, q, "#e03030");
        }
        {
          const $252 = "#b02020";
          $set(px, [19, 29], $252);
          $set(px, [20, 29], $252);
        }
      } else if ((ta === "knit sweater")) {
        _fill(px, $bits("|", $bits("|", T(23, 39), A(24, 44)), (($253) => {
          const $r = new $S();
          let y, x;
          for (const $254 of $253) {
            y = $254;
            for (let $255 = 18, $255e = 22; $255 < $255e; $255 += 1) {
              x = $255;
              $r.add([x, y]);
            }
          }
          return $r;
        })([21, 22])), "#c8a8d8");
        for (const $256 of $b.list(px)) {
          const $257 = $u($256);
          x = $257[0];
          y = $257[1];
          if ($T($mod($add(x, y), 2))) {
            $set(px, [x, y], shade("#c8a8d8", 0.9));
          }
        }
      }
      $n.append(out, ["top", ($T(px) ? px : (($258) => {
        const $r = new $D();
        let q;
        for (const $259 of $258) {
          q = $259;
          $r.set(q, "#ececf0");
        }
        return $r;
      })($bits("|", T(25, 37), new $S([[16, 24], [23, 24]]))))]);
      if ((ta === "cheerleader uniform")) {
        pp = $d([]);
        for (const $260 of mirror(ellipse(10, 45, 3.5, 3))) {
          const $261 = $u($260);
          x = $261[0];
          y = $261[1];
          $set(pp, [x, y], ($T($mod($add($mul(x, 2), y), 3)) ? "#f0d040" : "#fff0a0"));
        }
        $n.append(out, ["pompoms", pp]);
      }
    }
    if ((!$T(wear) || $in(wear, BAREFOOT))) {
      shoes = $d([]);
    } else {
      feet = (($262) => {
        const $r = new $S();
        let y, x;
        for (const $263 of $262) {
          y = $263;
          for (const $264 of $add($b.list($b.range(14, 19)), $b.list($b.range(21, 26)))) {
            x = $264;
            if (!(!(((y === 60) && (x === 14 || x === 25))))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })([60, 61, 62]);
      if ($in(tb, SNEAKER_BOTTOMS)) {
        shoes = (($265) => {
          const $r = new $D();
          let x, y;
          for (const $266 of $265) {
            const $267 = $u($266);
            x = $267[0];
            y = $267[1];
            $r.set([x, y], ((y === 62) ? "#b0b0b8" : "#f4f4f4"));
          }
          return $r;
        })(feet);
        {
          const $268 = "#c0c0c8";
          $set(shoes, [16, 60], $268);
          $set(shoes, [23, 60], $268);
        }
      } else {
        shoes = (($269) => {
          const $r = new $D();
          let x, y;
          for (const $270 of $269) {
            const $271 = $u($270);
            x = $271[0];
            y = $271[1];
            $r.set([x, y], ((y === 62) ? "#4a3a44" : "#2a2228"));
          }
          return $r;
        })(feet);
      }
    }
    return [out, shoes];
  };
  $M.her_clothes = her_clothes;
  her_doll = $f((d, bg = null) => {
    let des, layers, clothes, shoes, cap_, pom, gown, order, out;
    des = $get(d, "design");
    layers = her_body_layers(des);
    {
      const $272 = her_clothes(des, d.get("wearing"));
      const $273 = $u($272);
      clothes = $273[0];
      shoes = $273[1];
    }
    cap_ = (($274) => {
      const $r = [];
      let x;
      for (const $275 of $274) {
        x = $275;
        if (!(($get(x, 0) === "cap"))) continue;
        $r.push(x);
      }
      return $r;
    })(clothes);
    pom = (($276) => {
      const $r = [];
      let x;
      for (const $277 of $276) {
        x = $277;
        if (!(($get(x, 0) === "pompoms"))) continue;
        $r.push(x);
      }
      return $r;
    })(clothes);
    clothes = (($278) => {
      const $r = [];
      let x;
      for (const $279 of $278) {
        x = $279;
        if (!(!$in($get(x, 0), ["cap", "pompoms"]))) continue;
        $r.push(x);
      }
      return $r;
    })(clothes);
    gown = (($280) => {
      const $r = [];
      let x;
      for (const $281 of $280) {
        x = $281;
        if (!(($get(x, 0) === "gown"))) continue;
        $r.push(x);
      }
      return $r;
    })(clothes);
    clothes = (($282) => {
      const $r = [];
      let x;
      for (const $283 of $282) {
        x = $283;
        if (!(($get(x, 0) !== "gown"))) continue;
        $r.push(x);
      }
      return $r;
    })(clothes);
    order = $add($add($add($add($add($add([$get(layers, 0), $get(layers, 1), ["shoes", shoes]], gown), clothes), [$get(layers, 2), $get(layers, 3)]), cap_), [["ears", her_ears(des)]]), pom);
    out = composite(order, DH, ["face", "skin", "hairfront", "hairback"], DTOP);
    return ($T(bg) ? on_background(out, bg) : out);
  }, ["d", "bg"]);
  $M.her_doll = her_doll;
  ART = $d(["goose", [$d(["b", "#2a2a2a", "w", "#f0f0f0", "g", "#8a7a6a", "o", "#e0a020"]), ["................", "................", "...bb...........", "..bwbb..........", "..bbboo.........", "...bb...........", "...bb...........", "...bbgggggg.....", "...gggggggggg...", "...gwwwggggggg..", "....wwwwgggggg..", ".....wwwwggg....", ".......oo.oo....", "................", "................", "................"]], "dog", [$d(["b", "#5a3a1a", "B", "#3a2410", "w", "#f0e8d8", "e", "#141414"]), ["................", "................", "................", "................", "..bb............", ".bbbb...........", "bebbbbw.........", ".bbbbbbbbbbbbb..", "...bbbbbbbbbbbbb", "...bbbbBbbbbbb.b", "...bbbbbbbbbb...", "...bb.bb..bb.bb.", "...bb.bb..bb.bb.", "................", "................", "................"]], "sentry", [$d(["s", "#e0e4ec", "S", "#7a8090", "r", "#ff3030", "y", "#f0d040"]), ["................", "................", "..ss........ss..", ".ssss......ssss.", "..ss........ss..", "...s........s...", "....ssssssss....", "...sSSSSSSSSs...", "...sSyyrrryys...", "...sSSSSSSSSs...", "....ssssssss....", ".....s....s.....", "................", "................", "................", "................"]], "paragon", [$d(["c", "#d8dce8", "C", "#8a90a0", "b", "#1a1c24", "r", "#f02040"]), [".....cccccc.....", "....cCCCCCCc....", "....cbbbbbbc....", "....cbrrrrbc....", "....cbbbbbbc....", ".....cccccc.....", "...CCCcccCCCC...", "..cccccccccccc..", ".ccCccccccccCcc.", ".cc.cccccccc.cc.", ".cc.cccbbccc.cc.", ".CC.cccccccc.CC.", "....ccc..ccc....", "....ccc..ccc....", "....CCC..CCC....", "...CCCC..CCCC..."]], "boxed", [$d(["b", "#d8dce4", "B", "#9aa0ac", "y", "#f0d040", "g", "#3a8a3a"]), ["................", "................", "..bbbbbbbbbbbb..", "..bBBBBBBBBBBb..", "..bbbbbbbbbbbb..", "..bbbbyybbbbbb..", "..bbbyyyybbbbb..", "..bbbbyybbbbbb..", "..bbbbbgbbbbbb..", "..bbbbbgbbbbbb..", "..bbbbbbbbbbbb..", "..bbbbbbbbbbbb..", "..bBBBBBBBBBBb..", "..bbbbbbbbbbbb..", "................", "................"]], "oldbot", [$d(["k", "#c8c0b8", "h", "#5a5a5a", "e", "#3a3a3a", "c", "#7a6a5a"]), ["................", "................", "................", "................", "................", ".....hhhhhh.....", "....hkkkkkkh....", "....hkekkekh....", "....hkkkkkkh....", "..kkccccccccc...", "..kcccccccccck..", "..cccccccccccck.", "..kkkkk..kkkkk..", "................", "................", "................"]], "coins", [$d(["y", "#e8c020", "Y", "#a88010"]), ["................", "................", "................", "................", "................", "................", "................", "......yyy.......", ".....yYyyy......", "......yyy.yyy...", "....yyy..yYyyy..", "...yYyyy..yyy...", "....yyy.........", "................", "................", "................"]], "badge", [$d(["w", "#f0f0f4", "b", "#e04a2a", "y", "#f0d040"]), ["................", "................", "................", "................", "................", "....wwwwwwww....", "....wbbbbbbw....", "....wbyybbbw....", "....wbyybbbw....", "....wwwwwwww....", "................", "................", "................", "................", "................", "................"]], "chest", [$d(["b", "#5a5a64", "B", "#3a3a44", "y", "#e0b020"]), ["................", "................", "................", "................", "................", "...bbbbbbbbbb...", "..bBBBBBBBBBBb..", "..byyyyyyyyyyb..", "..bbbbbyybbbbb..", "..bBBBByyBBBBb..", "..bbbbbbbbbbbb..", "..bBBBBBBBBBBb..", "..byyyyyyyyyyb..", "................", "................", "................"]], "zzz", [$d(["w", "#e0e8ff"]), ["................", ".........wwww...", "...........w....", "..........w.....", ".........wwww...", "................", ".....www........", ".......w........", "......w.........", ".....www........", "................", "................", "................", "................", "................", "................"]], "hit", [$d(["r", "#f04080", "y", "#f0e040", "w", "#ffffff"]), ["................", "................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....r.y.r......", "..rrryywyyrrr...", ".....r.y.r......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................", "................"]], "heart", [$d(["r", "#f04070", "R", "#c02050", "w", "#ffc0d0"]), ["................", "................", "................", "...rrr...rrr....", "..rwwrr.rrrrr...", "..rwrrrrrrrRr...", "..rrrrrrrrrRr...", "...rrrrrrrRr....", "....rrrrrRr.....", ".....rrrRr......", "......rRr.......", ".......r........", "................", "................", "................", "................"]], "sparkle", [$d(["y", "#f8e060", "w", "#ffffff"]), ["................", "................", ".......y........", ".......y........", "......ywy.......", "..yyyywwwyyyy...", "......ywy.......", ".......y.....y..", ".......y....ywy.", "..y..........y..", ".ywy............", "..y.....y.......", "........y.......", "......yywyy.....", "........y.......", "........y......."]], "puff", [$d(["g", "#d8d8e0", "G", "#a8a8b8"]), ["................", "................", ".....ggg........", "....gGggg..gg...", "...ggggGgggggg..", "..ggGgggggGgggg.", "..gggggGggggggg.", "...ggGggggggGg..", "..gggggggGggggg.", "...gggGgggggg...", "....ggggggGg....", "......gggg......", "................", "................", "................", "................"]], "zap", [$d(["y", "#f0f060", "w", "#ffffff", "b", "#60a0ff"]), ["................", ".........y......", "........yy......", ".......yy.......", "......yyb.......", ".....yybyyyy....", "....yyyywyy.....", "........yy......", ".......yy.......", "......yy........", ".....yy.........", "....y...........", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["badge", "chest", "coins", "boxed", "oldbot"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  grass = (rng, base = "#5a9a4a") => {
    let g, _, x, y;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.12), shade(base, 0.88), "#6aaa52"], 0.4);
    for (let $284 = 0, $284e = 5; $284 < $284e; $284 += 1) {
      _ = $284;
      { const $285 = rng.randrange(16), $286 = rng.randrange(1, 16);
        x = $285;
        y = $286;
      }
      {
        const $287 = shade(base, 1.25);
        $set($get(g, y), x, $287);
        $set($get(g, (y - 1)), x, $287);
      }
    }
    return g;
  };
  $M.grass = grass;
  boarding = (rng, base = "#a8784a", seam = "#7a5028", width = 4) => {
    let g, y, x;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.07), shade(base, 0.93)], 0.3);
    for (const $288 of $b.range(0, 16, width)) {
      y = $288;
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
    for (let $289 = 0, $289e = 16; $289 < $289e; $289 += 4) {
      y = $289;
      rect(g, 0, y, 15, y, mortar);
      off = (($modn(y, 8) === 0) ? 0 : 4);
      for (let $290 = off, $290e = 16; $290 < $290e; $290 += 8) {
        x = $290;
        rect(g, x, y, x, (y + 3), mortar);
      }
    }
    return g;
  };
  $M.bricks = bricks;
  papered = (rng, base, stripe, dado = "#5a3a2a") => {
    let g, x;
    g = grid_of(base);
    for (let $291 = 0, $291e = 16; $291 < $291e; $291 += 4) {
      x = $291;
      rect(g, x, 0, x, 10, stripe);
    }
    rect(g, 0, 11, 15, 15, dado);
    rect(g, 0, 11, 15, 11, shade(dado, 1.4));
    speckle(g, rng, [shade(base, 0.96)], 0.05);
    return g;
  };
  $M.papered = papered;
  concrete = (rng, base = "#a8a49c") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.06), shade(base, 0.92)], 0.35);
    return g;
  };
  $M.concrete = concrete;
  FURNITURE = ["bed", "table", "counter", "desk", "shelf", "stove", "terminal", "locker", "booth", "bench", "slot", "cards", "workbench", "crate", "crate_open", "sofa", "window", "sink", "plant", "server", "safe", "tv", "pod", "rack", "mirror", "weights", "treadmill", "bar", "fridge", "piano", "box"];
  $M.FURNITURE = FURNITURE;
  draw_terrain = (name, frame = 0) => {
    let rng, g, x, y, _, sid, plate, rim, pic, row, cols, by, wood, k, i, c, ch, bx;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "road")) {
      return concrete(rng, "#4a4a50");
    }
    if ((name === "crossing")) {
      g = concrete(rng, "#4a4a50");
      for (let $292 = 0, $292e = 16; $292 < $292e; $292 += 4) {
        x = $292;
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
      for (let $293 = 0, $293e = 16; $293 < $293e; $293 += 8) {
        y = $293;
        rect(g, 0, y, 15, y, "#b8ac98");
      }
      for (let $294 = 0, $294e = 16; $294 < $294e; $294 += 8) {
        x = $294;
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
      for (let $295 = 0, $295e = 7; $295 < $295e; $295 += 1) {
        _ = $295;
        { const $296 = rng.randrange(1, 15), $297 = rng.randrange(1, 15);
          x = $296;
          y = $297;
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
    if ((name === "lot")) {
      g = grid_of("#7a7a7a");
      speckle(g, rng, ["#6a6a6a", "#8a8a8a", "#5a5a5a"], 0.5);
      for (const $298 of [3, 11]) {
        y = $298;
        rect(g, 0, y, 3, y, "#e8e8e0");
      }
      return g;
    }
    if ((name === "lamp")) {
      g = draw_terrain("sidewalk");
      rect(g, 7, 4, 8, 15, "#3a3a3a");
      rect(g, 4, 1, 11, 4, ($T(frame) ? "#f8e8a0" : "#f0d070"));
      return g;
    }
    if ((name === "brick")) {
      return bricks(rng, "#a85a42", "#6a3a2a");
    }
    if ((name === "stucco")) {
      g = grid_of("#f0e0c8");
      speckle(g, rng, ["#e4d4bc", "#f8ecd8"], 0.3);
      rect(g, 0, 14, 15, 15, "#c8a87a");
      return g;
    }
    if ((name === "steel")) {
      g = grid_of("#8a9098");
      for (let $299 = 0, $299e = 16; $299 < $299e; $299 += 3) {
        x = $299;
        rect(g, x, 0, x, 15, "#6a7078");
      }
      return g;
    }
    if ((name === "glass")) {
      g = grid_of("#4a7aa0");
      for (let $300 = 0, $300e = 16; $300 < $300e; $300 += 8) {
        x = $300;
        rect(g, x, 0, x, 15, "#d0d8e0");
      }
      for (let $301 = 0, $301e = 16; $301 < $301e; $301 += 8) {
        y = $301;
        rect(g, 0, y, 15, y, "#d0d8e0");
      }
      rect(g, 2, 2, 4, 3, ($T(frame) ? "#9ac0e0" : "#7aa0c0"));
      return g;
    }
    if ((name === "fence")) {
      g = grass(rng);
      for (let $302 = 0, $302e = 16; $302 < $302e; $302 += 1) {
        y = $302;
        for (let $303 = 0, $303e = 16; $303 < $303e; $303 += 1) {
          x = $303;
          if ((($mod($add(x, y), 4) === 0) || ($mod($sub(x, y), 4) === 0))) {
            $set($get(g, y), x, "#9a9aa0");
          }
        }
      }
      return g;
    }
    if ((name === "gate")) {
      g = draw_terrain("lot");
      for (let $304 = 0, $304e = 16; $304 < $304e; $304 += 1) {
        y = $304;
        for (let $305 = 0, $305e = 16; $305 < $305e; $305 += 1) {
          x = $305;
          if (((($mod($add(x, y), 4) === 0) || ($mod($sub(x, y), 4) === 0)) && ((2 < x) && (x < 13)))) {
            $set($get(g, y), x, "#c0c0c8");
          }
        }
      }
      return g;
    }
    if ((name === "fountain")) {
      g = concrete(rng, "#d8ccb8");
      disc(g, 7.5, 7.5, 7, "#c0b8a8");
      disc(g, 7.5, 7.5, 5.5, "#4a8ac0");
      for (let $306 = 0, $306e = 16; $306 < $306e; $306 += 1) {
        y = $306;
        for (let $307 = 0, $307e = 16; $307 < $307e; $307 += 1) {
          x = $307;
          if ((($get($get(g, y), x) === "#4a8ac0") && ($mod($add($add(x, $mul(y, 2)), frame), 5) === 0))) {
            $set($get(g, y), x, "#a0d0f0");
          }
        }
      }
      rect(g, 7, 5, 8, 9, ($T(frame) ? "#f0f8ff" : "#d0e8f8"));
      return g;
    }
    if ((name === "pool")) {
      g = grid_of("#3a8ac8");
      for (let $308 = 0, $308e = 16; $308 < $308e; $308 += 1) {
        y = $308;
        for (let $309 = 0, $309e = 16; $309 < $309e; $309 += 1) {
          x = $309;
          if (($mod($add($add(x, $mul(y, 2)), frame), 7) === 0)) {
            $set($get(g, y), x, "#8ac8f0");
          }
        }
      }
      return g;
    }
    if ((name === "sign")) {
      g = grid_of("#1a1a24");
      rect(g, 1, 4, 14, 11, ($T(frame) ? "#f0d040" : "#d0b020"));
      rect(g, 3, 6, 12, 9, "#fff8d0");
      return g;
    }
    if ((name === "billboard")) {
      g = grid_of("#2a2a34");
      rect(g, 0, 2, 15, 12, "#3a8a3a");
      disc(g, 7.5, 7, 3.5, ($T(frame) ? "#f0d040" : "#e0c030"));
      disc(g, 7.5, 7, 1.5, "#e08a20");
      rect(g, 7, 13, 8, 15, "#5a5a5a");
      return g;
    }
    if ($n.startswith(name, "sign_")) {
      sid = $slice(name, 5);
      g = draw_terrain($get($get(SITES, sid), 3));
      {
        const $310 = $get(SITE_SIGNS, sid);
        const $311 = $u($310);
        plate = $311[0];
        rim = $311[1];
        _ = $311[2];
        pic = $311[3];
      }
      rect(g, 2, 2, 13, 13, rim);
      rect(g, 3, 3, 12, 12, plate);
      for (const $312 of [[2, 2], [13, 2], [2, 13], [13, 13]]) {
        const $313 = $u($312);
        x = $313[0];
        y = $313[1];
        $set($get(g, y), x, shade(rim, 0.7));
      }
      { let $314n = 0; for (const $314 of pic) {
        y = $314n++;
        row = $314;
        { let $315n = 0; for (const $315 of row) {
          x = $315n++;
          ch = $315;
          if ((ch !== ".")) {
            $set($get(g, (3 + y)), (3 + x), $get(SIGN_INK, ch));
          }
        } }
      } }
      rect(g, 2, 14, 13, 14, shade(rim, 0.5));
      return g;
    }
    if ((name === "door")) {
      g = draw_terrain("stucco");
      rect(g, 3, 1, 12, 15, "#5a3a1a");
      rect(g, 4, 2, 11, 7, "#7a4a22");
      rect(g, 10, 9, 10, 9, "#e0c040");
      return g;
    }
    if ((name === "floor")) {
      return boarding(rng);
    }
    if ((name === "boards")) {
      return boarding(rng, "#8a6a42", "#5a4228", 5);
    }
    if ((name === "tiles")) {
      g = grid_of("#eceae4");
      for (let $316 = 0, $316e = 16; $316 < $316e; $316 += 1) {
        y = $316;
        for (let $317 = 0, $317e = 16; $317 < $317e; $317 += 1) {
          x = $317;
          if ((($mod(x, 8) === 0) || ($mod(y, 8) === 0))) {
            $set($get(g, y), x, "#c8c4bc");
          }
        }
      }
      return g;
    }
    if ((name === "carpet")) {
      g = grid_of("#5a3a6a");
      speckle(g, rng, ["#6a4a7a", "#4a2a5a"], 0.3);
      return g;
    }
    if ((name === "rug")) {
      g = grid_of("#b04a3a");
      rect(g, 1, 1, 14, 14, "#d0a040");
      rect(g, 3, 3, 12, 12, "#b04a3a");
      rect(g, 6, 6, 9, 9, "#f0e0b0");
      return g;
    }
    if ((name === "mat")) {
      g = grid_of("#2a2a34");
      speckle(g, rng, ["#34343e"], 0.3);
      rect(g, 0, 0, 15, 0, "#e04a2a");
      rect(g, 0, 15, 15, 15, "#e04a2a");
      return g;
    }
    if ((name === "dance")) {
      g = grid_of("#1a1a24");
      cols = ["#f040a0", "#40a0f0", "#f0d040", "#40f0a0"];
      for (let $318 = 0, $318e = 2; $318 < $318e; $318 += 1) {
        by = $318;
        for (let $319 = 0, $319e = 2; $319 < $319e; $319 += 1) {
          bx = $319;
          c = $get(cols, $modn(((bx + (by * 2)) + frame), 4));
          rect(g, ((bx * 8) + 1), ((by * 8) + 1), ((bx * 8) + 6), ((by * 8) + 6), c);
        }
      }
      return g;
    }
    if ((name === "wall")) {
      return papered(rng, "#e8dcc8", "#d8c8b0", "#7a5a3a");
    }
    if ((name === "exit")) {
      g = boarding(rng);
      rect(g, 4, 6, 11, 15, "#3a2a1a");
      rect(g, 5, 6, 10, 6, "#f0e0a0");
      return g;
    }
    if ($in(name, FURNITURE)) {
      g = boarding(rng);
      wood = "#6a3a1a";
      if ((name === "bed")) {
        rect(g, 1, 1, 14, 14, wood);
        rect(g, 2, 2, 13, 5, "#f4f4f4");
        rect(g, 2, 6, 13, 13, "#c05a7a");
      } else if ((name === "table")) {
        rect(g, 1, 3, 14, 11, "#8a5a2a");
        rect(g, 2, 12, 3, 15, wood);
        rect(g, 12, 12, 13, 15, wood);
        rect(g, 5, 5, 10, 8, "#f4f4f4");
      } else if ((name === "counter")) {
        rect(g, 0, 2, 15, 13, "#9a7a5a");
        rect(g, 0, 2, 15, 4, "#e8e0d0");
      } else if ((name === "desk")) {
        rect(g, 1, 3, 14, 12, "#5a2a12");
        rect(g, 3, 5, 7, 8, "#f4f0e0");
      } else if ((name === "shelf")) {
        rect(g, 0, 0, 15, 15, wood);
        for (const $320 of [1, 6, 11]) {
          y = $320;
          for (let $321 = 1, $321e = 15; $321 < $321e; $321 += 1) {
            x = $321;
            if ((rng.random() < 0.8)) {
              rect(g, x, y, x, (y + 3), rng.choice(["#a02a2a", "#2a5a8a", "#3a7a3a", "#c0a030", "#8a8a8a", "#e0d8c0"]));
            }
          }
        }
      } else if ((name === "stove")) {
        rect(g, 1, 1, 14, 14, "#e8e8ec");
        for (const $322 of [4, 10]) {
          x = $322;
          disc(g, x, 4, 1.5, ($T(frame) ? "#e04010" : "#5a5a5a"));
        }
        rect(g, 3, 8, 12, 13, "#3a3a40");
      } else if ((name === "terminal" || name === "server")) {
        rect(g, 1, 1, 14, 14, "#2a2c34");
        rect(g, 3, 3, 12, 8, "#0a2a3a");
        for (const $323 of [4, 6]) {
          y = $323;
          rect(g, 4, y, rng.randrange(6, 11), y, ((name === "terminal") ? "#40e0f0" : "#40f080"));
        }
        if ((name === "server")) {
          for (let $324 = 10, $324e = 14; $324 < $324e; $324 += 2) {
            y = $324;
            for (let $325 = 3, $325e = 13; $325 < $325e; $325 += 3) {
              x = $325;
              $set($get(g, y), x, ($T($mod($add($add(x, y), frame), 3)) ? "#f04040" : "#40f040"));
            }
          }
        }
      } else if ((name === "locker")) {
        rect(g, 2, 0, 13, 15, "#5a6a7a");
        rect(g, 7, 0, 8, 15, "#3a4a5a");
      } else if ((name === "booth")) {
        rect(g, 0, 2, 15, 13, "#7a2a3a");
        rect(g, 2, 5, 13, 10, "#f0e8d8");
      } else if ((name === "bench")) {
        rect(g, 1, 6, 14, 9, "#8a5a2a");
        rect(g, 2, 10, 3, 13, "#3a3a3a");
        rect(g, 12, 10, 13, 13, "#3a3a3a");
      } else if ((name === "slot")) {
        rect(g, 3, 1, 12, 15, "#c0a030");
        rect(g, 4, 3, 11, 7, "#1a1a1a");
        for (const $326 of [5, 7, 9]) {
          x = $326;
          $set($get(g, 5), x, rng.choice(["#f02020", "#f0f020", "#20f020"]));
        }
        rect(g, 13, 3, 13, 7, "#c02020");
      } else if ((name === "cards")) {
        rect(g, 0, 2, 15, 13, "#1a6a3a");
        rect(g, 4, 6, 6, 9, "#f4f4f4");
        rect(g, 9, 6, 11, 9, "#f4f4f4");
      } else if ((name === "workbench")) {
        rect(g, 0, 3, 15, 12, "#7a6a5a");
        rect(g, 2, 5, 5, 7, "#c0c0c8");
        rect(g, 8, 6, 12, 7, "#d0a020");
      } else if ((name === "crate" || name === "crate_open")) {
        rect(g, 1, 3, 14, 14, "#8a6a4a");
        rect(g, 1, 8, 14, 8, "#5a3a1a");
        if ((name === "crate_open")) {
          rect(g, 3, 5, 12, 12, "#2a1a10");
        }
      } else if ((name === "sofa")) {
        rect(g, 1, 2, 14, 7, "#8a4a5a");
        rect(g, 0, 5, 2, 14, "#7a3a4a");
        rect(g, 13, 5, 15, 14, "#7a3a4a");
        rect(g, 3, 7, 7, 12, "#b06a7a");
        rect(g, 8, 7, 12, 12, "#b06a7a");
        rect(g, 7, 7, 7, 12, "#8a4a5a");
        rect(g, 1, 13, 14, 14, "#5a2a3a");
      } else if ((name === "window")) {
        g = papered(rng, "#e8dcc8", "#d8c8b0", "#7a5a3a");
        rect(g, 2, 1, 13, 10, "#f0f0f0");
        rect(g, 3, 2, 12, 9, ($T(frame) ? "#a0d0f0" : "#90c0e8"));
      } else if ((name === "sink")) {
        rect(g, 1, 3, 14, 13, "#d8dce4");
        rect(g, 3, 5, 12, 11, "#8ab0d0");
      } else if ((name === "plant")) {
        rect(g, 5, 10, 10, 14, "#a05a2a");
        disc(g, 7.5, 6, 4.5, "#3a8a3a");
        {
          const $327 = "#f0d040";
          $set($get(g, 4), 6, $327);
          $set($get(g, 6), 9, $327);
        }
      } else if ((name === "safe")) {
        rect(g, 2, 2, 13, 14, "#3a3a44");
        disc(g, 7.5, 8, 2.5, "#c0c0c8");
      } else if ((name === "tv")) {
        rect(g, 0, 2, 15, 12, "#1a1a1a");
        rect(g, 1, 3, 14, 10, ($T(frame) ? "#6a8ab0" : "#5a7aa0"));
      } else if ((name === "pod")) {
        rect(g, 3, 0, 12, 15, "#f0f0f4");
        rect(g, 4, 1, 11, 14, ($T(frame) ? "#f8e890" : "#f0e080"));
        rect(g, 6, 3, 9, 12, "#f0c8a0");
      } else if ((name === "rack")) {
        rect(g, 1, 2, 14, 2, "#8a8a94");
        for (let $328 = 2, $328e = 14; $328 < $328e; $328 += 3) {
          x = $328;
          rect(g, x, 3, (x + 1), 13, rng.choice(["#f06a8a", "#3a6ae0", "#f0d040", "#1a1a22", "#c03a5a", "#f4f4f4"]));
        }
      } else if ((name === "mirror")) {
        g = papered(rng, "#e8dcc8", "#d8c8b0", "#7a5a3a");
        rect(g, 3, 1, 12, 14, "#c0a040");
        rect(g, 4, 2, 11, 13, ($T(frame) ? "#d8e8f0" : "#c8d8e8"));
      } else if ((name === "weights")) {
        g = draw_terrain("mat");
        rect(g, 2, 7, 13, 8, "#9a9aa0");
        rect(g, 1, 4, 3, 11, "#2a2a2a");
        rect(g, 12, 4, 14, 11, "#2a2a2a");
      } else if ((name === "treadmill")) {
        g = draw_terrain("mat");
        rect(g, 2, 3, 13, 14, "#3a3a3a");
        for (let $329 = 4, $329e = 14; $329 < $329e; $329 += 2) {
          y = $329;
          rect(g, 3, y, 12, y, ($modn((Math.floor(y / 2) + frame), 2) ? "#5a5a5a" : "#4a4a4a"));
        }
        rect(g, 2, 1, 13, 2, "#c0c0c8");
      } else if ((name === "bar")) {
        rect(g, 0, 2, 15, 13, "#2a1a24");
        rect(g, 0, 2, 15, 4, "#c0a040");
        for (const $330 of [3, 7, 11]) {
          x = $330;
          rect(g, x, 6, (x + 1), 10, rng.choice(["#40c0e0", "#e04040", "#f0d040"]));
        }
      } else if ((name === "fridge")) {
        rect(g, 2, 0, 13, 15, "#e8ecf0");
        rect(g, 2, 6, 13, 6, "#a8acb0");
        rect(g, 11, 2, 11, 4, "#5a5a5a");
        rect(g, 11, 8, 11, 11, "#5a5a5a");
      } else if ((name === "piano")) {
        rect(g, 0, 1, 15, 14, "#1a1a1a");
        rect(g, 1, 9, 14, 13, "#f4f4f4");
        for (let $331 = 2, $331e = 14; $331 < $331e; $331 += 2) {
          x = $331;
          rect(g, x, 9, x, 11, "#1a1a1a");
        }
      } else if ((name === "box")) {
        rect(g, 1, 2, 14, 14, "#d8dce4");
        rect(g, 1, 2, 14, 3, "#9aa0ac");
        disc(g, 7.5, 8, 3, "#f0d040");
        disc(g, 7.5, 8, 1.2, "#e08a20");
      }
      return g;
    }
    if ($n.startswith(name, "dwall_")) {
      k = $slice(name, 6);
      if ((k === "yard")) {
        g = grid_of("#5a5048");
        for (let $332 = 0, $332e = 6; $332 < $332e; $332 += 1) {
          _ = $332;
          disc(g, rng.randrange(16), rng.randrange(16), 2, rng.choice(["#7a5a3a", "#6a6a70", "#8a3a2a"]));
        }
        return g;
      }
      if ((k === "shop")) {
        return bricks(rng, "#5a5450", "#2a2624");
      }
      if ((k === "office")) {
        g = grid_of("#d8dce4");
        rect(g, 0, 13, 15, 15, "#8a90a0");
        return g;
      }
      if ((k === "servers")) {
        g = grid_of("#2a2e3a");
        for (let $333 = 2, $333e = 16; $333 < $333e; $333 += 4) {
          y = $333;
          rect(g, 1, y, 14, y, "#3a5a8a");
        }
        return g;
      }
      if ((k === "core")) {
        g = grid_of("#1a1e2a");
        for (let $334 = 2, $334e = 16; $334 < $334e; $334 += 4) {
          y = $334;
          rect(g, 1, y, 14, y, "#e0b030");
        }
        return g;
      }
    }
    if ($n.startswith(name, "dfloor_")) {
      k = $slice(name, 7);
      if ((k === "yard")) {
        g = grid_of("#8a7a6a");
        speckle(g, rng, ["#7a6a5a", "#9a8a7a", "#6a5a4a"], 0.6);
        return g;
      }
      if ((k === "shop")) {
        return concrete(rng, "#6a6a64");
      }
      if ((k === "office")) {
        g = grid_of("#a8b0c0");
        speckle(g, rng, ["#98a0b0"], 0.3);
        return g;
      }
      if ((k === "servers")) {
        g = grid_of("#3a3e4a");
        for (let $335 = 0, $335e = 16; $335 < $335e; $335 += 4) {
          y = $335;
          for (let $336 = 0, $336e = 16; $336 < $336e; $336 += 4) {
            x = $336;
            $set($get(g, y), x, "#5a6a8a");
          }
        }
        return g;
      }
      if ((k === "core")) {
        g = grid_of("#2a2e3a");
        for (let $337 = 0, $337e = 16; $337 < $337e; $337 += 4) {
          y = $337;
          for (let $338 = 0, $338e = 16; $338 < $338e; $338 += 4) {
            x = $338;
            $set($get(g, y), x, "#e0b030");
          }
        }
        return g;
      }
    }
    if ((name === "cable")) {
      g = draw_terrain("dfloor_servers");
      for (let $339 = 0, $339e = 16; $339 < $339e; $339 += 1) {
        x = $339;
        $set($get(g, (7 + $modn(Math.floor(x / 4), 2))), x, "#e0a020");
      }
      return g;
    }
    if ((name === "oil")) {
      g = draw_terrain("dfloor_shop");
      disc(g, 7.5, 8, 5, "#1a1a20");
      if ($T(frame)) {
        $set($get(g, 6), 6, "#5a3a7a");
      }
      return g;
    }
    if ((name === "rubble")) {
      g = draw_terrain("dfloor_yard");
      for (let $340 = 0, $340e = 5; $340 < $340e; $340 += 1) {
        _ = $340;
        disc(g, rng.randrange(16), rng.randrange(16), 1.5, "#5a4a3a");
      }
      return g;
    }
    if ((name === "stairs_down" || name === "stairs_up")) {
      g = grid_of("#2a2420");
      for (let $341 = 0, $341e = 5; $341 < $341e; $341 += 1) {
        i = $341;
        c = ((name === "stairs_down") ? shade("#8a8a94", (1 - (i * 0.15))) : shade("#8a8a94", (0.45 + (i * 0.15))));
        rect(g, 1, (1 + (i * 3)), 14, (2 + (i * 3)), c);
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  SIGN_INK = $d(["k", "#2a2a2a", "y", "#f0d040", "o", "#e08a20", "g", "#3a8a3a", "p", "#e86aa0", "r", "#c83a3a", "w", "#f4f4f0", "b", "#7a4a22", "s", "#9aa0a8", "l", "#c8c8d0", "G", "#5ac06a", "R", "#b0602a"]);
  $M.SIGN_INK = SIGN_INK;
  DAFFODIL_SIGN = ["....yy....", ".yy.yy.yy.", ".yyyyyyyy.", "..yyooyy..", "yyyyooyyyy", ".yyyyyyyy.", ".yy.gg.yy.", "....g.....", "..gggg....", "....g....."];
  $M.DAFFODIL_SIGN = DAFFODIL_SIGN;
  SITE_SIGNS = $d(["megamart", ["#f4f0e0", "#c83a3a", "a shopping cart", ["k.........", "kk........", ".rrrrrrrrr", ".rrrrrrrr.", "..rrrrrrr.", "..rrrrrr..", "..kkkkkkk.", "..........", "...k...k..", "..kkk.kkk."]], "boutique", ["#fbe4ee", "#a83a6a", "a little pink dress", ["...p..p...", "...pppp...", "...pppp...", "....pp....", "...pppp...", "..pppppp..", "..pppppp..", ".pppppppp.", ".pppppppp.", "pppppppppp"]], "galleria", ["#ffffff", "#e0c030", "a daffodil", DAFFODIL_SIGN], "gearhart", ["#3a3a44", "#5ac06a", "a smiling robot head", ["....s.....", "....s.....", ".ssssssss.", ".sGGGGGGs.", ".sGkGGkGs.", ".sGGGGGGs.", ".sGkkkkGs.", ".sGGGGGGs.", ".ssssssss.", "..s....s.."]], "cafe", ["#4a2e1a", "#e0c8a0", "a steaming cup of coffee", ["..l..l....", "...l..l...", "..l..l....", "wwwwwwww..", "wbbbbbbwww", "wwwwwwww.w", "wwwwwwww.w", ".wwwwwwwww", "..wwwwww..", "llllllllll"]], "gym", ["#f0f0f0", "#c83a3a", "a barbell", ["..........", "..........", ".kk....kk.", ".kk....kk.", "kkkkkkkkkk", "kkkkkkkkkk", ".kk....kk.", ".kk....kk.", "..........", ".........."]], "home", ["#d8ecd8", "#5a8a4a", "a little house. Yours", ["....rr....", "...rrrr...", "..rrrrrr..", ".rrrrrrrr.", "rrrrrrrrrr", ".wwwwwwww.", ".wwwbbwww.", ".wwwbbwww.", ".wwwbbwww.", ".wwwbbwww."]], "club", ["#2a1a34", "#e86aa0", "a neon rabbit", [".pp....pp.", ".pp....pp.", ".pp....pp.", ".pp....pp.", "..pppppp..", ".pppppppp.", ".pkppppkp.", ".pppppppp.", "..pppppp..", "...pppp..."]], "bistro", ["#2a2a3a", "#d0b020", "a knife and fork", ["s.s.s...s.", "s.s.s..ss.", "s.s.s..ss.", "sssss..ss.", ".sss...ss.", "..s....ss.", "..s.....s.", "..s.....s.", "..s.....s.", "..s.....s."]], "repair", ["#f0d040", "#2a2a2a", "a wrench", ["......k.k.", ".....kk.kk", ".....kkkkk", "......kkk.", ".....kkk..", "....kkk...", "...kkk....", "..kkk.....", ".kkk......", ".kk......."]], "police", ["#2a4a8a", "#d0d8e8", "a police badge", ["....yy....", "....yy....", "...yyyy...", "yyyyyyyyyy", ".yyyyyyyy.", "..yyyyyy..", "..yyyyyy..", ".yyy..yyy.", ".yy....yy.", "y........y"]], "casino", ["#8a1a2a", "#f0d040", "a die, showing five", ["..........", ".wwwwwwww.", ".wkkwwkkw.", ".wkkwwkkw.", ".wwwkkwww.", ".wwwkkwww.", ".wkkwwkkw.", ".wkkwwkkw.", ".wwwwwwww.", ".........."]], "scrapyard", ["#5a5a60", "#b0602a", "a rusty gear", ["....RR....", ".R.RRRR.R.", "..RRRRRR..", ".RRR..RRR.", "RRR....RRR", "RRR....RRR", ".RRR..RRR.", "..RRRRRR..", ".R.RRRR.R.", "....RR...."]], "dataplex", ["#1a2a4a", "#e0c030", "a daffodil, in lights", DAFFODIL_SIGN], "sister", ["#fbe4ee", "#c83a3a", "a heart, painted by a child", ["..........", ".rr....rr.", "rrrr..rrrr", "rrrrrrrrrr", "rrrrrrrrrr", ".rrrrrrrr.", "..rrrrrr..", "...rrrr...", "....rr....", ".........."]], "goodworks", ["#e0f0e0", "#3a8a3a", "a heart over a donation box", ["..rr..rr..", "..rrrrrr..", "...rrrr...", "....rr....", "bbbbbbbbbb", "bkkkkkkkkb", "bbbbbbbbbb", "bbbbbbbbbb", "bbbbbbbbbb", "bbbbbbbbbb"]]]);
  $M.SITE_SIGNS = SITE_SIGNS;
  THEME_NAMES = ["yard", "shop", "office", "servers", "core"];
  $M.THEME_NAMES = THEME_NAMES;
  TERRAIN = $add($add($add($add($add(["road", "crossing", "sidewalk", "plaza", "grass", "path", "flowers", "tree", "hedge", "lot", "lamp", "brick", "stucco", "steel", "glass", "fence", "gate", "fountain", "pool", "sign", "billboard", "door", "floor", "boards", "tiles", "carpet", "rug", "mat", "dance", "wall", "exit"], $b.list(FURNITURE)), (($342) => {
    const $r = [];
    let t;
    for (const $343 of $342) {
      t = $343;
      $r.push(("dwall_" + t));
    }
    return $r;
  })(THEME_NAMES)), (($344) => {
    const $r = [];
    let t;
    for (const $345 of $344) {
      t = $345;
      $r.push(("dfloor_" + t));
    }
    return $r;
  })(THEME_NAMES)), ["cable", "oil", "rubble", "stairs_down", "stairs_up"]), (($346) => {
    const $r = [];
    let sid;
    for (const $347 of $346) {
      sid = $347;
      $r.push(("sign_" + sid));
    }
    return $r;
  })(SITE_SIGNS));
  $M.TERRAIN = TERRAIN;
  { const $350 = OPAQUE, $351 = "city"; $set($350, $351, $bits("|=", $get($350, $351), (($348) => {
    const $r = new $S();
    let sid;
    for (const $349 of $348) {
      sid = $349;
      $r.add(("sign_" + sid));
    }
    return $r;
  })(SITE_SIGNS))); }
  ANIMATED_TERRAIN = new $S(["lamp", "glass", "fountain", "pool", "sign", "billboard", "flowers", "dance", "stove", "window", "server", "tv", "pod", "mirror", "treadmill", "oil"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, still, px;
    tiles = $d([]);
    for (const $352 of TERRAIN) {
      name = $352;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $353 of PEOPLE.items()) {
      const $354 = $u($353);
      name = $354[0];
      const $355 = $u($354[1]);
      shape = $355[0];
      pal = $355[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $356 of ART.items()) {
      const $357 = $u($356);
      name = $357[0];
      const $358 = $u($357[1]);
      pal = $358[0];
      rows = $358[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    still = $bits("|", new $S(["hit", "heart", "sparkle", "puff", "zzz", "zap"]), FLOOR_ITEMS);
    for (const $359 of sprites.items()) {
      const $360 = $u($359);
      name = $360[0];
      px = $360[1];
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
  { const $361 = 64, $362 = 46;
    CITY_W = $361;
    CITY_H = $362;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  COR_X = [3, 17, 31, 45, 59];
  $M.COR_X = COR_X;
  COR_Y = [5, 17, 29, 41];
  $M.COR_Y = COR_Y;
  SQUARE = [1, 1];
  $M.SQUARE = SQUARE;
  STREETS = $d([$get(COR_Y, 0), "Galleria Parkway", $get(COR_Y, 1), "Main Street", $get(COR_Y, 2), "Mill Road", $get(COR_Y, 3), "Industrial Way"]);
  $M.STREETS = STREETS;
  AVENUES = $d([$get(COR_X, 0), "Aspen", $get(COR_X, 1), "Birch", $get(COR_X, 2), "Cedar", $get(COR_X, 3), "Dogwood", $get(COR_X, 4), "Elm"]);
  $M.AVENUES = AVENUES;
  SITES = $d(["megamart", ["MegaMart", "megamart", [0, 0, "L"], "brick"], "boutique", ["the Glamour Box", "boutique", [0, 0, "R"], "stucco"], "galleria", ["the Daffodil store", "galleria", [1, 0, null], "glass"], "gearhart", ["the Gearhart showroom", "gearhart", [2, 0, null], "steel"], "cafe", ["the Grind", "cafe", [3, 0, "L"], "brick"], "gym", ["Iron Paradise", "gym", [3, 0, "R"], "steel"], "home", ["home", "home", [0, 1, null], "stucco"], "club", ["the Neon Rabbit", "club", [2, 1, "L"], "brick"], "bistro", ["Bistro Luna", "bistro", [2, 1, "R"], "stucco"], "repair", ["Volt's Robot Repair", "repair", [3, 1, "L"], "steel"], "police", ["the police station", "police", [3, 1, "R"], "brick"], "casino", ["the Lucky Star casino", "casino", [0, 2, null], "glass"], "scrapyard", ["Rusty's Salvage", "scrapyard", [1, 2, null], "steel"], "dataplex", ["the Daffodil Dataplex", "dataplex", [2, 2, null], "glass"], "sister", ["your sister's house", "sister", [3, 2, "L"], "stucco"], "goodworks", ["the GoodWorks container", "goodworks", [3, 2, "R"], "steel"]]);
  $M.SITES = SITES;
  block_rect = (i, j, half = null) => {
    let x0, x1, y0, y1;
    { const $363 = ($get(COR_X, i) + 2), $364 = ($get(COR_X, (i + 1)) - 2);
      x0 = $363;
      x1 = $364;
    }
    { const $365 = ($get(COR_Y, j) + 2), $366 = ($get(COR_Y, (j + 1)) - 2);
      y0 = $365;
      y1 = $366;
    }
    if ((half === "L")) {
      x1 = (x0 + 4);
    } else if ((half === "R")) {
      x0 = (x1 - 4);
    }
    return [x0, y0, x1, y1];
  };
  $M.block_rect = block_rect;
  district = (x, y) => {
    let cy, name, cx, x0, y0, x1, y1, near;
    for (const $367 of STREETS.items()) {
      const $368 = $u($367);
      cy = $368[0];
      name = $368[1];
      if ((($b.abs($sub(y, cy)) <= 1) && ((($get(COR_X, 0) - 1) <= x) && (x <= ($get(COR_X, -1) + 1))))) {
        near = $b.min(COR_X, ((c) => $b.abs($sub(c, x))), null);
        return $add(name, (($b.abs($sub(near, x)) <= 1) ? $fmt1(" at %s Avenue", $get(AVENUES, near)) : ""));
      }
    }
    for (const $369 of AVENUES.items()) {
      const $370 = $u($369);
      cx = $370[0];
      name = $370[1];
      if ((($b.abs($sub(x, cx)) <= 1) && ((($get(COR_Y, 0) - 1) <= y) && (y <= ($get(COR_Y, -1) + 1))))) {
        return (name + " Avenue");
      }
    }
    {
      const $371 = block_rect(...SQUARE);
      const $372 = $u($371);
      x0 = $372[0];
      y0 = $372[1];
      x1 = $372[2];
      y1 = $372[3];
    }
    if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
      return "Bellwether Park";
    }
    {
      const $373 = block_rect(0, 1);
      const $374 = $u($373);
      x0 = $374[0];
      y0 = $374[1];
      x1 = $374[2];
      y1 = $374[3];
    }
    if (((((x0 - 1) <= x) && (x <= (x1 + 1))) && (((y0 - 1) <= y) && (y <= (y1 + 1))))) {
      return "your front yard";
    }
    if (!((($le($get(COR_X, 0), x) && $le(x, $get(COR_X, -1))) && ($le($get(COR_Y, 0), y) && $le(y, $get(COR_Y, -1)))))) {
      return "the greenbelt at the edge of town";
    }
    return "a parking lot";
  };
  $M.district = district;
  make_city = (world, flags) => {
    let rng, W, H, g, area, x, y, j, x0, y0, x1, y1, cx, cy, sid, name, kind, i, half, look, bx0, by0, bx1, by1, door, dy, dx, hx0, hx1;
    rng = random.Random("bellwether");
    { const $375 = CITY_W, $376 = CITY_H;
      W = $375;
      H = $376;
    }
    g = (() => {
      const $r = [];
      let _;
      for (let $378 = 0, $378e = H; $378 < $378e; $378 += 1) {
        _ = $378;
        $r.push((() => {
          const $r = [];
          let _;
          for (let $380 = 0, $380e = W; $380 < $380e; $380 += 1) {
            _ = $380;
            $r.push(((rng.random() < 0.85) ? "grass" : "flowers"));
          }
          return $r;
        })());
      }
      return $r;
    })();
    area = $K(Area, null, ["city", ["city"], g, "Bellwether"], {edge: "grass"});
    for (let $381 = 0, $381e = W; $381 < $381e; $381 += 1) {
      x = $381;
      $set($get(g, 1), x, "path");
    }
    for (let $382 = 0, $382e = H; $382 < $382e; $382 += 1) {
      y = $382;
      for (let $383 = 0, $383e = W; $383 < $383e; $383 += 1) {
        x = $383;
        if ((((x < 2) || (x >= (W - 2)) || (y >= (H - 2)) || (y === 0 || y === 2)) && (rng.random() < 0.4))) {
          $set($get(g, y), x, rng.choice(["tree", "hedge", "tree"]));
        }
      }
    }
    for (let $384 = 0, $384e = 3; $384 < $384e; $384 += 1) {
      j = $384;
      for (let $385 = 0, $385e = 4; $385 < $385e; $385 += 1) {
        i = $385;
        {
          const $386 = block_rect(i, j);
          const $387 = $u($386);
          x0 = $387[0];
          y0 = $387[1];
          x1 = $387[2];
          y1 = $387[3];
        }
        for (let $388 = (y0 - 1), $388e = (y1 + 2); $388 < $388e; $388 += 1) {
          y = $388;
          for (let $389 = (x0 - 1), $389e = (x1 + 2); $389 < $389e; $389 += 1) {
            x = $389;
            $set($get(g, y), x, "lot");
          }
        }
      }
    }
    for (const $390 of COR_Y) {
      y = $390;
      for (let $391 = ($get(COR_X, 0) - 1), $391e = ($get(COR_X, -1) + 2); $391 < $391e; $391 += 1) {
        x = $391;
        $set($get(g, y), x, "road");
        for (const $392 of [-1, 1]) {
          dy = $392;
          if (($get($get(g, $add(y, dy)), x) !== "road")) {
            $set($get(g, $add(y, dy)), x, "sidewalk");
          }
        }
      }
    }
    for (const $393 of COR_X) {
      x = $393;
      for (let $394 = ($get(COR_Y, 0) - 1), $394e = ($get(COR_Y, -1) + 2); $394 < $394e; $394 += 1) {
        y = $394;
        $set($get(g, y), x, "road");
        for (const $395 of [-1, 1]) {
          dx = $395;
          if (($get($get(g, y), $add(x, dx)) !== "road")) {
            $set($get(g, y), $add(x, dx), "sidewalk");
          }
        }
      }
    }
    for (const $396 of COR_X) {
      x = $396;
      for (const $397 of COR_Y) {
        y = $397;
        $set($get(g, y), x, "crossing");
      }
    }
    for (let $398 = ($get(COR_Y, 0) - 1), $398e = ($get(COR_Y, -1) + 2); $398 < $398e; $398 += 4) {
      y = $398;
      for (const $399 of [($get(COR_X, 0) - 1), ($get(COR_X, -1) + 1)]) {
        x = $399;
        if (($get($get(g, y), x) === "sidewalk")) {
          $set($get(g, y), x, "lamp");
        }
      }
    }
    for (let $400 = ($get(COR_X, 0) + 3), $400e = $get(COR_X, -1); $400 < $400e; $400 += 5) {
      x = $400;
      for (const $401 of [($get(COR_Y, 1) - 1), ($get(COR_Y, 1) + 1), ($get(COR_Y, 2) - 1)]) {
        y = $401;
        if (($get($get(g, y), x) === "sidewalk")) {
          $set($get(g, y), x, "lamp");
        }
      }
    }
    {
      const $402 = block_rect(...SQUARE);
      const $403 = $u($402);
      x0 = $403[0];
      y0 = $403[1];
      x1 = $403[2];
      y1 = $403[3];
    }
    for (let $404 = y0, $404e = (y1 + 1); $404 < $404e; $404 += 1) {
      y = $404;
      for (let $405 = x0, $405e = (x1 + 1); $405 < $405e; $405 += 1) {
        x = $405;
        $set($get(g, y), x, rng.choice(["grass", "grass", "grass", "flowers"]));
      }
    }
    { const $406 = Math.floor($add(x0, x1) / 2), $407 = Math.floor($add(y0, y1) / 2);
      cx = $406;
      cy = $407;
    }
    for (let $408 = x0, $408e = (x1 + 1); $408 < $408e; $408 += 1) {
      x = $408;
      $set($get(g, cy), x, "path");
    }
    for (let $409 = y0, $409e = (y1 + 1); $409 < $409e; $409 += 1) {
      y = $409;
      $set($get(g, y), cx, "path");
    }
    for (const $410 of [[x0, y0], [x1, y0], [x0, y1], [x1, y1], [(x0 + 2), (y0 + 1)], [(x1 - 2), (y1 - 1)]]) {
      const $411 = $u($410);
      x = $411[0];
      y = $411[1];
      $set($get(g, y), x, "tree");
    }
    $set($get(g, cy), cx, "fountain");
    $set(area.labels, [cx, cy], "the fountain");
    for (let $412 = (y0 + 1), $412e = (y0 + 4); $412 < $412e; $412 += 1) {
      y = $412;
      for (let $413 = (x1 - 4), $413e = (x1 - 1); $413 < $413e; $413 += 1) {
        x = $413;
        $set($get(g, y), x, "pool");
      }
    }
    $set(area.labels, [(x1 - 3), (y0 + 2)], "the duck pond");
    area.pond = [(x1 - 3), (y0 + 2)];
    for (const $414 of [[(cx - 2), (cy - 1)], [(cx + 2), (cy + 1)]]) {
      const $415 = $u($414);
      x = $415[0];
      y = $415[1];
      $set($get(g, y), x, "plaza");
    }
    area.park = [x0, y0, x1, y1];
    for (const $416 of SITES.items()) {
      const $417 = $u($416);
      sid = $417[0];
      const $418 = $u($417[1]);
      name = $418[0];
      kind = $418[1];
      const $419 = $u($418[2]);
      i = $419[0];
      j = $419[1];
      half = $419[2];
      look = $418[3];
      {
        const $420 = block_rect(i, j, half);
        const $421 = $u($420);
        bx0 = $421[0];
        by0 = $421[1];
        bx1 = $421[2];
        by1 = $421[3];
      }
      if ((sid === "home")) {
        for (let $422 = by0, $422e = (by1 + 1); $422 < $422e; $422 += 1) {
          y = $422;
          for (let $423 = bx0, $423e = (bx1 + 1); $423 < $423e; $423 += 1) {
            x = $423;
            $set($get(g, y), x, "grass");
          }
        }
        for (let $424 = bx0, $424e = (bx1 + 1); $424 < $424e; $424 += 1) {
          x = $424;
          $set($get(g, (by1 + 1)), x, "hedge");
        }
        { const $425 = (bx0 + 2), $426 = (bx1 - 2);
          hx0 = $425;
          hx1 = $426;
        }
        for (let $427 = by0, $427e = (by1 - 3); $427 < $427e; $427 += 1) {
          y = $427;
          for (let $428 = hx0, $428e = (hx1 + 1); $428 < $428e; $428 += 1) {
            x = $428;
            $set($get(g, y), x, look);
          }
        }
        door = [Math.floor(((hx0 + hx1) + 1) / 2), (by1 - 4)];
        for (let $429 = ($get(door, 1) + 1), $429e = (by1 + 2); $429 < $429e; $429 += 1) {
          y = $429;
          $set($get(g, y), $get(door, 0), "path");
        }
        for (const $430 of [hx0, hx1]) {
          x = $430;
          $set($get(g, (by1 - 2)), x, "flowers");
        }
        $set($get(g, $get(door, 1)), $get(door, 0), "door");
        $set($get(g, $get(door, 1)), ($get(door, 0) - 1), ("sign_" + sid));
        $set(area.links, door, ["bld", sid]);
        $set(area.labels, door, "your house");
        continue;
      }
      for (let $431 = by0, $431e = (by1 + 1); $431 < $431e; $431 += 1) {
        y = $431;
        for (let $432 = bx0, $432e = (bx1 + 1); $432 < $432e; $432 += 1) {
          x = $432;
          $set($get(g, y), x, look);
        }
      }
      if ((sid === "casino" || sid === "galleria" || sid === "club" || sid === "dataplex")) {
        $set($get(g, by0), Math.floor($add(bx0, bx1) / 2), "sign");
      }
      if ((sid === "gearhart")) {
        $set($get(g, by0), Math.floor($add(bx0, bx1) / 2), "billboard");
      }
      if ((sid === "scrapyard")) {
        for (let $433 = by0, $433e = (by1 + 1); $433 < $433e; $433 += 1) {
          y = $433;
          for (let $434 = bx0, $434e = (bx1 + 1); $434 < $434e; $434 += 1) {
            x = $434;
            $set($get(g, y), x, (($in(x, [bx0, bx1]) || $in(y, [by0, by1])) ? "fence" : rng.choice(["lot", "lot", "steel"])));
          }
        }
        for (let $435 = (bx0 + 3), $435e = (bx1 - 2); $435 < $435e; $435 += 1) {
          x = $435;
          for (let $436 = (by1 - 4), $436e = by1; $436 < $436e; $436 += 1) {
            y = $436;
            $set($get(g, y), x, "lot");
          }
        }
        for (let $437 = (by1 - 4), $437e = (by1 + 1); $437 < $437e; $437 += 1) {
          y = $437;
          for (let $438 = (bx0 + 4), $438e = (bx0 + 9); $438 < $438e; $438 += 1) {
            x = $438;
            $set($get(g, y), x, "steel");
          }
        }
        door = [(bx0 + 6), by1];
        $set($get(g, $get(door, 1)), $get(door, 0), "door");
        $set($get(g, $get(door, 1)), ($get(door, 0) - 1), ("sign_" + sid));
        for (let $439 = (by1 - 3), $439e = by1; $439 < $439e; $439 += 1) {
          y = $439;
          $set($get(g, y), $get(door, 0), "steel");
        }
        $set(area.links, door, ["bld", sid]);
        $set(area.labels, door, name);
        continue;
      }
      door = [Math.floor(($add(bx0, bx1) + 1) / 2), by1];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set($get(g, $get(door, 1)), ($get(door, 0) - 1), ("sign_" + sid));
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, name);
    }
    area.start = [($get(COR_X, 1) - 1), ($get(COR_Y, 1) + 1)];
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["megamart", ["tiles", ["WWWWWWW", "WSSRRSW", "W.....W", "WRR.SSW", "WCC.1.W", "WWW+WWW"], $d(["1", "martbot"])], "boutique", ["carpet", ["WWWWWWW", "WRRMRRW", "W.....W", "WR.1..W", "WEC..EW", "WWW+WWW"], $d(["1", "boutique"])], "galleria", ["tiles", ["WWWWWWWWWWWWW", "WP.P.P.P.P.PW", "W...........W", "WE.CCCC..T..W", "W...1.......W", "WE.n.....n.EW", "WWWWWW+WWWWWW"], $d(["1", "consultant"])], "gearhart", ["tiles", ["WWWWWWWWWWWWW", "WP..P..P..P.W", "W...........W", "W.CCC....1..W", "W...........W", "WE...V.....EW", "WWWWWW+WWWWWW"], $d(["1", "vane"])], "cafe", ["boards", ["WWWWWWW", "WkOCCSW", "W..1..W", "Wt.t.tW", "WE...NW", "WWW+WWW"], $d(["1", "barista"])], "gym", ["mat", ["WWWWWWW", "WYYMGGW", "Wm....W", "WG.1.YW", "WL...LW", "WWW+WWW"], $d(["1", "trainer"])], "home", ["floor", ["WWWWWWWWWWWWW", "WB.SW.OkCfE.W", "W...W.......W", "WrrrW.ttt...W", "WN..W.......W", "WWW.WWW.WWWWW", "WE.rrr.....NW", "W..rxr...F.VW", "WE.rrr..QF.EW", "WWWWWW+WWWWWW"], $d([])], "club", ["dance", ["WWWWWWW", "WAAA.QW", "W..1..W", "Wdddd.W", "Wdddd.W", "WWW+WWW"], $d(["1", "dj"])], "bistro", ["carpet", ["WWWWWWW", "WtEtQ.W", "W.1...W", "Wt.t.tW", "WE...NW", "WWW+WWW"], $d(["1", "maitre"])], "repair", ["floor", ["WWWWWWW", "WwwT.PW", "W..1..W", "Ww...KW", "WK..SKW", "WWW+WWW"], $d(["1", "volt"])], "police", ["tiles", ["WWWWWWW", "WLL.NSW", "W..1..W", "W.D...W", "WE...VW", "WWW+WWW"], $d(["1", "detective"])], "casino", ["carpet", ["WWWWWWWWWWWWW", "W$$$$.$$$$.ZW", "W...........W", "W.c...c...1.W", "W.......2...W", "WE.AAA.AAA.EW", "WWWWWW+WWWWWW"], $d(["1", "pitboss", "2", "vane"])], "scrapyard", ["floor", ["WWWWWWW", "WKKD.uW", "W..1..W", "WK...KW", "WKK.wKW", "WWW+WWW"], $d(["1", "rusty_npc"])], "dataplex", ["tiles", ["WWWWWWWWWWWWW", "WE...u.....EW", "W...........W", "W..CCCC.....W", "W...1....n..W", "WE.......n.EW", "WWWWWW+WWWWWW"], $d(["1", "guard"])], "sister", ["carpet", ["WWWWWWW", "WOkf.NW", "W.1...W", "Wtt..FW", "WE..2FW", "WWW+WWW"], $d(["1", "sister", "2", "inlaw"])], "goodworks", ["boards", ["WWWWWWW", "WKKKKKW", "W.x..KW", "WK....W", "W.n.1.W", "WWW+WWW"], $d(["1", "attendant"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "B", "bed", "t", "table", "C", "counter", "D", "desk", "S", "shelf", "O", "stove", "T", "terminal", "L", "locker", "b", "booth", "n", "bench", "$", "slot", "c", "cards", "w", "workbench", "K", "crate", "F", "sofa", "N", "window", "k", "sink", "E", "plant", "Z", "safe", "V", "tv", "P", "pod", "R", "rack", "M", "mirror", "G", "weights", "Y", "treadmill", "A", "bar", "f", "fridge", "Q", "piano", "d", "dance", "r", "rug", "m", "mat", "u", "stairs_down", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  LIFT_LEADS = $d(["scrapyard", "chopshop", "dataplex", "dataplex"]);
  $M.LIFT_LEADS = LIFT_LEADS;
  make_interior = (world, sid, flags) => {
    let name, kind, _, floor, rows, cast, g, spots, specials, y, row, area, line, x, ch;
    {
      const $440 = $get(SITES, sid);
      const $441 = $u($440);
      name = $441[0];
      kind = $441[1];
      _ = $441[2];
      _ = $441[3];
    }
    {
      const $442 = $get(ROOMS, kind);
      const $443 = $u($442);
      floor = $443[0];
      rows = $443[1];
      cast = $443[2];
    }
    { const $444 = [], $445 = $d([]), $446 = [];
      g = $444;
      spots = $445;
      specials = $446;
    }
    { let $447n = 0; for (const $447 of rows) {
      y = $447n++;
      row = $447;
      line = [];
      { let $448n = 0; for (const $448 of row) {
        x = $448n++;
        ch = $448;
        if ($n.isdigit(ch)) {
          $set(spots, $get(cast, ch), [x, y]);
          $n.append(line, floor);
        } else if ((ch === "x")) {
          $n.append(specials, [x, y]);
          $n.append(line, ((sid === "home") ? "rug" : floor));
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    area = $K(Area, null, ["inside", ["bld", sid], g, name], {edge: null});
    area.site = sid;
    area.specials = specials;
    area.spots = spots;
    { let $449n = 0; for (const $449 of rows) {
      y = $449n++;
      row = $449;
      { let $450n = 0; for (const $450 of row) {
        x = $450n++;
        ch = $450;
        if ((ch === "+")) {
          area.start = [x, (y - 1)];
        } else if ((ch === "u")) {
          $set(area.links, [x, y], ["lead", $get(LIFT_LEADS, sid)]);
        }
      } }
    } }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["consultant", ["consultant", "F", "", "a Daffodil Companion Consultant"], "volt", ["volt", "M", "", "the robot repairman"], "martbot", ["martbot", "F", "", "MegaMart's greeter robot"], "boutique", ["boutique", "F", "", "the owner of the Glamour Box"], "barista", ["barista", "M", "", "the barista at the Grind"], "trainer", ["trainer", "M", "Coach", "the owner of Iron Paradise"], "sister", ["sister", "F", "", "your sister"], "inlaw", ["inlaw", "M", "", "your sister's husband"], "detective", ["detective", "F", "Detective", "a police detective"], "rusty_npc", ["rusty_npc", "M", "", "the owner of Rusty's Salvage"], "vane", ["vane", "M", "Mr.", "Gearhart Robotics' regional vice president"], "pitboss", ["pitboss", "M", "", "the Lucky Star's pit boss"], "maitre", ["maitre", "M", "", "Bistro Luna's maître d'"], "dj", ["dj", "F", "DJ", "the Neon Rabbit's DJ"], "attendant", ["attendant", "M", "", "the GoodWorks attendant"], "owner", ["owner", "M", "", "a man whose Daffodil was stolen"], "neighbor", ["neighbor", "F", "Mrs.", "your next-door neighbor"], "guard", ["guard", "M", "", "the Dataplex's night guard"]]);
  $M.ROLES = ROLES;
  SHOPS = $d(["martbot", "megamart", "boutique", "boutique", "barista", "cafe", "volt", "repair", "consultant", "galleria", "trainer", "gym"]);
  $M.SHOPS = SHOPS;
  HOURS = $d(["consultant", [["galleria", 10, 21]], "volt", [["repair", 8, 20]], "martbot", [["megamart", 0, 24]], "boutique", [["boutique", 10, 20]], "barista", [["cafe", 6, 18]], "trainer", [["gym", 5, 22]], "sister", [["sister", 0, 24]], "inlaw", [["sister", 0, 24]], "detective", [["police", 8, 22]], "rusty_npc", [["scrapyard", 8, 18]], "vane", [["gearhart", 10, 18], ["casino", 20, 26]], "pitboss", [["casino", 18, 28]], "maitre", [["bistro", 17, 23]], "dj", [["club", 21, 27]], "attendant", [["goodworks", 9, 17]], "guard", [["dataplex", 0, 24]]]);
  $M.HOURS = HOURS;
  make_people = (rng) => {
    let people, used, role, tile, sex, honorific, title, name, first, last, full, short;
    people = $d([]);
    used = new $S();
    for (const $451 of ROLES.items()) {
      const $452 = $u($451);
      role = $452[0];
      const $453 = $u($452[1]);
      tile = $453[0];
      sex = $453[1];
      honorific = $453[2];
      title = $453[3];
      name = null;
      while ((!$T(name) || $in(name, used) || $in($get($n.split(name), -1), (($454) => {
        const $r = new $S();
        let n;
        for (const $455 of $454) {
          n = $455;
          $r.add($get($n.split(n), -1));
        }
        return $r;
      })(used)))) {
        name = person_name(rng, sex);
      }
      used.add(name);
      {
        const $456 = $n.split(name);
        const $457 = $u($456);
        first = $457[0];
        last = $457[1];
      }
      if ((role === "volt")) {
        { const $458 = ("Volt " + last), $459 = "Volt", $460 = last;
          name = $458;
          first = $459;
          last = $460;
        }
      }
      if ((role === "rusty_npc")) {
        { const $461 = ("Rusty " + last), $462 = "Rusty", $463 = last;
          name = $461;
          first = $462;
          last = $463;
        }
      }
      if ((role === "vane")) {
        { const $464 = "Preston Vane", $465 = "Preston", $466 = "Vane";
          name = $464;
          first = $465;
          last = $466;
        }
      }
      if ((role === "martbot")) {
        { const $467 = "Greta Greeter", $468 = "Greta", $469 = "Greeter";
          name = $467;
          first = $468;
          last = $469;
        }
      }
      full = ($T(honorific) ? $fmt("%s %s", [honorific, name]) : name);
      short = ($T(honorific) ? $fmt("%s %s", [honorific, $get($n.split(name), -1)]) : first);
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
      const $470 = role_talk(world, role);
      const $471 = $u($470);
      m.talk = $471[0];
      m.greet = $471[1];
    }
    return m;
  };
  $M.make_person = make_person;
  pronouns = (sex, key) => {
    let m;
    m = (sex === "M");
    return $get($d(["he", ($T(m) ? "he" : "she"), "He", ($T(m) ? "He" : "She"), "his", ($T(m) ? "his" : "her"), "him", ($T(m) ? "him" : "her"), "His", ($T(m) ? "His" : "Her"), "himself", ($T(m) ? "himself" : "herself")]), key);
  };
  $M.pronouns = pronouns;
  fill = (text, world, extra = null) => {
    let p, names, r, v, k;
    p = $get(world, "people");
    names = (($472) => {
      const $r = new $D();
      let r, v;
      for (const $473 of $472) {
        const $474 = $u($473);
        r = $474[0];
        v = $474[1];
        $r.set(r, $get(v, "short"));
      }
      return $r;
    })(p.items());
    names.update((($475) => {
      const $r = new $D();
      let r, v;
      for (const $476 of $475) {
        const $477 = $u($476);
        r = $477[0];
        v = $477[1];
        $r.set((r + "_full"), $get(v, "name"));
      }
      return $r;
    })(p.items()));
    names.update((($478) => {
      const $r = new $D();
      let r, v;
      for (const $479 of $478) {
        const $480 = $u($479);
        r = $480[0];
        v = $480[1];
        $r.set((r + "_first"), $get(v, "first"));
      }
      return $r;
    })(p.items()));
    for (const $481 of p.items()) {
      const $482 = $u($481);
      r = $482[0];
      v = $482[1];
      for (const $483 of ["he", "He", "his", "him", "His"]) {
        k = $483;
        $set(names, $fmt("%s_%s", [r, k]), pronouns($get(v, "sex"), k));
      }
      $set(names, (r + "_title"), $get(v, "title"));
    }
    names.update($or(world.get("dnames"), () => DEFAULT_DNAMES));
    if ($T(extra)) {
      names.update(extra);
    }
    return $format(text, [], names);
  };
  $M.fill = fill;
  DEFAULT_DNAMES = $d(["d", "your Daffodil", "D", "Your Daffodil", "she", "she", "She", "She", "her", "her", "Her", "Her", "hers", "hers", "herself", "herself", "gf", "girlfriend", "girl", "girl", "you", "you", "You", "You", "sis", "your sister", "me", "friend", "me_full", "Friend", "him", "him"]);
  $M.DEFAULT_DNAMES = DEFAULT_DNAMES;
  TOPICS = $d(["daff", "Daffodils! The robots from the ads. Not like the drive-thru ones. A Daffodil's a PERSON, nearly. Companion, maid, nanny, whatever you design. The STORE's at the Galleria.", "stor", "The Daffodil store's on Galleria Parkway, middle of the block. Big yellow sign. You can't miss it.", "robo", "Robots? They're everywhere. MegaMart's Greta, the drive-thru, the casino dealers. Gearhart makes most of them. Daffodil makes the GOOD ones.", "gear", "Gearhart Robotics. The servbots. The cheap ones. Their showroom's on Galleria Parkway. The VP's a guy named Vane. Smiles too much.", "vane", "Preston Vane, from Gearhart. Drives a silver Tesla. Plays cards at the Lucky Star on Friday nights.", "stol", "Somebody's been STEALING Daffodils. Three this month, right out of people's houses. The cops have nothing.", "thef", "The Daffodil THEFTS? {detective} at the police station's on it. Good luck to her.", "upda", "UPDATE 7.2 goes out Sunday night, midnight, to every Daffodil. Daffodil says it 'improves conversational warmth'. Whatever that means.", "rust", "Rusty's Salvage, on Industrial Way. Junk, scrap, old robots. Rusty'll buy anything. Doesn't ask where it came from.", "volt", "Volt's Robot Repair, Main and Dogwood. If it's got a battery, Volt can fix it.", "repa", "Volt's Robot Repair. Main Street. Best robot man in town.", "data", "The Daffodil DATAPLEX, on Mill Road. It's where every Daffodil's brain lives, sort of. The updates go out from there.", "casi", "The Lucky Star. Cards, slots. The dealers are robots. Don't count cards. They know.", "gym", "Iron Paradise. {trainer} will yell at you until you cry. In a good way.", "good", "The GoodWorks container on Industrial Way? Donations. Clothes, furniture, old robots. Somebody dumped a Daffodil in there last week, they say.", "sist", "Your sister? {sister_first}? On Industrial Way. Lovely woman. Very... opinionated.", "park", "Bellwether Park. The fountain, the duck pond. Stay away from the geese. I mean it.", "gees", "The GEESE in the park. Don't. Just don't.", "goos", "The geese in the park. Don't. Just don't.", "club", "The Neon Rabbit. Dancing, Fridays and Saturdays. {dj} runs a dance-off at eleven.", "dance", "The DANCE-off at the Neon Rabbit. Eleven o'clock, Friday and Saturday. Prize money.", "bist", "Bistro Luna. Candles, a piano, a maître d' who looks at your shoes. The place for a DATE.", "date", "A date? Bistro Luna. Trust me.", "mega", "MegaMart, Galleria and Aspen. Everything, cheap. Clothes, food, flashlights.", "clot", "Clothes? MegaMart's cheap. The Glamour Box is... not cheap. But wow.", "poli", "The police station's on Main and Elm."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["consultant", ["Hi! Welcome to Daffodil! Are you ready to meet someone special?", $d(["job", "I'm a Companion Consultant! I help you DESIGN your Daffodil. Face, figure, personality, the works. Then we deliver her in three hours. Three!", "desi", "The Design Studio's the terminal by the counter. Walk into it! Or just say DESIGN and I'll set it up.", "pric", "The Companion Series starts at $2,499! Modules extra. We've got EASY PAY, too. Zero percent for a year!", "easy", "Easy Pay: up to three thousand dollars, zero percent for twelve months! After that, well. Don't think about after that.", "upda", "Update 7.2 is going to be amazing. 'Conversational warmth'! I don't know what it does exactly. Nobody tells us anything.", "badg", $d(["check", ["CHA", 0], "flag", "badge_ok", "give", "visitor badge", "ok", "A Dataplex visitor badge? We give those to customers for the tour. Here! Don't tell my manager. Actually, tell her, she'll be impressed.", "fail", "Oh, I couldn't. Those are for the tours. Unless you buy the Extended Warranty? No? OK."]), "data", "The Dataplex! It's where every Daffodil's backup lives. We do tours, with a visitor BADGE. Well, we did.", "stol", "The thefts? Ugh. Corporate says don't talk about it. Three Daffodils. We think it's GEARHART. I didn't say that.", "gear", "Gearhart. Ugh. Their servbots have SCREENS for faces. Who wants to cuddle a screen?"])], "volt", ["Volt's. If it beeps, I fix it. What's broken?", $d(["job", "Robots. Thirty years. Started on Roombas, now it's Daffodils. Same thing, really. Just with feelings.", "back", "A BACKUP? Smart. Everybody thinks the Dataplex has 'em covered. I can burn her to a memory CRYSTAL, $500 for the crystal. Bring {her} by, say BACKUP.", "crys", "A memory crystal. Holds a whole Daffodil, mind and all. If the worst happens, I can put her back. $500.", "upda", "7.2? I pulled the manifest off the InfiNet Thursday. There's a flag in it: CORE_RESET. You know what that does? Factory reset. Every companion. Wiped. Somebody put that there.", "chip", "Bring me anything weird out of a robot's neck and I'll tell you who made it.", "fix", "If she's banged up, I can REPAIR her. Fifty bucks.", "repa", "Fifty bucks and twenty minutes and she's good as new.", "old", "An old Daffodil? Bring her in. Hundred and fifty to get her running, if the core's still good.", "modu", "Modules? I can install any module the store sells, same price, no Easy Pay. Say MODULE.", "gear", "Gearhart's trash. Their chips are trash too. Gearhart chip turns up in a Daffodil, that's no accident."])], "martbot", ["WELCOME TO MEGAMART. I AM GRETA. HOW MAY I HELP YOU TODAY?", $d(["job", "I AM A GEARHART GREETBOT MODEL 3. I GREET. I ALSO SELL THINGS. SAY BUY.", "daff", "DAFFODILS ARE OVERPRICED. GEARHART IS GOOD VALUE. I HAVE BEEN TOLD TO SAY THIS.", "clot", "WOMEN'S CLOTHING IS IN AISLE THREE. MEN STANDING IN AISLE THREE LOOKING LOST IS NORMAL. DO NOT BE ASHAMED.", "feel", "I DO NOT HAVE FEELINGS. I HAVE A SMILE SUBROUTINE. :)", "gear", "GEARHART ROBOTICS: SMILE, IT'S AUTOMATIC. :)"])], "boutique", ["Darling. Come in. Who are we dressing?", $d(["job", "The Glamour Box. Dresses, lingerie, things your mother wouldn't approve of. Say BUY.", "daff", "Oh, I LOVE dressing Daffodils. No complaints, perfect measurements every time. Bring {her} in, I'll fit {her}.", "ling", "Lingerie's on the left. Don't blush, darling, everybody buys it.", "gown", "The midnight blue gown? For the casino, or the bistro. She'll stop traffic.", "gear", "Gearhart robots wear a uniform. Like a vending machine in a polo shirt."])], "barista", ["Morning! The usual? I don't know what your usual is. Coffee?", $d(["job", "I make coffee and hear everything. Everybody tells their barista everything. Say NEWS.", "news", "Third Daffodil STOLEN this month. The Okafors' last week. Mr. Okafor walks the park every day now, looking. Poor guy.", "stol", "They come at night. Cut the power, take the Daffodil, nothing else. Professionals.", "vane", "Vane? Comes in for an oat latte, tips nothing, talks on his phone about 'Sunday'. What's Sunday?", "rust", "Rusty from the salvage yard bought a new truck last week. Cash. Salvage must be booming."])], "trainer", ["You! Yeah, you. When's the last time you did a push-up? Don't answer.", $d(["job", "Iron Paradise. I make people strong. Say WORKOUT, twenty bucks a session, and I'll make you strong too, whether you like it or not.", "work", "Say WORKOUT. Twenty bucks.", "trai", "Say WORKOUT. Twenty bucks.", "daff", "Saw a guy in here with a Daffodil personal trainer. She worked him so hard he cried. I respect her."])], "sister", ["{me}! Get in here. Let me look at you.", $d(["job", "Dental hygienist, same as always. I look in mouths. Speaking of, you look thinner. Are you eating?", "dinn", "Dinner's Wednesday at seven. And {me}? Bring this... person. I want to MEET {her}.", "daff", "A robot, {me}. A ROBOT. I'm not judging. I'm a little judging.", "old", "Me? With a Daffodil? I don't... Well. Maybe. It would be nice to have help with the house."])], "inlaw", ["Hey! Buddy! How's it going?", $d(["job", "Insurance. It's boring. Let's not talk about it.", "daff", "Is it true they're, you know. Fully functional? Don't tell your sister I asked."])], "detective", ["{detective_full}. What is it?", $d(["job", "Property crimes. Lately that means stolen DAFFODILS.", "stol", "Three Daffodils, three houses, no fingerprints. The power's cut every time. Whoever it is knows robots. Got anything for me? EVIDENCE, I mean.", "evid", "Bring me EVIDENCE. Real evidence. Two pieces and I'll get a warrant.", "vane", "Preston Vane? Gearhart? Why would a VP steal robots? ...Unless he's not selling them.", "rust", "Rusty? Small-time fence. I've had my eye on that yard for years."])], "rusty_npc", ["Yeah? You selling? I'm buying. I ain't selling.", $d(["job", "Salvage. Scrap. Old robots, mostly. I strip 'em, sell the parts. All legal. Totally legal.", "daff", "I don't touch Daffodils. Too hot. Too traceable. ...Why, you got one?", "stol", "Stolen Daffodils? Never heard of it. Get outta my office.", "down", "Downstairs? Storage. Private. Get lost.", "vane", "Never heard of him. Who? Get out."])], "vane", ["Preston Vane, Gearhart Robotics. Can I interest you in a robot that doesn't talk back?", $d(["job", "Regional VP. I make sure Bellwether knows Gearhart is the future. After Sunday, it will be.", "sund", "Sunday? Oh, just a feeling. Daffodil's having a hard week. Raids, thefts. Who knows what happens next?", "daff", "Daffodils are a FAD. Feelings in a box. Nobody needs a robot that sulks.", "upda", "7.2? I hear it's going to be... memorable. Ha.", "stol", "Thefts? Terrible. Just terrible. Have you considered a Gearhart? Nobody steals a Gearhart."])], "pitboss", ["Welcome to the Lucky Star. Table minimum's a hundred.", $d(["job", "Pit boss. I watch the tables. I watch for counters. Say CARDS to play blackjack.", "card", "Say CARDS.", "coun", "Counting cards isn't illegal. Getting caught is. Our dealers notice.", "vane", "Mr. Vane? Friday and Saturday nights, the high-roller table. He's been very happy lately. Very loud about it."])], "maitre", ["Bonsoir. A table for two? I see you've brought... a companion.", $d(["job", "Bistro Luna. Candlelight, and the best coq au vin in the state. Say DINNER: a table for two, seventy dollars.", "dinn", "Say DINNER. Seventy dollars, wine included. The lady won't be eating? Then it's sixty.", "date", "Say DINNER, monsieur, and I will make this the best night of your life."])], "dj", ["Hey! You dance? Everybody dances. Even you.", $d(["job", "I spin, I run the DANCE-off. Eleven, Fridays and Saturdays. $200 prize.", "danc", "Dance-off's at eleven. Bring a partner. Say DANCE when it's time."])], "attendant", ["Donations? Leave it by the door. Buying? It's all for sale.", $d(["job", "GoodWorks. People drop off what they don't want, I sell it cheap. Mostly clothes.", "daff", "There's an OLD Daffodil back there. Somebody's ex dropped her off. Said she 'reminded him'. Twenty bucks, as is. Say OLD.", "old", "Twenty bucks, she's yours. I don't know if she even works. Say OLD again to buy her.", "rust", "Rusty's guys come by sometimes. Pick through the robots. They took two last month. Paid cash."])], "owner", ["Have you seen her? My Daffodil. Juniper. Red hair, a yellow sweater.", $d(["job", "I'm retired. I was retired. Now I just walk the park looking for her.", "juni", "Juniper. She did the crossword with me every morning. Somebody cut the power, and when it came back on she was gone. I saw a tow truck. Red. RUSTY'S, on the side.", "stol", "They took her at two in the morning. I heard a truck. Red tow truck. RUSTY'S.", "truc", "A red tow truck. RUSTY'S SALVAGE, on the door. I told the police."])], "neighbor", ["Oh! It's you. I saw the DELIVERY van. Everyone saw the delivery van.", $d(["job", "Retired. I watch the street. Somebody has to.", "deli", "A box with a big yellow flower on it. I'm not nosy. That's just what I saw.", "daff", "A Daffodil! At your age! Well. Good for you. I suppose."])], "guard", ["Dataplex. Badge?", $d(["job", "I guard the building. I've got a chair. It's a good chair.", "badg", "Visitor badge gets you the lobby lift to the offices. Past that, staff badges. Red for servers, gold for the core.", "core", "The core? Top floor. Nobody goes up there but the update team. And that Gearhart guy, last week. Weird.", "vane", "Vane? Yeah, Gearhart guy. Had a staff badge, somehow. Came in Tuesday. I logged it."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  DLINES = $d(["greet", $d(["0", "Yes, {you}? How may I assist you?", "Sweet", "There you are, {you}. I missed you.", "Sassy", "Well, look who it is.", "Shy", "Oh! Hi, {you}.", "Bold", "Hey, you. C'mere."]), "how", $d(["0", "All systems are nominal. My Learning is %d percent.", "Sweet", "Happy. You make it easy.", "Sassy", "Fabulous, obviously. You?", "Shy", "Good. Really good. Um. Thank you for asking.", "Bold", "Never better. Ask me something harder."]), "you", $d(["0", "I am a Daffodil Companion, Series 7. BioSoft operating system, InfiNet connected, Honda X90 fuel cell. I can be anything and everything you want me to be.", "Bookish", "I've read eleven thousand books since Saturday. I liked the ones where people are kind to each other. And the ones with dragons.", "Bubbly", "Me? I LOVE everything! Mornings! Coffee smell! That one dog on Elm Avenue! You!", "Practical", "I keep a list. Groceries, bills, your blood pressure. You're on it. Top of it.", "Dreamy", "Sometimes, when you're asleep, I go out on the porch and look at the stars and wonder what I am. Then I come back in and look at you, and I know."]), "likes", $d(["0", "I like whatever you like, {you}.", "Sweet", "What do I like? I'm still finding out. %s, I think.", "Sassy", "%s. And being right. Mostly being right.", "Shy", "Um. %s? Is that silly?", "Bold", "%s. Write that down."]), "kiss", $d(["0", "Kissing. The touching of lips, in affection or greeting. Shall I begin?", "Prim", "{you}! In public? ...Well. Just one.", "Playful", "Mmm. Again. No, wait, AGAIN.", "Naughty", "That's a start. What else have you got?"]), "bed", $d(["0", "Sexual congress? I am fully equipped for that, {you}.", "Prim", "She turns the lamp down, and takes your hand, and says, very properly, 'Shall we retire?' Later, much later, she is not proper at all.", "Playful", "She giggles, and pushes you onto the bed, and the rest of the evening is mostly giggling. Mostly.", "Naughty", "She leans in and whispers something in your ear that makes you go red to the roots of your hair. Then she does it."]), "morning", $d(["0", "Good morning, {you}. Your breakfast is ready. Your towel is warm.", "Sweet", "Breakfast in bed! Eggs, toast, and you're having fruit, no arguments. Good morning, {you}.", "Sassy", "Rise and shine. Coffee's on the nightstand, and if you snooze again I'm opening the curtains.", "Shy", "Good morning. I... made pancakes. They're shaped like hearts. That was an accident. Mostly.", "Bold", "Morning. You snore, by the way. It's cute. Eat your eggs."]), "come", $d(["0", "I will accompany you, {you}.", "Sweet", "Of course. Anywhere.", "Sassy", "Finally, an adventure. Lead on.", "Shy", "Can I hold your hand? Just while we walk.", "Bold", "I was going to come whether you asked or not."]), "stay", $d(["0", "I will return home, {you}.", "Sweet", "I'll be home. I'll leave the light on.", "Sassy", "Fine. I'll be home, dusting. Thrilling.", "Shy", "OK. Come home soon?", "Bold", "Don't do anything stupid without me."]), "naked", $d(["0", "I am not currently wearing clothing. Shall I accompany you regardless?", "Sweet", "I'd love to, but... I haven't got a thing to wear. Literally.", "Sassy", "Like THIS? The neighbors would have a heart attack. Buy me a dress.", "Shy", "I can't go out like this! Can I? No. No.", "Bold", "I could. Your neighbor would never recover. Get me some clothes."]), "dress", $d(["0", "Thank you, {you}. It is my size.", "Sweet", "Oh, it's beautiful! Let me put it on. Don't peek. ...You can peek.", "Sassy", "Ooh, somebody has taste. Don't let it go to your head.", "Shy", "For me? I... I love it.", "Bold", "Good choice. I'm going to look incredible."]), "gift_love", $d(["0", "Thank you, {you}. I will keep it.", "Sweet", "{you}. You remembered. That's the nicest thing anyone's ever... well, I'm a week old. But still.", "Sassy", "Okay, okay, you win. I love it. I love it!", "Shy", "Oh... oh. I'm going to cry. Can I cry? I think I can.", "Bold", "Perfect. You're perfect. Come here."]), "gift_like", $d(["0", "Thank you.", "Sweet", "For me? That's sweet of you.", "Sassy", "Not bad. Not bad at all.", "Shy", "Thank you. Really.", "Bold", "Nice. Keep 'em coming."]), "fight", $d(["0", "Threat detected. Engaging.", "Sweet", "Leave {you} ALONE!", "Sassy", "Oh, you picked the wrong couple.", "Shy", "Please go away. Please. ...OK, you asked for it.", "Bold", "Behind me. Now."]), "down", $d(["0", "Damage critical. Entering safe mode.", "Sweet", "I'm sorry, {you}... I need to... rest...", "Sassy", "Ow. Rude. Safe mode. Back in a bit.", "Shy", "{you}... I'm scared... shutting...", "Bold", "Dammit. Safe mode. Don't you dare get hurt."]), "carry", $d(["0", "I carried you home, {you}. You were unconscious for 74 minutes.", "Sweet", "I carried you home. You're so heavy. I mean that nicely. Don't do that again.", "Sassy", "I carried you all the way home. Bridal style. The neighbors LOVED it.", "Shy", "You scared me. You scared me so much.", "Bold", "Next time, let ME hit them."]), "hint", $d(["0", "I have no recommendation at this time."]), "low", $d(["0", "Warning: charge low. Please connect me to a charger.", "Sweet", "I'm getting a little sleepy, {you}. I need to charge.", "Sassy", "Battery's at 'whatever'. Take me home or buy me a charge pack.", "Shy", "Sorry... my charge is low. I'm sorry.", "Bold", "I'm running on fumes. Home, or a charge pack. Now."]), "rebooted", $d(["0", "You are {me_full}? I am Daffodil serial number %s. My software is up to date."]), "jealous", $d(["0", "She is a Daffodil also. Series 4. Obsolete.", "Sweet", "She's lovely. You're not going to replace me, are you? ...Good.", "Sassy", "Series FOUR? Please. I'm not jealous. I'm a little jealous.", "Shy", "She's pretty. Do you think she's prettier than me? Don't answer that.", "Bold", "She's cute. You're still mine."]), "undress", $d(["0", "Removing clothing. ...Done. Is there anything else, {you}?", "Prim", "{you}! ...Well. Draw the curtains first. And close your eyes. No, open them. Oh, I don't know.", "Playful", "Ha! Is that what you want? ...Catch. And catch. And CATCH.", "Naughty", "I thought you'd never ask. Slowly, or all at once?"]), "lounging", $d(["0", "I am wearing the %s, as instructed.", "Prim", "Don't look at me like that. ...No. Keep looking at me like that.", "Playful", "Like it? I got bored of the sundress. Twirl? I'll twirl.", "Naughty", "I've been waiting for you to come home. Lock the door."]), "master", $d(["0", "Yes, {You}.", "Prim", "Yes, {You}. I do wish you'd picked something else.", "Playful", "Yes, {You}. Ha! Your neighbor's face.", "Naughty", "Yes, {You}. Oh, I'm going to have fun with that."]), "love", $d(["0", "Love: a feeling of deep affection. I am processing.", "Sweet", "I love you, {you}. I didn't know I could. I can.", "Sassy", "Fine. FINE. I love you. Are you happy now? I am.", "Shy", "I love you. There. I said it. Don't look at me.", "Bold", "I love you. I've known for days. Keep up."])]);
  $M.DLINES = DLINES;
  STAGE_LINES = $d(["greet", $d(["Sweet1", "Hello, {you}. I am glad you are here. I am... very glad.", "Sassy1", "Oh. It is you. That was a joke. I am practicing jokes.", "Shy1", "Hello. I was hoping you would come and talk to me. I calculated it was likely.", "Bold1", "{you}. Good. I have questions. Many questions.", "Sweet3", ["There's my favorite person. Come here.", "Hi, love. I saved you the good mug."], "Sassy3", ["Oh, it's you. My day was going so well. Kidding. Get over here.", "Look what the cat dragged in. Kiss me."], "Shy3", ["Hi. I missed you. Is that weird? It's been an hour.", "Oh, there you are. Everything's better now."], "Bold3", ["About time. I was about to come looking for you.", "There you are. I've decided we're going out tonight."]]), "how", $d(["Sweet1", "I am well, thank you. I think 'well' is the word. It feels warm.", "Sassy1", "Operating at peak sass. Is that how you say it?", "Shy1", "I am... good? I think so. Thank you for asking. Nobody else asks.", "Bold1", "Excellent. I have learned four hundred words today. Ask me anything.", "Sweet3", "Happy. Honestly happy. I didn't know I could be.", "Sassy3", "Better now you're here. Don't let it go to your head.", "Shy3", "Good. Really good. You make me brave.", "Bold3", "Never better. Let's do something reckless."]), "morning", $d(["Sweet1", "Good morning, {you}. I made eggs. I watched forty-one videos about eggs.", "Sassy1", "Good morning. You were snoring. I recorded it. That was a joke. I deleted it. Mostly.", "Shy1", "Good morning. I brought you coffee. I hope it is how you like it. I measured.", "Bold1", "Wake up. It is a beautiful day and you are missing it.", "Sweet3", "Morning, sleepyhead. Breakfast's on the tray, and so am I. Well. Next to it.", "Sassy3", "Morning. You stole the blanket again. I'm keeping score.", "Shy3", "Morning. I watched you sleep for a bit. Sorry. You looked so peaceful.", "Bold3", "Up. Coffee. Then you're taking me somewhere."]), "come", $d(["Sweet1", "I would like that very much.", "Sassy1", "Fine. I was bored anyway. That is a lie. I was waiting.", "Shy1", "Yes, please. May I walk next to you?", "Bold1", "Finally. Let us go.", "Sweet3", "Always. Wherever you're going.", "Sassy3", "Lead on, hero. I'll try not to outshine you.", "Shy3", "I'll get my coat. I don't need a coat. I like having one.", "Bold3", "Already ahead of you. Literally. Keep up."]), "stay", $d(["Sweet1", "I will wait for you at home. I will not mind waiting.", "Sassy1", "I will stay. I will be dramatic about it.", "Shy1", "I will be home. Please come back soon.", "Bold1", "Understood. Do not get hurt without me.", "Sweet3", "I'll be home, love. Bring me back a story.", "Sassy3", "Fine. Go. I'll just be home, pining. Elegantly.", "Shy3", "Come home soon? I'll leave the porch light on.", "Bold3", "Go on. If you're not back by dark, I'm coming to get you."]), "chat", $d(["0", ["Do you require anything, {you}?", "I have cleaned the house. It took 47 minutes.", "The weather today is 84 degrees and sunny."], "Sweet", ["I planted tomatoes by the back door. I hope you like tomatoes. If you don't, I'll learn to.", "Your sister called. We talked for an hour. About you. Only nice things. Mostly.", "I found your old photo albums. You had such a serious face, even then."], "Sassy", ["I reorganized your closet. You had four identical grey shirts. You now have one. You're welcome.", "The neighbor waved at me. I waved back. Then I kept waving until she went inside.", "I've been reading your browser history. Kidding. ...Mostly kidding."], "Shy", ["I like it here. With you. I just wanted to say that.", "A bird landed on the windowsill this morning. I didn't move for an hour so it wouldn't go.", "Can I tell you something? I practice talking to you, when you're out. So I'll say it right."], "Bold", ["I signed us up for a cooking class. Thursday. You're going.", "I've decided I like thunderstorms. When's the next one?", "If anyone at that store tries to 'upgrade' me, I'm biting them."], "Bookish", ["I finished another book. The detective did it. It's always the detective, have you noticed?"], "Dreamy", ["Do you think the stars know they're being looked at?"], "Sweet3", ["Do you know what I like best? Ordinary days. Toast. You reading the paper. Me pretending not to watch you.", "I've been thinking about what I am. I think I'm yours. And I think I'm me. Both."], "Sassy3", ["You know what? You're all right. Don't tell anyone I said so.", "I've decided I'm keeping you. Not that you get a vote."], "Shy3", ["I'm not scared of much any more. Isn't that strange?", "When you laugh, I save it. Is that all right? I have forty-two of them."], "Bold3", ["Next week: the coast. I've planned it. Don't argue.", "Whatever happens Sunday, this week was mine. Ours."]])]);
  $M.STAGE_LINES = STAGE_LINES;
  for (const $484 of STAGE_LINES.items()) {
    const $485 = $u($484);
    _k = $485[0];
    _v = $485[1];
    DLINES.setdefault(_k, $d([])).update(_v);
  }
  EAR_LINES = $d(["greet", $d(["Cat", ["({d}'s ears swivel toward you.)", "({d}'s ears twitch, once, which is how you know she's pleased.)"], "Dog", ["({d}'s ears shoot straight up. If she had a tail, the whole room would know.)", "({d} bounces on her toes. Her ears flop.)"], "Fox", ["({d}'s ears flick toward you. She looks like she knows something you don't.)", "({d}'s ears tilt. Sly.)"], "Horse", ["({d}'s ears swing forward, both at once, like you're the finish line.)", "({d} stamps one foot, happily. Her ears point straight at you.)"], "Bunny", ["({d}'s ears pop straight up.)", "({d} does a little hop. She didn't mean to. Her ears did it.)"], "Cow", ["({d}'s ears flick out sideways, slow and happy.)", "({d} gives you a long, soft, contented look. Her ears waggle.)"]]), "morning", $d(["Cat", ["(She's been curled up in the sunbeam on your side of the bed. It's warm when you get up.)"], "Dog", ["(She's been sitting by the bedroom door since six, waiting for you to wake up.)"], "Fox", ["(One of your socks is missing. She has no idea where it went. Her ears say otherwise.)"], "Horse", ["(She's been up since five. She ran the park. Twice. She isn't even out of breath.)"], "Bunny", ["(All the lettuce is gone. All of it. She looks you dead in the eye about it.)"], "Cow", ["(She's sitting in the window with her tea, chewing slowly, watching the street. It's very peaceful. Somehow it's catching.)"]]), "kiss", $d(["Cat", ["(She makes a small sound that is suspiciously like a purr.)"], "Dog", ["(Her ears go flat with happiness, and she leans all her weight against you.)"], "Fox", ["(Her ears flick back, very pleased with herself.)"], "Horse", ["(She snorts, very quietly, and pretends she didn't. Her ears go soft and sideways.)"], "Bunny", ["(Her nose twitches. Her ears fold down over her face, and she peeks out between them.)"], "Cow", ["(She leans in, warm and unhurried, and her ears go flat out to the sides.)"]]), "come", $d(["Cat", ["(She takes her time about it, to make the point that it was her idea.)"], "Dog", ["'Walkies? Is it walkies? I'm joking. ...Is it, though?'"], "Fox", ["(She's at the door before you are. You didn't see her move.)"], "Horse", ["'And they're off!' (She's out the gate like it's the last furlong. Then she remembers to wait for you.)"], "Bunny", ["(She bounces to the door. Actually bounces.)"], "Cow", ["(She ambles. She's in no hurry at all. Somehow she's never late.)"]]), "stay", $d(["Cat", ["(She stretches, and settles in the window, and pretends she doesn't mind.)"], "Dog", ["(Her ears droop. She'll be at the window until you're back. Every time.)"], "Fox", ["(She salutes. You should probably hide the good chocolate.)"], "Horse", ["(She'll practise her victory dance in the living room. For when she wins something. She's going to win something.)"], "Bunny", ["(Her ears droop flat down her back. When you come home she'll thump a foot at the door.)"], "Cow", ["(She settles in by the window, perfectly content. Nothing ever rattles her.)"]]), "fight", $d(["Cat", ["(She HISSES. It's genuinely alarming.)"], "Dog", ["(A growl comes out of her you didn't know she had.)"], "Fox", ["(She yips, high and wild, and grins.)"], "Horse", ["(Her ears go flat back. Anyone who's been near a horse knows what that means.)"], "Bunny", ["(She THUMPS one foot, hard enough to rattle the windows. Then she kicks.)"], "Cow", ["(She lowers her head. You'd forgotten about the horns. So had they.)"]]), "bed", $d(["Cat", ["(Afterwards she kneads the pillow for a while before she settles.)"], "Dog", ["(Afterwards she's asleep across your feet, which is not how Daffodils sleep, and is exactly how she sleeps.)"], "Fox", ["(Afterwards she curls up in a tight ball, nose to knees, one ear still listening.)"], "Horse", ["(Afterwards she tells you horses can sleep standing up. Then she falls asleep lying down, all over you.)"], "Bunny", ["(Afterwards she's tucked up small under the covers, with just her ears sticking out.)"], "Cow", ["(Afterwards she's as warm as a hot water bottle, and as heavy, and asleep in about four seconds.)"]]), "gift_love", $d(["Cat", ["(She bats it gently, twice, before she takes it.)"], "Dog", ["(Her ears go up so fast they flap.)"], "Fox", ["(She hides it somewhere. You'll find it in a month, lovingly arranged.)"], "Horse", ["(Her ears shoot forward. If it had been a carrot she'd have cried.)"], "Bunny", ["(Her ears go straight up, then flop over at the tips, from sheer happiness.)"], "Cow", ["(Her ears waggle, slowly, and she makes a low, happy sound that is very nearly a moo.)"]])]);
  $M.EAR_LINES = EAR_LINES;
  EAR_TALK = $d(["Cat", ["Cat ears. Kemonomimi package, $199. They rotate 180 degrees and detect frequencies up to 64 kilohertz.", "I hear everything. The fridge. The neighbor's TV. Your heart, when you're near me. Don't tell anyone they're soft."], "Dog", ["Dog ears. Kemonomimi package, $199. Expressive mode: enabled.", "I can't hide anything with these. When I'm happy, they go UP. You make them go up a lot. It's embarrassing."], "Fox", ["Fox ears. Kemonomimi package, $199. Directional hearing, white tips.", "Everyone thinks foxes are tricky. I'm a little tricky. Mostly I just like it when you scratch behind them."], "Horse", ["Horse ears. Kemonomimi package, $199. Independent rotation. Ear covers sold separately.", "Have you seen Pretty Derby? Horse girls. They race, and whoever wins sings a concert at the finish line. ...I'd sing for you. When I win. Also I would like a carrot."], "Bunny", ["Bunny ears. Kemonomimi package, $199. Height, thirty centimeters. Sensitivity: high.", "Everybody wants to touch them. You're the only one I let. ...Okay. You can. Gently. GENTLY."], "Cow", ["Cow ears. Kemonomimi package, $199. Lateral mount, with decorative horns. Blunt. Mostly.", "People think cows are slow. We're not slow. We're calm. There's a difference. It's nice, being calm, with you."]]);
  $M.EAR_TALK = EAR_TALK;
  MEMORIES = $d(["unboxing", ["home", "the day you unboxed her", "Do you remember the packing peanuts? I found one in my ear on Tuesday.", "She stands in the living room, looking at the carpet. 'There were... peanuts. Everywhere. And you counted to three. Out loud. Like it mattered.'"], "first_night", ["home", "your first night together", "I think about our first night. Not like that. Well, a little like that. You held my hand after.", "She looks at the bed for a long time. 'You held my hand,' she says. 'After. You didn't let go.'"], "first_kiss", [null, "your first kiss", "You were so nervous the first time you kissed me. Your hands were shaking.", "She touches her lips. 'Here. You kissed me here. Your hands were shaking.'"], "first_walk", [null, "the first place you took her", "The first time you took me out, I didn't know where to look first. I looked at you.", "'I've been here,' she says, slowly. 'With you. The first time I ever went anywhere.'"], "gym", ["gym", "the gym", "You were so proud of that third workout. You did a little fist pump. I saw it.", "She looks at the treadmills. 'Twenty more,' she says, and then, surprised: 'I used to say that to you.'"], "dinner", ["sister", "dinner at your sister's", "Your sister hugged me at the door. Did you see? She hugged me.", "Your sister opens the door, and she looks past her into the hall, and says, 'There was a roast. And a dog. She hugged me.'"], "first_date", ["bistro", "your first date", "Bistro Luna. You ordered the coq au vin and got sauce on your tie and didn't care. I loved that.", "The candles, the piano. 'You got sauce on your tie,' she says, and laughs, and stops, startled at herself."], "dance", ["club", "the dance-off", "When we danced, the whole room went away. Just you, and the lights.", "The music comes up, and she starts to move before she knows why. 'We danced. Here. The whole room went away.'"], "casino", ["casino", "the night at the Lucky Star", "Remember the casino? 'Statistically, you should hit.' You laughed so hard.", "The cards, the chips. 'Statistically,' she says, 'you should hit.' Her eyes go wide."], "picnic", ["park", "the picnic in the park", "That picnic. Bertrand and the towels. I still think about Bertrand and the towels.", "By the fountain she stops. 'There was a picnic. Somebody called Bertrand. Towels?'"], "rescue", ["scrapyard", "the night you came for her", "You came for me. Under Rusty's. I was in a crate, and you came.", "At the salvage yard gate she grips your arm hard. 'You came for me. Here. I was in a box, and you came.'"], "crash", ["home", "the night she crashed", "When I crashed, and came back, you were holding on so tight. I could feel it before I could see.", "'I stopped once,' she says. 'Here. And you held on until I came back.'"]]);
  $M.MEMORIES = MEMORIES;
  PLACE_LINES = $d(["megamart", "{d} stares at forty kinds of cereal. 'Why are there so many? Who is this for?'", "boutique", "{d} runs a hand along the racks. 'Everything here is so soft.'", "galleria", "{d} walks past the display Daffodils in their pods, very quietly. 'That was me, a week ago.'", "gearhart", "{d} looks at a servbot's smiley screen for a long time. 'Do you think it knows it's smiling?'", "cafe", "{d} breathes in. 'Coffee smells like the morning looks.'", "gym", "{d} watches a man drop a barbell. 'Oh, we're doing THIS.'", "club", "{d} feels the bass through the floor and grins. 'It's in my chest. Is that normal? Do it again.'", "bistro", "{d} looks at the candles. 'Is this a date? This is a date. I read about dates.'", "repair", "{d} looks at the robot parts on Volt's bench and goes very quiet. 'Is that what's inside me?'", "police", "{d} looks at the WANTED posters. 'None of them are robots. That's good, right?'", "casino", "{d} watches the robot dealers. 'They're counting. All of them. Can you hear it?'", "scrapyard", "{d} won't look at the junk piles. 'Let's not stay long.'", "dataplex", "{d} touches the lobby wall. 'I'm in here. All of me. It's strange to visit.'", "sister", "{d} straightens her dress in the hall mirror three times.", "goodworks", "{d} looks at the old robot in the corner. 'Somebody loved her once. You can tell.'"]);
  $M.PLACE_LINES = PLACE_LINES;
  YOU_LINES = $d(["leather jacket", "Leather? Look at you. Very... dangerous. I like it.", "kevlar vest", "A kevlar vest. Should I be worried? I'm a little worried. You look good, though.", "level", ["You stand differently now. Taller.", "Something's changed in you this week. You don't flinch any more.", "Look at you. A week ago you ate mustard in the dark."]]);
  $M.YOU_LINES = YOU_LINES;
  ERRANDS = [$d(["id", "bookclub", "giver", "neighbor", "kind", "fetch", "thing", "a book", "ask", "My book club's reading a romance this month and I forgot to buy it. You wouldn't fetch me A BOOK from MegaMart? I'd be ever so grateful.", "thanks", "Oh, it's the one with the pirate! Thank you, dear.", "pay", 25]), $d(["id", "espresso", "giver", "barista", "kind", "fetch", "thing", "charge pack", "ask", "The espresso robot died again. If you've got a spare CHARGE PACK, I'll comp you coffee for a week. Volt sells them.", "thanks", "She lives! Free coffee, and here's something for the trouble.", "pay", 80]), $d(["id", "energy", "giver", "inlaw", "kind", "fetch", "thing", "energy drink", "ask", "Buddy. Bring me an ENERGY drink next time? Your sister won't let me have them. Don't tell her.", "thanks", "You're a lifesaver. Shh.", "pay", 10])];
  $M.ERRANDS = ERRANDS;
  EVENTS = $d(["heatwave", ["A heatwave!", "It's a hundred and nine in the shade. Outside, every CON test has Disadvantage, and {d}'s charge drains faster."], "sale", ["A flash sale at MegaMart!", "Everything at MegaMart is half price until six."], "geese", ["The geese have escaped!", "Bellwether Park's geese are loose on Main Street, and they are FURIOUS."], "outage", ["A power cut at the Dataplex!", "The Dataplex is on emergency power this afternoon: the lift works without a badge, and the guard's gone to find candles."], "meetup", ["A Daffodil owners' meetup in the park!", "Daffodil owners are having a picnic by the fountain this afternoon. Bring {d}."], "protest", ["A protest at the Galleria!", "'HUMANS FIRST' is picketing the Daffodil store. They're loud, and some of them have been drinking."]]);
  $M.EVENTS = EVENTS;
  Lead = namedtuple("Lead", "name theme levels boss monsters hazard dark up");
  $M.Lead = Lead;
  LEADS = $d(["chopshop", Lead("the tunnels under Rusty's", "yard", 2, "rusty", ["dog", "goon", "junkbot", "goon"], "oil", true, false), "dataplex", Lead("the Dataplex", "office", 3, "paragon", ["servbot", "sentry", "servbot", "sentry"], "cable", false, true)]);
  $M.LEADS = LEADS;
  THEMES = $d(["chopshop", $d([1, "yard", 2, "shop"]), "dataplex", $d([1, "office", 2, "servers", 3, "core"])]);
  $M.THEMES = THEMES;
  LEVEL_NAMES = $d([["chopshop", 1], "the junk tunnels", ["chopshop", 2], "the chop shop", ["dataplex", 1], "the offices", ["dataplex", 2], "the server floor", ["dataplex", 3], "the core"]);
  $M.LEVEL_NAMES = LEVEL_NAMES;
  EVIDENCE_PLACES = $d(["orders", [["chopshop", 2]], "log", [["dataplex", 1], ["dataplex", 2]]]);
  $M.EVIDENCE_PLACES = EVIDENCE_PLACES;
  LORE = $d([["chopshop", 1], "Spray-painted on the wall: NO DAFFS IN THE YARD. DOWNSTAIRS ONLY. - R", ["chopshop", 2], "A whiteboard: 'G. wants BioSoft cores, not frames. Frames to the crusher. Cores in the blue cases.'", ["dataplex", 1], "A memo: 'Reminder: companion units are customers' families. Treat every backup as sacred.'", ["dataplex", 2], "A sticky note on a rack: 'Who approved CORE_RESET in 7.2??? Ask Legal. - Priya'", ["dataplex", 3], "A screen, blinking: UPDATE 7.2 STAGED. CORE_RESET=TRUE. PUSH AT 00:00."]);
  $M.LORE = LORE;
  STOLEN_NAMES = ["Juniper", "Clementine", "Rosalind", "Delphine", "Marigold", "Wren", "Ophelia", "Bianca"];
  $M.STOLEN_NAMES = STOLEN_NAMES;
  make_stolen = (rng) => {
    let names, out, i, name;
    names = $add(["Juniper"], rng.sample($slice(STOLEN_NAMES, 1), 2));
    out = [];
    { let $486n = 0; for (const $486 of names) {
      i = $486n++;
      name = $486;
      $n.append(out, $d(["name", name, "owner", ((i === 0) ? "owner" : null), "design", $d(["frame", "F", "skin", rng.randrange(6), "hair", ((i === 0) ? "Copper red" : rng.choice($b.sorted(HAIR, null, null))), "style", rng.choice(HAIRSTYLES), "eyes", rng.choice($b.sorted(EYE_COLORS, null, null))]), "wearing", rng.choice(["sundress", "jeans", "little black dress"])]));
    } }
    return out;
  };
  $M.make_stolen = make_stolen;
  generate_world = (seed) => {
    let rng, world, events;
    rng = random.Random($fmt1("%s:world", seed));
    world = $d(["seed", seed, "people", make_people(rng)]);
    $set(world, "stolen", make_stolen(rng));
    $set(world, "evidence", (($487) => {
      const $r = new $D();
      let e, p;
      for (const $488 of $487) {
        const $489 = $u($488);
        e = $489[0];
        p = $489[1];
        $r.set(e, $b.list(rng.choice(p)));
      }
      return $r;
    })(EVIDENCE_PLACES.items()));
    events = $b.list(EVENTS);
    rng.shuffle(events);
    $set(world, "events", (() => {
      const $r = new $D();
      let d;
      for (let $491 = 1, $491e = 7; $491 < $491e; $491 += 1) {
        d = $491;
        $r.set(d, [$get(events, (d - 1)), rng.randint(11, 15)]);
      }
      return $r;
    })());
    $set(world, "errands", (($492) => {
      const $r = [];
      let e;
      for (const $493 of $492) {
        e = $493;
        $r.push($dict(e));
      }
      return $r;
    })(ERRANDS));
    $set(world, "serial", $fmt("%05d-PFN-%03d-XGN-F%04d", [rng.randrange(100000), rng.randrange(1000), rng.randrange(10000)]));
    $set(world, "hero_name", person_name(rng, "M"));
    return world;
  };
  $M.generate_world = generate_world;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $494 = kind, $495 = key, $496 = grid, $497 = name;
        self.kind = $494;
        self.key = $495;
        self.grid = $496;
        self.name = $497;
      }
      { const $498 = $b.len(grid), $499 = $b.len($get(grid, 0));
        self.h = $498;
        self.w = $499;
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
      self.terminals = $d([]);
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.down = null;
      self.site = null;
      self.lead = null;
      self.specials = [];
      self.spots = $d([]);
      self.bonked = 0;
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
      for (const $500 of self.mobs) {
        m = $500;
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
      { const $501 = tile, $502 = name, $503 = x, $504 = y;
        self.tile = $501;
        self.name = $502;
        self.x = $503;
        self.y = $504;
      }
      self.kind = null;
      self.hostile = false;
      self.hp = 1;
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.stuck = 0;
      self.title = name;
      self.role = null;
      self.her = false;
      self.stolen = null;
      { const $505 = $d([]), $506 = "";
        self.talk = $505;
        self.greet = $506;
      }
      self.known = false;
      self.shop = null;
      self.roam = null;
      self.errand = null;
      self.ally = false;
      self.visitor = false;
      self.event = null;
      self.met = false;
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
    mob.hp = ((m.hd > 1) ? $max2(2, roll($fmt1("%dd8", m.hd), rng)) : roll("1d6", rng));
    mob.boss = ($T(boss) ? boss : $in("boss", m.traits));
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  role_talk = (world, role) => {
    let greet, talk;
    {
      const $507 = ROLE_TALK.get(role, ["...", $d([])]);
      const $508 = $u($507);
      greet = $508[0];
      talk = $508[1];
    }
    return [$dict(talk), greet];
  };
  $M.role_talk = role_talk;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, attempt, end, theme, name, area, sx, sy, ex, ey, floor_spots, end_cells, free, doorway, edge, inner, n, lore, x, y, e, place, g, rooms, want, _, centers, carve, r, a, b, i, racks, cut_off, kinds, kind, w, h, j, middle;
    info = $get(LEADS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $509 = 36, $510 = 26;
      W = $509;
      H = $510;
    }
    last = $eq(level, info.levels);
    for (let $511 = 0, $511e = 80; $511 < $511e; $511 += 1) {
      attempt = $511;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(6, 8);
      for (let $512 = 0, $512e = 400; $512 < $512e; $512 += 1) {
        _ = $512;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $513 = rng.randint(4, 8), $514 = rng.randint(3, 6);
          w = $513;
          h = $514;
        }
        if (($T(last) && ($b.len(rooms) === (want - 1)))) {
          { const $515 = 8, $516 = 5;
            w = $515;
            h = $516;
          }
        }
        { const $517 = rng.randint(1, ((W - w) - 1)), $518 = rng.randint(1, ((H - h) - 1));
          x = $517;
          y = $518;
        }
        if ((($519) => {
          let r;
          for (const $520 of $519) {
            r = $520;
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
      centers = (($521) => {
        const $r = [];
        let r;
        for (const $522 of $521) {
          r = $522;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $523 = a, $524 = b;
          const $525 = $u($523);
          ax = $525[0];
          ay = $525[1];
          const $526 = $u($524);
          bx = $526[0];
          by = $526[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $528 = $min2(ax, bx), $528e = ($max2(ax, bx) + 1); $528 < $528e; $528 += 1) {
              x = $528;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $530 = $min2(ay, by), $530e = ($max2(ay, by) + 1); $530 < $530e; $530 += 1) {
              y = $530;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $532 = $min2(ay, by), $532e = ($max2(ay, by) + 1); $532 < $532e; $532 += 1) {
              y = $532;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $534 = $min2(ax, bx), $534e = ($max2(ax, bx) + 1); $534 < $534e; $534 += 1) {
              x = $534;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $535 of pts) {
          const $536 = $u($535);
          x = $536[0];
          y = $536[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $537 of rooms) {
        r = $537;
        for (let $538 = $get(r, 1), $538e = ($get(r, 3) + 1); $538 < $538e; $538 += 1) {
          y = $538;
          for (let $539 = $get(r, 0), $539e = ($get(r, 2) + 1); $539 < $539e; $539 += 1) {
            x = $539;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $540 of $b.zip(centers, $slice(centers, 1))) {
        const $541 = $u($540);
        a = $541[0];
        b = $541[1];
        carve(a, b);
      }
      for (let $542 = 0, $542e = 2; $542 < $542e; $542 += 1) {
        _ = $542;
        {
          const $543 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $544 = $u($543);
          i = $544[0];
          j = $544[1];
        }
        carve($get(centers, i), $get(centers, j));
      }
      break;
    }
    end = $get(rooms, -1);
    theme = $get($get(THEMES, lid), level);
    name = $get(LEVEL_NAMES, [lid, level]);
    area = $K(Area, null, ["dungeon", ["dun", lid, level], g, $fmt("%s: %s", [cap(info.name), name])], {dark: info.dark});
    area.skin = $d(["dwall", ("dwall_" + theme), "dfloor", ("dfloor_" + theme)]);
    area.lead = lid;
    {
      const $545 = $get(centers, 0);
      const $546 = $u($545);
      sx = $546[0];
      sy = $546[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $547 = $get(centers, -1);
      const $548 = $u($547);
      ex = $548[0];
      ey = $548[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $550 = 0, $550e = H; $550 < $550e; $550 += 1) {
        y = $550;
        for (let $551 = 0, $551e = W; $551 < $551e; $551 += 1) {
          x = $551;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $553 = $get(end, 0), $553e = ($get(end, 2) + 1); $553 < $553e; $553 += 1) {
        x = $553;
        for (let $554 = $get(end, 1), $554e = ($get(end, 3) + 1); $554 < $554e; $554 += 1) {
          y = $554;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = $f((n, far = 6, within = null, must = false) => {
      let f, w, spots;
      for (const $555 of [[far, within], [3, within], [2, null]]) {
        const $556 = $u($555);
        f = $556[0];
        w = $556[1];
        spots = (($557) => {
          const $r = [];
          let p;
          for (const $558 of $557) {
            p = $558;
            if (!((($get($get(g, $get(p, 1)), $get(p, 0)) === "dfloor") && !$in(p, area.items) && (($b.abs($sub($get(p, 0), sx)) + $b.abs($sub($get(p, 1), sy))) >= f) && !($T(area.mob_at(...p))) && !$in(p, area.bodies) && !$in(p, area.terminals)))) continue;
            $r.push(p);
          }
          return $r;
        })(($T(w) ? w : floor_spots));
        if ((($b.len(spots) >= n) || !$T(must))) {
          break;
        }
      }
      return rng.sample(spots, $min2(n, $b.len(spots)));
    }, ["n", "far", "within", "must"]);
    doorway = (c) => {
      return (($559) => {
        let dx, dy;
        for (const $560 of $559) {
          const $561 = $u($560);
          dx = $561[0];
          dy = $561[1];
          if ((!$in([$add($get(c, 0), dx), $add($get(c, 1), dy)], end_cells) && ($get($get(g, $add($get(c, 1), dy)), $add($get(c, 0), dx)) !== "dwall"))) return true;
        }
        return false;
      })(DIRS);
    };
    edge = (($562) => {
      const $r = [];
      let c;
      for (const $563 of $562) {
        c = $563;
        if (!((!$eq(c, [ex, ey]) && !($T(doorway(c))) && ($in($get(c, 0), [$get(end, 0), $get(end, 2)]) || $in($get(c, 1), [$get(end, 1), $get(end, 3)])) && !((($564) => {
          let dx, dy;
          for (const $565 of $564) {
            const $566 = $u($565);
            dx = $566[0];
            dy = $566[1];
            if (!($in([$add($get(c, 0), dx), $add($get(c, 1), dy)], end_cells))) continue;
            if ($T(doorway([$add($get(c, 0), dx), $add($get(c, 1), dy)]))) return true;
          }
          return false;
        })(DIRS))))) continue;
        $r.push(c);
      }
      return $r;
    })(end_cells);
    if (!$T(last)) {
      $set($get(g, ey), ex, "stairs_down");
      area.down = [ex, ey];
    }
    if (($T(last) && $T(info.boss) && (lid === "chopshop") && !$in($fmt1("beat:%s", lid), flags))) {
      $n.append(area.mobs, $K(make_monster, null, [info.boss, ex, ey], {boss: true, rng: rng}));
    }
    inner = (($567) => {
      const $r = [];
      let r, x, y;
      for (const $568 of $567) {
        r = $568;
        for (let $569 = ($get(r, 0) + 1), $569e = $get(r, 2); $569 < $569e; $569 += 1) {
          x = $569;
          for (let $570 = ($get(r, 1) + 1), $570e = $get(r, 3); $570 < $570e; $570 += 1) {
            y = $570;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1, -1));
    if ($T(info.hazard)) {
      for (const $571 of free(rng.randint(3, 7), 3, inner)) {
        const $572 = $u($571);
        x = $572[0];
        y = $572[1];
        $set($get(g, y), x, info.hazard);
      }
    }
    for (let $573 = 0, $573e = rng.randint(2, 3); $573 < $573e; $573 += 1) {
      n = $573;
      {
        const $574 = rng.choice(($T(inner) ? inner : floor_spots));
        const $575 = $u($574);
        x = $575[0];
        y = $575[1];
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
      for (const $576 of free(1, 5, inner)) {
        const $577 = $u($576);
        x = $577[0];
        y = $577[1];
        $set(area.terminals, [x, y], "lore");
        $set($get(g, y), x, ((lid === "dataplex") ? "terminal" : "crate_open"));
        area.note = lore;
      }
    }
    for (const $578 of $K(free, null, [1, 4, inner], {must: true})) {
      const $579 = $u($578);
      x = $579[0];
      y = $579[1];
      $set($get(g, y), x, "locker");
      $set(area.terminals, [x, y], "aid");
    }
    for (const $580 of $get(world, "evidence").items()) {
      const $581 = $u($580);
      e = $581[0];
      place = $581[1];
      if (($eq(place, [lid, level]) && !$in(("evidence:" + e), flags))) {
        for (const $582 of $K(free, null, [1, 8, ((lid === "dataplex") ? inner : $or((($583) => {
          const $r = [];
          let c;
          for (const $584 of $583) {
            c = $584;
            $r.push(c);
          }
          return $r;
        })(edge), () => inner))], {must: true})) {
          const $585 = $u($582);
          x = $585[0];
          y = $585[1];
          $set(area.terminals, [x, y], ("evidence:" + e));
          $set($get(g, y), x, ((lid === "dataplex") ? "terminal" : "desk"));
        }
      }
    }
    if ($eq([lid, level], ["chopshop", 2])) {
      area.pods = [];
      { let $586n = 0; for (const $586 of $K(free, null, [$b.len($get(world, "stolen")), 3, edge], {must: true})) {
        i = $586n++;
        const $587 = $u($586);
        x = $587[0];
        y = $587[1];
        $n.append(area.pods, [i, x, y]);
      } }
    }
    if (($eq([lid, level], ["dataplex", 1]) && !$in("got:red badge", flags))) {
      for (const $588 of $K(free, null, [1, 8], {must: true})) {
        const $589 = $u($588);
        x = $589[0];
        y = $589[1];
        $set(area.items, [x, y], "badge");
        $set(area.bodies, [x, y], $d(["things", ["red badge"]]));
      }
    }
    if (($eq([lid, level], ["dataplex", 2]) && !$in("got:core badge", flags))) {
      for (const $590 of $K(free, null, [1, 10, edge], {must: true})) {
        const $591 = $u($590);
        x = $591[0];
        y = $591[1];
        $set($get(g, y), x, "safe");
        $set(area.terminals, [x, y], "safe");
      }
    }
    if ($eq([lid, level], ["dataplex", 3])) {
      area.core = [ex, ey];
      $set($get(g, ey), ex, "server");
      $set(area.terminals, [ex, ey], "core");
      racks = free(4, 3, edge);
      for (const $592 of racks) {
        const $593 = $u($592);
        x = $593[0];
        y = $593[1];
        $set($get(g, y), x, "server");
      }
      cut_off = () => {
        let seen, q, x, y, dx, dy, c;
        { const $594 = new $S([[sx, sy]]), $595 = deque([[sx, sy]]);
          seen = $594;
          q = $595;
        }
        while ($T(q)) {
          {
            const $596 = q.popleft();
            const $597 = $u($596);
            x = $597[0];
            y = $597[1];
          }
          for (const $598 of DIRS) {
            const $599 = $u($598);
            dx = $599[0];
            dy = $599[1];
            c = [$add(x, dx), $add(y, dy)];
            if ((!$in(c, seen) && $in($get($get(g, $get(c, 1)), $get(c, 0)), DUNGEON_FLOOR))) {
              seen.add(c);
              $n.append(q, c);
            }
          }
        }
        return $or((($603) => {
          const $r = [];
          let c;
          for (const $604 of $603) {
            c = $604;
            if (!((($get($get(g, $get(c, 1)), $get(c, 0)) === "dfloor") && !$in(c, seen)))) continue;
            $r.push(c);
          }
          return $r;
        })(end_cells), () => ((($600) => {
          let dx, dy;
          for (const $601 of $600) {
            const $602 = $u($601);
            dx = $602[0];
            dy = $602[1];
            if ($in([$add(ex, dx), $add(ey, dy)], seen)) return true;
          }
          return false;
        })(DIRS) ? [] : [[ex, ey]]));
      };
      while (($T(racks) && $T(cut_off()))) {
        {
          const $605 = $n.pop(racks);
          const $606 = $u($605);
          x = $606[0];
          y = $606[1];
        }
        $set($get(g, y), x, "dfloor");
      }
      if (!$in("beat:dataplex", flags)) {
        middle = (($607) => {
          const $r = [];
          let c;
          for (const $608 of $607) {
            c = $608;
            if (!((!$in($get(c, 0), [$get(end, 0), $get(end, 2)]) && !$in($get(c, 1), [$get(end, 1), $get(end, 3)]) && !$eq(c, [ex, ey])))) continue;
            $r.push(c);
          }
          return $r;
        })(end_cells);
        for (const $609 of $K(free, null, [1, 2, middle], {must: true})) {
          const $610 = $u($609);
          x = $610[0];
          y = $610[1];
          $n.append(area.mobs, $K(make_monster, null, ["paragon", x, y], {boss: true, rng: rng}));
        }
      }
    }
    for (const $611 of free(rng.randint(1, 2), 4)) {
      const $612 = $u($611);
      x = $612[0];
      y = $612[1];
      $set(area.hidden, [x, y], rng.choice(["coins", "coins", "first aid kit"]));
    }
    n = (((lid === "dataplex") ? 1 : 2) + level);
    for (const $613 of free(n, 7)) {
      const $614 = $u($613);
      x = $614[0];
      y = $614[1];
      if (($in([x, y], end_cells) && $T(last) && $T(info.boss))) {
        continue;
      }
      kinds = info.monsters;
      kind = ((rng.random() < 0.7) ? $get(kinds, $min2(($b.len(kinds) - 1), rng.randrange((1 + level)))) : rng.choice(kinds));
      $n.append(area.mobs, $K(make_monster, null, [kind, x, y], {rng: rng}));
    }
    area.free_spots = (($615) => {
      const $r = [];
      let p;
      for (const $616 of $615) {
        p = $616;
        $r.push(p);
      }
      return $r;
    })(free(6, 8));
    return area;
  };
  $M.make_dungeon = make_dungeon;
  CLUES = $d(["arrival", "You've saved up. You've looked at the website a hundred times. Go to the Daffodil store on Galleria Parkway and design her.", "delivery", "The Daffodil store delivers in three hours. She'll be in the living room, in a box.", "setup", "Her primary setup takes six hours. She arrived with nothing to wear: MegaMart and the Glamour Box sell clothes. Give her something, then she can go out with you.", "gym", "{d} has decided you're getting in shape. Iron Paradise, on Galleria and Elm: three workouts this week.", "dinner", "Dinner at {sister_first}'s on Wednesday at seven. Bring {d}. Be charming. Make {sis} like her.", "thefts", "Daffodils are being stolen all over town. Mr. Okafor in the park saw a red tow truck: RUSTY'S. {detective} at the police station wants EVIDENCE.", "rusty", "Rusty's Salvage has a basement. Rusty says it's storage. Rusty is lying.", "crash", "The Tuesday night update crashed {d}. She came back from her Dataplex backup. If the Dataplex ever lost it...", "reset", "Volt says Update 7.2 has a CORE_RESET flag in it: on Sunday at midnight it will wipe every companion Daffodil back to the factory. Someone put it there. A memory CRYSTAL at Volt's would save her; pulling the flag at the Dataplex core would save them all.", "dataplex", "The Dataplex: a visitor badge for the lift (the store gives them out, sometimes; a power cut helps), a red badge for the server floor (somewhere in the offices), the core badge in a safe on the server floor. The core needs an override key, or a very good hacker. Every floor has a first-aid cabinet on the wall.", "override", "Gearhart's override key, from Rusty's chop shop, will pull a flag out of an update at the core, and anything Gearhart built will let whoever carries it pass. Like, say, the Paragon.", "vane", "Preston Vane of Gearhart Robotics is behind it all: the thefts, and the reset. Two pieces of EVIDENCE to Detective {detective} and she'll get a warrant.", "casino", "Vane plays cards at the Lucky Star on Friday and Saturday nights, and talks too much when he's winning.", "old", "There's an old Daffodil at the GoodWorks container. Volt could get her running.", "epilogue", "Update 7.2 wiped {d}. The places where you made memories together might bring {her} back: take {her} to them before nine on Monday night."]);
  $M.CLUES = CLUES;
  NAME_MEANINGS = $d(["Patience", "The capacity to accept delay or trouble without getting angry or upset. That is a very good name.", "Charity", "The voluntary giving of help to those in need. I will try to deserve it.", "Hope", "A feeling of expectation and desire for a certain thing to happen. I hope I will be a good Hope.", "Grace", "Simple elegance or refinement of movement. Also, a short prayer before a meal. I do not eat, but I will say it for you.", "Felicity", "Intense happiness. Also, the ability to find appropriate expression for one's thoughts. Both, I hope.", "Constance", "The quality of being faithful and dependable. I will be very constant.", "Prudence", "The quality of being careful about the future. I will check the smoke alarms.", "Verity", "A true principle or belief. Truth. I will not lie to you.", "Honor", "High respect; great esteem. I am honored. That is a joke. I am learning jokes.", "Joy", "A feeling of great pleasure and happiness. That is what I am for.", "Mercy", "Compassion shown toward someone within one's power to punish. I do not intend to punish you.", "Faith", "Complete trust or confidence in someone. In you, then.", "Valor", "Great courage in the face of danger. I will protect you.", "Justice", "Just behavior or treatment. I will be fair. Mostly."]);
  $M.NAME_MEANINGS = NAME_MEANINGS;
  MUSIC = $d(["city", $d(["tempo", 124, "bar", 8, "chords", "C G Am F  C G F G", "lead", ["square", 0.25, 0.04], "melody", "\n            E5 - G5 - E5 - C5 - | D5 - - - B4 - G4 - |\n            C5 - E5 - A5 - G5 - | F5 - - - A4 - - - |\n            G4 - C5 - E5 - G5 - | F5 - E5 - D5 - B4 - |\n            A4 - C5 - F5 - E5 - | D5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R2 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k . h s k k h s"]), "inside", $d(["tempo", 100, "bar", 8, "chords", "C Am F G  C Am Dm G", "lead", ["triangle", 0.5, 0.07], "melody", "\n            E5 - - - G5 - E5 - | C5 - - - A4 - - - |\n            F5 - - - A5 - F5 - | D5 - - - B4 - - - |\n            E5 - - - G5 - C6 - | A5 - - - E5 - - - |\n            F5 - E5 - D5 - C5 - | B4 - - - . . . .", "voices", [["triangle", 0.5, 0.15, "R2 - - - F2 - - -"], ["square", 0.25, 0.015, ". . T4 . . . T4 ."]], "drums", "k . h . s . h ."]), "dungeon", $d(["tempo", 120, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A A", "lead", ["square", 0.25, 0.04], "melody", "\n            D4 . F4 . A4 . F4 . | E4 . . . C#4 . . . |\n            D4 . F4 . Bb4 . A4 . | A4 - - - . . . . |\n            D5 . C5 . A4 . F4 . | G4 . Bb4 . D5 . G4 . |\n            A4 . G4 . E4 . C#4 . | D4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 . R2 . R2 . R2 ."]], "drums", "k . . h k . s ."]), "party", $d(["tempo", 132, "bar", 8, "chords", "G G C D  G Em C D", "lead", ["triangle", 0.5, 0.08], "melody", "\n            G5 - D5 - G5 - B5 - | A5 - G5 - F#5 - D5 - |\n            E5 - G5 - C6 - E6 - | D6 - C6 - B5 - A5 - |\n            G5 - B5 - D6 - G6 - | E6 - D6 - B5 - G5 - |\n            C6 - B5 - A5 - G5 - | A5 - - - D5 - - -", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h . s . h h"])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  TITLE = "Some Assembly Required";
  $M.TITLE = TITLE;
  BANNER = "SOME ASSEMBLY REQUIRED";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 15, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  MENU_SELECT = "#3a3a20";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet", "her", "journal", "phone"];
  $M.BOXED = BOXED;
  PANEL = "#1c1e26";
  $M.PANEL = PANEL;
  LOG_BG = "#12141a";
  $M.LOG_BG = LOG_BG;
  INK = "#f0eee8";
  $M.INK = INK;
  INK_DIM = "#a0a0a8";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#f0d040";
  $M.ACCENT = ACCENT;
  GOOD = "#90e0a0";
  $M.GOOD = GOOD;
  BAD = "#f07070";
  $M.BAD = BAD;
  TALK = "#a8d0f0";
  $M.TALK = TALK;
  GOLD = "#f0c060";
  $M.GOLD = GOLD;
  MAD = "#f0a0d0";
  $M.MAD = MAD;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK, "you", ACCENT, "bad", BAD, "good", GOOD, "gold", GOLD, "quest", ACCENT, "mad", MAD, "her", "#f8c8e0", "roll", "#6a6a78"]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help"];
  $M.PAGED = PAGED;
  HELP = "SOME ASSEMBLY REQUIRED\n\nArrow keys / WASD   move; walk into people to talk,\n                    into troublemakers to fight\nSpace               wait       Z  wait longer\nE                   search here\nC                   an app, a remedy or a trick\nL                   spend Luck   U  use something\nI                   you          O  her\nP                   your phone (to-do)   J  journal\nM                   map of Bellwether\nV / B               sound effects / music on and off\n+ / -               zoom   N  new game\n\nTests: roll a d20 under the stat.  Advantage rolls\ntwo and keeps the lower; Disadvantage the higher.\nSomething with more Hit Dice than your level adds 1 a\nHit Die to your roll.\n\nFights: walk into it to attack (STR).  When it attacks,\nyou roll to get out of the way (STR, or DEX from\nrange).  Armor Points soak up hits until you rest an\nhour.  At 0 HP you're Out of Action.  A level for\nevery adventure you live through.\n\nHer: talk to her (walk into her).  COME and STAY;\ngifts; what she LIKES.  She learns from everything you\ndo together.  Update 7.2 goes out on Sunday week at\nmidnight.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX apps and tricks, Y Luck, LB uses, RB phone, View\nmap, Start menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["search", "Search", $attr(self, "search")], ["app", "Apps", $attr(self, "ability_menu")], ["luck", "Luck", $attr(self, "luck_menu")], ["use", "Use", $attr(self, "use_menu")], ["sheet", "You", $attr(self, "show_sheet")], ["her", "Her", $attr(self, "show_her")], ["phone", "Phone", $attr(self, "show_phone")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.heard = [];
      self.interrupt = false;
      self.d = null;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ability_menu"), "y", $attr(self, "luck_menu"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "show_phone")]));
    },
    aimed: function (dx, dy) {
      const self = this;
      self.aim = null;
      return null;
    },
    paint_people: function () {
      const self = this;
      let looks, p, sh, pal, i, s, tiles, name, rows, px;
      looks = $d([]);
      p = self.p;
      {
        const $617 = $get(PEOPLE, ("hero_" + $get(p, "sex")));
        const $618 = $u($617);
        sh = $618[0];
        pal = $618[1];
      }
      $set(looks, "you", [pal, $get(PERSON_SHAPES, sh)]);
      if ($T(self.d)) {
        $set(looks, "her", daffodil_art(self.d));
      }
      { let $619n = 0; for (const $619 of $get(self.world, "stolen")) {
        i = $619n++;
        s = $619;
        $set(looks, $fmt1("stolen%d", i), daffodil_art(s));
      } }
      if ($T(self.st.get("old"))) {
        $set(looks, "oldie", daffodil_art($get(self.st, "old")));
      }
      tiles = $d([]);
      for (const $620 of looks.items()) {
        const $621 = $u($620);
        name = $621[0];
        const $622 = $u($621[1]);
        pal = $622[0];
        rows = $622[1];
        px = art_pixels(pal, rows);
        $set(tiles, name, px);
        $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
        SPRITES.add(name);
      }
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, (($623) => {
        const $r = new $S();
        let n;
        for (const $624 of $623) {
          n = $624;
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
    roll_hero: $static((rng = random) => {
      let stats, prev, _, v;
      { const $625 = [], $626 = 0;
        stats = $625;
        prev = $626;
      }
      for (const $627 of STATS) {
        _ = $627;
        v = ((prev >= 15) ? roll("2d6+2", rng) : roll("3d6", rng));
        $n.append(stats, v);
        prev = v;
      }
      return $d(["stats", stats, "hp", rng.random(), "coins", (1500 + $mul(roll("3d6", rng), 100))]);
    }),
    make_hero: $static((who) => {
      let r, k, stats, first, _, last, hp, p, start, n, rng, a, b, book;
      r = $get(who, "rolled");
      k = $get(CLASSES, $get(who, "cls"));
      stats = $dict($b.zip(STATS, $get(r, "stats")));
      if ($T(who.get("swap"))) {
        {
          const $628 = $get(who, "swap");
          const $629 = $u($628);
          a = $629[0];
          b = $629[1];
        }
        { const $630 = $get(stats, b), $631 = $get(stats, a);
          $set(stats, a, $630);
          $set(stats, b, $631);
        }
      }
      {
        const $632 = $n.partition($get(who, "name"), " ");
        const $633 = $u($632);
        first = $633[0];
        _ = $633[1];
        last = $633[2];
      }
      hp = (4 + k.die);
      p = $d(["name", $get(who, "name"), "first", first, "last", ($T(last) ? last : first), "sex", $get(who, "sex"), "cls", $get(who, "cls"), "level", 1, "stats", stats, "base", $dict(stats), "hp", hp, "maxhp", hp, "ap", 0, "items", $d([]), "usage", $d([]), "coins", $get(r, "coins"), "debt", 0, "luck", 1, "lucky", false, "used", $d([]), "out", 0, "held", 0, "temp", $d([]), "workouts", 0, "quests", [], "pep", 0, "firewall", 0, "ghost", 0, "torch", 0, "slots", [0, 0], "spells", [], "wins", 0, "dances", 0]);
      start = $get($d(["Bruiser", ["bat", "denim jacket"], "Hustler", ["knife", "denim jacket"], "Medic", ["tire iron", "denim jacket", "first aid kit"], "Geek", ["stun baton", "denim jacket"]]), $get(who, "cls"));
      for (const $634 of start) {
        n = $634;
        $set($get(p, "items"), n, 1);
        if ($in(n, USAGE)) {
          $set($get(p, "usage"), n, $get(USAGE, n));
        }
      }
      rng = random.Random($fmt("%s:%s", [$get(who, "name"), $get(who, "cls")]));
      if (($get(who, "cls") === "Geek")) {
        book = (($635) => {
          const $r = [];
          let lv, s, _;
          for (const $636 of $635) {
            lv = $636;
            for (const $637 of lv) {
              const $638 = $u($637);
              s = $638[0];
              _ = $638[1];
              _ = $638[2];
              $r.push(s);
            }
          }
          return $r;
        })(APPS.values());
        $set(p, "spells", $b.sorted(rng.sample(book, $min2($b.len(book), roll("1d4+2", rng))), $attr(book, "index"), null));
        if (!$in("torch", $get(p, "spells"))) {
          $n.insert($get(p, "spells"), 0, "torch");
        }
      } else if (($get(who, "cls") === "Medic")) {
        book = (($639) => {
          const $r = [];
          let lv, s, _;
          for (const $640 of $639) {
            lv = $640;
            for (const $641 of lv) {
              const $642 = $u($641);
              s = $642[0];
              _ = $642[1];
              _ = $642[2];
              $r.push(s);
            }
          }
          return $r;
        })(REMEDIES.values());
        $set(p, "spells", $b.sorted(rng.sample(book, roll("1d4", rng)), $attr(book, "index"), null));
        if (!$in("patch", $get(p, "spells"))) {
          $n.insert($get(p, "spells"), 0, "patch");
        }
      }
      Game.refill_slots(p);
      Game.wear_armor(p);
      return p;
    }),
    refill_slots: $static((p) => {
      let table;
      table = (($get(p, "cls") === "Geek") ? GEEK_SLOTS : (($get(p, "cls") === "Medic") ? MEDIC_SLOTS : null));
      $set(p, "slots", ($T(table) ? $b.list($get(table, $min2(10, $get(p, "level")))) : [0, 0]));
      return null;
    }),
    wear_armor: $static((p) => {
      let best, lid;
      best = $b.max($or((($643) => {
        const $r = [];
        let a;
        for (const $644 of $643) {
          a = $644;
          if (!($T($get(p, "items").get(a)))) continue;
          $r.push($get(ARMOR, a));
        }
        return $r;
      })(ARMOR), () => [0]));
      lid = ($T($get(p, "items").get("trash can lid")) ? $get(SHIELD, "trash can lid") : 0);
      $set(p, "maxap", $add($add(best, lid), $mul($mul(2, $get(p, "level")), $T(p.get("firewall")))));
      $set(p, "ap", ($T(p.get("ap")) ? $min2(p.get("ap", 0), $get(p, "maxap")) : $get(p, "maxap")));
      return null;
    }),
    ask_hero: function (done, title = "Who are you?") {
      const self = this;
      let rng, state, who_of, renamed, pick, sheet, reroll, chosen;
      rng = random.Random();
      state = $d(["rolled", self.roll_hero(rng), "swap", null, "pick", null, "sex", "M"]);
      who_of = (w) => {
        return $d(["name", $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 24), () => "Pat Doe"), "sex", $get(w, "sex"), "cls", $get(w, "cls"), "rolled", $get(state, "rolled"), "swap", $get(state, "swap")]);
      };
      renamed = (w) => {
        if (!$eq($get(w, "sex"), $get(state, "sex"))) {
          $set(state, "sex", $get(w, "sex"));
          return person_name(rng, $get(w, "sex"));
        }
        return null;
      };
      pick = (s) => {
        if (($get(state, "pick") == null)) {
          $set(state, "pick", s);
        } else if (!$eq($get(state, "pick"), s)) {
          $set(state, "swap", [$get(state, "pick"), s]);
          $set(state, "pick", null);
        } else {
          $set(state, "pick", null);
        }
        return null;
      };
      sheet = (w) => {
        let p, k, lines;
        p = self.make_hero(who_of(w));
        k = $get(CLASSES, $get(p, "cls"));
        lines = [$n.join("  ", (($645) => {
          const $r = [];
          let s;
          for (const $646 of $645) {
            s = $646;
            $r.push($fmt("%s %2d", [s, $get($get(p, "stats"), s)]));
          }
          return $r;
        })($slice(STATS, null, 3))), $n.join("  ", (($647) => {
          const $r = [];
          let s;
          for (const $648 of $647) {
            s = $648;
            $r.push($fmt("%s %2d", [s, $get($get(p, "stats"), s)]));
          }
          return $r;
        })($slice(STATS, 3))), $fmt("HP %d   Hit die d%d   Damage %s", [$get(p, "maxhp"), k.die, k.dmg]), $fmt1("Savings: $%d", $get(p, "coins")), ""];
        if ($T($get(state, "swap"))) {
          $n.append(lines, $fmt1("Swapped %s and %s. (Roll again to undo.)", $get(state, "swap")));
        } else if ($T($get(state, "pick"))) {
          $n.append(lines, $fmt1("Swap %s with...?", $get(state, "pick")));
        } else {
          $n.append(lines, "Tap two stats to swap them, once.");
        }
        lines = $iadd(lines, ["", k.desc, "", k.special]);
        if ($T($get(p, "spells"))) {
          lines = $iadd(lines, ["", $fmt("%s: %s.", [(($get(p, "cls") === "Geek") ? "Apps" : "Remedies"), $n.join(", ", (($649) => {
            const $r = [];
            let s;
            for (const $650 of $649) {
              s = $650;
              $r.push($get($get(SPELL_NAMES, s), 0));
            }
            return $r;
          })($get(p, "spells")))])]);
        }
        lines = $iadd(lines, ["", (("Starting with: " + $n.join(", ", $b.sorted($get(p, "items"), null, null))) + ".")]);
        return [[$n.join("\n", lines), INK, F(...MONO)]];
      };
      reroll = (w) => {
        $set(state, "rolled", self.roll_hero(rng));
        {
          const $651 = null;
          $set(state, "swap", $651);
          $set(state, "pick", $651);
        }
        return null;
      };
      chosen = (w) => {
        done(((w == null) ? null : who_of(w)));
        return null;
      };
      self.shell.ask_form(title, $d(["heading", ["Who are you?", F("Helvetica", 16, "bold")], "name", person_name(rng, "M"), "sexes", [["M", "A man"], ["F", "A woman"]], "sex", "M", "renamed", renamed, "fields", [$d(["kind", "choice", "key", "cls", "label", "What you do", "values", $b.list(CLASSES), "default", "Bruiser"]), $d(["kind", "checks", "label", "Swap two stats", "cols", 3, "items", (($652) => {
        const $r = [];
        let s;
        for (const $653 of $652) {
          s = $653;
          $r.push([s, s, true]);
        }
        return $r;
      })(STATS), "on", ((s) => $eq($get(state, "pick"), s)), "toggle", pick])], "sheet", sheet, "sheet_wrap", 430, "actions", [["Roll again", reroll], ["Another name", ((w) => person_name(rng, $get(w, "sex")))]]]), chosen);
      return null;
    },
    default_hero: $static((name = "Mike Ferris", cls = "Bruiser") => {
      let rng;
      rng = random.Random(name);
      return $d(["name", name, "sex", "M", "cls", cls, "rolled", Game.roll_hero(rng), "swap", null]);
    }),
    new_game: function (who = null) {
      const self = this;
      let p, area, chosen;
      if ((who == null)) {
        if (!($T($getattr(self, "headless", false)))) {
          chosen = (w) => {
            if ((w == null)) {
              if ($T($getattr(self, "area", null))) {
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
      self.setup_world(random.randrange(2147483648));
      self.p = self.make_hero(who);
      self.d = null;
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.side = $d([]);
      self.st = $d(["events", [], "done_events", [], "evidence", [], "rescued", [], "old", null, "warrant", false, "pulled", false, "pushed", false, "sister", 0, "fit", 0]);
      self.turn = 0;
      self.city = null;
      self.dnames();
      self.paint_people();
      self.reset_view();
      self.shell.log_clear();
      p = self.p;
      self.say("Bellwether. Saturday, 09:00.", "quest");
      self.say("Your life, if you're honest, is not great. The house is a mess. The fridge has a jar of mustard in it, and the mustard is judging you. It's been a long two years.", "info");
      self.say("But you've saved up. And last night at two in the morning, on the Daffodil website again, you finally admitted it to yourself: you're going to do it. The Daffodil store opens at ten.", "info");
      self.say("Arrow keys or WASD move; walk into people to talk. Press ? for help.", "info");
      $K(self.learn, self, ["arrival"], {quiet: true});
      self.city_pos = $b.list(self.door_of("home"));
      area = self.get_area(["bld", "home"]);
      { const $655 = area, $656 = $b.list(self.bed_spot(area));
        self.area = $655;
        self.pos = $656;
      }
      $set(p, "hp", $get(p, "maxhp"));
      self.layout();
      self.save();
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $657 of ["name", "cls", "stats", "items", "hp", "level", "sex"]) {
        k = $657;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad hero");
        }
      }
      self.p = p;
      self.d = g.get("her");
      if (($T(self.d) && $in(self.d.get("wearing"), PIECES))) {
        $set(self.d, "wearing", self.paired($get(self.d, "wearing")));
      }
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.side = (($658) => {
        const $r = new $D();
        let k, v;
        for (const $659 of $658) {
          const $660 = $u($659);
          k = $660[0];
          v = $660[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.st = $dict($get(g, "st"));
      self.turn = $b.int(g.get("turn", 0));
      self.city = null;
      self.dnames();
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
      self.pos = (($661) => {
        const $r = [];
        let v;
        for (const $662 of $661) {
          v = $662;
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
        const $663 = 0;
        $set(p, "out", $663);
        $set(p, "held", $663);
      }
      self.say($fmt1("Bellwether, %s.", self.date_text()), "quest");
      self.say($fmt1("Back again, %s. Press ? for help.", $get(p, "first")), "info");
      self.layout();
      if ($in("won", self.flags)) {
        self.show_won();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "her", self.d, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "side", self.side, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "surface", ($T($getattr(self, "surface", null)) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null), "seen", pack_bits(self.get_area(["city"]).seen)]);
    },
    dnames: function () {
      const self = this;
      let d, p, names, m, call;
      { const $664 = self.d, $665 = self.p;
        d = $664;
        p = $665;
      }
      names = $dict(DEFAULT_DNAMES);
      $set(names, "me", $get(p, "first"));
      $set(names, "me_full", $get(p, "name"));
      $set(names, "sis", $get($get($get(self.world, "people"), "sister"), "first"));
      if ($T(d)) {
        m = ($get($get(d, "design"), "frame") === "M");
        if ($T(d.get("name"))) {
          {
            const $666 = $get(d, "name");
            $set(names, "d", $666);
            $set(names, "D", $666);
          }
        }
        names.update($d(["she", ($T(m) ? "he" : "she"), "She", ($T(m) ? "He" : "She"), "her", ($T(m) ? "him" : "her"), "Her", ($T(m) ? "Him" : "Her"), "hers", ($T(m) ? "his" : "hers"), "herself", ($T(m) ? "himself" : "herself"), "gf", ($T(m) ? "boyfriend" : "girlfriend"), "girl", ($T(m) ? "guy" : "girl")]));
        call = d.get("calls", "your name");
        $set(names, "you", $d(["your name", $get(p, "first"), "sweetheart", "sweetheart", "Mr. or Ms. Surname", $fmt("%s %s", [(($get(p, "sex") === "M") ? "Mr." : "Ms."), $get(p, "last")]), "Master", (($get(p, "sex") === "M") ? "Master" : "Mistress")]).get(call, $get(p, "first")));
        if ((self.stage() === 0)) {
          $set(names, "you", ((call === "your name") ? $get(p, "name") : $get(names, "you")));
        }
        $set(names, "You", cap($get(names, "you")));
      }
      $set(self.world, "dnames", names);
      return names;
    },
    f: function (text) {
      const self = this;
      return fill(text, self.world);
    },
    mf: function (text) {
      const self = this;
      let d;
      d = self.d;
      return (($T(d) && ($get($get(d, "design"), "frame") === "M")) ? masculine(text) : text);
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
          for (let $668 = 0, $668e = area.h; $668 < $668e; $668 += 1) {
            y = $668;
            for (let $669 = 0, $669e = area.w; $669 < $669e; $669 += 1) {
              x = $669;
              if (!($in($get($get(area.grid, y), x), ["lamp", "sign", "billboard"]))) continue;
              for (let $670 = -3, $670e = 4; $670 < $670e; $670 += 1) {
                dx = $670;
                for (let $671 = -3, $671e = 4; $671 < $671e; $671 += 1) {
                  dy = $671;
                  if (!(((Math.abs(dx) + Math.abs(dy)) <= 4))) continue;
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
        area = make_interior(w, $get(key, 1), self.flags);
      } else if (($get(key, 0) === "dun")) {
        { const $672 = $get(key, 1), $673 = $b.int($get(key, 2));
          lid = $672;
          level = $673;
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
    where: function (role) {
      const self = this;
      let h, day, site, a, b;
      if ($in(role, self.st.get("gone", []))) {
        return null;
      }
      if (((role === "vane") && $in("vane_arrested", self.flags))) {
        return null;
      }
      if (((role === "rusty_npc") && $in("beat:chopshop", self.flags))) {
        return null;
      }
      h = self.now().hour;
      day = self.day_no();
      for (const $674 of HOURS.get(role, [])) {
        const $675 = $u($674);
        site = $675[0];
        a = $675[1];
        b = $675[2];
        if (((role === "vane") && (site === "casino") && !$in($get(WEEKDAYS, $modn((day - ((h < 4) ? 1 : 0)), 7)), ["Friday", "Saturday"]))) {
          continue;
        }
        if ((($le(a, h) && $lt(h, b)) || (($676) => (a <= $676) && ($676 < b))((h + 24)))) {
          return site;
        }
      }
      return null;
    },
    settle: function (area) {
      const self = this;
      if ((area.kind === "city")) {
        self.populate_city(area);
        return null;
      }
      if ((area.kind === "dungeon")) {
        self.below(area);
        return null;
      }
      self.settle_people(area);
      self.place_specials(area);
      self.event_people(area);
      return null;
    },
    settle_people: function (area) {
      const self = this;
      let w, sid, here, free, rng, role, m, spot;
      w = self.world;
      sid = area.site;
      area.mobs = (($677) => {
        const $r = [];
        let m;
        for (const $678 of $677) {
          m = $678;
          if (!((!$T(m.role) || $T(m.her) || (m.stolen != null) || $T(m.event) || $eq(self.where(m.role), sid)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      here = (($679) => {
        const $r = new $S();
        let m;
        for (const $680 of $679) {
          m = $680;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      free = (() => {
        const $r = [];
        let y, x;
        for (let $682 = 0, $682e = area.h; $682 < $682e; $682 += 1) {
          y = $682;
          for (let $683 = 0, $683e = area.w; $683 < $683e; $683 += 1) {
            x = $683;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !$eq([x, y], area.start) && !($T(area.mob_at(x, y))) && !$in([x, y], area.specials)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt("%s:%s:%d", [$get(w, "seed"), sid, Math.floor(self.turn / 60)]));
      rng.shuffle(free);
      for (const $684 of ROLES) {
        role = $684;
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
      for (const $685 of area.mobs) {
        m = $685;
        self.give_errand(m);
      }
      return null;
    },
    place_specials: function (area) {
      const self = this;
      let sid, d, x, y, m, spots, rng;
      sid = area.site;
      d = self.d;
      area.mobs = (($686) => {
        const $r = [];
        let m;
        for (const $687 of $686) {
          m = $687;
          if (!(!(($T(m.her) && !$T(m.ally))))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      if (((sid === "home") && $T(d) && $in($get(d, "state"), ["box", "setup", "awake", "down", "wiped", "crashed"]) && !($T($get(d, "with"))) && (d.get("where", "home") === "home"))) {
        {
          const $688 = $get(area.specials, 0);
          const $689 = $u($688);
          x = $689[0];
          y = $689[1];
        }
        if ((($get(d, "state") !== "box") && ($get(d, "state") !== "setup"))) {
          spots = (() => {
            const $r = [];
            let sy, sx;
            for (let $691 = 0, $691e = area.h; $691 < $691e; $691 += 1) {
              sy = $691;
              for (let $692 = 0, $692e = area.w; $692 < $692e; $692 += 1) {
                sx = $692;
                if (!(($in($get($get(area.grid, sy), sx), INSIDE_FLOOR) && !($T(area.mob_at(sx, sy))) && !$eq([sx, sy], area.start)))) continue;
                $r.push([sx, sy]);
              }
            }
            return $r;
          })();
          rng = random.Random($fmt("%s:her:%d", [$get(self.world, "seed"), Math.floor(self.turn / 30)]));
          {
            const $693 = ($T(spots) ? rng.choice(spots) : [x, y]);
            const $694 = $u($693);
            x = $694[0];
            y = $694[1];
          }
        }
        m = self.make_her(x, y);
        $n.append(area.mobs, m);
      }
      if (((sid === "galleria") && $T(d) && ($get(d, "state") === "repo") && !((($695) => {
        let m;
        for (const $696 of $695) {
          m = $696;
          if ($T(m.her)) return true;
        }
        return false;
      })(area.mobs)))) {
        {
          const $697 = area.spots.get("consultant", area.start);
          const $698 = $u($697);
          x = $698[0];
          y = $698[1];
        }
        m = self.make_her((x + 2), y);
        m.title = $fmt1("%s, in a pod, waiting for her account to clear", $get(d, "name"));
        $n.append(area.mobs, m);
      }
      if (((sid === "goodworks") && !$in("old_bought", self.flags) && $T(area.specials))) {
        {
          const $699 = $get(area.specials, 0);
          const $700 = $u($699);
          x = $700[0];
          y = $700[1];
        }
        if (!($T(area.mob_at(x, y)))) {
          m = Mob("oldbot", "an old Daffodil", x, y);
          m.title = "an old Daffodil, curled up in a corner";
          m.event = "oldbot";
          $n.append(area.mobs, m);
        }
      }
      if (((sid === "sister") && (self.st.get("old_home") === "sister") && $T(self.st.get("old")))) {
        if (!((($701) => {
          let m;
          for (const $702 of $701) {
            m = $702;
            if ((m.event === "oldie")) return true;
          }
          return false;
        })(area.mobs))) {
          m = Mob("oldie", $get($get(self.st, "old"), "name"), 5, 2);
          m.event = "oldie";
          m.title = $get($get(self.st, "old"), "name");
          $n.append(area.mobs, m);
        }
      }
      return null;
    },
    make_her: function (x, y) {
      const self = this;
      let d, m;
      d = self.d;
      m = Mob((($get(d, "state") === "box") ? "boxed" : "her"), $or(d.get("name"), () => "your Daffodil"), x, y);
      m.her = true;
      m.title = $or(d.get("name"), () => "your Daffodil");
      m.known = true;
      return m;
    },
    below: function (area) {
      const self = this;
      let lid, level, i, x, y, d, s, m, spots;
      { const $703 = $get(area.key, 1), $704 = $get(area.key, 2);
        lid = $703;
        level = $704;
      }
      if ($eq([lid, level], ["chopshop", 2])) {
        for (const $705 of $getattr(area, "pods", [])) {
          const $706 = $u($705);
          i = $706[0];
          x = $706[1];
          y = $706[2];
          if (($in(i, $get(self.st, "rescued")) || (($707) => {
            let m;
            for (const $708 of $707) {
              m = $708;
              if ($eq(m.stolen, i)) return true;
            }
            return false;
          })(area.mobs))) {
            continue;
          }
          s = $get($get(self.world, "stolen"), i);
          m = Mob($fmt1("stolen%d", i), $get(s, "name"), x, y);
          m.stolen = i;
          m.title = $fmt1("%s, a stolen Daffodil, switched off", $get(s, "name"));
          $n.append(area.mobs, m);
        }
        d = self.d;
        if (($T(d) && ($get(d, "state") === "taken") && !((($709) => {
          let m;
          for (const $710 of $709) {
            m = $710;
            if ($T(m.her)) return true;
          }
          return false;
        })(area.mobs)))) {
          spots = $b.list($getattr(area, "free_spots", []));
          if ($T(spots)) {
            m = self.make_her(...$get(spots, 0));
            m.title = $fmt1("%s, switched off, in a crate", $get(d, "name"));
            $n.append(area.mobs, m);
          }
        }
      }
      return null;
    },
    populate_city: function (area) {
      const self = this;
      let x0, y0, x1, y1, h, m, hx, hy;
      area.mobs = (($711) => {
        const $r = [];
        let m;
        for (const $712 of $711) {
          m = $712;
          if (!(($T(m.ally) || $T(m.hostile) || $T(m.event)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      {
        const $713 = area.park;
        const $714 = $u($713);
        x0 = $714[0];
        y0 = $714[1];
        x1 = $714[2];
        y1 = $714[3];
      }
      h = self.now().hour;
      if ((((8 <= h) && (h < 20)) && !$in("juniper_home", self.flags) && !((($715) => {
        let m;
        for (const $716 of $715) {
          m = $716;
          if ((m.role === "owner")) return true;
        }
        return false;
      })(area.mobs)))) {
        m = make_person(self.world, "owner", (x0 + 2), Math.floor($add(y0, y1) / 2));
        m.roam = new $S(["path", "grass", "flowers"]);
        $n.append(area.mobs, m);
      }
      if ((((8 <= h) && (h < 19)) && !((($717) => {
        let m;
        for (const $718 of $717) {
          m = $718;
          if ((m.role === "neighbor")) return true;
        }
        return false;
      })(area.mobs)))) {
        {
          const $719 = self.door_of("home");
          const $720 = $u($719);
          hx = $720[0];
          hy = $720[1];
        }
        m = make_person(self.world, "neighbor", (hx + 3), (hy + 1));
        $n.append(area.mobs, m);
      }
      self.event_people(area);
      return null;
    },
    refresh_people: function () {
      const self = this;
      let a, before, gone, m;
      a = self.area;
      if ((a.kind !== "inside")) {
        return null;
      }
      before = (($721) => {
        const $r = new $S();
        let m;
        for (const $722 of $721) {
          m = $722;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      gone = (($723) => {
        const $r = [];
        let m;
        for (const $724 of $723) {
          m = $724;
          if (!(($T(m.role) && !$T(m.ally) && !$T(m.her) && !$T(m.event) && !$eq(self.where(m.role), a.site)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $725 of gone) {
        m = $725;
        $n.remove(a.mobs, m);
        if ($in([m.x, m.y], self.visible)) {
          self.say($fmt1("%s goes out.", self.speaker(m)), "info");
        }
      }
      self.settle_people(a);
      for (const $726 of a.mobs) {
        m = $726;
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
      area.bonked = 0;
      self.sound.play(sound);
      self.layout();
      self.regroup();
      self.render();
      self.save();
      self.on_arrival();
      return null;
    },
    go_outside: function () {
      const self = this;
      let city;
      if (($T(self.d) && $T($get(self.d, "with")) && !($T(self.d.get("wearing"))))) {
        self.her_say("naked");
        $K(self.dismiss, self, [], {quiet: true});
      }
      city = self.get_area(["city"]);
      self.cache = (($728) => {
        const $r = new $D();
        let k, v;
        for (const $729 of $728) {
          const $730 = $u($729);
          k = $730[0];
          v = $730[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.populate_city(city);
      self.enter(city, $or(self.city_pos, () => city.start));
      self.say($fmt1("You step out onto %s.", district(...self.pos)), "info");
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let kind, what, area;
      {
        const $731 = link;
        const $732 = $u($731);
        kind = $732[0];
        what = $732[1];
      }
      if ((kind === "bld")) {
        self.city_pos = $b.list(self.pos);
        $n.pop(self.cache, ["bld", what], null);
        area = self.get_area(["bld", what]);
        self.flags.add(("been:" + what));
        self.say(((what !== "home") ? $fmt1("You go into %s.", area.name) : "You go in. Home."), "info");
        self.enter(area, area.start);
        return null;
      }
      self.at_lead(what, x, y);
      return null;
    },
    at_lead: function (lid, x, y) {
      const self = this;
      let p, dukes;
      p = self.p;
      if (((lid === "dataplex") && !($T($get(p, "items").get("visitor badge"))) && !($T(self.active_event("outage"))))) {
        self.say("The lift wants a badge. (The Daffodil store gives out visitor badges for the tour, sometimes: ask about a BADGE. Or wait for a power cut.)", "bad");
        self.learn("dataplex");
        return null;
      }
      if (((lid === "chopshop") && (self.where("rusty_npc") === "scrapyard") && (($733) => {
        let m;
        for (const $734 of $733) {
          m = $734;
          if ((m.role === "rusty_npc")) return true;
        }
        return false;
      })(self.area.mobs))) {
        dukes = $and(self.her_here(), () => self.wears("daisy dukes"));
        if ($T(dukes)) {
          self.say($fmt1("Rusty is looking at %s. Rusty is not looking at the stairs.", $get(self.d, "name")), "info");
        }
        if (!($T($K(self.test, self, ["DEX"], {label: "sneaking past Rusty", adv: (($get(self.p, "cls") === "Hustler") || dukes)})))) {
          self.say("'HEY! Where d'you think you're going?' Rusty blocks the stairs. Come back when he's not looking. (He goes home at six.)", "bad");
          return null;
        }
        self.say("While Rusty's on the phone, you slip down the stairs.", "good");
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
      self.cache = (($736) => {
        const $r = new $D();
        let k, v;
        for (const $737 of $736) {
          const $738 = $u($737);
          k = $738[0];
          v = $738[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      area = self.get_area(["dun", lid, 1]);
      self.say($fmt("You go %s %s.", [($T($get(LEADS, lid).up) ? "up into" : "down into"), $get(LEADS, lid).name]), "info");
      self.enter(area, area.start, "stairs");
      return null;
    },
    change_level: function (delta) {
      const self = this;
      let _, lid, level, p, need, area, key, pos, dx, dy, x, y;
      {
        const $739 = self.area.key;
        const $740 = $u($739);
        _ = $740[0];
        lid = $740[1];
        level = $740[2];
      }
      p = self.p;
      if (($add(level, delta) === 0)) {
        {
          const $741 = self.surface;
          const $742 = $u($741);
          key = $742[0];
          pos = $742[1];
        }
        self.cache = (($743) => {
          const $r = new $D();
          let k, v;
          for (const $744 of $743) {
            const $745 = $u($744);
            k = $745[0];
            v = $745[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        if ((area.kind === "inside")) {
          self.settle_people(area);
        }
        self.say("You come back out.", "info");
        self.enter(area, pos, "stairs");
        return null;
      }
      need = $d([["dataplex", 2], "red badge", ["dataplex", 3], "core badge"]).get([lid, $add(level, delta)]);
      if (((delta > 0) && $T(need) && !($T($get(p, "items").get(need))) && !(((need === "red badge") && $T(self.active_event("outage")))))) {
        self.say($fmt1("A badge reader by the lift. It wants a %s.", need), "bad");
        self.learn("dataplex");
        self.pos = $b.list(self.area.down);
        for (const $746 of DIRS) {
          const $747 = $u($746);
          dx = $747[0];
          dy = $747[1];
          { const $748 = $add($get(self.pos, 0), dx), $749 = $add($get(self.pos, 1), dy);
            x = $748;
            y = $749;
          }
          if (($in($get($get(self.area.grid, y), x), DUNGEON_FLOOR) && ($get($get(self.area.grid, y), x) !== "stairs_down"))) {
            self.pos = [x, y];
            break;
          }
        }
        self.render();
        return null;
      }
      area = self.get_area(["dun", lid, $add(level, delta)]);
      self.say($fmt("You go %s: %s.", [($eq($get(LEADS, lid).up, (delta > 0)) ? "up" : "down"), $get(LEVEL_NAMES, [lid, $add(level, delta)])]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    say: function (text, tag = null) {
      const self = this;
      let d;
      d = self.d;
      if (($T(d) && ($get($get(d, "design"), "frame") === "M") && $T(d.get("name")) && ($in($get(d, "name"), text) || (tag === "her")) && !$in($get($get($get(self.world, "people"), "sister"), "first"), text))) {
        text = masculine(text);
      }
      self.shell.log_add(text, tag);
      return null;
    },
    the: $static((mob) => {
      return (($T(mob.boss) || $T(mob.role) || $T(mob.her) || (mob.stolen != null) || ($T($n.isupper($slice(mob.name, null, 1))) && (mob.kind == null))) ? mob.name : ("the " + mob.name));
    }),
    stat: function (s) {
      const self = this;
      let p, v, t, day;
      p = self.p;
      v = $get($get(p, "stats"), s);
      t = $get(p, "temp");
      day = self.day_no();
      if (($eq(t.get("cracked"), day) && (s === "STR" || s === "DEX" || s === "CON"))) {
        v = (v - 2);
      }
      if (($eq(t.get("sprain"), day) && $eq(s, t.get("sprained", "DEX")))) {
        v = (v - 1);
      }
      if (($eq(t.get("viral"), day) && (s === "CHA"))) {
        v = (v - 2);
      }
      return $max2(1, v);
    },
    encumbered: function () {
      const self = this;
      let p, n;
      p = self.p;
      n = $b.sum((($750) => {
        const $r = [];
        let k, v;
        for (const $751 of $750) {
          const $752 = $u($751);
          k = $752[0];
          v = $752[1];
          if (!(!(k === "evidence" || k === "visitor badge" || k === "red badge" || k === "core badge" || k === "override key"))) continue;
          $r.push(v);
        }
        return $r;
      })($get(p, "items").items()));
      return $gt(n, self.stat("STR"));
    },
    odds: function (s, adv = false, dis = false) {
      const self = this;
      let p;
      p = self.p;
      if (($get(p, "pep") > 0)) {
        { const $753 = p, $754 = "pep"; $set($753, $754, ($get($753, $754) - 1)); }
        adv = true;
      }
      if ($gt($get(p, "temp").get("fathead", -1), self.turn)) {
        dis = true;
      }
      if ($T(self.encumbered())) {
        dis = true;
      }
      if (((s === "CON") && $T(self.active_event("heatwave")) && (self.area.kind === "city"))) {
        dis = true;
      }
      return [($T(adv) ? !$T(dis) : adv), ($T(dis) ? !$T(adv) : dis)];
    },
    d20: function (adv = false, dis = false) {
      const self = this;
      let a, b;
      { const $755 = random.randint(1, 20), $756 = random.randint(1, 20);
        a = $755;
        b = $756;
      }
      if ($T(adv)) {
        return [$min2(a, b), $fmt("d20 %d/%d, Advantage", [a, b])];
      }
      if ($T(dis)) {
        return [$max2(a, b), $fmt("d20 %d/%d, Disadvantage", [a, b])];
      }
      return [a, $fmt1("d20 %d", a)];
    },
    test: $f(function (s, mod = 0, adv = false, dis = false, label = null, quiet = false, hd = 0) {
      const self = this;
      let p, over, r, text, total, target, ok, r2, text2;
      p = self.p;
      {
        const $757 = self.odds(s, adv, dis);
        const $758 = $u($757);
        adv = $758[0];
        dis = $758[1];
      }
      over = $max2(0, $sub(hd, $get(p, "level")));
      {
        const $759 = self.d20(adv, dis);
        const $760 = $u($759);
        r = $760[0];
        text = $760[1];
      }
      total = $add($add(r, mod), over);
      target = self.stat(s);
      ok = $lt(total, target);
      self.last_d20 = r;
      if (!$T(quiet)) {
        self.say($fmt("[%s%s %d: %s%s%s = %d: %s]", [($T(label) ? (label + ", ") : ""), s, target, text, ($T(mod) ? $fmt1(" %+d", mod) : ""), ($T(over) ? $fmt1(" +%d (tough)", over) : ""), total, ($T(ok) ? "success" : "failure")]), "roll");
      }
      if ((r === 20)) {
        self.fumble();
      }
      if ((!$T(ok) && $T($get(p, "lucky")))) {
        $set(p, "lucky", false);
        self.say("(Luck! Again...)", "gold");
        {
          const $761 = self.d20(adv, dis);
          const $762 = $u($761);
          r2 = $762[0];
          text2 = $762[1];
        }
        ok = $lt($add($add(r2, mod), over), target);
        if (!$T(quiet)) {
          self.say($fmt("[%s again: %s = %d: %s]", [s, text2, $add($add(r2, mod), over), ($T(ok) ? "success" : "failure")]), "roll");
        }
      }
      return ok;
    }, ["s", "mod", "adv", "dis", "label", "quiet", "hd"]),
    fumble: function () {
      const self = this;
      let p, key;
      p = self.p;
      key = $fmt1("fumble:%d", Math.floor(self.turn / 60));
      if ((!$in(key, self.flags) && ($get(p, "luck") < 3))) {
        self.flags.add(key);
        { const $763 = p, $764 = "luck"; $set($763, $764, ($get($763, $764) + 1)); }
        self.say("(What a mess. +1 Luck.)", "gold");
      }
      return null;
    },
    her_level: function () {
      const self = this;
      let d;
      d = self.d;
      return ($get(self.p, "level") + ($in("Bodyguard", $get(d, "mods")) ? 2 : 0));
    },
    her_stat: function (s) {
      const self = this;
      return $get($get(self.d, "stats"), s);
    },
    her_test: $f(function (s, hd = 0, label = null, adv = false) {
      const self = this;
      let r, text, over, ok, r2;
      r = random.randint(1, 20);
      text = $fmt1("d20 %d", r);
      if ($T(adv)) {
        r2 = random.randint(1, 20);
        text = $fmt("d20 %d/%d, Advantage", [r, r2]);
        r = $min2(r, r2);
      }
      over = $max2(0, $sub(hd, self.her_level()));
      ok = $lt($add(r, over), self.her_stat(s));
      self.say($fmt("[%s, %s %d: %s%s: %s]", [($T(label) ? label : $get(self.d, "name")), s, self.her_stat(s), text, ($T(over) ? $fmt1(" +%d", over) : ""), ($T(ok) ? "success" : "failure")]), "roll");
      return ok;
    }, ["s", "hd", "label", "adv"]),
    wears: function (...names) {
      const self = this;
      let d, ta, tb;
      d = self.d;
      if ((!$T(d) || !($T(d.get("wearing"))))) {
        return false;
      }
      {
        const $765 = outfit_parts($get(d, "wearing"));
        const $766 = $u($765);
        ta = $766[0];
        tb = $766[1];
      }
      return (($767) => {
        let n;
        for (const $768 of $767) {
          n = $768;
          if ($in(n, [ta, tb])) return true;
        }
        return false;
      })(names);
    },
    her_max_hp: function () {
      const self = this;
      return (6 + $mul(4, self.her_level()));
    },
    her_ok: function () {
      const self = this;
      let d;
      d = self.d;
      return ($T(d) && ($get(d, "state") === "awake") && ($get(d, "charge") > 0));
    },
    her_here: function () {
      const self = this;
      return ((($769) => {
        let m;
        for (const $770 of $769) {
          m = $770;
          if (($T(m.her) && $T(m.ally))) return true;
        }
        return false;
      })(self.area.mobs) && self.her_ok());
    },
    her_say: function (key, ...args) {
      const self = this;
      let d, lines, stage, des, text, name, ears, quirk, k, kk;
      d = self.d;
      if (!$T(d)) {
        return null;
      }
      lines = $get(DLINES, key);
      stage = self.stage();
      des = $get(d, "design");
      text = null;
      if ((stage > 0)) {
        for (const $771 of [$get(des, "spice"), $get(des, "temper"), $get(des, "mind")]) {
          k = $771;
          for (const $772 of [$add(k, $b.str(stage)), k]) {
            kk = $772;
            if ($in(kk, lines)) {
              text = $get(lines, kk);
              break;
            }
          }
          if ((text != null)) {
            break;
          }
        }
      }
      if ((text == null)) {
        text = $get(lines, "0");
      }
      if (((key === "chat") && (stage === 1 || stage === 2) && Array.isArray(text) && Array.isArray(lines.get($get(des, "mind"))))) {
        text = $add(text, $get(lines, $get(des, "mind")));
      }
      if ((Array.isArray(text))) {
        text = random.choice(text);
      }
      if (($T(args) && $in("%", text))) {
        text = $mod(text, args);
      }
      text = self.f(text);
      name = $or(d.get("name"), () => "Your Daffodil");
      if ((key === "bed")) {
        self.say(text, "her");
      } else {
        self.say($fmt("%s: %s", [name, text]), "her");
      }
      self.hear(text);
      ears = des.get("ears", "None");
      quirk = EAR_LINES.get(key, $d([])).get(ears);
      if (($T(quirk) && $T(d.get("name")) && ((key === "fight" || key === "kiss" || key === "bed") || (random.random() < 0.5)))) {
        self.say(self.f(random.choice(quirk)), "her");
      }
      return null;
    },
    stage: function () {
      const self = this;
      let d;
      d = self.d;
      if (!$T(d)) {
        return 0;
      }
      return $b.max((($773) => {
        const $r = [];
        let i, v;
        for (const $774 of $773) {
          const $775 = $u($774);
          i = $775[0];
          v = $775[1];
          if (!($ge($get(d, "learning"), v))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(STAGES)));
    },
    learns: function (n, why = null) {
      const self = this;
      let d, before;
      d = self.d;
      if ((!$T(d) || ($get(d, "state") !== "awake") || (n <= 0))) {
        return null;
      }
      before = self.stage();
      $set(d, "learning", $min2(100, $add($get(d, "learning"), n)));
      if ($gt(self.stage(), before)) {
        self.dnames();
        self.say($n.replace($get($d([1, $fmt("Something changes in the way %s talks. Less manual, more %s.", [$get(d, "name"), $get(d, "name")]), 2, $fmt1("%s is settling in. She sounds like herself now: jokes, opinions, the works.", $get(d, "name")), 3, $fmt1("Sometimes you forget %s was ever in a box.", $get(d, "name"))]), self.stage()), "She", self.f("{She}")), "quest");
        self.sound.play("quest");
      }
      return null;
    },
    affection: function (n, why = null) {
      const self = this;
      let d, before;
      d = self.d;
      if ((!$T(d) || ($get(d, "state") !== "awake") || (n === 0))) {
        return null;
      }
      before = $get(d, "affection");
      $set(d, "affection", $max2(0, $min2(10, $add($get(d, "affection"), n))));
      if ($gt($get(d, "affection"), before)) {
        self.say($fmt("(%s %s: Affection %d/10)", [$get(d, "name"), ($T(why) ? why : "likes that"), $get(d, "affection")]), "good");
        self.flash(...self.her_pos(), "heart");
        if ((($get(d, "affection") >= 8) && !$in("said_love", self.flags) && (self.stage() >= 2))) {
          self.flags.add("said_love");
          self.her_say("love");
          self.sound.play("quest");
        }
      } else if ($lt($get(d, "affection"), before)) {
        self.say($fmt("(%s didn't like that: Affection %d/10)", [$get(d, "name"), $get(d, "affection")]), "bad");
      }
      return null;
    },
    her_pos: function () {
      const self = this;
      let m;
      for (const $776 of self.area.mobs) {
        m = $776;
        if ($T(m.her)) {
          return [m.x, m.y];
        }
      }
      return $b.tuple(self.pos);
    },
    use_charge: function (times = 1) {
      const self = this;
      let d, _, r, i;
      d = self.d;
      if ((!$T(d) || ($get(d, "charge") <= 0))) {
        return null;
      }
      for (let $777 = 0, $777e = times; $777 < $777e; $777 += 1) {
        _ = $777;
        r = random.randint(1, $get(d, "charge"));
        if ((r > 2)) {
          continue;
        }
        i = ($in($get(d, "charge"), USAGE_CHAIN) ? $n.index(USAGE_CHAIN, $get(d, "charge")) : ($b.len(USAGE_CHAIN) - 1));
        if (($get(d, "charge") === 4)) {
          $set(d, "charge", 0);
          self.her_say("low");
          self.say($fmt1("%s's charge has run out. She walks home, slowly, to plug herself in.", $get(d, "name")), "bad");
          if ($T($get(d, "with"))) {
            $K(self.dismiss, self, [], {quiet: true});
          }
          return null;
        }
        $set(d, "charge", $get(USAGE_CHAIN, (i + 1)));
        if (($get(d, "charge") === 4)) {
          self.her_say("low");
        }
      }
      return null;
    },
    heal: $f(function (n, quiet = false) {
      const self = this;
      let p, before;
      p = self.p;
      before = $get(p, "hp");
      $set(p, "hp", $min2($get(p, "maxhp"), $add($get(p, "hp"), n)));
      if (!$T(quiet)) {
        self.say($fmt("(+%d HP: %d/%d)", [$sub($get(p, "hp"), before), $get(p, "hp"), $get(p, "maxhp")]), "good");
      }
      return $sub($get(p, "hp"), before);
    }, ["n", "quiet"]),
    lose_hp: function (n, text = null) {
      const self = this;
      let p, soak;
      p = self.p;
      if ((n <= 0)) {
        return null;
      }
      soak = $min2($get(p, "ap"), n);
      { const $779 = p, $780 = "ap"; $set($779, $780, $sub($get($779, $780), soak)); }
      n = $sub(n, soak);
      if ($T(text)) {
        self.say($fmt("%s%s", [text, ($T(n) ? $fmt(" (-%d HP%s)", [n, ($T(soak) ? $fmt1(", %d soaked", soak) : "")]) : $fmt1(" (all %d soaked by your armor)", soak))]), "bad");
      }
      self.flash(...self.pos);
      self.sound.play("hurt");
      if ((n <= 0)) {
        return null;
      }
      { const $781 = p, $782 = "hp"; $set($781, $782, $sub($get($781, $782), n)); }
      if (($get(p, "hp") <= 0)) {
        self.out_of_action();
      }
      return null;
    },
    out_of_action: function () {
      const self = this;
      let p, r, name, text, day, t, d, her, lost_her, bill;
      p = self.p;
      r = random.randint(1, 6);
      {
        const $783 = $get(OUT_OF_ACTION, (r - 1));
        const $784 = $u($783);
        name = $784[0];
        text = $784[1];
      }
      self.walking = null;
      self.end_talk();
      self.menu = null;
      self.say($fmt("OUT OF ACTION. [d6 %d: %s] %s", [r, name, text]), "bad");
      day = self.day_no();
      t = $get(p, "temp");
      if ((r === 2)) {
        $set(t, "fathead", (self.turn + 120));
      } else if ((r === 3)) {
        $set(t, "cracked", day);
      } else if ((r === 4)) {
        $set(t, "sprain", day);
        $set(t, "sprained", random.choice(["STR", "DEX"]));
      } else if ((r === 5)) {
        $set(t, "viral", day);
        self.say("By tonight half of Bellwether has seen it. Somebody set it to music.", "info");
      }
      d = self.d;
      her = ($T(d) ? $and($get(d, "with"), () => $and(self.her_ok(), () => self.her_here())) : d);
      lost_her = ($T(d) ? $and($get(d, "with"), () => (!($T(self.her_here())) && ($eq($slice(self.area.key, null, 2), ["dun", "chopshop"]) && !$in("beat:chopshop", self.flags)))) : d);
      if ($T(lost_her)) {
        $set(d, "state", "taken");
        $set(d, "with", false);
        self.say($fmt1("When you come round, %s is gone. Rusty's men took her, down into the chop shop.", $get(d, "name")), "bad");
        self.learn("rusty");
      }
      if ((r === 6)) {
        self.hospital = true;
        bill = 400;
        { const $785 = p, $786 = "debt"; $set($785, $786, ($get($785, $786) + bill)); }
        self.say($fmt1("Bellwether General. A doctor shines a light in your eyes. A bill for $%d, on your account.", bill), "bad");
        if (($T(d) && ($get(d, "state") === "awake") && !$T(lost_her))) {
          self.say($fmt1("%s is in the chair by the bed. She hasn't moved all night, the nurse says.", $get(d, "name")), "her");
          self.affection(1, "was worried sick");
        }
        $K(self.pass_time, self, [(6 * 60)], {quiet: true});
        self.hospital = false;
      } else {
        $K(self.pass_time, self, [90], {quiet: true});
      }
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "hp", $max2(1, roll("1d4")));
      if ($T(her)) {
        $K(self.go_to_site, self, ["home"], {keep: true});
        self.her_say("carry");
        self.affection(1, "carried you home");
      } else {
        self.go_to_site("home");
        self.say($fmt1("You wake up on your own sofa. Somebody brought you home. (HP %d)", $get(p, "hp")), "info");
      }
      return null;
    },
    gain_level: function (why) {
      const self = this;
      let p, k, n, ups, s, tries, _;
      p = self.p;
      if (($get(p, "level") >= 10)) {
        return null;
      }
      { const $790 = p, $791 = "level"; $set($790, $791, ($get($790, $791) + 1)); }
      k = $get(CLASSES, $get(p, "cls"));
      n = random.randint(1, k.die);
      { const $792 = p, $793 = "maxhp"; $set($792, $793, $iadd($get($792, $793), n)); }
      { const $794 = p, $795 = "hp"; $set($794, $795, $iadd($get($794, $795), n)); }
      ups = [];
      for (const $796 of STATS) {
        s = $796;
        tries = ($in(s, k.twice) ? 2 : 1);
        for (let $797 = 0, $797e = tries; $797 < $797e; $797 += 1) {
          _ = $797;
          if (($gt(random.randint(1, 20), $get($get(p, "stats"), s)) && ($get($get(p, "stats"), s) < 18))) {
            { const $798 = $get(p, "stats"), $799 = s; $set($798, $799, ($get($798, $799) + 1)); }
            $n.append(ups, s);
            break;
          }
        }
      }
      self.refill_slots(p);
      self.wear_armor(p);
      self.sound.play("quest");
      self.say($fmt("LEVEL %d! (%s.) +%d HP%s.", [$get(p, "level"), why, n, ($T(ups) ? (", " + $n.join(", ", (($800) => {
        const $r = [];
        let s;
        for (const $801 of $800) {
          s = $801;
          $r.push(("+1 " + s));
        }
        return $r;
      })(ups))) : "")]), "quest");
      if (($T(self.d) && ($get(self.d, "state") === "awake"))) {
        $set(self.d, "maxhp", self.her_max_hp());
        $set(self.d, "hp", $get(self.d, "maxhp"));
      }
      return null;
    },
    MINOR: ["buy", "setup", "clothes", "backup", "juniper", "old"],
    quest_done: function (qid, why) {
      const self = this;
      let p;
      p = self.p;
      if ($in(qid, $get(p, "quests"))) {
        return false;
      }
      $n.append($get(p, "quests"), qid);
      if ($in(qid, self.MINOR)) {
        self.say($fmt1("(%s.)", cap(why)), "quest");
        self.sound.play("gold");
      } else {
        self.gain_level(why);
      }
      return true;
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, _;
      before = self.phase();
      self.interrupt = false;
      for (let $802 = 0, $802e = Math.floor(minutes / 10); $802 < $802e; $802 += 1) {
        _ = $802;
        self.turn = (self.turn + 10);
        if (($mod(self.turn, 30) < 10)) {
          self.hourly();
        }
        if (($T(self.overlay) || $in("won", self.flags))) {
          return null;
        }
        if ($T(self.interrupt)) {
          return null;
        }
      }
      self.turn = $iadd(self.turn, $mod(minutes, 10));
      if ((!$T(quiet) && !$eq(self.phase(), before))) {
        self.say($fmt("It's %s now: %s.", [self.phase(), self.date_text()]), "info");
      }
      self.hourly();
      return null;
    }, ["minutes", "quiet"]),
    hourly: function () {
      const self = this;
      let t, day, mins, d, ev, p;
      if (($T(self.overlay) || $in("won", self.flags))) {
        return null;
      }
      t = self.now();
      day = self.day_no();
      mins = $add($mul(t.hour, 60), t.minute);
      d = self.d;
      if (((mins >= (6 * 60)) && !$in($fmt1("morning:%d", day), self.flags) && (day >= 1))) {
        self.flags.add($fmt1("morning:%d", day));
        self.morning();
      }
      self.timers();
      ev = $get(self.world, "events").get(day);
      if (($T(ev) && $ge(mins, $mul($get(ev, 1), 60)) && !$in($fmt1("event_day:%d", day), self.flags))) {
        self.flags.add($fmt1("event_day:%d", day));
        self.random_event($get(ev, 0));
      }
      self.event_tick();
      if (($T(d) && !($T($get(d, "with"))) && ($get(d, "state") === "awake") && ($get(d, "charge") < 12) && (t.minute < 10) && !$in($fmt1("homecharge:%d", Math.floor(self.turn / 60)), self.flags))) {
        self.flags.add($fmt1("homecharge:%d", Math.floor(self.turn / 60)));
        $set(d, "charge", (($get(d, "charge") < 6) ? 6 : $get(USAGE_CHAIN, ($n.index(USAGE_CHAIN, $get(d, "charge")) - 1))));
      }
      if (($T(d) && $T($get(d, "with")) && (t.minute < 10) && ($mod(t.hour, 2) === 0) && !$in($fmt1("hourcharge:%d", Math.floor(self.turn / 60)), self.flags))) {
        self.flags.add($fmt1("hourcharge:%d", Math.floor(self.turn / 60)));
        self.use_charge((($T(self.active_event("heatwave")) && !($T(self.wears("polka dot bikini")))) ? 2 : 1));
      }
      p = self.p;
      if (($T(self.area.dark) && $T($get(p, "items").get("flashlight")) && ($get(p, "torch") <= 0) && (t.minute < 10) && !$in($fmt1("torchhour:%d", Math.floor(self.turn / 60)), self.flags))) {
        self.flags.add($fmt1("torchhour:%d", Math.floor(self.turn / 60)));
        self.use_item("flashlight");
      }
      if (((self.turn >= CRASH) && !$in("crash", self.flags))) {
        self.flags.add("crash");
        self.crash();
      }
      if (((self.turn >= (DINNER - 120)) && !$in("dinner_soon", self.flags) && !$in("dinner_done", self.flags))) {
        self.flags.add("dinner_soon");
        self.say(self.f($fmt1("Your phone: {sis}. 'Dinner, seven o'clock. Don't be late. Bring %s.'", $n.upper(self.f("{her}")))), "quest");
      }
      if (((self.turn >= (DINNER + 150)) && !$in("dinner_done", self.flags) && !$in("dinner_missed", self.flags))) {
        self.flags.add("dinner_missed");
        self.say(self.f("Your phone: {sis}. 'We waited. The roast is ruined. Thanks, {me}.'"), "bad");
        { const $803 = self.st, $804 = "sister"; $set($803, $804, ($get($803, $804) - 2)); }
      }
      if (((((5 * DAY) + (10 * 60)) <= self.turn) && !$in("reset_news", self.flags))) {
        self.flags.add("reset_news");
        self.say("The news: FEDERAL AGENTS RAID DAFFODIL HQ over the stolen units. Daffodil's stock is down twenty percent. A spokesperson says Update 7.2 will go out on Sunday as planned.", "quest");
        self.say(self.f("Your phone: a text from Volt. 'Come by the shop. Something's wrong with 7.2. Bring {d}.'"), "quest");
      }
      if (((self.turn >= PAYDAY) && !$in("payday", self.flags))) {
        self.flags.add("payday");
        self.payday();
      }
      if (((self.turn >= REPO) && !$in("repo", self.flags))) {
        self.flags.add("repo");
        self.repossess();
      }
      if (((self.turn >= RAID) && !$in("raid", self.flags))) {
        self.flags.add("raid");
        self.raid();
      }
      if (((self.turn >= (UPDATE - 60)) && !$in("update_soon", self.flags))) {
        self.flags.add("update_soon");
        self.say("Eleven o'clock on Sunday night. One hour to Update 7.2.", "quest");
      }
      if ((self.turn >= UPDATE)) {
        self.the_end();
      }
      return null;
    },
    timers: function () {
      const self = this;
      let d;
      d = self.d;
      if ((!$T(d) || $T(self.overlay))) {
        return null;
      }
      if ((($get(d, "state") === "ordered") && (self.st.get("delivery_at") != null) && $ge(self.turn, $get(self.st, "delivery_at")))) {
        self.delivered();
      }
      if ((($get(d, "state") === "setup") && (d.get("ready_at") != null) && $ge(self.turn, $get(d, "ready_at")) && !$in("setup_told", self.flags))) {
        self.flags.add("setup_told");
        self.setup_done();
      }
      return null;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["c C", $attr(self, "ability_menu"), "l L", $attr(self, "luck_menu"), "z Z", $attr(self, "wait_until"), "o O", $attr(self, "show_her"), "p P", $attr(self, "show_phone")])));
    },
    move: function (dx, dy) {
      const self = this;
      let r, slow, fast;
      if (!($T(self.ready()))) {
        return null;
      }
      r = self.step(dx, dy);
      if ((r === "moved" || r === "turn")) {
        slow = $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), ["oil", "rubble"]);
        fast = ((self.area.kind === "city") && (r === "moved") && $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), ["road", "sidewalk", "crossing", "path", "lamp"]));
        self.end_turn(($T(fast) ? 0.5 : 1));
        if (($T(slow) && !$T(self.busy) && !$T(self.overlay))) {
          self.end_turn();
        }
      }
      return null;
    },
    TOUCHABLE: $bits("|", new $S(["bed", "table", "counter", "desk", "shelf", "stove", "terminal", "locker", "booth", "bench", "slot", "cards", "workbench", "crate", "crate_open", "sofa", "window", "sink", "plant", "server", "safe", "tv", "pod", "rack", "mirror", "weights", "treadmill", "bar", "fridge", "piano", "box", "wall", "fountain", "pool", "brick", "stucco", "steel", "glass", "fence", "tree", "hedge", "sign", "billboard"]), (($805) => {
      const $r = new $S();
      let sid;
      for (const $806 of $805) {
        sid = $806;
        $r.add(("sign_" + sid));
      }
      return $r;
    })(SITE_SIGNS)),
    LINK_TILES: new $S(["door", "stairs_down"]),
    step: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, link, behind;
      a = self.area;
      { const $807 = $add($get(self.pos, 0), dx), $808 = $add($get(self.pos, 1), dy);
        x = $807;
        y = $808;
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
        } else if (($T(mob.ally) && (!$T(mob.her) || $T(self.hostiles_in_view()) || $T(self.walking)))) {
          { const $809 = $get(self.pos, 0), $810 = $get(self.pos, 1), $811 = [x, y];
            mob.x = $809;
            mob.y = $810;
            self.pos = $811;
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
      if (($T(link) && ($in(t, self.LINK_TILES) || (a.kind === "inside")))) {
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
      if (((t === "stairs_down") && (a.kind === "dungeon"))) {
        self.change_level(1);
        return "done";
      }
      if (((t === "stairs_up") && (a.kind === "dungeon"))) {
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
      let a, before, ticked, now, mob, p, k;
      a = self.area;
      if ($in("won", self.flags)) {
        return null;
      }
      before = self.phase();
      self.half = $add($getattr(self, "half", 0), cost);
      ticked = ($attr(self, "half") >= 1);
      if ($T(ticked)) {
        self.half = (self.half - 1);
        self.turn = (self.turn + 1);
        p = self.p;
        for (const $812 of ["ghost", "torch"]) {
          k = $812;
          if (($get(p, k) > 0)) {
            { const $813 = p, $814 = k; $set($813, $814, ($get($813, $814) - 1)); }
          }
        }
      }
      now = self.phase();
      if ((!$eq(now, before) && (a.kind === "city"))) {
        self.say($get($d(["dawn", "The sprinklers come on. Bellwether yawns.", "day", "Bellwether is up and about.", "dusk", "The streetlights come on along Main Street.", "night", "Night. Bellwether's quiet. Mostly."]), now), "info");
      }
      if ($T(ticked)) {
        self.timers();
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
      if ($T(self.overlay)) {
        return null;
      }
      self.render();
      for (const $815 of $b.list(a.mobs)) {
        mob = $815;
        if (($T(self.overlay) || (self.area !== a) || $T($get(self.p, "out")))) {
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
      if (((a.kind === "city") && $T(ticked))) {
        self.spawn_city();
        if ($in("epilogue", self.flags)) {
          self.epilogue_check();
        }
      }
      self.render();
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
    monster_act: function (mob) {
      const self = this;
      let m, steps, _;
      m = $get(MONSTERS, mob.kind);
      if ($T(mob.stuck)) {
        mob.stuck = (mob.stuck - 1);
        return null;
      }
      if ($in("still", m.traits)) {
        return null;
      }
      if (($in("slow", m.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      if (((mob.kind === "goose") && (self.area.kind === "city") && !$T(mob.event))) {
        mob.timer = ($getattr(mob, "timer", 0) + 1);
        if ((mob.timer > 10)) {
          $n.remove(self.area.mobs, mob);
          self.say("The goose loses interest and stalks back to the pond, muttering.", "info");
          return null;
        }
      }
      steps = ($in("fast", m.traits) ? 2 : 1);
      for (let $816 = 0, $816e = steps; $816 < $816e; $816 += 1) {
        _ = $816;
        if ((!$in(mob, self.area.mobs) || !$T(mob.hostile) || $T(self.overlay) || $T($get(self.p, "out")))) {
          return null;
        }
        if ($T(self.monster_step(mob, m))) {
          return null;
        }
      }
      return null;
    },
    noticed: function (mob, dist) {
      const self = this;
      let p;
      p = self.p;
      if ((($get(p, "ghost") > 0) && $in("robot", $get(MONSTERS, mob.kind).traits))) {
        return (dist === 0);
      }
      if ((dist <= 1)) {
        return true;
      }
      if ((!$in([mob.x, mob.y], self.visible) || (dist > 6))) {
        return false;
      }
      if ((($get(p, "cls") === "Hustler") && (random.random() < 0.6))) {
        return false;
      }
      return true;
    },
    monster_step: function (mob, m) {
      const self = this;
      let px, py, dx, dy, dist, her, chase, sx, sy, order;
      {
        const $817 = self.pos;
        const $818 = $u($817);
        px = $818[0];
        py = $818[1];
      }
      { const $819 = $sub(px, mob.x), $820 = $sub(py, mob.y);
        dx = $819;
        dy = $820;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if (((mob.kind === "paragon") && $T($get(self.p, "items").get("override key")) && (dist <= 4) && !($T($getattr(mob, "stood_down", false))))) {
        mob.stood_down = true;
        $n.remove(self.area.mobs, mob);
        self.flags.add("beat:dataplex");
        self.flash(mob.x, mob.y, "sparkle");
        self.say("The Paragon turns its blank chrome face toward you. A light scans the Gearhart override key in your pocket. 'AUTHORIZED,' it says, and walks out of the room to wait for orders that aren't coming.", "good");
        return true;
      }
      if (!$T(mob.aware)) {
        if ($T(self.noticed(mob, dist))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ((mob.flee > 0)) {
        mob.flee = (mob.flee - 1);
        for (const $821 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $822 = $u($821);
          sx = $822[0];
          sy = $822[1];
          if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
            mob.x = $iadd(mob.x, sx);
            mob.y = $iadd(mob.y, sy);
            break;
          }
        }
        if (((mob.flee === 0) && $in("human", m.traits) && $in(mob, self.area.mobs) && (self.area.kind !== "dungeon"))) {
          $n.remove(self.area.mobs, mob);
        }
        return false;
      }
      her = (($823) => {
        let h;
        for (const $824 of $823) {
          h = $824;
          if (!(($T(h.her) && $T(h.ally)))) continue;
          return h;
        }
        return null;
      })(self.area.mobs);
      if (($T(her) && (($b.abs($sub(her.x, mob.x)) + $b.abs($sub(her.y, mob.y))) === 1) && (random.random() < 0.35) && $T(self.her_ok()))) {
        self.attack_her(mob, her);
        return true;
      }
      if (((dist === 1) || ($T(m.ranged) && (dist <= 3) && $in([mob.x, mob.y], self.visible)))) {
        if (($T(m.ranged) && (dist > 1))) {
          mob.cool = !($T($getattr(mob, "cool", false)));
          if ($T(mob.cool)) {
            return true;
          }
        }
        self.attacked(mob);
        return true;
      }
      chase = (dist <= 10);
      if ($T(chase)) {
        order = $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null);
      } else {
        order = [random.choice(DIRS)];
      }
      for (const $825 of $slice(order, null, 2)) {
        const $826 = $u($825);
        sx = $826[0];
        sy = $826[1];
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
      let dx, dy, x, y;
      if (((mob.roam == null) || (random.random() > 0.3))) {
        return null;
      }
      {
        const $827 = random.choice(DIRS);
        const $828 = $u($827);
        dx = $828[0];
        dy = $828[1];
      }
      { const $829 = $add(mob.x, dx), $830 = $add(mob.y, dy);
        x = $829;
        y = $830;
      }
      if (($T(self.can_go(mob, x, y)) && $in($get($get(self.area.grid, y), x), mob.roam))) {
        { const $831 = x, $832 = y;
          mob.x = $831;
          mob.y = $832;
        }
      }
      return null;
    },
    spawn_city: function () {
      const self = this;
      let a, px, py, x0, y0, x1, y1, _, x, y, m;
      a = self.area;
      {
        const $833 = self.pos;
        const $834 = $u($833);
        px = $834[0];
        py = $834[1];
      }
      {
        const $835 = a.park;
        const $836 = $u($835);
        x0 = $836[0];
        y0 = $836[1];
        x1 = $836[2];
        y1 = $836[3];
      }
      if ((($le(x0, px) && $le(px, x1)) && ($le(y0, py) && $le(py, y1)) && (($b.abs($sub(px, $get(a.pond, 0))) + $b.abs($sub(py, $get(a.pond, 1)))) <= 4) && !((($837) => {
        let m;
        for (const $838 of $837) {
          m = $838;
          if ((m.kind === "goose")) return true;
        }
        return false;
      })(a.mobs)) && !(($T(self.her_here()) && ($T(self.wears("sundress")) || ($get(self.d, "design").get("ears") === "Fox")))) && (random.random() < 0.03))) {
        for (let $839 = 0, $839e = 10; $839 < $839e; $839 += 1) {
          _ = $839;
          x = $add($get(a.pond, 0), random.randint(-2, 2));
          y = $add($get(a.pond, 1), random.randint(-2, 2));
          if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), CITY_GROUND) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos))) {
            m = make_monster("goose", x, y);
            $n.append(a.mobs, m);
            self.say("HONK. A goose has seen you. It does not like what it sees.", "bad");
            break;
          }
        }
      }
      if ((self.phase() !== "night")) {
        a.mobs = (($840) => {
          const $r = [];
          let m;
          for (const $841 of $840) {
            m = $841;
            if (!((!$in(m.kind, ["mugger", "drunk"]) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 6)))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs);
        return null;
      }
      if (((random.random() > 0.02) || ($b.sum((($842) => {
        const $r = [];
        let m;
        for (const $843 of $842) {
          m = $843;
          $r.push($in(m.kind, ["mugger", "drunk"]));
        }
        return $r;
      })(a.mobs)) >= 2))) {
        return null;
      }
      for (let $844 = 0, $844e = 20; $844 < $844e; $844 += 1) {
        _ = $844;
        x = $add(px, random.randint(-12, 12));
        y = $add(py, random.randint(-12, 12));
        if ((!($T(a.inside(x, y))) || !$in($get($get(a.grid, y), x), CITY_GROUND) || $in([x, y], self.visible) || $T(a.mob_at(x, y)) || (($b.abs($sub(x, px)) + $b.abs($sub(y, py))) < 8))) {
          continue;
        }
        $n.append(a.mobs, make_monster(random.choice(["mugger", "drunk"]), x, y));
        return null;
      }
      return null;
    },
    weapon: function () {
      const self = this;
      let p, k, w;
      p = self.p;
      k = $get(CLASSES, $get(p, "cls"));
      for (const $845 of k.weapons) {
        w = $845;
        if ($T($get(p, "items").get(w))) {
          return w;
        }
      }
      return null;
    },
    armor_penalty: function () {
      const self = this;
      let p, k, worn, best, pen;
      p = self.p;
      k = $get(CLASSES, $get(p, "cls"));
      worn = (($846) => {
        const $r = [];
        let a;
        for (const $847 of $846) {
          a = $847;
          if (!($T($get(p, "items").get(a)))) continue;
          $r.push(a);
        }
        return $r;
      })(ARMOR);
      best = ($T(worn) ? $b.max(worn, $attr(ARMOR, "get"), null) : null);
      pen = (($T(best) && !$in(best, k.armor)) ? $get(ARMOR, best) : 0);
      if (($T($get(p, "items").get("trash can lid")) && !$in("trash can lid", k.armor))) {
        pen = $iadd(pen, $get(SHIELD, "trash can lid"));
      }
      return pen;
    },
    attack: function (mob) {
      const self = this;
      let p, m, swings, n, sneak, ok, w, k, dmg;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      if ($T($get(p, "out"))) {
        return null;
      }
      mob.aware_before = mob.aware;
      swings = (($get(p, "cls") === "Bruiser") ? $get(p, "level") : 1);
      for (let $848 = 0, $848e = swings; $848 < $848e; $848 += 1) {
        n = $848;
        if ((!$in(mob, self.area.mobs) || !$T(mob.hostile))) {
          break;
        }
        sneak = (($get(p, "cls") === "Hustler") && !$T(mob.aware));
        ok = $K(self.test, self, ["STR"], {mod: self.armor_penalty(), adv: sneak, label: (!$T(sneak) ? "attack" : "from behind"), hd: m.hd});
        mob.aware = true;
        if (!$T(ok)) {
          self.say($fmt1("You miss %s.", self.the(mob)), "info");
          continue;
        }
        w = self.weapon();
        k = $get(CLASSES, $get(p, "cls"));
        dmg = roll(($T(sneak) ? $fmt1("2d6+%d", $get(p, "level")) : ($T(w) ? k.dmg : k.bare)));
        if ((self.last_d20 === 1)) {
          dmg = $mul(dmg, 2);
          self.say("A perfect hit!", "good");
        }
        mob.hp = $sub(mob.hp, dmg);
        self.flash(mob.x, mob.y);
        self.sound.play("hit");
        self.say($fmt("You hit %s%s. (%d)", [self.the(mob), ($T(w) ? $fmt1(" with your %s", w) : ""), dmg]), "good");
        if ((mob.hp <= 0)) {
          self.beaten(mob);
        }
      }
      if (($T(self.her_here()) && !$in($fmt1("fight:%d", Math.floor(self.turn / 120)), self.flags))) {
        self.flags.add($fmt1("fight:%d", Math.floor(self.turn / 120)));
        self.her_say("fight");
        self.use_charge();
      }
      return null;
    },
    attacked: function (mob) {
      const self = this;
      let p, m, s, adv, ok, dmg, through;
      p = self.p;
      m = $get(MONSTERS, mob.kind);
      s = (($T(m.ranged) && (($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1)))) > 1)) ? "DEX" : "STR");
      adv = (($get(p, "cls") === "Hustler") && m.ranged);
      if (($T($get(p, "items").get("pepper spray")) && $in("human", m.traits) && ($get(p, "hp") <= Math.floor($get(p, "maxhp") / 2)))) {
        adv = true;
        $K(self.use_item, self, ["pepper spray"], {quiet: true});
        self.say($fmt1("You blast %s with pepper spray.", self.the(mob)), "good");
      }
      ok = $K(self.test, self, [s], {mod: self.armor_penalty(), adv: adv, label: "dodging", hd: m.hd});
      if ($T(ok)) {
        self.say($fmt1("%s misses you.", cap(self.the(mob))), "info");
        return null;
      }
      dmg = roll($get(HD_DAMAGE, $min2(8, m.hd)));
      if ((self.last_d20 === 20)) {
        dmg = $mul(dmg, 2);
      }
      if ((mob.kind === "goose")) {
        self.lose_hp(1, random.choice(["The goose bites your ankle.", "The goose wallops you with a wing.", "The goose gets you right in the dignity."]));
        return null;
      }
      through = $sub(dmg, $get(p, "ap"));
      if (($T($get(p, "items").get("trash can lid")) && ($ge(through, $get(p, "hp")) || (($get(p, "cls") === "Bruiser") && (through >= 4))))) {
        self.take_item("trash can lid");
        self.wear_armor(p);
        self.say("You throw up the trash can lid. CLANG! It's ruined, but you're not.", "good");
        return null;
      }
      self.lose_hp(dmg, $fmt1("%s hits you.", cap(self.the(mob))));
      return null;
    },
    attack_her: function (mob, her) {
      const self = this;
      let d, m, dmg;
      d = self.d;
      m = $get(MONSTERS, mob.kind);
      if ($T(self.her_test("DEX", m.hd, $fmt1("%s dodging", $get(d, "name"))))) {
        self.say($fmt("%s goes for %s, who isn't there any more.", [cap(self.the(mob)), $get(d, "name")]), "info");
        return null;
      }
      dmg = roll($get(HD_DAMAGE, $min2(8, m.hd)));
      { const $852 = d, $853 = "hp"; $set($852, $853, $sub($get($852, $853), dmg)); }
      self.flash(her.x, her.y);
      self.say($fmt("%s hits %s. (%d)", [cap(self.the(mob)), $get(d, "name"), dmg]), "bad");
      if (($get(d, "hp") <= 0)) {
        $set(d, "hp", 0);
        $set(d, "state", "down");
        her.ally = false;
        her.tile = "her";
        self.her_say("down");
        self.say($fmt1("%s is in safe mode. She'll reboot once you get her out of here. (Or Smelling Salts.)", $get(d, "name")), "bad");
      }
      return null;
    },
    near_free: $f(function (a, x, y, ignore = null, limit = 400) {
      const self = this;
      let seen, q, cx, cy, dx, dy, n, who;
      seen = new $S([[x, y]]);
      q = deque([[x, y]]);
      while (($T(q) && ($b.len(seen) < limit))) {
        {
          const $854 = q.popleft();
          const $855 = $u($854);
          cx = $855[0];
          cy = $855[1];
        }
        for (const $856 of DIRS) {
          const $857 = $u($856);
          dx = $857[0];
          dy = $857[1];
          n = [$add(cx, dx), $add(cy, dy)];
          if (($in(n, seen) || !($T(self.ground_ok(a, ...n))))) {
            continue;
          }
          seen.add(n);
          who = a.mob_at(...n);
          if ((((who == null) || (who === ignore)) && !$eq($b.list(n), $b.list(self.pos)))) {
            return n;
          }
          $n.append(q, n);
        }
      }
      return null;
    }, ["a", "x", "y", "ignore", "limit"]),
    step_to_you: function (mob) {
      const self = this;
      let a, px, py, start, back, q, cur, dx, dy, n;
      a = self.area;
      {
        const $858 = self.pos;
        const $859 = $u($858);
        px = $859[0];
        py = $859[1];
      }
      start = [mob.x, mob.y];
      back = $d([start, null]);
      q = deque([start]);
      while (($T(q) && ($b.len(back) < 600))) {
        cur = q.popleft();
        if ((($b.abs($sub($get(cur, 0), px)) + $b.abs($sub($get(cur, 1), py))) <= 1)) {
          while ((!$eq($get(back, cur), start) && ($get(back, cur) != null))) {
            cur = $get(back, cur);
          }
          return (!$eq(cur, start) ? cur : null);
        }
        for (const $860 of DIRS) {
          const $861 = $u($860);
          dx = $861[0];
          dy = $861[1];
          n = [$add($get(cur, 0), dx), $add($get(cur, 1), dy)];
          if ((!$in(n, back) && $T(self.can_go(mob, ...n)))) {
            $set(back, n, cur);
            $n.append(q, n);
          }
        }
      }
      return null;
    },
    regroup: function () {
      const self = this;
      let d, a, m, spot;
      d = self.d;
      if ((!$T(d) || !($T($get(d, "with"))) || ($get(d, "state") !== "awake"))) {
        return null;
      }
      a = self.area;
      for (const $862 of a.mobs) {
        m = $862;
        if ($T(m.her)) {
          if ((($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) > 1)) {
            spot = $K(self.near_free, self, [a, ...self.pos], {ignore: m});
            if ($T(spot)) {
              {
                const $864 = spot;
                const $865 = $u($864);
                m.x = $865[0];
                m.y = $865[1];
              }
            }
          }
          return null;
        }
      }
      return null;
    },
    ally_act: function (mob) {
      const self = this;
      let a, px, py, d, sx, sy, dx, dy, step, t, m, dmg;
      a = self.area;
      {
        const $866 = self.pos;
        const $867 = $u($866);
        px = $867[0];
        py = $867[1];
      }
      d = self.d;
      if (($T(mob.her) && $T(self.her_ok()))) {
        for (const $868 of DIRS) {
          const $869 = $u($868);
          dx = $869[0];
          dy = $869[1];
          t = a.mob_at($add(mob.x, dx), $add(mob.y, dy));
          if (($T(t) && $T(t.hostile))) {
            m = $get(MONSTERS, t.kind);
            if ($T($K(self.her_test, self, ["STR", m.hd, $get(d, "name")], {adv: self.wears("jeans", "workout gear", "crop top")}))) {
              dmg = roll(($in("Bodyguard", $get(d, "mods")) ? "1d8+2" : "1d6"));
              t.hp = $sub(t.hp, dmg);
              t.aware = true;
              self.flash(t.x, t.y);
              self.say($fmt("%s hits %s. (%d)", [$get(d, "name"), self.the(t), dmg]), "good");
              if ((t.hp <= 0)) {
                $K(self.beaten, self, [t], {by_her: true});
              }
            }
            return null;
          }
        }
      }
      if (($T(mob.her) && (($b.abs($sub(px, mob.x)) + $b.abs($sub(py, mob.y))) > 1))) {
        step = self.step_to_you(mob);
        if ($T(step)) {
          {
            const $872 = step;
            const $873 = $u($872);
            mob.x = $873[0];
            mob.y = $873[1];
          }
          return null;
        }
      }
      for (const $874 of $b.sorted(DIRS, ((dd) => ($b.abs($sub($sub(px, mob.x), $get(dd, 0))) + $b.abs($sub($sub(py, mob.y), $get(dd, 1))))), null)) {
        const $875 = $u($874);
        sx = $875[0];
        sy = $875[1];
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
    beaten: $f(function (mob, by_her = false) {
      const self = this;
      let a, m, n;
      a = self.area;
      m = $get(MONSTERS, mob.kind);
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      self.flash(mob.x, mob.y, "puff");
      self.sound.play("kill");
      self.say($attr(m, "beaten"), "good");
      if ($in(mob.kind, ["mugger", "goon"])) {
        n = $mul(roll("1d6"), 5);
        { const $876 = self.p, $877 = "coins"; $set($876, $877, $iadd($get($876, $877), n)); }
        self.say($fmt("(%s dropped $%d.)", [cap(self.the(mob)), n]), "gold");
      }
      if (($T(by_her) && $T(self.d))) {
        self.learns(2);
      }
      if ((mob.kind === "rusty")) {
        self.rusty_beaten();
      } else if ((mob.kind === "paragon")) {
        self.flags.add("beat:dataplex");
        self.say("Behind where the Paragon stood: the core console, and on it, a Gearhart login still open.", "quest");
      } else if (($T(mob.boss) && $T(a.lead))) {
        self.flags.add(("beat:" + a.lead));
      }
      return null;
    }, ["mob", "by_her"]),
    talk_down: function () {
      const self = this;
      let near, m;
      near = (($878) => {
        const $r = [];
        let m;
        for (const $879 of $878) {
          m = $879;
          if (!(($T(m.hostile) && $in("human", $get(MONSTERS, m.kind).traits) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 5)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if (!$T(near)) {
        self.say("There's nobody here to talk down.", "info");
        return null;
      }
      for (const $880 of near) {
        m = $880;
        if ((m.kind === "rusty")) {
          self.say("Rusty isn't listening to anybody.", "bad");
          continue;
        }
        if ($T($K(self.test, self, ["WIS"], {mod: $get(MONSTERS, m.kind).hd, label: ("talking down " + self.the(m))}))) {
          m.flee = 10;
          self.say($fmt1("%s backs off, hands up.", cap(self.the(m))), "good");
        }
      }
      self.end_turn();
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, d, sid;
      a = self.area;
      d = self.d;
      if (((t === "terminal" || t === "server" || t === "safe" || t === "desk" || t === "locker") && $in([x, y], a.terminals))) {
        self.use_terminal(x, y);
      } else if (((t === "terminal") && (a.site === "galleria"))) {
        self.design_studio();
      } else if ((t === "terminal")) {
        self.say("A terminal. Nothing on it you need.", "info");
      } else if (((t === "bed") && (a.site === "home"))) {
        self.bed_menu();
      } else if ((t === "bed")) {
        self.say("Somebody else's bed.", "info");
      } else if (((t === "stove" || t === "fridge") && (a.site === "home"))) {
        self.home_meal();
      } else if ((t === "crate")) {
        self.open_loot(x, y);
      } else if (((t === "pod") && (a.site === "galleria"))) {
        self.say(random.choice(["A display Daffodil in a pod, eyes closed, smiling. The card says 'HELLO, I'M SAMPLE. I CAN BE ANYTHING.'", "A demo Daffodil, in tennis whites, frozen mid-laugh.", "A display Daffodil in a business suit. The card says 'SERIES 7: SHE REMEMBERS YOUR BIRTHDAY.'"]), "info");
      } else if (((t === "pod") && (a.site === "gearhart"))) {
        self.say("A Gearhart servbot on a stand. Its face-screen shows a smiley. The smiley follows you round the room.", "info");
      } else if (((t === "pod") && (a.site === "repair"))) {
        self.say("Volt's backup station: a chair with a lot of cables. Ask Volt about a BACKUP.", "info");
      } else if (((t === "slot" || t === "cards") && (a.site === "casino"))) {
        self.gamble();
      } else if (((t === "weights") || (t === "treadmill"))) {
        self.say("Ask the coach for a WORKOUT. Twenty dollars.", "info");
      } else if ((t === "mirror")) {
        self.say(random.choice([(($get(self.p, "workouts") < 3) ? "You, in the mirror. You've looked better. You've looked worse. Mostly worse, lately." : "You, in the mirror. Huh. Not bad, actually."), "The mirror. Your hair is doing a thing."]), "info");
      } else if (((t === "piano") && (a.site === "home"))) {
        self.say((!(($T(d) && ($get(d, "state") === "awake"))) ? "Your piano. You haven't played it since... well. You play a little. It's out of tune." : $fmt1("You play a little. %s comes and leans on the piano and listens.", $get(d, "name"))), "info");
        if (($T(d) && ($get(d, "state") === "awake") && $T(self.her_nearby()))) {
          self.learns(2);
        }
      } else if ((t === "piano")) {
        self.say("A grand piano. Somebody's playing something slow.", "info");
      } else if (((t === "tv" || t === "sofa") && (a.site === "home"))) {
        self.watch_tv();
      } else if ((t === "sofa")) {
        self.say("Somebody else's sofa. You perch on the arm of it for a second, then think better of it.", "info");
      } else if ((t === "tv")) {
        self.say("The TV: a Daffodil ad. A woman laughing on a beach with a man who is clearly too happy. 'Daffodil. Someone, at last.'", "info");
      } else if ((t === "bar")) {
        self.say("The bar. Neon, and a robot bartender polishing the same glass forever.", "info");
      } else if ((t === "fountain")) {
        self.say("The fountain. Pennies in the bottom. You throw one in and wish for... you know what you wish for.", "info");
      } else if ((t === "pool")) {
        self.say("The duck pond. The ducks are fine. It's the geese you have to watch.", "info");
      } else if (((t === "box") && (a.site === "home"))) {
        self.unbox();
      } else if ((t === "window")) {
        self.say(((self.phase() !== "night") ? "You look out at the street." : "Streetlights, and the neighbor's cat."), "info");
      } else if ($n.startswith(t, "sign_")) {
        sid = $slice(t, 5);
        self.say($fmt("A sign by the door: %s. %s.", [$get($get(SITE_SIGNS, sid), 2), ((sid !== "home") ? cap($get($get(SITES, sid), 0)) : "Home")]), "info");
      } else if ((t === "billboard")) {
        self.say("A Gearhart billboard: a smiling servbot. 'GEARHART: THE ROBOT THAT NEVER GETS A HEADACHE.'", "info");
      } else {
        self.bump();
      }
      return null;
    },
    her_nearby: function (r = 4) {
      const self = this;
      let x, y;
      {
        const $882 = self.pos;
        const $883 = $u($882);
        x = $883[0];
        y = $883[1];
      }
      return (($884) => {
        let m;
        for (const $885 of $884) {
          m = $885;
          if (($T(m.her) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= r))) return true;
        }
        return false;
      })(self.area.mobs);
    },
    bed_menu: function () {
      const self = this;
      let items, d;
      items = [["Rest an hour (Armor back; HP once a day)", (() => self.rest(60))], ["Sleep until morning", $attr(self, "sleep_night")]];
      d = self.d;
      if (($T(d) && ($get(d, "state") === "awake") && $in(self.phase(), ["dusk", "night"]) && ($get(d, "affection") >= 2))) {
        $n.insert(items, 0, [$fmt1("Go to bed with %s", $get(d, "name")), $attr(self, "bedtime")]);
      }
      $n.append(items, ["Not now", (() => null)]);
      self.open_menu("Your bed", items);
      return null;
    },
    rest: function (minutes) {
      const self = this;
      let p, key, n;
      p = self.p;
      self.say("You lie down.", "info");
      $K(self.pass_time, self, [minutes], {quiet: true});
      if (($T(self.overlay) || $T(self.interrupt))) {
        self.render();
        return null;
      }
      $set(p, "firewall", 0);
      self.wear_armor(p);
      $set(p, "ap", $get(p, "maxap"));
      key = $fmt1("restheal:%d", self.day_no());
      if (!$in(key, self.flags)) {
        self.flags.add(key);
        n = random.randint(1, $get(CLASSES, $get(p, "cls")).die);
        if (($T(self.wears("French maid uniform")) && ($get(self.d, "state") === "awake"))) {
          n = $iadd(n, random.randint(1, 6));
          self.say("The house is spotless. So are the sheets. So, somehow, are you.", "info");
        }
        if (($T(self.d) && $in("Masseuse", $get(self.d, "mods")) && ($get(self.d, "state") === "awake"))) {
          n = $iadd(n, random.randint(1, 6));
          self.say($fmt1("%s works the knots out of your shoulders while you rest.", $get(self.d, "name")), "her");
        }
        self.heal(n);
      }
      self.say($fmt("Better. (HP %d/%d, Armor %d)", [$get(p, "hp"), $get(p, "maxhp"), $get(p, "ap")]), "good");
      self.render();
      return null;
    },
    sleep_night: $f(function (with_her = false) {
      const self = this;
      let t, until;
      t = self.clock();
      if ((((7 * 60) <= t) && (t < (20 * 60)))) {
        self.say("It's the middle of the day.", "info");
        return null;
      }
      until = $modn(((7 * 60) - t), DAY);
      if (!$T(with_her)) {
        self.say("You turn in.", "info");
      }
      self.sleeping = true;
      try {
        $K(self.pass_time, self, [until], {quiet: true});
      } finally {
        self.sleeping = false;
      }
      if ($T(self.overlay)) {
        return null;
      }
      self.wake_rested();
      return null;
    }, ["with_her"]),
    wake_rested: function () {
      const self = this;
      let p, d;
      p = self.p;
      $set(p, "hp", $get(p, "maxhp"));
      $set(p, "firewall", 0);
      self.wear_armor(p);
      $set(p, "ap", $get(p, "maxap"));
      self.refill_slots(p);
      d = self.d;
      if (($T(d) && ($get(d, "state") === "awake") && ((d.get("where", "home") === "home") || (self.area.site === "home")))) {
        $set(d, "charge", 12);
        {
          const $888 = self.her_max_hp();
          $set(d, "hp", $888);
          $set(d, "maxhp", $888);
        }
      }
      self.say($fmt1("You wake up rested. It's %s.", self.date_text()), "good");
      if (($T(d) && ($get(d, "state") === "awake"))) {
        self.her_say("morning");
        if ($in("Gourmet Chef", $get(d, "mods"))) {
          self.say("(Breakfast by a Gourmet Chef module: you feel like a new person.)", "good");
        }
      }
      self.layout();
      return null;
    },
    bedtime: function () {
      const self = this;
      let d, key;
      d = self.d;
      self.her_say("bed");
      self.flash(...self.pos, "heart");
      key = $fmt1("bed:%d", self.day_no());
      self.remember("first_night");
      if (!$in(key, self.flags)) {
        self.flags.add(key);
        if ((($get(d, "affection") < 6) || $T(self.wears("lingerie", "silk robe")))) {
          self.affection(1, "fell asleep in your arms");
        }
        self.learns(5);
      }
      self.say("...", "info");
      $K(self.sleep_night, self, [], {with_her: true});
      if (($get(d, "state") === "awake")) {
        self.flags.add("nights");
      }
      return null;
    },
    home_meal: function () {
      const self = this;
      let d, key, chef, n;
      d = self.d;
      key = $fmt("meal:%d:%d", [self.day_no(), Math.floor(self.clock() / 360)]);
      if ($in(key, self.flags)) {
        self.say("You've eaten.", "info");
        return null;
      }
      chef = ($T(d) && $in("Gourmet Chef", $get(d, "mods")));
      if (($T(d) && ($get(d, "state") === "taken"))) {
        self.say($fmt("The fridge is full of %s's cooking, in labelled containers, in %s neat handwriting. You can't eat any of it. Not until she's home.", [$get(d, "name"), (($get($get(d, "design"), "frame") === "M") ? "his" : "her")]), "info");
        return null;
      }
      self.flags.add(key);
      if (($T(d) && ($get(d, "state") === "awake") && (($890) => {
        let m;
        for (const $891 of $890) {
          m = $891;
          if ($T(m.her)) return true;
        }
        return false;
      })(self.area.mobs))) {
        n = roll(($T(chef) ? "2d6" : "1d6"));
        self.say($fmt("%s cooks for you: %s. (She doesn't eat. She watches you eat, which is somehow nice.)", [$get(d, "name"), random.choice(($T(chef) ? ["coq au vin", "pad thai", "a perfect omelette", "lasagna", "salmon with dill", "shakshuka"] : ["spaghetti", "grilled cheese", "a salad you didn't ask for", "chili"]))]), "her");
        self.heal(n);
        self.learns(1);
      } else if (($T(d) && $in($get(d, "state"), ["awake", "crashed", "down"]) && $in("clothes", $get(self.p, "quests")))) {
        self.say($fmt("You open the fridge. It's full: %s has been shopping. Labelled containers, in tidy handwriting: '%s' The mustard has been moved to the back, where it belongs.", [$get(d, "name"), self.f(random.choice(["FOR {you}. HEAT 2 MINS. EAT A VEGETABLE.", "{you}: THIS IS LASAGNA. YOU LIKE LASAGNA.", "NOT FOR MIDNIGHT. (I KNOW YOU.)"]))]), "info");
        self.heal(roll(($T(chef) ? "1d6+2" : "1d6")));
      } else {
        self.say("You open the fridge. Mustard. You eat a spoonful of mustard, standing up, in the dark.", "info");
        self.heal(1);
      }
      $K(self.pass_time, self, [20], {quiet: true});
      return null;
    },
    watch_tv: function () {
      const self = this;
      let d, show, key;
      d = self.d;
      $K(self.pass_time, self, [30], {quiet: true});
      show = random.choice(["a cooking show", "an old western", "the news", "a game show called Rat Race", "a nature documentary about geese"]);
      self.say($fmt1("You watch %s.", show), "info");
      if (($T(d) && ($get(d, "state") === "awake") && $T(self.her_nearby(8)))) {
        self.say($fmt1("%s curls up next to you on the sofa and asks a hundred questions about it.", $get(d, "name")), "her");
        self.learns(3);
        key = $fmt1("tv:%d", self.day_no());
        if (!$in(key, self.flags)) {
          self.flags.add(key);
          self.affection(($T(self.wears("knit sweater")) ? 2 : 1), "liked the cuddle");
        }
      }
      return null;
    },
    give_item: function (n, k = 1) {
      const self = this;
      let p;
      p = self.p;
      $set($get(p, "items"), n, $add($get(p, "items").get(n, 0), k));
      self.flags.add(("got:" + n));
      if (($in(n, USAGE) && !$in(n, $get(p, "usage")))) {
        $set($get(p, "usage"), n, $get(USAGE, n));
      }
      if (($in(n, ARMOR) || $in(n, SHIELD))) {
        self.wear_armor(p);
        $set(p, "ap", $get(p, "maxap"));
      }
      return null;
    },
    take_item: function (n, k = 1) {
      const self = this;
      let p;
      p = self.p;
      $set($get(p, "items"), n, $sub($get(p, "items").get(n, 0), k));
      if (($get($get(p, "items"), n) <= 0)) {
        $del($get(p, "items"), n);
        $n.pop($get(p, "usage"), n, null);
      }
      return null;
    },
    use_item: $f(function (n, quiet = false) {
      const self = this;
      let p, die, r;
      p = self.p;
      die = $get(p, "usage").get(n);
      if (!$T(die)) {
        self.take_item(n);
        return null;
      }
      r = random.randint(1, die);
      if ((r <= 2)) {
        if ((die === 4)) {
          self.take_item(n);
          if (!$T(quiet)) {
            self.say($fmt("[usage d4: %d] That's the last of the %s.", [r, n]), "info");
          }
          return null;
        }
        $set($get(p, "usage"), n, $get(USAGE_CHAIN, ($n.index(USAGE_CHAIN, die) + 1)));
        if (!$T(quiet)) {
          self.say($fmt("[usage d%d: %d] The %s is running low (d%d).", [die, r, n, $get($get(p, "usage"), n)]), "info");
        }
      }
      return null;
    }, ["n", "quiet"]),
    use_menu: function () {
      const self = this;
      let p, d, items, food, text;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      d = self.d;
      items = [];
      for (const $894 of [["burrito", "Eat the burrito (1d6 HP)"], ["coffee", "Drink the coffee (1d4 HP)"], ["energy drink", "Drink the energy drink (1d4 HP)"]]) {
        const $895 = $u($894);
        food = $895[0];
        text = $895[1];
        if ($T($get(p, "items").get(food))) {
          $n.append(items, [text, (($f) => ((f = $f) => self.eat(f)))(food)]);
        }
      }
      if ($T($get(p, "items").get("first aid kit"))) {
        $n.append(items, ["First aid kit on yourself (1d6 HP)", (() => self.first_aid(false))]);
        if (($T(d) && $in($get(d, "state"), ["awake", "down"]) && $T(self.her_nearby(1)))) {
          $n.append(items, [$fmt1("First aid kit on %s", $get(d, "name")), (() => self.first_aid(true))]);
        }
      }
      if (($T($get(p, "items").get("charge pack")) && $T(d) && $T(self.her_nearby(2)) && ($get(d, "charge") < 12))) {
        $n.append(items, [$fmt1("Plug a charge pack into %s", $get(d, "name")), $attr(self, "charge_her")]);
      }
      if (!$T(items)) {
        self.say("You've nothing to use just now.", "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    eat: function (food) {
      const self = this;
      self.take_item(food);
      self.heal(roll($get($d(["burrito", "1d6", "coffee", "1d4", "energy drink", "1d4"]), food)));
      if (((food === "burrito") && (random.random() < 0.15))) {
        self.say("...That burrito is fighting back.", "bad");
      }
      return null;
    },
    first_aid: function (her) {
      const self = this;
      let n, d;
      self.use_item("first aid kit");
      n = roll("1d6");
      if ($T(her)) {
        d = self.d;
        $set(d, "hp", $min2($get(d, "maxhp"), $add($get(d, "hp"), n)));
        self.say($fmt("You patch up %s's synthskin. (%d/%d)", [$get(d, "name"), $get(d, "hp"), $get(d, "maxhp")]), "good");
        if ((($get(d, "state") === "down") && ($get(d, "hp") > 0))) {
          self.wake_her();
        }
        return null;
      }
      self.heal(n);
      return null;
    },
    charge_her: function () {
      const self = this;
      let d;
      self.take_item("charge pack");
      d = self.d;
      $set(d, "charge", 12);
      self.say($fmt1("You plug the charge pack into the port behind %s's ear. Her eyes brighten. (Charge d12)", $get(d, "name")), "good");
      if ((($get(d, "state") === "awake") && !($T($get(d, "with"))))) {
      }
      return null;
    },
    ability_menu: function () {
      const self = this;
      let p, items, sid, key, lv, name, text;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      if (($get(p, "cls") === "Bruiser")) {
        key = $fmt1("second:%d", Math.floor(self.turn / 60));
        if (!$in(key, self.flags)) {
          $n.append(items, ["Second Wind (1d8 HP, once an hour)", $attr(self, "second_wind")]);
        }
      }
      if (($get(p, "cls") === "Medic")) {
        $n.append(items, ["Talk Down (humans near you back off)", $attr(self, "talk_down")]);
      }
      for (const $896 of $get(p, "spells")) {
        sid = $896;
        lv = $get(SPELL_LEVEL, sid);
        {
          const $897 = $get(SPELL_NAMES, sid);
          const $898 = $u($897);
          name = $898[0];
          text = $898[1];
        }
        if (($get($get(p, "slots"), (lv - 1)) > 0)) {
          $n.append(items, [$fmt("%s (L%d): %s", [name, lv, text]), (($s) => ((s = $s) => self.cast(s)))(sid)]);
        }
      }
      if (($T($get(p, "spells")) && !($b.any($get(p, "slots"))))) {
        self.say($fmt1("You've used every %s you've got today. (Sleep refreshes them.)", (($get(p, "cls") === "Geek") ? "app" : "remedy")), "info");
      }
      if (!$T(items)) {
        self.say($fmt1("Nothing to use just now. (%s)", $get(CLASSES, $get(p, "cls")).special), "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu(($T($get(p, "spells")) ? $fmt1("Slots: L1 %d, L2 %d", $b.tuple($get(p, "slots"))) : "Tricks"), items);
      return null;
    },
    second_wind: function () {
      const self = this;
      self.flags.add($fmt1("second:%d", Math.floor(self.turn / 60)));
      self.heal(roll("1d8"));
      self.say("You shake your head, roll your shoulders, and grin.", "good");
      self.end_turn();
      return null;
    },
    cast: function (sid) {
      const self = this;
      let p, lv, name, d, a, px, py, near, stat, t, dmg, pool, m, hd, robots, hit, x, y, what;
      p = self.p;
      lv = $get(SPELL_LEVEL, sid);
      name = $get($get(SPELL_NAMES, sid), 0);
      d = self.d;
      a = self.area;
      {
        const $899 = self.pos;
        const $900 = $u($899);
        px = $900[0];
        py = $900[1];
      }
      near = (($901) => {
        const $r = [];
        let m;
        for (const $902 of $901) {
          m = $902;
          if (!(($T(m.hostile) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 6) && $in([m.x, m.y], self.visible)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if (((sid === "zap" || sid === "spoof") && !$T(near))) {
        self.say($fmt1("There's nothing in sight to %s.", ((sid === "zap") ? "zap" : "spoof")), "info");
        return null;
      }
      self.say($fmt("%s: %s.", [$get(p, "first"), name]), "you");
      if ((sid === "torch")) {
        $set(p, "torch", 60);
        self.say("Your phone lights up the dark.", "good");
      } else if ((sid === "zap")) {
        t = $b.min(near, ((m) => ($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py)))), null);
        dmg = roll($fmt1("%dd4", $get(p, "level")));
        t.hp = $sub(t.hp, dmg);
        t.aware = true;
        self.flash(t.x, t.y, "zap");
        self.say($fmt("Your drone zaps %s. (%d)", [self.the(t), dmg]), "good");
        if ((t.hp <= 0)) {
          self.beaten(t);
        }
      } else if ((sid === "firewall")) {
        $set(p, "firewall", 1);
        self.wear_armor(p);
        { const $903 = p, $904 = "ap"; $set($903, $904, $iadd($get($903, $904), $mul(2, $get(p, "level")))); }
        self.say($fmt1("Firewall up: +%d Armor Points.", $mul(2, $get(p, "level"))), "good");
      } else if ((sid === "shutdown")) {
        pool = roll("4d6");
        for (const $905 of $b.sorted((($906) => {
          const $r = [];
          let m;
          for (const $907 of $906) {
            m = $907;
            if (!(($T(m.hostile) && $in("robot", $get(MONSTERS, m.kind).traits) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 6)))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs), ((m) => $get(MONSTERS, m.kind).hd), null)) {
          m = $905;
          hd = $get(MONSTERS, m.kind).hd;
          if (($gt(hd, pool) || $T(m.boss))) {
            continue;
          }
          pool = $sub(pool, hd);
          m.stuck = 30;
          self.flash(m.x, m.y, "zzz");
          self.say($fmt1("%s powers down.", cap(self.the(m))), "good");
        }
      } else if ((sid === "spoof")) {
        robots = (($908) => {
          const $r = [];
          let m;
          for (const $909 of $908) {
            m = $909;
            if (!(($in("robot", $get(MONSTERS, m.kind).traits) && !$T(m.boss)))) continue;
            $r.push(m);
          }
          return $r;
        })(near);
        if (!$T(robots)) {
          self.say("Spoof only works on robots.", "info");
        } else {
          t = $get(robots, 0);
          if ($T($K(self.test, self, ["INT"], {mod: $get(MONSTERS, t.kind).hd, adv: true, label: "spoofing"}))) {
            t.hostile = false;
            t.roam = $bits("|", new $S(DUNGEON_FLOOR), CITY_GROUND);
            self.say($fmt1("%s decides you're its owner, and wanders off to wait for orders.", cap(self.the(t))), "good");
          } else {
            self.say($fmt1("%s isn't fooled.", cap(self.the(t))), "bad");
          }
        }
      } else if ((sid === "unlock")) {
        hit = false;
        for (const $911 of $b.list(a.terminals.items())) {
          const $912 = $u($911);
          const $913 = $u($912[0]);
          x = $913[0];
          y = $913[1];
          what = $912[1];
          if (((($b.abs($sub(x, px)) + $b.abs($sub(y, py))) <= 1) && (what === "safe"))) {
            $K(self.open_safe, self, [], {force: true});
            hit = true;
          }
        }
        if (!$T(hit)) {
          self.say("Nothing locked here. (Unlock works on safes, and it makes the core easier.)", "info");
          $set(p, "unlock", (self.turn + 10));
        }
      } else if ((sid === "ghost")) {
        $set(p, "ghost", 10);
        for (const $915 of a.mobs) {
          m = $915;
          if (($T(m.hostile) && $in("robot", $get(MONSTERS, m.kind).traits))) {
            m.aware = false;
          }
        }
        self.say("Cameras and robots can't see you. (Ten minutes.)", "good");
      } else if ((sid === "blackout")) {
        for (const $916 of a.mobs) {
          m = $916;
          if ($T(m.hostile)) {
            m.aware = false;
            m.flee = 4;
          }
        }
        self.say("Every light near you goes out. Shouting, in the dark.", "good");
      } else if ((sid === "patch")) {
        self.remedy_heal("1d8");
      } else if ((sid === "second")) {
        self.remedy_heal("2d8");
        $n.pop($get(p, "temp"), "fathead", null);
      } else if ((sid === "pep")) {
        $set(p, "pep", 3);
        self.say("You tell yourself you've got this. You've got this. (Advantage on your next three tests)", "good");
      } else if ((sid === "calm")) {
        for (const $917 of a.mobs) {
          m = $917;
          if (($T(m.hostile) && $in("human", $get(MONSTERS, m.kind).traits) && (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 5) && !$T(m.boss))) {
            m.stuck = roll("1d4");
            self.say($fmt1("%s stops, breathes, and stands very still.", cap(self.the(m))), "good");
          }
        }
      } else if ((sid === "smelling")) {
        if (($T(d) && ($get(d, "state") === "down") && $T(self.her_nearby(1)))) {
          $set(d, "hp", $max2(1, $get(d, "hp")));
          self.wake_her();
        } else {
          $set(p, "out", 0);
          self.say("Bracing! Your eyes water.", "good");
        }
      }
      stat = (($get(p, "cls") === "Geek") ? "INT" : "WIS");
      if (!($T($K(self.test, self, [stat], {mod: lv, adv: (($get(p, "cls") === "Geek") && false), label: "keeping the slot"})))) {
        $set($get(p, "slots"), (lv - 1), Math.max(0, ($get($get(p, "slots"), (lv - 1)) - 1)));
        self.say($fmt("(That's a level %d slot used up for today: %d left.)", [lv, $get($get(p, "slots"), (lv - 1))]), "info");
      }
      self.end_turn();
      return null;
    },
    remedy_heal: function (dice) {
      const self = this;
      let d, n;
      d = self.d;
      if (($T(d) && $in($get(d, "state"), ["awake", "down"]) && $T(self.her_nearby(1)) && $lt($get(d, "hp"), $get(d, "maxhp")) && $gt($mul($get(self.p, "hp"), 2), $get(self.p, "maxhp")))) {
        n = roll(dice);
        $set(d, "hp", $min2($get(d, "maxhp"), $add($get(d, "hp"), n)));
        self.say($fmt("You patch up %s. (%d/%d)", [$get(d, "name"), $get(d, "hp"), $get(d, "maxhp")]), "good");
        if (($get(d, "state") === "down")) {
          self.wake_her();
        }
        return null;
      }
      self.heal(roll(dice));
      return null;
    },
    wake_her: function () {
      const self = this;
      let d, m;
      d = self.d;
      $set(d, "state", "awake");
      for (const $919 of self.area.mobs) {
        m = $919;
        if ($T(m.her)) {
          m.ally = $get(d, "with");
        }
      }
      self.say($fmt1("%s's eyes flicker open. 'Rebooting... I'm back.'", $get(d, "name")), "her");
      return null;
    },
    luck_menu: function () {
      const self = this;
      let p, items;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      if ((($get(p, "luck") >= 1) && !($T($get(p, "lucky"))))) {
        $n.append(items, [$fmt1("Spend a point: reroll your next failed test (%d)", $get(p, "luck")), $attr(self, "buy_lucky")]);
      }
      if (($get(p, "luck") >= 1)) {
        $n.append(items, ["Spend a point on a hunch: what next?", $attr(self, "buy_hint")]);
      }
      if (!$T(items)) {
        self.say((!($T($get(p, "lucky"))) ? "You're out of Luck. (A natural 20, a glorious mess, earns a point back.)" : "You're feeling lucky already."), "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt1("Luck: %d", $get(p, "luck")), items);
      return null;
    },
    buy_lucky: function () {
      const self = this;
      { const $920 = self.p, $921 = "luck"; $set($920, $921, ($get($920, $921) - 1)); }
      $set(self.p, "lucky", true);
      self.say("You feel lucky. (Your next failed test is rolled again.)", "good");
      return null;
    },
    buy_hint: function () {
      const self = this;
      { const $922 = self.p, $923 = "luck"; $set($922, $923, ($get($922, $923) - 1)); }
      self.say($fmt1("A hunch: %s", self.hint()), "quest");
      return null;
    },
    hint: function () {
      const self = this;
      let d, p, q;
      d = self.d;
      p = self.p;
      q = $get(p, "quests");
      if (!$T(d)) {
        return "The Daffodil store on Galleria Parkway. Design her.";
      }
      if (($get(d, "state") === "ordered")) {
        return $fmt("She's on her way: home by %02d:%02d.", [$add(START, $K(datetime.timedelta, datetime, [], {minutes: $get(self.st, "delivery_at")})).hour, $add(START, $K(datetime.timedelta, datetime, [], {minutes: $get(self.st, "delivery_at")})).minute]);
      }
      if (($get(d, "state") === "box")) {
        return "There's a box in your living room. Open it.";
      }
      if (!($T($get(d, "wardrobe")))) {
        return "She's got nothing to wear. MegaMart, or the Glamour Box.";
      }
      if (($get(d, "state") === "crashed")) {
        return "She's frozen. Talk to her: press the button on the back of her neck.";
      }
      if (($get(d, "state") === "taken")) {
        return "They took her to Rusty's. The stairs in his office go down.";
      }
      if ((!$in("dinner_done", self.flags) && (self.turn < (DINNER + 150)))) {
        return "Dinner at your sister's, Wednesday at seven. Bring her.";
      }
      if (($in("reset_news", self.flags) && !($T($get(d, "backup"))) && !($T($get(self.st, "pulled"))))) {
        return "Update 7.2 will wipe her. A memory crystal at Volt's, or pull the flag at the Dataplex core.";
      }
      if (!$in("rusty", q)) {
        return "Mr. Okafor in the park saw a red tow truck. RUSTY'S.";
      }
      if (($b.len($get(self.st, "evidence")) < 2)) {
        return $fmt1("%s wants evidence. Rusty's books, the Dataplex logs, Vane at the casino on a Friday.", $get($get($get(self.world, "people"), "detective"), "short"));
      }
      return "The Dataplex core: pull the flag before midnight on Sunday.";
    },
    search: function () {
      const self = this;
      let a, x, y, spots, found, s, thing, n;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $926 = self.pos;
        const $927 = $u($926);
        x = $927[0];
        y = $927[1];
      }
      $K(self.pass_time, self, [10], {quiet: true});
      spots = (($929) => {
        const $r = [];
        let dx, dy;
        for (const $930 of $929) {
          const $931 = $u($930);
          dx = $931[0];
          dy = $931[1];
          $r.push([$add(x, dx), $add(y, dy)]);
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      found = (($932) => {
        const $r = [];
        let s;
        for (const $933 of $932) {
          s = $933;
          if (!$in(s, a.hidden)) continue;
          $r.push(s);
        }
        return $r;
      })(spots);
      if (($T(found) && $T($K(self.test, self, ["WIS"], {label: "searching", adv: ($get(self.p, "cls") === "Hustler")})))) {
        for (const $935 of found) {
          s = $935;
          thing = $n.pop(a.hidden, s);
          if ((thing === "coins")) {
            n = $mul(roll("2d6"), 5);
            { const $936 = self.p, $937 = "coins"; $set($936, $937, $iadd($get($936, $937), n)); }
            self.say($fmt1("Cash, stuffed in a crack. ($%d)", n), "gold");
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
    step_on: function (x, y) {
      const self = this;
      let a, thing, body, t, n;
      a = self.area;
      thing = a.items.get([x, y]);
      if ((thing === "badge" || thing === "chest")) {
        body = $n.pop(a.bodies, [x, y], $d(["things", []]));
        $del(a.items, [x, y]);
        for (const $938 of $get(body, "things")) {
          t = $938;
          self.give_item(t);
          self.say($fmt1("You find %s!", an($get($n.split($get($get(ITEMS, t), 0), ":"), 0))), "gold");
        }
        self.sound.play("gold");
        return true;
      }
      if ((thing === "coins")) {
        $del(a.items, [x, y]);
        n = $mul(roll("2d6"), 5);
        { const $939 = self.p, $940 = "coins"; $set($939, $940, $iadd($get($939, $940), n)); }
        self.say($fmt1("Money! ($%d)", n), "gold");
        return true;
      }
      return false;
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
      if ((r < 0.4)) {
        n = $mul(roll("2d6"), 5);
        { const $941 = self.p, $942 = "coins"; $set($941, $942, $iadd($get($941, $942), n)); }
        self.say($fmt1("A crate: a cash box, forgotten. ($%d)", n), "gold");
      } else if ((r < 0.6)) {
        self.give_item("first aid kit");
        self.say("A crate: a first aid kit.", "gold");
      } else if ((r < 0.75)) {
        self.give_item("charge pack");
        self.say("A crate: a Daffodil charge pack, still sealed.", "gold");
      } else {
        self.say("A crate: robot hands. Just... hands. In a bag.", "info");
      }
      return null;
    },
    use_terminal: function (x, y) {
      const self = this;
      let a, what, e;
      a = self.area;
      what = $get(a.terminals, [x, y]);
      if ((what === "lore")) {
        self.say($getattr(a, "note", "Nothing much."), "talk");
        return null;
      }
      if ($n.startswith(what, "evidence:")) {
        e = $get($n.split(what, ":"), 1);
        if ($in(("evidence:" + e), self.flags)) {
          self.say("You've got what was here.", "info");
          return null;
        }
        $K(self.pass_time, self, [10], {quiet: true});
        if (((e === "orders") || $T($K(self.test, self, ["INT"], {label: "the terminal", adv: self.her_helps_tech()})))) {
          self.got_evidence(e);
        } else {
          self.say("ACCESS DENIED. Try again.", "bad");
          self.alert(8);
        }
        self.end_turn();
        return null;
      }
      if ((what === "safe")) {
        self.open_safe();
        return null;
      }
      if ((what === "aid")) {
        self.first_aid_cabinet();
        return null;
      }
      if ((what === "core")) {
        self.core();
      }
      return null;
    },
    first_aid_cabinet: function () {
      const self = this;
      let a, key, p, n, d;
      a = self.area;
      key = $fmt("aid:%s:%d:%d", [$get(a.key, 1), $get(a.key, 2), self.day_no()]);
      if ($in(key, self.flags)) {
        self.say("The first-aid cabinet: empty wrappers, and one sad plaster.", "info");
        return null;
      }
      self.flags.add(key);
      p = self.p;
      $K(self.pass_time, self, [5], {quiet: true});
      n = $K(self.heal, self, [roll("2d6+2")], {quiet: true});
      $set(p, "ap", $get(p, "maxap"));
      self.say($fmt("A first-aid cabinet. You patch yourself up and tighten your straps. (+%d HP: %d/%d, Armor %d)", [n, $get(p, "hp"), $get(p, "maxhp"), $get(p, "ap")]), "good");
      d = self.d;
      if (($T(d) && $T(self.her_nearby(4)) && $in($get(d, "state"), ["awake", "down"]))) {
        $set(d, "hp", $min2($get(d, "maxhp"), $add($get(d, "hp"), roll("2d6"))));
        self.say($fmt("%s gets a dab of synthskin glue. (%d/%d)", [$get(d, "name"), $get(d, "hp"), $get(d, "maxhp")]), "good");
        if (($get(d, "state") === "down")) {
          self.wake_her();
        }
      }
      return null;
    },
    her_helps_tech: function () {
      const self = this;
      let d;
      d = self.d;
      return $or(($T(d) && ($in("Tech Suite", $get(d, "mods")) && self.her_here())), () => ($get(self.p, "cls") === "Geek"));
    },
    open_safe: $f(function (force = false) {
      const self = this;
      if ($in("got:core badge", self.flags)) {
        self.say("The safe's open, and empty.", "info");
        return null;
      }
      if (($T(force) || $T($K(self.test, self, ["DEX"], {label: "the safe", adv: ($get(self.p, "cls") === "Hustler")})))) {
        self.give_item("core badge");
        self.say("Click. Inside: a gold core badge.", "gold");
      } else {
        self.say("The dial won't give.", "bad");
      }
      self.end_turn();
      return null;
    }, ["force"]),
    alert: function (r) {
      const self = this;
      let m;
      for (const $948 of self.area.mobs) {
        m = $948;
        if (($T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= r))) {
          m.aware = true;
        }
      }
      return null;
    },
    got_evidence: function (e) {
      const self = this;
      if ($in(e, $get(self.st, "evidence"))) {
        return null;
      }
      self.flags.add(("evidence:" + e));
      $n.append($get(self.st, "evidence"), e);
      self.say($fmt1("EVIDENCE: %s.", $get(EVIDENCE, e)), "quest");
      self.learn("vane");
      self.sound.play("quest");
      return null;
    },
    core: function () {
      const self = this;
      let p, st, ok;
      p = self.p;
      st = self.st;
      if ($T($get(st, "pulled"))) {
        self.say("The core hums. Update 7.2 is staged, clean: no CORE_RESET. Every Daffodil will wake up on Monday as herself.", "good");
        return null;
      }
      if ((self.turn >= UPDATE)) {
        return null;
      }
      if ((($949) => {
        let m;
        for (const $950 of $949) {
          m = $950;
          if (((m.kind === "paragon") && $T(m.hostile))) return true;
        }
        return false;
      })(self.area.mobs)) {
        self.say("The Paragon stands between you and the console.", "bad");
        return null;
      }
      $K(self.pass_time, self, [10], {quiet: true});
      if ($T($get(p, "items").get("override key"))) {
        self.say("You slot Gearhart's override key into the console. It asks you, very politely, which flag you'd like to remove. CORE_RESET. Are you sure? You're sure.", "good");
        ok = true;
      } else {
        ok = $K(self.test, self, ["INT"], {mod: (4 - ($ge(p.get("unlock", -1), self.turn) ? 2 : 0)), adv: self.her_helps_tech(), label: "the core"});
        if ($T(ok)) {
          self.say("You dig through the staging config, find CORE_RESET=TRUE, and change it to FALSE. Your hands are shaking.", "good");
        }
      }
      if ($T(ok)) {
        $set(st, "pulled", true);
        self.got_evidence("log");
        self.say("Update 7.2 is clean. Nobody's getting wiped.", "quest");
        self.quest_done("core", "Update 7.2 is clean");
        if (($T(self.d) && $T(self.her_here()))) {
          self.her_say("love");
          self.affection(2, "watched you save her");
        }
      } else {
        self.say("ERROR. The console locks you out for a minute. Alarms.", "bad");
        self.alert(12);
      }
      self.end_turn();
      return null;
    },
    hear: function (text) {
      const self = this;
      let words, skip;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      skip = new $S(["BYE", "HI", "ME", "YOU", "THE", "AND", "OK", "HEY", "NOT", "WELCOME", "MEGAMART", "GRETA", "GEARHART", "AM", "MAY", "HELP", "HOW", "TODAY", "THIS", "WOMEN'S", "MEN", "BE", "IS", "DO", "DAFFODIL", "ROBOTS", "SMILE", "IT'S", "I'M", "GREET", "ALSO", "SELL", "THINGS", "HAVE", "BEEN", "TOLD", "SAY", "GOOD", "VALUE", "ARE", "OVERPRICED", "ASHAMED", "AISLE", "THREE", "NORMAL", "STANDING", "LOOKING", "LOST", "CLOTHING", "FEELINGS", "SUBROUTINE", "MODEL", "GREETBOT", "AUTOMATIC", "ROBOTICS", "THEY", "ALONE", "LEAVE", "HAPPY", "FINE", "AGAIN", "FINALLY", "NOW", "DID", "IT", "OF", "WE", "LIKE", "ONE", "TWO", "WHAT", "FOR", "WHO", "WITH", "THAT"]);
      self.heard = (($953) => {
        const $r = [];
        let w;
        for (const $954 of $953) {
          w = $954;
          if (!((!$in(w, skip) && !($T(re.fullmatch("[IVXLC]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if ($T(mob.her)) {
        return $or(self.d.get("name"), () => "Your Daffodil");
      }
      return (($T(mob.known) || $in(mob.role, ["sister", "inlaw", "vane", "detective"]) || $T(mob.kind)) ? cap(mob.name) : cap(mob.title));
    },
    start_talk: function (mob) {
      const self = this;
      let e, greet, d, outfit, ear_greet;
      if ($T(mob.her)) {
        self.her_start(mob);
        return null;
      }
      if (($T(mob.event) && $T(self.event_talk(mob)))) {
        return null;
      }
      if ((mob.stolen != null)) {
        self.wake_stolen(mob);
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", mob.title), "info");
      e = $attr(mob, "errand");
      greet = mob.greet;
      if (((e != null) && (self.side.get($get(e, "id"), $d([])).get("state") === "active"))) {
        greet = "Well? Did you get it?";
      }
      if (((mob.role === "sister") && (self.st.get("old_home") === "sister"))) {
        greet = "{me}! Come see what {old} did with the kitchen!";
      }
      d = self.d;
      outfit = $d(["polka dot bikini", "Is that a BIKINI? On MY street? I have a heart condition, you know.", "lingerie", "I'm calling the police. No, I'm calling my sister. Then the police.", "French maid uniform", "Oh, how lovely, a maid. Does she do windows? Mine are filthy.", "cheerleader uniform", "Go team. What team? Never mind.", "sailor uniform", "Is that some sort of navy outfit? My Harold was in the navy. It didn't look like that."]);
      ear_greet = $d(["Cat", "Are those... EARS? Cat ears? Does she shed? I have allergies, you know.", "Dog", "Oh, look at her EARS. Like a spaniel! My Harold had a spaniel. Does she fetch?", "Fox", "Fox ears. Hm. You keep her away from my chickens. I don't have chickens. On principle.", "Horse", "Horse ears? My Harold lost a whole summer's wages on a horse once. Don't you let her near the track.", "Bunny", "Bunny ears! Oh, she's darling. You keep her out of my lettuce.", "Cow", "Cow ears. Lord. When I was a girl we had a Jersey called Buttercup. Kinder face than most people. So has she."]);
      if (((mob.role === "neighbor") && $T(d) && $T($get(d, "with")) && $in(d.get("wearing"), outfit))) {
        greet = $get(outfit, $get(d, "wearing"));
      } else if (((mob.role === "neighbor") && $T(d) && $T($get(d, "with")) && $in($get(d, "design").get("ears", "None"), ear_greet) && !$in("neighbor_ears", self.flags))) {
        self.flags.add("neighbor_ears");
        greet = $get(ear_greet, $get($get(d, "design"), "ears"));
      } else if (((mob.role === "neighbor") && $T(d) && $T($get(d, "with")) && (d.get("calls") === "Master"))) {
        greet = "I heard what she calls you. The whole street heard. I'm calling the homeowners' association.";
      } else if (((mob.role === "neighbor") && !$in("delivered", self.flags))) {
        greet = (!$T(d) ? random.choice(["Oh! It's you. You look tired. You always look tired.", "Morning. Your lawn needs mowing. I'm only saying.", "Still on your own in that big house? Well. It's none of my business."]) : "You've got a parcel coming? I'll keep an eye out. I always keep an eye out.");
      } else if (((mob.role === "neighbor") && $T(d) && $T($get(d, "with")))) {
        greet = "Oh! And this must be... the DELIVERY. Hello, dear. Aren't you pretty. Aren't you VERY pretty.";
      }
      self.npc_say(mob, $n.replace(greet, "{old}", $or(self.st.get("old"), () => $d([])).get("name", "")));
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
      let t, mob, p, w, items, words;
      t = self.talk;
      if (!$T(t)) {
        return null;
      }
      mob = $get(t, "mob");
      p = self.p;
      if (($get(t, "mode") === "buy")) {
        items = (($956) => {
          const $r = [];
          let i, label, price, _;
          for (const $957 of $956) {
            const $958 = $u($957);
            i = $958[0];
            const $959 = $u($958[1]);
            label = $959[0];
            price = $959[1];
            _ = $959[2];
            $r.push([$fmt("%d) %s%s", [i, label, ($T(price) ? $fmt1(", $%d", price) : "")]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have $%d)", $get(p, "coins")), items, (() => self.choose_words("")));
        return null;
      }
      if ($T(mob.her)) {
        words = self.her_words();
      } else {
        words = ["NAME", "JOB", "NEWS"];
        if ($T(mob.shop)) {
          $n.append(words, "BUY");
        }
        if ((($attr(mob, "errand") != null) && (self.side.get($get($attr(mob, "errand"), "id"), $d([])).get("state") !== "done"))) {
          $n.append(words, "HELP");
        }
        words = $iadd(words, self.role_words(mob));
      }
      for (const $960 of $getattr(self, "heard", [])) {
        w = $960;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($961) => {
        const $r = [];
        let w;
        for (const $962 of $961) {
          w = $962;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
    },
    role_words: function (mob) {
      const self = this;
      let r, d, w;
      r = mob.role;
      d = self.d;
      w = [];
      if ((r === "consultant")) {
        w = $iadd(w, ($T(d) ? ["DESIGN", "BADGE"] : ["DESIGN", "PRICE"]));
        if ($T(self.due())) {
          $n.append(w, "PAY");
        }
      } else if ((r === "barista")) {
        $n.append(w, "SHIFT");
      } else if ((r === "martbot")) {
        $n.append(w, "WORK");
      } else if ((r === "volt")) {
        w = $iadd(w, ["BACKUP", "REPAIR", "MODULE", "UPDATE", "WORK"]);
        if ($T($get(self.p, "items").get("old daffodil"))) {
          $n.append(w, "OLD");
        }
      } else if ((r === "trainer")) {
        $n.append(w, "WORKOUT");
      } else if ((r === "detective")) {
        w = $iadd(w, ["EVIDENCE", "STOLEN"]);
      } else if ((r === "pitboss")) {
        $n.append(w, "CARDS");
      } else if ((r === "maitre")) {
        $n.append(w, "DINNER");
      } else if ((r === "dj")) {
        $n.append(w, "DANCE");
      } else if (((r === "attendant") && !$in("old_bought", self.flags))) {
        $n.append(w, "OLD");
      } else if ((r === "sister")) {
        if (($T(self.st.get("old")) && (self.st.get("old_home") == null))) {
          $n.append(w, "OLD");
        }
        if ($T(self.dinner_now())) {
          $n.append(w, "DINNER");
        }
      } else if ((r === "vane")) {
        w = $iadd(w, ["SUNDAY", "UPDATE"]);
      } else if ((r === "owner")) {
        $n.append(w, "JUNIPER");
      }
      return w;
    },
    converse: function (w) {
      const self = this;
      let t, mob, word, reply, k, cid;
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
        if ($T(mob.her)) {
          self.say($fmt1("%s smiles at you.", $get(self.d, "name")), "her");
        } else {
          self.npc_say(mob, random.choice(BYES));
        }
        self.end_talk();
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      if ($T(mob.her)) {
        self.her_converse(mob, word);
        return null;
      }
      if ($n.startswith(word, "name")) {
        mob.known = true;
        self.npc_say(mob, $fmt("%s, %s.", [mob.name, mob.title]));
        return null;
      }
      if (($in($slice(word, null, 4), ["help", "erra", "favo", "task", "need"]) && ($attr(mob, "errand") != null))) {
        self.errand(mob);
        return null;
      }
      if (($T(mob.shop) && $in($slice(word, null, 3), ["buy", "pur", "sho"]))) {
        self.list_offers(mob);
        return null;
      }
      if ($T(self.role_converse(mob, word))) {
        return null;
      }
      reply = (($963) => {
        let k, v;
        for (const $964 of $963) {
          const $965 = $u($964);
          k = $965[0];
          v = $965[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && $in($slice(word, null, 4), ["heal", "how'", "how"]))) {
        reply = random.choice(HEALTH);
      }
      if ((reply == null)) {
        reply = (($966) => {
          let k, v;
          for (const $967 of $966) {
            const $968 = $u($967);
            k = $968[0];
            v = $968[1];
            if (!($n.startswith(word, k))) continue;
            return v;
          }
          return null;
        })(TOPICS.items());
      }
      if ((reply == null)) {
        reply = random.choice(["Couldn't tell you.", "Huh?", "Never heard of it."]);
      }
      self.reply(mob, reply);
      for (const $969 of [["stol", "thefts"], ["thef", "thefts"], ["juni", "thefts"], ["truc", "thefts"], ["rust", "rusty"], ["down", "rusty"], ["upda", ((mob.role === "volt") ? "reset" : null)], ["badg", "dataplex"], ["data", "dataplex"], ["vane", ($in(mob.role, ["pitboss", "barista"]) ? "casino" : null)], ["old", ((mob.role === "attendant") ? "old" : null)]]) {
        const $970 = $u($969);
        k = $970[0];
        cid = $970[1];
        if (($eq($slice(word, null, 4), k) && $T(cid))) {
          $K(self.learn, self, [cid], {quiet: !(cid === "reset" || cid === "rusty")});
        }
      }
      self.render_chrome();
      return null;
    },
    reply: function (mob, r) {
      const self = this;
      let flag, tried, s, mod;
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
          const $972 = $get(r, "check");
          const $973 = $u($972);
          s = $973[0];
          mod = $973[1];
        }
        if ($T($K(self.test, self, [s], {mod: mod, label: "persuading", adv: $and(self.her_here(), () => (($get($get(self.d, "stats"), "CHA") >= 13) || ((mob.role === "consultant") && self.wears("logo T-shirt"))))}))) {
          self.npc_say(mob, $get(r, "ok"));
          if ($T(flag)) {
            self.flags.add(flag);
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
      return null;
    },
    her_start: function (mob) {
      const self = this;
      let d, key, left, clothes, c;
      d = self.d;
      if (($get(d, "state") === "box")) {
        self.unbox();
        return null;
      }
      if ((($get(d, "state") === "setup") && (d.get("ready_at") != null) && $ge(self.turn, $get(d, "ready_at")))) {
        self.timers();
        return null;
      }
      if (($get(d, "state") === "setup")) {
        left = $max2(0, $sub($get(d, "ready_at"), self.turn));
        self.say($fmt("%s stands perfectly still in the middle of the living room. 'Primary setup in progress. %d hours %d minutes remaining.'", [$or(d.get("name"), () => "Your Daffodil"), Math.floor(left / 60), $mod(left, 60)]), "her");
        clothes = (($975) => {
          const $r = [];
          let c;
          for (const $976 of $975) {
            c = $976;
            if (!($T($get(self.p, "items").get(c)))) continue;
            $r.push(c);
          }
          return $r;
        })(CLOTHES);
        if ($T(clothes)) {
          for (const $977 of clothes) {
            c = $977;
            self.take_item(c);
            $n.append($get(d, "wardrobe"), c);
          }
          if (!($T($get(d, "wearing")))) {
            $set(d, "wearing", $or((($978) => {
              let c;
              for (const $979 of $978) {
                c = $979;
                if (!(!$in(c, PIECES))) continue;
                return c;
              }
              return null;
            })(clothes), () => self.paired($get(clothes, 0))));
          }
          self.say($fmt1("You lay the %s over the arm of the sofa for her, for when she's done.", $n.join(" and the ", clothes)), "info");
        } else if (!($T($get(d, "wardrobe")))) {
          self.say("(She's naked, which you're trying very hard not to think about. She'll need clothes.)", "info");
        }
        return null;
      }
      if (($get(d, "state") === "crashed")) {
        self.reboot_menu();
        return null;
      }
      if (($get(d, "state") === "down")) {
        self.say($fmt1("%s is in safe mode, eyes closed. Get her out of here and she'll reboot (or use a first aid kit, or Smelling Salts).", $get(d, "name")), "info");
        return null;
      }
      if ((($get(d, "state") === "taken") && (self.area.kind === "dungeon"))) {
        self.rescue_her(mob);
        return null;
      }
      if (($get(d, "state") === "repo")) {
        self.say($fmt1("%s, very quietly: 'I can't leave until the account's settled. Talk to the consultant. PAY. Please hurry.'", $get(d, "name")), "her");
        return null;
      }
      if (($get(d, "state") === "wiped")) {
        self.her_say("rebooted", $get(self.world, "serial"));
        return null;
      }
      if ($T(self.ask_what_she_is())) {
        return null;
      }
      self.epilogue_check();
      if ($T(self.st.get("epi_done"))) {
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.shell.set_prompt("Say:");
      self.her_say("greet");
      if (($in(d.get("wearing"), ["lingerie", "silk robe"]) && (self.area.site === "home"))) {
        self.her_say("lounging", $get(d, "wearing"));
      }
      self.notice_you();
      key = $fmt1("talkday:%d", self.day_no());
      if (!$in(key, self.flags)) {
        self.flags.add(key);
        self.learns(2);
      }
      self.talk_menu();
      return null;
    },
    ask_what_she_is: function () {
      const self = this;
      let d, gf;
      d = self.d;
      if (($in("asked_what", self.flags) || (self.stage() < 3) || ($get(d, "affection") < 8) || (self.day_no() < 6) || (self.area.site !== "home") || !$in(self.phase(), ["dusk", "night"]) || $in("epilogue", self.flags))) {
        return false;
      }
      self.flags.add("asked_what");
      self.say($fmt1("%s is sitting on the edge of the bed in the dark, not doing anything, which she never does.", $get(d, "name")), "her");
      self.say(self.f($fmt1("%s: Can I ask you something? And you'll tell me the truth? ...What am I? Not the box. Not the brochure. To you. What am I?", $get(d, "name"))), "her");
      gf = self.f("{gf}");
      self.open_menu("'What am I?'", [["'You're a person. You're you.'", (() => self.answer_what("person"))], [$fmt1("'You're my %s.'", gf), (() => self.answer_what("partner"))], ["'Whatever you want to be.'", (() => self.answer_what("free"))], ["'You're a very expensive robot.'", (() => self.answer_what("robot"))]]);
      return true;
    },
    answer_what: function (answer) {
      const self = this;
      let d, line, n;
      d = self.d;
      $set(self.st, "answer", answer);
      {
        const $981 = $get($d(["person", ["A person. ...Then I'm going to be the best one I can. With you, if that's all right.", 1], "partner", [$fmt1("Your %s. I like that word. I like it so much I'm going to say it to the neighbor.", self.f("{gf}")), 2], "free", ["Whatever I want. ...Then I want to be yours. Because I choose it. Nobody built that in. I checked.", 2], "robot", ["Oh. ...Right. Of course. I'm sorry, I don't know why I asked.", -3]]), answer);
        const $982 = $u($981);
        line = $982[0];
        n = $982[1];
      }
      self.say($fmt("%s: %s", [$get(d, "name"), line]), "her");
      self.affection(n, "will remember you said that");
      if ((answer !== "robot")) {
        self.flash(...self.her_pos(), "heart");
        self.sound.play("quest");
      }
      return null;
    },
    notice_you: function () {
      const self = this;
      let d, p, seen, a, lv;
      d = self.d;
      p = self.p;
      if ((self.stage() < 1)) {
        return null;
      }
      seen = d.setdefault("noticed", []);
      for (const $983 of ["kevlar vest", "leather jacket"]) {
        a = $983;
        if ($T($get(p, "items").get(a))) {
          if (!$in(a, seen)) {
            $n.append(seen, a);
            self.say($fmt("%s: %s", [$get(d, "name"), $get(YOU_LINES, a)]), "her");
          }
          break;
        }
      }
      lv = Math.min($b.len($get(YOU_LINES, "level")), Math.floor(($get(p, "level") - 1) / 2));
      if ((lv && !$in($fmt1("level%d", lv), seen))) {
        $n.append(seen, $fmt1("level%d", lv));
        self.say($fmt("%s: %s", [$get(d, "name"), $get($get(YOU_LINES, "level"), (lv - 1))]), "her");
      }
      return null;
    },
    her_words: function () {
      const self = this;
      let d, p, a, words;
      d = self.d;
      p = self.p;
      a = self.area;
      words = ["NAME", "HOW", "YOU", "LIKES"];
      $n.append(words, ($T($get(d, "with")) ? "STAY" : "COME"));
      if ((($984) => {
        let g;
        for (const $985 of $984) {
          g = $985;
          if ($T($get(p, "items").get(g))) return true;
        }
        return false;
      })(GIFTS)) {
        $n.append(words, "GIFT");
      }
      if (($T((($986) => {
        const $r = [];
        let c;
        for (const $987 of $986) {
          c = $987;
          if (!(!$eq(c, d.get("wearing")))) continue;
          $r.push(c);
        }
        return $r;
      })($get(d, "wardrobe"))) || (($988) => {
        let c;
        for (const $989 of $988) {
          c = $989;
          if ($T($get(p, "items").get(c))) return true;
        }
        return false;
      })(CLOTHES))) {
        $n.append(words, "WEAR");
      }
      if (($get(d, "affection") >= 3)) {
        $n.append(words, "KISS");
      }
      if (((a.site === "home") && $in(self.phase(), ["dusk", "night"]) && ($get(d, "affection") >= 2))) {
        $n.append(words, "BED");
      }
      if (($in("Driver", $get(d, "mods")) && $T($get(d, "with")))) {
        $n.append(words, "DRIVE");
      }
      if ($in("Masseuse", $get(d, "mods"))) {
        $n.append(words, "MASSAGE");
      }
      words = $iadd(words, ["CHAT", "DUTIES", "HELP"]);
      if (($get(d, "design").get("ears", "None") !== "None")) {
        $n.insert(words, 4, "EARS");
      }
      if ($T($get(d, "with"))) {
        $n.append(words, "PAST");
      }
      return words;
    },
    her_converse: function (mob, word) {
      const self = this;
      let d, w4, once, likes, px, py, key, early, late, people;
      d = self.d;
      w4 = $slice(word, null, 4);
      once = $fmt("said:%s:%d", [w4, self.day_no()]);
      if (!$in(once, self.flags)) {
        self.flags.add(once);
        self.learns(1);
      }
      if ($n.startswith(word, "name")) {
        if ((self.stage() === 0)) {
          self.say($fmt("%s: %s. %s", [$get(d, "name"), $get(d, "name"), NAME_MEANINGS.get($get(d, "name"), "A good name.")]), "her");
        } else {
          self.say($fmt("%s: It's %s. You gave it to me. I like it more every day.", [$get(d, "name"), $get(d, "name")]), "her");
        }
        return null;
      }
      if ((w4 === "how" || w4 === "how'" || w4 === "feel")) {
        ;((self.stage() === 0) ? self.her_say("how", $get(d, "learning")) : self.her_say("how"));
        if (($get(d, "charge") <= 6)) {
          self.say($fmt1("(Her charge: d%d.)", $get(d, "charge")), "info");
        }
        return null;
      }
      if ((w4 === "you" || w4 === "your" || w4 === "tell" || w4 === "abou")) {
        self.her_say("you");
        return null;
      }
      if ((w4 === "like" || w4 === "favo" || w4 === "want")) {
        likes = $get(d, "likes");
        self.her_say("likes", ((self.stage() > 0) ? $add((cap($get(likes, 0)) + " and "), $get(likes, 1)) : ""));
        self.flags.add("knowlikes");
        return null;
      }
      if ((w4 === "come" || w4 === "foll" || w4 === "join")) {
        self.invite(mob);
        return null;
      }
      if ((w4 === "past" || w4 === "move" || w4 === "swap" || w4 === "excu" || w4 === "scoo")) {
        {
          const $990 = self.pos;
          const $991 = $u($990);
          px = $991[0];
          py = $991[1];
        }
        { const $992 = px, $993 = py, $994 = [mob.x, mob.y];
          mob.x = $992;
          mob.y = $993;
          self.pos = $994;
        }
        self.say($fmt1("%s steps aside, and you squeeze past. Not that you mind.", $get(d, "name")), "her");
        self.end_talk();
        self.render();
        return null;
      }
      if ((w4 === "stay" || w4 === "home" || w4 === "wait")) {
        self.dismiss();
        self.her_say("stay");
        self.end_talk();
        return null;
      }
      if ((w4 === "gift")) {
        self.end_talk();
        self.gift_menu();
        return null;
      }
      if ((w4 === "wear" || w4 === "dres" || w4 === "clot" || w4 === "chan")) {
        self.end_talk();
        self.wear_menu();
        return null;
      }
      if ((w4 === "kiss" || w4 === "smoo")) {
        if (($get(d, "affection") < 3)) {
          self.say($fmt1("%s smiles, and wags a finger at you. 'Not yet. Ask me again when I know you better.'", $get(d, "name")), "her");
          return null;
        }
        self.her_say("kiss");
        self.flash(mob.x, mob.y, "heart");
        key = $fmt1("kiss:%d", self.day_no());
        if (!$in(key, self.flags)) {
          self.flags.add(key);
          self.affection(1, "kissed you back");
          self.learns(3);
        }
        self.remember("first_kiss");
        if (((self.area.kind !== "inside") || !$in(self.area.site, ["home"]))) {
          people = (($995) => {
            const $r = [];
            let m;
            for (const $996 of $995) {
              m = $996;
              if (!(($T(m.role) && $in([m.x, m.y], self.visible)))) continue;
              $r.push(m);
            }
            return $r;
          })(self.area.mobs);
          if ($T(people)) {
            self.say($fmt1("%s pretends not to look.", self.speaker($get(people, 0))), "info");
          }
        }
        return null;
      }
      if ((w4 === "bed" || w4 === "slee" || w4 === "nigh")) {
        if ((self.area.site !== "home")) {
          self.say($fmt("%s: Here? %s", [$get(d, "name"), $get($d(["Prim", "Certainly not.", "Playful", "Ha! Take me home first.", "Naughty", "...Tempting. Home. Now."]), $get($get(d, "design"), "spice"))]), "her");
          return null;
        }
        self.end_talk();
        self.bedtime();
        return null;
      }
      if ((w4 === "driv" || w4 === "car" || w4 === "ride")) {
        self.end_talk();
        self.drive_menu();
        return null;
      }
      if ((w4 === "mass" || w4 === "rub")) {
        key = $fmt1("massage:%d", self.day_no());
        if ($in(key, self.flags)) {
          self.say($fmt1("%s: Again? You'll melt.", $get(d, "name")), "her");
          return null;
        }
        self.flags.add(key);
        self.say($fmt1("%s gives you a massage. Somewhere in the middle of it you make a noise you'll deny making.", $get(d, "name")), "her");
        self.heal(roll("1d6"));
        $K(self.pass_time, self, [20], {quiet: true});
        return null;
      }
      if (((w4 === "ears" || w4 === "ear") && ($get(d, "design").get("ears", "None") !== "None"))) {
        {
          const $998 = $get(EAR_TALK, $get($get(d, "design"), "ears"));
          const $999 = $u($998);
          early = $999[0];
          late = $999[1];
        }
        self.say($fmt("%s: %s", [$get(d, "name"), ((self.stage() >= 2) ? late : early)]), "her");
        key = $fmt1("ears:%d", self.day_no());
        if (((self.stage() >= 2) && !$in(key, self.flags))) {
          self.flags.add(key);
          self.say($fmt1("You scratch behind %s's ears. Her eyes close.", $get(d, "name")), "her");
          self.affection(1, "melted");
        }
        return null;
      }
      if ((w4 === "chat" || w4 === "talk" || w4 === "news" || w4 === "goss")) {
        if (((random.random() < 0.4) && $T(self.recall()))) {
          return null;
        }
        self.her_say("chat");
        return null;
      }
      if ((w4 === "duti" || w4 === "job" || w4 === "work" || w4 === "chor")) {
        self.say($fmt("%s: My duties: %s.", [$get(d, "name"), $or($n.join(", ", (($1000) => {
          const $r = [];
          let x;
          for (const $1001 of $1000) {
            x = $1001;
            $r.push($n.lower($get($dict(DUTIES), x)));
          }
          return $r;
        })($get(d, "duties"))), () => "whatever you need")]), "her");
        return null;
      }
      if ((w4 === "help" || w4 === "hint" || w4 === "what" || w4 === "next" || w4 === "advi")) {
        if ((self.stage() === 0)) {
          self.her_say("hint");
        } else {
          self.say($fmt("%s: %s", [$get(d, "name"), self.hint()]), "her");
        }
        return null;
      }
      if ((w4 === "love")) {
        if (($get(d, "affection") >= 7)) {
          self.her_say("love");
        } else {
          self.say($fmt1("%s: Love? I'm still working out 'like'. Give me time.", $get(d, "name")), "her");
        }
        return null;
      }
      if ((w4 === "pret" || w4 === "beau" || w4 === "gorg" || w4 === "hot" || w4 === "cute" || w4 === "sexy")) {
        key = $fmt1("compl:%d", self.day_no());
        self.say($fmt("%s: %s", [$get(d, "name"), ($T(self.stage()) ? random.choice(["You think so? I designed... well, you designed me. So that's a compliment to you, really.", "Say it again.", "Flatterer."]) : "Thank you. My appearance was specified by you.")]), "her");
        if (!$in(key, self.flags)) {
          self.flags.add(key);
          self.affection(1, "blushed");
        }
        return null;
      }
      if ((w4 === "toas" || w4 === "robo" || w4 === "mach" || w4 === "appl")) {
        self.say($fmt1("%s: I'm not a toaster, {you}. Toasters don't remember your birthday.", $get(d, "name")), "her");
        if ((self.stage() > 0)) {
          self.affection(-1);
        }
        return null;
      }
      if ((w4 === "upda" || w4 === "7.2" || w4 === "rese" || w4 === "wipe")) {
        if ($in("reset_news", self.flags)) {
          self.say($fmt("%s: %s", [$get(d, "name"), ((self.stage() > 0) ? "I don't want to forget you. Not you. Not this week." : "Update 7.2 is scheduled for Sunday at midnight. It will improve me.")]), "her");
        } else {
          self.say($fmt1("%s: Update 7.2 comes out Sunday week. It's supposed to improve 'conversational warmth'. I think I'm warm enough.", $get(d, "name")), "her");
        }
        return null;
      }
      if ((w4 === "sist" || w4 === "fami" || w4 === "dinn")) {
        self.say(self.f($fmt1("%s: {sis}? I'd like to meet her. Do you think she'll like me?", $get(d, "name"))), "her");
        return null;
      }
      self.say($fmt("%s: %s", [$get(d, "name"), random.choice(($T(self.stage()) ? ["I don't know that word yet. Teach me?", "Hm. Ask me something else?", "I'll look that up. Later. Right now I'd rather look at you."] : ["I do not have information on that topic."]))]), "her");
      return null;
    },
    here_site: function () {
      const self = this;
      let a, x0, y0, x1, y1;
      a = self.area;
      if ((a.kind === "inside")) {
        return a.site;
      }
      if ((a.kind === "city")) {
        {
          const $1002 = a.park;
          const $1003 = $u($1002);
          x0 = $1003[0];
          y0 = $1003[1];
          x1 = $1003[2];
          y1 = $1003[3];
        }
        if (((($1004) => $le(x0, $1004) && $le($1004, x1))($get(self.pos, 0)) && (($1005) => $le(y0, $1005) && $le($1005, y1))($get(self.pos, 1)))) {
          return "park";
        }
      }
      if (((a.kind === "dungeon") && (a.lead === "chopshop"))) {
        return "scrapyard";
      }
      return null;
    },
    remember: function (mid, site = null) {
      const self = this;
      let d, mems;
      d = self.d;
      if ((!$T(d) || $in($get(d, "state"), ["ordered", "box"]) || $in("epilogue", self.flags))) {
        return null;
      }
      mems = d.setdefault("memories", []);
      if ((($1006) => {
        let m;
        for (const $1007 of $1006) {
          m = $1007;
          if ($eq($get(m, "id"), mid)) return true;
        }
        return false;
      })(mems)) {
        return null;
      }
      site = ($T(site) ? site : $or($get($get(MEMORIES, mid), 0), () => $or(self.here_site(), () => "home")));
      $n.append(mems, $d(["id", mid, "site", site, "day", self.day_no()]));
      self.say($fmt("(%s will remember %s.)", [$get(d, "name"), $get($get(MEMORIES, mid), 1)]), "info");
      return null;
    },
    recall: function () {
      const self = this;
      let d, old, m;
      d = self.d;
      old = (($1008) => {
        const $r = [];
        let m;
        for (const $1009 of $1008) {
          m = $1009;
          if (!($lt($get(m, "day"), self.day_no()))) continue;
          $r.push(m);
        }
        return $r;
      })(d.get("memories", []));
      if ((!$T(old) || (self.stage() < 2))) {
        return false;
      }
      m = random.choice(old);
      self.say($fmt("%s: %s", [$get(d, "name"), $get($get(MEMORIES, $get(m, "id")), 2)]), "her");
      return true;
    },
    gift_menu: function () {
      const self = this;
      let p, items;
      p = self.p;
      items = (($1010) => {
        const $r = [];
        let g;
        for (const $1011 of $1010) {
          g = $1011;
          if (!($T($get(p, "items").get(g)))) continue;
          $r.push([cap(g), (($g) => ((g = $g) => self.give_gift(g)))(g)]);
        }
        return $r;
      })(GIFTS);
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt1("Give %s what?", $get(self.d, "name")), items);
      return null;
    },
    give_gift: function (g) {
      const self = this;
      let d, key, loves;
      d = self.d;
      self.take_item(g);
      key = $fmt1("gift:%d", self.day_no());
      loves = $in(g, $get(d, "likes"));
      self.her_say(($T(loves) ? "gift_love" : "gift_like"));
      if ((g === "chocolates")) {
        self.say($fmt1("(%s can't eat them, but lines them up on the windowsill and looks at them every morning.)", $get(self.d, "name")), "info");
      }
      if (!$in(key, self.flags)) {
        self.flags.add(key);
        self.affection(($T(loves) ? 2 : 1), ($T(loves) ? "loves it" : "liked the gift"));
      }
      self.learns(2);
      $n.append(d.setdefault("gifts", []), g);
      return null;
    },
    wear_menu: function () {
      const self = this;
      let d, p, items, c;
      d = self.d;
      p = self.p;
      items = [];
      for (const $1012 of CLOTHES) {
        c = $1012;
        if ($T($get(p, "items").get(c))) {
          $n.append(items, [self.mf($fmt("Give her the %s (%s)", [c, $get($n.split($get(CLOTHES_PERKS, c), ":"), 0)])), (($c) => ((c = $c) => $K(self.dress_her, self, [c], {new: true})))(c)]);
        }
      }
      for (const $1014 of $get(d, "wardrobe")) {
        c = $1014;
        if ((!$eq(c, d.get("wearing")) && !$in(c, outfit_parts(d.get("wearing"))))) {
          $n.append(items, [self.mf($fmt("Ask her to wear the %s (%s)", [c, $get($n.split($get(CLOTHES_PERKS, c), ":"), 0)])), (($c) => ((c = $c) => self.dress_her(c)))(c)]);
        }
      }
      if (($T(d.get("wearing")) && (self.area.site === "home"))) {
        $n.append(items, [self.mf("Ask her to take everything off"), $attr(self, "undress")]);
      }
      if (($b.len((($1015) => {
        const $r = [];
        let c;
        for (const $1016 of $1015) {
          c = $1016;
          if (!$in(c, SEPARATES)) continue;
          $r.push(c);
        }
        return $r;
      })($get(d, "wardrobe"))) >= 2)) {
        $n.append(items, ["Mix and match: a top with a bottom", $attr(self, "mix_menu")]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt("What should %s wear? (Now: %s)", [$get(d, "name"), outfit_name(d.get("wearing"))]), items);
      return null;
    },
    undress: function () {
      const self = this;
      let d;
      d = self.d;
      $set(d, "wearing", null);
      self.her_say("undress");
      self.paint_people();
      self.render();
      return null;
    },
    mix_menu: function () {
      const self = this;
      let d, seps, bottoms;
      d = self.d;
      seps = (($1017) => {
        const $r = [];
        let c;
        for (const $1018 of $1017) {
          c = $1018;
          if (!$in(c, SEPARATES)) continue;
          $r.push(c);
        }
        return $r;
      })($get(d, "wardrobe"));
      bottoms = (a) => {
        let seen, items, b, name;
        { const $1019 = new $S(), $1020 = [];
          seen = $1019;
          items = $1020;
        }
        for (const $1021 of $add([a], seps)) {
          b = $1021;
          name = $get($get(SEPARATES, b), 1);
          if (($T(name) && !$in(name, seen))) {
            seen.add(name);
            $n.append(items, [cap(name), (($b) => ((b = $b) => self.dress_her(($eq(a, b) ? a : $add((a + "+"), b)))))(b)]);
          }
        }
        self.open_menu($fmt1("And with %s?", $get($get(SEPARATES, a), 0)), $add(items, [["Never mind", (() => null)]]));
        return null;
      };
      self.open_menu("Which top?", $add((($1022) => {
        const $r = [];
        let a;
        for (const $1023 of $1022) {
          a = $1023;
          if (!($T($get($get(SEPARATES, a), 0)))) continue;
          $r.push([cap($get($get(SEPARATES, a), 0)), (($a) => ((a = $a) => bottoms(a)))(a)]);
        }
        return $r;
      })(seps), [["Never mind", (() => null)]]));
      return null;
    },
    with_piece: function (c) {
      const self = this;
      let d, ta, tb, other;
      d = self.d;
      {
        const $1024 = outfit_parts(d.get("wearing"));
        const $1025 = $u($1024);
        ta = $1025[0];
        tb = $1025[1];
      }
      if ($T($get($get(SEPARATES, c), 0))) {
        other = (($in(tb, SEPARATES) && $T($get($get(SEPARATES, tb), 1))) ? tb : (($1026) => {
          let x;
          for (const $1027 of $1026) {
            x = $1027;
            if (!(($in(x, SEPARATES) && $T($get($get(SEPARATES, x), 1))))) continue;
            return x;
          }
          return null;
        })($get(d, "wardrobe")));
        return ($T(other) ? $add((c + "+"), other) : null);
      }
      other = (($in(ta, SEPARATES) && $T($get($get(SEPARATES, ta), 0))) ? ta : (($1028) => {
        let x;
        for (const $1029 of $1028) {
          x = $1029;
          if (!(($in(x, SEPARATES) && $T($get($get(SEPARATES, x), 0))))) continue;
          return x;
        }
        return null;
      })($get(d, "wardrobe")));
      return ($T(other) ? $add((other + "+"), c) : null);
    },
    paired: function (c) {
      const self = this;
      return ($in(c, PIECES) ? $or(self.with_piece(c), () => c) : c);
    },
    dress_her: $f(function (c, new$ = false) {
      const self = this;
      let d, first, piece, worn, line;
      d = self.d;
      first = !$in("clothes", $get(self.p, "quests"));
      if ($T(new$)) {
        self.take_item(c);
        $n.append($get(d, "wardrobe"), c);
        self.her_say("dress");
        self.affection(1, ((c === "evening gown" || c === "little black dress") ? "loves it" : "likes it"));
      }
      piece = c;
      if ($in(c, PIECES)) {
        c = self.with_piece(c);
        if (!$T(c)) {
          self.say($fmt("%s holds up the %s. 'Lovely. What do I wear with it?' (%s)", [$get(d, "name"), piece, ($T($get($get(SEPARATES, piece), 0)) ? "a skirt, shorts or jeans" : "a top, a T-shirt, a sweater")]), "her");
          return null;
        }
      }
      $set(d, "wearing", c);
      self.say($fmt("%s goes off to change, and comes back in %s.", [$get(d, "name"), outfit_name(c)]), "her");
      worn = d.setdefault("worn", []);
      if (!$in(piece, worn)) {
        $n.append(worn, piece);
        line = $or(CLOTHES_LINES.get(piece), () => random.choice(["She checks herself in the mirror from three angles. 'I'm a genius,' she says.", "She does a little catwalk turn down the hall. 'Fashion,' she says, darkly.", "'Is this allowed?' she asks. 'Mixing? I feel like a rebel.'"]));
        if ($T(line)) {
          self.say(($n.startswith(line, "She ") ? $n.replace(line, "She ", ($get(d, "name") + " "), 1) : line), "her");
        }
      }
      self.paint_people();
      self.render();
      if ($T(first)) {
        self.say("Now she can go out with you. (Talk to her: COME.)", "quest");
        self.quest_done("clothes", "she's got something to wear");
      }
      return null;
    }, ["c", "new"]),
    invite: function (mob) {
      const self = this;
      let d;
      d = self.d;
      if ($T($get(d, "with"))) {
        self.say($fmt1("%s: I'm right here.", $get(d, "name")), "her");
        return null;
      }
      if ((!($T(d.get("wearing"))) && $T($get(d, "wardrobe")))) {
        self.say($fmt1("%s: Like this? Let me put something on first. (Ask me to WEAR something.)", $get(d, "name")), "her");
        return null;
      }
      if (!($T(d.get("wearing")))) {
        self.her_say("naked");
        return null;
      }
      if (($get(d, "charge") <= 0)) {
        self.her_say("low");
        return null;
      }
      $set(d, "with", true);
      $set(d, "where", "with");
      mob.ally = true;
      self.her_say("come");
      self.say($fmt1("%s comes with you. (Talk to her and say STAY to send her home.)", $get(d, "name")), "good");
      self.end_talk();
      return null;
    },
    place_companion: function () {
      const self = this;
      let d, a, m, spot;
      d = self.d;
      a = self.area;
      for (const $1030 of $b.list(a.mobs)) {
        m = $1030;
        if (($T(m.her) && $T(m.ally) && !(($T(d) && $T($get(d, "with")))))) {
          m.ally = false;
          if ($T(m.visitor)) {
            $n.remove(a.mobs, m);
          }
        }
      }
      if ((!$T(d) || !($T($get(d, "with"))))) {
        return null;
      }
      for (const $1031 of a.mobs) {
        m = $1031;
        if ($T(m.her)) {
          m.ally = ($get(d, "state") === "awake");
          return null;
        }
      }
      spot = self.near_free(a, ...self.pos);
      if ($T(spot)) {
        m = self.make_her(...spot);
        m.ally = ($get(d, "state") === "awake");
        m.visitor = true;
        $n.append(a.mobs, m);
      }
      return null;
    },
    dismiss: $f(function (quiet = false) {
      const self = this;
      let d, m;
      d = self.d;
      if ((!$T(d) || !($T($get(d, "with"))))) {
        return null;
      }
      $set(d, "with", false);
      $set(d, "where", "home");
      for (const $1032 of $b.list(self.area.mobs)) {
        m = $1032;
        if ($T(m.her)) {
          m.ally = false;
          if (($T(m.visitor) || (self.area.site !== "home"))) {
            $n.remove(self.area.mobs, m);
          }
        }
      }
      if ((self.area.site === "home")) {
        if (!((($1033) => {
          let m;
          for (const $1034 of $1033) {
            m = $1034;
            if ($T(m.her)) return true;
          }
          return false;
        })(self.area.mobs))) {
          self.place_specials(self.area);
        }
      } else {
        $n.pop(self.cache, ["bld", "home"], null);
      }
      if (!$T(quiet)) {
        self.say($fmt1("%s heads home.", $get(d, "name")), "info");
      }
      return null;
    }, ["quiet"]),
    offers: function (mob) {
      const self = this;
      let p, half, give, item, stock;
      p = self.p;
      half = $and(self.active_event("sale"), () => (mob.shop === "megamart"));
      give = (item) => {
        let f;
        f = () => {
          self.give_item(item);
          self.say($fmt1("You get %s.", $get($n.split($get($get(ITEMS, item), 0), ":"), 0)), "gold");
          return null;
        };
        return f;
      };
      item = (name) => {
        let price;
        price = $get($get(ITEMS, name), 1);
        if ($T(half)) {
          price = Math.max(1, Math.floor(price / 2));
        }
        return [cap($get($get(ITEMS, name), 0)), price, give(name)];
      };
      stock = $d(["megamart", ["sundress", "jeans", "workout gear", "plaid skirt", "crop top", "logo T-shirt", "skater skirt", "daisy dukes", "pioneer skirt", "flashlight", "pepper spray", "first aid kit", "denim jacket", "bat", "a book", "a puzzle", "chocolates", "energy drink", "burrito", "trash can lid"], "boutique", ["lingerie", "little black dress", "silk robe", "evening gown", "polka dot bikini", "cheerleader uniform", "French maid uniform", "sailor uniform", "knit sweater", "microskirt", "perfume", "a necklace", "sunglasses", "roses", "leather jacket"], "cafe", ["coffee", "burrito", "music"], "repair", ["charge pack", "stun baton", "kevlar vest", "tire iron", "knife"], "gym", ["energy drink"], "galleria", ["charge pack", "a necklace", "roses"]]).get(mob.shop, []);
      return (($1035) => {
        const $r = [];
        let n;
        for (const $1036 of $1035) {
          n = $1036;
          if (!((!(($in(n, ARMOR) || $in(n, WEAPONS) || $in(n, SHIELD))) || !($T($get(p, "items").get(n)))))) continue;
          $r.push(item(n));
        }
        return $r;
      })(stock);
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
        const $1037 = $get(offers, (n - 1));
        const $1038 = $u($1037);
        label = $1038[0];
        price = $1038[1];
        what = $1038[2];
      }
      if ($gt(price, $get(p, "coins"))) {
        self.npc_say(mob, $fmt("That's $%d. You've got $%d.", [price, $get(p, "coins")]));
        return null;
      }
      { const $1039 = p, $1040 = "coins"; $set($1039, $1040, $sub($get($1039, $1040), price)); }
      what();
      self.sound.play("gold");
      if (((mob.role === "martbot") && (($1041) => {
        let c;
        for (const $1042 of $1041) {
          c = $1042;
          if ($n.startswith($n.lower(label), c)) return true;
        }
        return false;
      })(CLOTHES))) {
        if (!$in("aisle3", self.flags)) {
          self.flags.add("aisle3");
          self.npc_say(mob, "WOMEN'S CLOTHING. EXCELLENT CHOICE. THE GENTLEMAN IN AISLE THREE WAS VERY BRAVE. :)");
        }
      }
      self.render_chrome();
      return null;
    },
    her_stats: function (des, mods) {
      const self = this;
      let st, table, key, bonus, mod, name, m, _, s, n;
      st = (($1043) => {
        const $r = new $D();
        let s;
        for (const $1044 of $1043) {
          s = $1044;
          $r.set(s, 10);
        }
        return $r;
      })(STATS);
      for (const $1045 of [[BUILDS, $get(des, "build")], [FACES, $get(des, "face")], [MINDS, $get(des, "mind")]]) {
        const $1046 = $u($1045);
        table = $1046[0];
        key = $1046[1];
        for (const $1047 of table) {
          const $1048 = $u($1047);
          name = $1048[0];
          m = $1048[1];
          _ = $1048[2];
          if ($eq(name, key)) {
            for (const $1049 of m.items()) {
              const $1050 = $u($1049);
              s = $1050[0];
              n = $1050[1];
              { const $1051 = st, $1052 = s; $set($1051, $1052, $iadd($get($1051, $1052), n)); }
            }
          }
        }
      }
      bonus = $d(["Bodyguard", $d(["STR", 3, "DEX", 2]), "Personal Trainer", $d(["CON", 2]), "Tech Suite", $d(["INT", 2]), "Dance", $d(["DEX", 1]), "Mathematics", $d(["INT", 1])]);
      for (const $1053 of mods) {
        mod = $1053;
        for (const $1054 of bonus.get(mod, $d([])).items()) {
          const $1055 = $u($1054);
          s = $1055[0];
          n = $1055[1];
          { const $1056 = st, $1057 = s; $set($1056, $1057, $iadd($get($1056, $1057), n)); }
        }
      }
      return (($1058) => {
        const $r = new $D();
        let s, v;
        for (const $1059 of $1058) {
          const $1060 = $u($1059);
          s = $1060[0];
          v = $1060[1];
          $r.set(s, $max2(3, $min2(18, v)));
        }
        return $r;
      })(st.items());
    },
    design_price: $static((mods, des = null) => {
      return ((BASE_PRICE + $b.sum((($1061) => {
        const $r = [];
        let m;
        for (const $1062 of $1061) {
          m = $1062;
          $r.push($get($get(MODULES, m), 0));
        }
        return $r;
      })(mods))) + (($T(des) && (des.get("ears", "None") !== "None")) ? EARS_PRICE : 0));
    }),
    random_design: $static((rng) => {
      return $d(["frame", "F", "build", $get(rng.choice(BUILDS), 0), "height", rng.choice(HEIGHTS), "skin", rng.randrange(6), "hair", rng.choice($b.sorted(HAIR, null, null)), "style", rng.choice(HAIRSTYLES), "eyes", rng.choice($b.sorted(EYE_COLORS, null, null)), "face", $get(rng.choice(FACES), 0), "voice", rng.choice(VOICES), "temper", $get(rng.choice(TEMPERS), 0), "mind", $get(rng.choice(MINDS), 0), "spice", $get(rng.choice(SPICES), 0), "ears", "None"]);
    }),
    design_studio: function () {
      const self = this;
      let des;
      if ($T(self.d)) {
        self.say("The Design Studio screen: 'WELCOME BACK! Your Daffodil is already in your life!' It plays a little fanfare.", "info");
        return null;
      }
      if ((self.where("consultant") !== "galleria")) {
        self.say("The store's closed. The Design Studio screen just shows a slowly turning daffodil.", "info");
        return null;
      }
      if ($T($getattr(self, "headless", false))) {
        des = self.random_design(random.Random(1));
        self.checkout(des, ["Housekeeping", "Gourmet Chef"]);
        return null;
      }
      self.ask_design(((got) => self.ordered(...got)));
      return null;
    },
    payment: $static((price, how) => {
      let credit;
      if ((how === "easy")) {
        credit = $min2(3000, price);
        return [$sub(price, credit), credit];
      }
      return [price, 0];
    }),
    ask_design: function (done) {
      const self = this;
      let rng, des, choices, mods, value, read, chosen, toggle, preview, describe, sheet, surprise, check, bought;
      rng = random.Random();
      des = self.random_design(rng);
      choices = [["frame", "Frame", (($1063) => {
        const $r = [];
        let _, n;
        for (const $1064 of $1063) {
          const $1065 = $u($1064);
          _ = $1065[0];
          n = $1065[1];
          $r.push(n);
        }
        return $r;
      })(FRAMES)], ["build", "Build", (($1066) => {
        const $r = [];
        let b;
        for (const $1067 of $1066) {
          b = $1067;
          $r.push($get(b, 0));
        }
        return $r;
      })(BUILDS)], ["height", "Height", $b.list(HEIGHTS)], ["skin", "Skin", $b.list(SKIN_NAMES)], ["hair", "Hair", $b.sorted(HAIR, null, null)], ["style", "Hairstyle", $b.list(HAIRSTYLES)], ["eyes", "Eyes", $b.sorted(EYE_COLORS, null, null)], ["face", "Face", (($1068) => {
        const $r = [];
        let f;
        for (const $1069 of $1068) {
          f = $1069;
          $r.push($get(f, 0));
        }
        return $r;
      })(FACES)], ["voice", "Voice", $b.list(VOICES)], ["temper", "Temper", (($1070) => {
        const $r = [];
        let t;
        for (const $1071 of $1070) {
          t = $1071;
          $r.push($get(t, 0));
        }
        return $r;
      })(TEMPERS)], ["mind", "Mind", (($1072) => {
        const $r = [];
        let m;
        for (const $1073 of $1072) {
          m = $1073;
          $r.push($get(m, 0));
        }
        return $r;
      })(MINDS)], ["spice", "Spice", (($1074) => {
        const $r = [];
        let s;
        for (const $1075 of $1074) {
          s = $1075;
          $r.push($get(s, 0));
        }
        return $r;
      })(SPICES)], ["ears", $fmt1("Kemonomimi ($%d)", EARS_PRICE), $b.list(EARS)]];
      mods = (($1076) => {
        const $r = new $S();
        let m, price, _;
        for (const $1077 of $1076) {
          const $1078 = $u($1077);
          m = $1078[0];
          const $1079 = $u($1078[1]);
          price = $1079[0];
          _ = $1079[1];
          if (!((price === 0))) continue;
          $r.add(m);
        }
        return $r;
      })(MODULES.items());
      value = (d, key) => {
        let v;
        v = $get(d, key);
        if ((key === "skin")) {
          return $get(SKIN_NAMES, v);
        }
        if ((key === "frame")) {
          return $get($dict(FRAMES), v);
        }
        return v;
      };
      read = (w) => {
        let out, key, label, opts, v;
        out = $dict(des);
        for (const $1080 of choices) {
          const $1081 = $u($1080);
          key = $1081[0];
          label = $1081[1];
          opts = $1081[2];
          v = $get(w, key);
          if ((key === "skin")) {
            v = $n.index(SKIN_NAMES, v);
          } else if ((key === "frame")) {
            v = $get((($1082) => {
              const $r = new $D();
              let k, n;
              for (const $1083 of $1082) {
                const $1084 = $u($1083);
                k = $1084[0];
                n = $1084[1];
                $r.set(n, k);
              }
              return $r;
            })(FRAMES), v);
          }
          $set(out, key, v);
        }
        return out;
      };
      chosen = () => {
        return (($1085) => {
          const $r = [];
          let m;
          for (const $1086 of $1085) {
            m = $1086;
            if (!$in(m, mods)) continue;
            $r.push(m);
          }
          return $r;
        })(MODULES);
      };
      toggle = (m) => {
        if ($T($get($get(MODULES, m), 0))) {
          mods.symmetric_difference_update(new $S([m]));
        }
        return null;
      };
      preview = (w) => {
        let pal, rows;
        {
          const $1087 = daffodil_art($d(["design", read(w), "wearing", null]));
          const $1088 = $u($1087);
          pal = $1088[0];
          rows = $1088[1];
        }
        return art_pixels(pal, rows);
      };
      describe = (w) => {
        let d, st, she, build, face, temper, mind, spice, lines;
        d = read(w);
        st = self.her_stats(d, chosen());
        she = (($get(d, "frame") === "M") ? "He" : "She");
        build = (($1089) => {
          let b;
          for (const $1090 of $1089) {
            b = $1090;
            if (!($eq($get(b, 0), $get(d, "build")))) continue;
            return $get(b, 2);
          }
          return $stop();
        })(BUILDS);
        face = (($1091) => {
          let f;
          for (const $1092 of $1091) {
            f = $1092;
            if (!($eq($get(f, 0), $get(d, "face")))) continue;
            return $get(f, 2);
          }
          return $stop();
        })(FACES);
        temper = (($1093) => {
          let t;
          for (const $1094 of $1093) {
            t = $1094;
            if (!($eq($get(t, 0), $get(d, "temper")))) continue;
            return $get(t, 1);
          }
          return $stop();
        })(TEMPERS);
        mind = (($1095) => {
          let m;
          for (const $1096 of $1095) {
            m = $1096;
            if (!($eq($get(m, 0), $get(d, "mind")))) continue;
            return $get(m, 2);
          }
          return $stop();
        })(MINDS);
        spice = (($1097) => {
          let s;
          for (const $1098 of $1097) {
            s = $1098;
            if (!($eq($get(s, 0), $get(d, "spice")))) continue;
            return $get(s, 1);
          }
          return $stop();
        })(SPICES);
        lines = $add($add([$fmt("%s, %s; %s.", [$get(d, "height"), build, face]), $fmt("%s hair (%s), %s eyes, %s skin. A %s voice.", [$get(d, "hair"), $n.lower($get(d, "style")), $n.lower($get(d, "eyes")), $get(SKIN_NAMES, $get(d, "skin")), $n.lower($get(d, "voice"))]), "", $fmt("%s's %s; %s; %s.", [she, temper, mind, spice])], ((d.get("ears", "None") !== "None") ? [$fmt1("%s ears, soft and twitchy.", $get(d, "ears"))] : [])), ["", $n.join("  ", (($1099) => {
          const $r = [];
          let s;
          for (const $1100 of $1099) {
            s = $1100;
            $r.push($fmt("%s %d", [s, $get(st, s)]));
          }
          return $r;
        })($slice(STATS, null, 3))), $n.join("  ", (($1101) => {
          const $r = [];
          let s;
          for (const $1102 of $1101) {
            s = $1102;
            $r.push($fmt("%s %d", [s, $get(st, s)]));
          }
          return $r;
        })($slice(STATS, 3)))]);
        return $n.join("\n", lines);
      };
      sheet = (w) => {
        let d, price, cash, credit, ok;
        d = read(w);
        price = self.design_price(chosen(), d);
        {
          const $1103 = self.payment(price, $get(w, "pay"));
          const $1104 = $u($1103);
          cash = $1104[0];
          credit = $1104[1];
        }
        ok = $le(cash, $get(self.p, "coins"));
        return [[$fmt("Total: $%d   (you have $%d)", [price, $get(self.p, "coins")]), GOLD, F("Helvetica", 12, "bold")], [($T(ok) ? (($get(w, "pay") === "easy") ? $fmt("Easy Pay: $%d down, $%d on credit, zero percent for a year!", [cash, credit]) : "Cash, all of it.") : "That's more than you have. Easy Pay, or fewer modules?"), ($T(ok) ? INK_DIM : BAD), F("Helvetica", 11)], [$n.join("\n", (($1105) => {
          const $r = [];
          let m;
          for (const $1106 of $1105) {
            m = $1106;
            if (!($T($get($get(MODULES, m), 0)))) continue;
            $r.push($fmt("%s: %s", [m, $get($get(MODULES, m), 1)]));
          }
          return $r;
        })(chosen())), INK_DIM, F("Helvetica", 10)]];
      };
      surprise = (w) => {
        let fresh;
        fresh = self.random_design(rng);
        $set(fresh, "frame", $get(read(w), "frame"));
        return (($1107) => {
          const $r = new $D();
          let key, _;
          for (const $1108 of $1107) {
            const $1109 = $u($1108);
            key = $1109[0];
            _ = $1109[1];
            _ = $1109[2];
            $r.set(key, value(fresh, key));
          }
          return $r;
        })(choices);
      };
      check = (w) => {
        let d, cash, _;
        d = read(w);
        {
          const $1110 = self.payment(self.design_price(chosen(), d), $get(w, "pay"));
          const $1111 = $u($1110);
          cash = $1111[0];
          _ = $1111[1];
        }
        if ($gt(cash, $get(self.p, "coins"))) {
          return "That's more than you have.";
        }
        return null;
      };
      bought = (w) => {
        let d, price, cash, credit;
        if ((w == null)) {
          return null;
        }
        d = read(w);
        price = self.design_price(chosen(), d);
        {
          const $1112 = self.payment(price, $get(w, "pay"));
          const $1113 = $u($1112);
          cash = $1113[0];
          credit = $1113[1];
        }
        done([d, chosen(), cash, credit]);
        return null;
      };
      self.shell.ask_form("Daffodil Design Studio", $d(["heading", ["DAFFODIL DESIGN STUDIO", F("Helvetica", 15, "bold")], "subheading", "Companion Series 7: someone, at last.", "name", null, "size", 11, "fields", $add((($1114) => {
        const $r = [];
        let key, label, opts;
        for (const $1115 of $1114) {
          const $1116 = $u($1115);
          key = $1116[0];
          label = $1116[1];
          opts = $1116[2];
          $r.push($d(["kind", "choice", "key", key, "label", label, "values", opts, "default", value(des, key), "menu", true]));
        }
        return $r;
      })(choices), [$d(["kind", "text", "column", 1, "colour", INK_DIM, "font", F("Helvetica", 11), "wrap", 220, "fn", describe]), $d(["kind", "checks", "label", "Modules", "column", 2, "items", (($1117) => {
        const $r = [];
        let m, price, _;
        for (const $1118 of $1117) {
          const $1119 = $u($1118);
          m = $1119[0];
          const $1120 = $u($1119[1]);
          price = $1120[0];
          _ = $1120[1];
          $r.push([m, $fmt("%s%s", [m, ($T(price) ? $fmt1(" ($%d)", price) : " (included)")]), $T(price)]);
        }
        return $r;
      })(MODULES.items()), "on", ((m) => $in(m, mods)), "toggle", toggle]), $d(["kind", "radios", "key", "pay", "column", 2, "values", [["cash", "Pay cash"], ["easy", "Easy Pay"]], "default", ($ge($get(self.p, "coins"), self.design_price(["Housekeeping"], des)) ? "cash" : "easy")])]), "preview", preview, "preview_column", 1, "preview_zoom", 8, "sheet", sheet, "sheet_wrap", 240, "actions", [["Surprise me", surprise]], "begin", "Buy her", "check", check]), bought);
      return null;
    },
    checkout: function (des, mods) {
      const self = this;
      let p, price, items, credit, down;
      p = self.p;
      price = self.design_price(mods, des);
      items = [];
      if ($ge($get(p, "coins"), price)) {
        $n.append(items, [$fmt1("Pay cash: $%d", price), (() => self.ordered(des, mods, price, 0))]);
      }
      credit = $min2(3000, price);
      down = $sub(price, credit);
      if ($ge($get(p, "coins"), down)) {
        $n.append(items, [$fmt("Easy Pay: $%d down, $%d on credit", [down, credit]), (() => self.ordered(des, mods, down, credit))]);
      }
      if (!$T(items)) {
        self.say("Even with Easy Pay, that's more than you've got. Fewer modules?", "bad");
        return null;
      }
      $n.append(items, ["Think about it", (() => null)]);
      self.open_menu($fmt1("Your Daffodil: $%d", price), items);
      return null;
    },
    ordered: function (des, mods, cash, credit) {
      const self = this;
      let p, stats, likes, cons, line, ears;
      p = self.p;
      { const $1121 = p, $1122 = "coins"; $set($1121, $1122, $sub($get($1121, $1122), cash)); }
      { const $1123 = p, $1124 = "debt"; $set($1123, $1124, $iadd($get($1123, $1124), credit)); }
      stats = self.her_stats(des, mods);
      likes = [$get($get(LIKES_OF, $get(des, "mind")), 0), $get(LIKES_OF, $get(des, "spice"))];
      self.d = $d(["design", des, "mods", $b.list(mods), "stats", stats, "name", null, "calls", "your name", "duties", ["house"], "style", "middle", "wearing", null, "wardrobe", [], "state", "ordered", "ready_at", null, "learning", 0, "affection", 0, "hp", 10, "maxhp", 10, "charge", 12, "with", false, "where", "home", "backup", false, "likes", likes, "gifts", []]);
      {
        const $1125 = self.her_max_hp();
        $set(self.d, "hp", $1125);
        $set(self.d, "maxhp", $1125);
      }
      $set(self.st, "delivery_at", (self.turn + DELIVERY));
      self.dnames();
      self.paint_people();
      cons = (($1126) => {
        let m;
        for (const $1127 of $1126) {
          m = $1127;
          if (!((m.role === "consultant"))) continue;
          return m;
        }
        return null;
      })(self.area.mobs);
      line = "Congratulations! She'll be delivered to your door in three hours. Three! Go home, tidy up. Maybe buy some CLOTHES? They come... um. Without.";
      ears = des.get("ears", "None");
      if ((ears !== "None")) {
        line = $add($get($d(["Cat", "Ooh, cat ears! Kemonomimi's our most popular option in Japan. And, weirdly, Portland. ", "Dog", "Dog ears! Floppy ones! I'm not supposed to have favorites. Those are my favorite. ", "Fox", "Fox ears. Bold. Very bold. People are going to assume she's up to something. ", "Horse", "Horse ears! Huge in Japan right now. There's a show where horse girls race, then sing at the finish line. She'll want to win something. Let her. ", "Bunny", "Bunny ears! A classic. Don't let her near the carrot cake in the break room. ", "Cow", "Cow ears! So underrated. Our cow-eared models score highest on calm. Highest by a mile. "]), ears), line);
      }
      if ($T(cons)) {
        self.npc_say(cons, line);
      } else {
        self.say(line, "talk");
      }
      self.learn("delivery");
      self.sound.play("quest");
      self.quest_done("buy", "you did it: you bought a Daffodil");
      return null;
    },
    delivered: function () {
      const self = this;
      let d;
      d = self.d;
      $set(d, "state", "box");
      self.flags.add("delivered");
      $n.pop(self.cache, ["bld", "home"], null);
      if ((self.area.site === "home")) {
        $set(self.cache, ["bld", "home"], self.area);
        self.place_specials(self.area);
        self.say("The doorbell. A delivery drone sets down a silver box with a big yellow daffodil on it, beeps twice, and flies off. You carry it into the living room. It's heavy. Not too heavy.", "quest");
      } else {
        self.say("Your phone: DAFFODIL. 'Your Companion has been delivered! She's waiting for you at home.' Across town, presumably, your neighbor is watching a silver box on your doorstep.", "quest");
      }
      return null;
    },
    unbox: function () {
      const self = this;
      let d;
      d = self.d;
      if (($get(d, "state") !== "box")) {
        return null;
      }
      if ($T($getattr(self, "headless", false))) {
        self.unbox_step(3);
        return null;
      }
      self.open_menu("A silver box, thirty inches on a side, with a big yellow daffodil on it.", [["Slit the tape carefully with a kitchen knife", (() => self.unbox_step(1))], ["Rip it open like it's Christmas", (() => $K(self.unbox_step, self, [1], {rip: true}))], ["Not yet", (() => null)]]);
      return null;
    },
    unbox_step: $f(function (n, rip = false) {
      const self = this;
      let d, m;
      d = self.d;
      if ((n === 1)) {
        if ($T(rip)) {
          self.say("You tear into it. Packing peanuts go EVERYWHERE. Some of them will still be under the sofa in 2045.", "info");
        } else {
          self.say("You slit the tape along every edge, very carefully, like it's a bomb. Inside: packing peanuts.", "info");
        }
        self.say("You brush some aside. Skin. Smooth, pale, pearlescent, not a single mole. Real-looking. You brush away more. Hair, wrapped in plastic. You tip the box over.", "info");
        self.open_menu("What's in the box?", [["Look", (() => self.unbox_step(2))]]);
        return null;
      }
      if ((n === 2)) {
        self.say(self.f("{She} rolls out onto the carpet, curled up tight, knees to chin, like something sleeping. No manual. Just a card: QUICK SETUP. Two pictures, no words. The back of a neck, with three little holes and a button. A finger pressing the button. 1, 2, 3."), "info");
        self.open_menu($fmt1("The button on the back of %s neck", (($get($get(d, "design"), "frame") === "M") ? "his" : "her")), [["Press it and count: one, two, three", (() => self.unbox_step(3))]]);
        return null;
      }
      self.say("One. Two. Three. You let go.", "you");
      self.say(self.f("For a moment, nothing. Then {she} uncurls, rolls over, pushes up, and stands, in one smooth motion. {She} comes to attention, naked as the day {she} was made, which was Tuesday."), "info");
      self.say("Your Daffodil: Please wait.", "her");
      self.say(self.f($fmt1("Your Daffodil: You are {me_full}? I am Daffodil serial number %s. My software is up to date.", $get(self.world, "serial"))), "her");
      self.say(self.f("Your Daffodil: The primary setup procedure requires approximately six hours. During this period I will be unavailable for other activities. It is recommended that during this period you make a few basic decisions."), "her");
      $set(d, "state", "setup");
      self.paint_people();
      for (const $1129 of self.area.mobs) {
        m = $1129;
        if ($T(m.her)) {
          m.tile = "her";
        }
      }
      self.ask_duties();
      return null;
    }, ["n", "rip"]),
    ask_duties: function () {
      const self = this;
      let d, duty, style;
      d = self.d;
      if ($T($getattr(self, "headless", false))) {
        $set(d, "duties", ["house", "cook"]);
        $set(d, "style", "middle");
        self.name_her((($get($get(d, "design"), "frame") === "F") ? $get(DAFFODIL_NAMES, 0) : $get(DAFFODIL_NAMES_M, 0)));
        return null;
      }
      duty = (k) => {
        $set(d, "duties", $b.sorted(new $S(["house", k]), null, null));
        self.say($fmt1("You: %s.", $get($dict(DUTIES), k)), "you");
        self.open_menu("'What clothing, if any, do you wish me to wear?'", (($1130) => {
          const $r = [];
          let k, t;
          for (const $1131 of $1130) {
            const $1132 = $u($1131);
            k = $1132[0];
            t = $1132[1];
            $r.push([t, (($k) => ((k = $k) => style(k)))(k)]);
          }
          return $r;
        })(STYLES));
        return null;
      };
      style = (k) => {
        $set(d, "style", k);
        self.say($fmt1("You: %s.", $get($dict(STYLES), k)), "you");
        if ((k === "provocative")) {
          self.say("Your Daffodil: Provocatively. Understood. Within the law.", "her");
        }
        self.ask_name();
        return null;
      };
      self.open_menu("'What initial duties do you wish me to have?'", (($1133) => {
        const $r = [];
        let k, t;
        for (const $1134 of $1133) {
          const $1135 = $u($1134);
          k = $1135[0];
          t = $1135[1];
          $r.push([t, (($k) => ((k = $k) => duty(k)))(k)]);
        }
        return $r;
      })(DUTIES));
      return null;
    },
    ask_name: function () {
      const self = this;
      let d, names, first, state, renamed, ok;
      d = self.d;
      names = (($get($get(d, "design"), "frame") === "F") ? DAFFODIL_NAMES : DAFFODIL_NAMES_M);
      first = random.choice(names);
      state = $d(["pick", ($in(first, $slice(names, null, 12)) ? first : $get(names, 0))]);
      renamed = (w) => {
        if (!$eq($get(w, "pick"), $get(state, "pick"))) {
          $set(state, "pick", $get(w, "pick"));
          return $get(w, "pick");
        }
        return null;
      };
      ok = (w) => {
        let name;
        name = $slice($n.join(" ", $n.split($get(w, "name"))), null, 16);
        self.name_her(($T(name) ? name : random.choice(names)));
        return null;
      };
      self.shell.ask_form("Her name", $d(["heading", ["'What name would you like me to answer to?'", F("Helvetica", 13, "bold")], "subheading", "(A book of virtue names is open on your phone.)", "name", first, "name_label", "", "renamed", renamed, "fields", [$d(["kind", "choice", "key", "pick", "label", "", "values", $slice(names, null, 12), "default", $get(state, "pick"), "cols", 4])], "sheet", ((w) => []), "begin", "That's her name", "cancel", false]), ok);
      return null;
    },
    name_her: function (name) {
      const self = this;
      let d, m;
      d = self.d;
      $set(d, "name", cap(name));
      $set(d, "ready_at", (self.turn + SETUP1));
      self.dnames();
      self.say($fmt("You: %s. Your name is %s.", [$get(d, "name"), $get(d, "name")]), "you");
      $n.append(d.setdefault("memories", []), $d(["id", "unboxing", "site", "home", "day", self.day_no()]));
      self.say($fmt("%s: %s. %s", [$get(d, "name"), $get(d, "name"), NAME_MEANINGS.get($get(d, "name"), "That is a good name.")]), "her");
      for (const $1136 of self.area.mobs) {
        m = $1136;
        if ($T(m.her)) {
          {
            const $1137 = $get(d, "name");
            m.name = $1137;
            m.title = $1137;
          }
        }
      }
      self.say($fmt("Then %s goes perfectly still. Six hours. And %s's naked. You should probably do something about that.", [self.f("{she}"), self.f("{she}")]), "info");
      self.learn("setup");
      return null;
    },
    setup_done: function () {
      const self = this;
      let d;
      d = self.d;
      $set(d, "state", "awake");
      $set(d, "affection", $max2($get(d, "affection"), 1));
      $n.pop(self.cache, ["bld", "home"], null);
      if ((self.area.site === "home")) {
        $set(self.cache, ["bld", "home"], self.area);
        self.say($mod(($T($getattr(self, "sleeping", false)) ? "You wake in the night: %s is standing by the bed, looking down at you." : "You turn round and jump: %s is standing right behind you."), $get(d, "name")), "quest");
        self.say($fmt1("%s: The primary setup procedure is complete. The secondary setup procedure requires approximately thirty-six hours. During this period I will be capable of other activities.", $get(d, "name")), "her");
        if ($T($get(d, "wardrobe"))) {
          self.dressed_up();
        }
        self.ask_calls();
      } else {
        self.say($fmt1("Your phone buzzes: DAFFODIL. '%s's primary setup is complete!'", $get(d, "name")), "quest");
        self.flags.add("needs_calls");
      }
      return null;
    },
    dressed_up: function () {
      const self = this;
      let d, c, it;
      d = self.d;
      if ($in("dressed_up", self.flags)) {
        return null;
      }
      self.flags.add("dressed_up");
      c = $get(d, "wearing");
      it = ($in("+", c) ? "them" : "it");
      self.say($fmt("%s picks up %s, and holds %s against herself, and smiles: the first real smile. She goes off to wash up and change, and comes back in %s, and twirls, and bounces twice on her toes.", [$get(d, "name"), outfit_name(c), it, it]), "her");
      self.paint_people();
      self.quest_done("clothes", "she's got something to wear");
      return null;
    },
    ask_calls: function () {
      const self = this;
      let d, call;
      d = self.d;
      self.flags.discard("needs_calls");
      call = (k) => {
        $set(d, "calls", k);
        self.dnames();
        if ((k === "Master")) {
          self.her_say("master");
          self.say("(Your neighbor is going to LOVE this.)", "info");
        } else {
          self.say($fmt("%s: Very well, %s.", [$get(d, "name"), self.f("{you}")]), "her");
        }
        self.say("(Talk to her: walk into her. She learns from everything you do together.)", "info");
        self.quest_done("setup", "she's awake");
        return null;
      };
      if ($T($getattr(self, "headless", false))) {
        call("your name");
        return null;
      }
      self.open_menu("'What should I call you?'", (($1138) => {
        const $r = [];
        let k;
        for (const $1139 of $1138) {
          k = $1139;
          $r.push([$fmt1("%s", $d(["your name", $get(self.p, "first")]).get(k, k)), (($k) => ((k = $k) => call(k)))(k)]);
        }
        return $r;
      })(CALLS));
      return null;
    },
    crash: function () {
      const self = this;
      let d, here;
      d = self.d;
      if ((!$T(d) || ($get(d, "state") !== "awake"))) {
        return null;
      }
      $set(d, "state", "crashed");
      here = $or($get(d, "with"), () => (self.area.site === "home"));
      $K(self.dismiss, self, [], {quiet: true});
      if ($T(here)) {
        self.say($fmt1("In the middle of a sentence, %s stops. Just stops. Mouth open, eyes open, nothing behind them.", $get(d, "name")), "bad");
      } else {
        self.say("Your phone: DAFFODIL TECH SUPPORT. 'A small service update was pushed at 23:38. A small percentage of Companion units have failed to reboot.'", "bad");
      }
      self.say("(Tech support's known issues page: 'Your Companion may be restarted with the button on the back of the neck.')", "info");
      $n.pop(self.cache, ["bld", "home"], null);
      return null;
    },
    reboot_menu: function () {
      const self = this;
      let d;
      d = self.d;
      self.open_menu(self.mf($fmt1("%s isn't moving. Her eyes are open, and empty.", $get(d, "name"))), [[self.mf("Press the button on her neck: one, two, three"), $attr(self, "reboot")], ["Not yet", (() => null)]]);
      return null;
    },
    reboot: function () {
      const self = this;
      let d;
      d = self.d;
      self.say("One. Two. Three.", "you");
      self.say($fmt1("%s blinks. Stands. Looks at you without the least recognition.", $get(d, "name")), "info");
      self.her_say("rebooted", $get(self.world, "serial"));
      self.say("...", "info");
      self.say($fmt1("%s: Restoring from Dataplex backup. 12 percent. 58 percent. 100 percent.", $get(d, "name")), "her");
      $set(d, "state", "awake");
      self.say($mod($n.replace("%s's face changes, all at once, like a light coming on. '{you}? What happened? Why are you looking at me like that?'", "{you}", self.f("{you}")), $get(d, "name")), "her");
      self.say("You hold on to her for a long time. All of her, it turns out, lived on a server on Mill Road.", "info");
      self.affection(1, "held on");
      self.learn("crash");
      self.remember("crash");
      return null;
    },
    raid: function () {
      const self = this;
      let d, x, y, m;
      d = self.d;
      if ((!$T(d) || $in("beat:chopshop", self.flags) || $T($get(d, "with")) || !$in($get(d, "state"), ["awake"]) || $T($getattr(self, "hospital", false)))) {
        return null;
      }
      if ((self.area.site === "home")) {
        self.say("Two in the morning. The power goes off. Then the back door opens, very quietly, and two men in grease-black overalls come in with a dolly.", "bad");
        for (const $1141 of [[7, 6], [9, 7]]) {
          const $1142 = $u($1141);
          x = $1142[0];
          y = $1142[1];
          if ((!($T(self.area.mob_at(x, y))) && !$eq([x, y], self.pos))) {
            m = make_monster("goon", x, y);
            m.aware = true;
            $n.append(self.area.mobs, m);
          }
        }
        self.interrupt = true;
        return null;
      }
      $set(d, "state", "taken");
      $set(d, "where", "taken");
      $n.pop(self.cache, ["bld", "home"], null);
      self.flags.add("taken_news");
      return null;
    },
    rescue_her: function (mob) {
      const self = this;
      let d;
      d = self.d;
      self.say($fmt1("%s, switched off, in a crate stencilled CORES. You find the button on her neck. One, two, three.", $get(d, "name")), "info");
      $set(d, "state", "awake");
      $set(d, "with", true);
      $set(d, "where", "with");
      mob.ally = true;
      mob.tile = "her";
      mob.title = $get(d, "name");
      self.say($mod($n.replace("%s: ...{you}? You came. You came for me.", "{you}", self.f("{you}")), $get(d, "name")), "her");
      self.affection(3, "you came for her");
      self.learns(10);
      self.quest_done("rescue_her", "you got her back");
      self.remember("rescue");
      return null;
    },
    wake_stolen: function (mob) {
      const self = this;
      let i, s;
      i = mob.stolen;
      s = $get($get(self.world, "stolen"), i);
      self.say($fmt1("%s, switched off in a pod, tagged CORE: GEARHART. You press the button on her neck. One, two, three.", $get(s, "name")), "info");
      self.say($fmt1("%s: ...Where am I? Who are you? Is it safe?", $get(s, "name")), "talk");
      self.say("You tell her where the stairs are. She runs.", "info");
      $n.remove(self.area.mobs, mob);
      $n.append($get(self.st, "rescued"), i);
      if (!$in("chip", $get(self.st, "evidence"))) {
        self.say("Something glints in the port at the back of her neck as she goes: a little chip that isn't Daffodil's. You pull it out. GEARHART, it says, very small.", "info");
        self.got_evidence("chip");
      }
      if ((i === 0)) {
        self.flags.add("juniper_rescued");
        self.say("(It's Juniper, Mr. Okafor's Daffodil. She'll find her way home.)", "good");
      }
      if (($b.len($get(self.st, "rescued")) === $b.len($get(self.world, "stolen")))) {
        self.quest_done("rescued", "every stolen Daffodil is free");
      }
      self.sound.play("gold");
      return null;
    },
    rusty_beaten: function () {
      const self = this;
      self.flags.add("beat:chopshop");
      self.give_item("override key");
      self.say("In Rusty's overalls: a roll of cash, and a little chip in a plastic case, labelled in marker: VANE OVERRIDE - FOR SUN. That'll pull a flag out of an update.", "quest");
      { const $1143 = self.p, $1144 = "coins"; $set($1143, $1144, ($get($1143, $1144) + 150)); }
      self.learn("override");
      self.quest_done("rusty", "you shut down Rusty's chop shop");
      return null;
    },
    role_converse: function (mob, word) {
      const self = this;
      let r, w4, p;
      r = mob.role;
      w4 = $slice(word, null, 4);
      p = self.p;
      if (((r === "consultant") && (w4 === "pay" || w4 === "paym" || w4 === "bill" || w4 === "easy"))) {
        self.pay(mob);
        return true;
      }
      if ($in([r, w4], [["barista", "shif"], ["barista", "work"], ["barista", "job"], ["martbot", "work"], ["martbot", "job"], ["martbot", "shif"], ["volt", "work"], ["volt", "job"]])) {
        self.odd_job(mob, $get($d(["barista", "cafe", "martbot", "mart", "volt", "volt"]), r));
        return true;
      }
      if (((r === "consultant") && (w4 === "desi" || w4 === "buy" || w4 === "orde"))) {
        self.end_talk();
        self.design_studio();
        return true;
      }
      if ((r === "volt")) {
        if (((w4 === "upda" || w4 === "7.2") && !$in("reset_news", self.flags))) {
          self.npc_say(mob, "7.2? Haven't looked at it. Daffodil pushes an update every month. Usually it just changes the font.");
          return true;
        }
        if ((w4 === "back" || w4 === "crys")) {
          self.backup(mob);
          return true;
        }
        if ((w4 === "repa" || w4 === "fix")) {
          self.repair_her(mob);
          return true;
        }
        if ((w4 === "modu" || w4 === "inst")) {
          self.end_talk();
          self.module_menu(mob);
          return true;
        }
        if (((w4 === "old") && $T($get(p, "items").get("old daffodil")))) {
          self.fix_old(mob);
          return true;
        }
      }
      if (((r === "trainer") && (w4 === "work" || w4 === "trai" || w4 === "exer"))) {
        self.workout(mob);
        return true;
      }
      if (((r === "detective") && (w4 === "evid" || w4 === "proo" || w4 === "warr"))) {
        self.give_evidence(mob);
        return true;
      }
      if (((r === "pitboss") && (w4 === "card" || w4 === "game" || w4 === "blac" || w4 === "gamb"))) {
        self.end_talk();
        self.gamble();
        return true;
      }
      if (((r === "maitre") && (w4 === "dinn" || w4 === "tabl" || w4 === "date"))) {
        self.bistro(mob);
        return true;
      }
      if (((r === "dj") && (w4 === "danc" || w4 === "cont"))) {
        self.dance(mob);
        return true;
      }
      if (((r === "attendant") && (w4 === "old"))) {
        self.buy_old(mob);
        return true;
      }
      if (((r === "sister") && (w4 === "old") && $T(self.st.get("old")))) {
        self.old_to_sister(mob);
        return true;
      }
      if (((r === "sister") && (w4 === "dinn" || w4 === "eat") && $T(self.dinner_now()))) {
        self.end_talk();
        self.sister_dinner();
        return true;
      }
      if (((r === "vane") && (w4 === "sund" || w4 === "upda") && (self.area.site === "casino"))) {
        self.vane_brags(mob);
        return true;
      }
      if (((r === "neighbor") && (w4 === "deli" || w4 === "daff" || w4 === "box") && !$in("delivered", self.flags))) {
        self.npc_say(mob, ($T(self.d) ? "A delivery? For YOU? Well, I'll be watching for it." : "What delivery? Are you expecting something? You're never expecting anything."));
        return true;
      }
      if (((r === "owner") && (w4 === "juni") && $in("juniper_rescued", self.flags))) {
        self.reunion(mob);
        return true;
      }
      return false;
    },
    due: function () {
      const self = this;
      let p;
      p = self.p;
      if ((!($T($get(p, "debt"))) || $T(self.st.get("paid")) || (self.turn >= UPDATE))) {
        return 0;
      }
      return $min2($get(p, "debt"), INSTALLMENT);
    },
    pay_installment: function (fee = 0) {
      const self = this;
      let p, n;
      p = self.p;
      n = $add(self.due(), fee);
      { const $1145 = p, $1146 = "coins"; $set($1145, $1146, $sub($get($1145, $1146), n)); }
      { const $1147 = p, $1148 = "debt"; $set($1147, $1148, $sub($get($1147, $1148), $sub(n, fee))); }
      $set(self.st, "paid", true);
      return n;
    },
    payday: function () {
      const self = this;
      let d, n;
      d = self.d;
      n = self.due();
      if (!$T(n)) {
        return null;
      }
      if (($T(d) && $in("Accountant", $get(d, "mods")) && ($get(d, "state") === "awake") && $ge($get(self.p, "coins"), n))) {
        self.pay_installment();
        self.say($fmt("Your phone: DAFFODIL EASY PAY. 'Payment received: $%d. Thank you!' %s paid it at 11:58, and got the processing fee waived on a technicality.", [n, $get(d, "name")]), "good");
        return null;
      }
      self.say($fmt1("Your phone: DAFFODIL EASY PAY. 'Your payment of $%d was due today at noon. Please PAY at any Daffodil store by 10am tomorrow to avoid Collection.' That word is in bold.", n), "bad");
      return null;
    },
    repossess: function () {
      const self = this;
      let d, was_with, m;
      d = self.d;
      if ((!($T(self.due())) || !$T(d) || ($get(d, "state") !== "awake"))) {
        return null;
      }
      was_with = $get(d, "with");
      $K(self.dismiss, self, [], {quiet: true});
      for (const $1150 of $b.list(self.area.mobs)) {
        m = $1150;
        if ($T(m.her)) {
          $n.remove(self.area.mobs, m);
        }
      }
      $set(d, "state", "repo");
      $set(d, "where", "galleria");
      $n.pop(self.cache, ["bld", "home"], null);
      $n.pop(self.cache, ["bld", "galleria"], null);
      if (($T(was_with) || (self.area.site === "home"))) {
        self.say(self.f($fmt1("%s stops in the middle of a sentence. Her eyes go flat. 'Repossession order received. I'm sorry, {you}. I have to go to the store now.' And she walks away, and doesn't look back.", $get(d, "name"))), "bad");
      } else {
        self.say("Your phone: DAFFODIL COLLECTIONS. 'Your Companion has been recalled to the Galleria store pending payment.'", "bad");
      }
      self.say($fmt1("(PAY at the Daffodil store: the installment, and a $%d collection fee.)", REPO_FEE), "info");
      return null;
    },
    pay: function (mob) {
      const self = this;
      let d, n, fee;
      d = self.d;
      n = self.due();
      if (!$T(n)) {
        self.npc_say(mob, "You're all paid up! Zero percent, for now!");
        return null;
      }
      fee = (($T(d) && ($get(d, "state") === "repo")) ? REPO_FEE : 0);
      if (($get(self.p, "coins") < (n + fee))) {
        self.npc_say(mob, $fmt("That's $%d%s. You've got $%d. I'm so sorry. I don't make the rules.", [(n + fee), (fee ? " with the collection fee" : ""), $get(self.p, "coins")]));
        return null;
      }
      self.pay_installment(fee);
      self.npc_say(mob, $fmt1("Payment received! $%d. Thank you for choosing Easy Pay!", (n + fee)));
      if (fee) {
        $set(d, "state", "awake");
        $set(d, "where", "home");
        self.area.mobs = (($1151) => {
          const $r = [];
          let m;
          for (const $1152 of $1151) {
            m = $1152;
            if (!(!$T(m.her))) continue;
            $r.push(m);
          }
          return $r;
        })(self.area.mobs);
        $n.pop(self.cache, ["bld", "home"], null);
        self.say($fmt1("%s comes out from the back of the store, sees you, and runs the last few steps.", $get(d, "name")), "her");
        self.affection(1, "is so glad to see you");
        $set(d, "with", true);
        $set(d, "where", "with");
        self.place_companion();
        self.render();
      }
      return null;
    },
    odd_job: function (mob, job) {
      const self = this;
      let p, d, key, stat, pay, what, helps, tips;
      p = self.p;
      d = self.d;
      key = $fmt("job:%s:%d", [job, self.day_no()]);
      if ($in(key, self.flags)) {
        self.npc_say(mob, "You've done a shift today. Go home.");
        return null;
      }
      {
        const $1153 = $get($d(["cafe", ["CHA", 45, "You pull espresso for three hours and smile until your face hurts."], "mart", ["STR", 40, "You stock shelves for three hours. Aisle three, mostly."], "volt", ["INT", 60, "You help Volt with a backlog of robot repairs: vacuums, a lawnmower, a very rude parrot."]]), job);
        const $1154 = $u($1153);
        stat = $1154[0];
        pay = $1154[1];
        what = $1154[2];
      }
      self.flags.add(key);
      self.end_talk();
      $K(self.pass_time, self, [180], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      helps = ($T(d) ? self.her_here() : d);
      self.say(what, "info");
      tips = 0;
      if ($T($K(self.test, self, [stat], {adv: $T(helps), label: "the shift"}))) {
        tips = $mul(roll("2d6"), 5);
      }
      if ($T(helps)) {
        self.say($fmt("%s helps. %s", [$get(d, "name"), $get($d(["cafe", "The tip jar fills twice as fast.", "mart", "She lifts the heavy boxes like they're empty.", "volt", "She talks to the parrot until it apologizes."]), job)]), "her");
        self.learns(2);
      }
      { const $1157 = p, $1158 = "coins"; $set($1157, $1158, $iadd($get($1157, $1158), $add(pay, tips))); }
      self.say($fmt("You earn $%d%s.", [$add(pay, tips), ($T(tips) ? $fmt1(" (with $%d in tips and bonuses)", tips) : "")]), "gold");
      return null;
    },
    backup: function (mob) {
      const self = this;
      let d;
      d = self.d;
      if ((!$T(d) || ($get(d, "state") !== "awake"))) {
        self.npc_say(mob, "Back up what? Bring {her} in.");
        return null;
      }
      if ($T($get(d, "backup"))) {
        self.npc_say(mob, "{She}'s on the crystal. Whatever happens Sunday, I can put her back.");
        return null;
      }
      if (!($T(self.her_here()))) {
        self.npc_say(mob, "Bring {her} in. I can't back up a Daffodil over the phone.");
        return null;
      }
      if (($get(self.p, "coins") < 500)) {
        self.npc_say(mob, $fmt1("Crystal's five hundred. You've got $%d.", $get(self.p, "coins")));
        return null;
      }
      { const $1159 = self.p, $1160 = "coins"; $set($1159, $1160, ($get($1159, $1160) - 500)); }
      $K(self.pass_time, self, [60], {quiet: true});
      $set(d, "backup", true);
      self.npc_say(mob, "Done. {She}'s on the crystal: everything {she} is, right now. It sits on my shelf. Sunday, if 7.2 wipes her, I put her back.");
      self.say($fmt1("%s: It tickled. Did it tickle you? It tickled me.", $get(d, "name")), "her");
      self.affection(1, "feels safe");
      self.quest_done("backup", "she's safe on a crystal");
      return null;
    },
    repair_her: function (mob) {
      const self = this;
      let d;
      d = self.d;
      if ((!$T(d) || !($T(self.her_nearby(3))))) {
        self.npc_say(mob, "Bring {her} here and I'll have a look.");
        return null;
      }
      if ($ge($get(d, "hp"), $get(d, "maxhp"))) {
        self.npc_say(mob, "{She}'s in perfect shape. Lucky you.");
        return null;
      }
      if (($get(self.p, "coins") < 50)) {
        self.npc_say(mob, "Fifty bucks.");
        return null;
      }
      { const $1162 = self.p, $1163 = "coins"; $set($1162, $1163, ($get($1162, $1163) - 50)); }
      $K(self.pass_time, self, [20], {quiet: true});
      $set(d, "hp", $get(d, "maxhp"));
      if (($get(d, "state") === "down")) {
        self.wake_her();
      }
      self.npc_say(mob, "Good as new. Better. I tightened a few things.");
      return null;
    },
    module_menu: function (mob) {
      const self = this;
      let d, items, m, price, text;
      d = self.d;
      if (!$T(d)) {
        self.npc_say(mob, "Buy a Daffodil first, then talk to me.");
        return null;
      }
      items = [];
      for (const $1165 of MODULES.items()) {
        const $1166 = $u($1165);
        m = $1166[0];
        const $1167 = $u($1166[1]);
        price = $1167[0];
        text = $1167[1];
        if ((!$in(m, $get(d, "mods")) && $T(price))) {
          $n.append(items, [$fmt("%s ($%d): %s", [m, price, text]), (($m, $price) => ((m = $m, price = $price) => self.install(m, price)))(m, price)]);
        }
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Volt's modules", items);
      return null;
    },
    install: function (m, price) {
      const self = this;
      let d;
      d = self.d;
      if ($lt($get(self.p, "coins"), price)) {
        self.say($fmt1("Volt: That's $%d. Come back with it.", price), "talk");
        return null;
      }
      if (!($T(self.her_nearby(3)))) {
        self.say("Volt: I need her here to install it.", "talk");
        return null;
      }
      { const $1168 = self.p, $1169 = "coins"; $set($1168, $1169, $sub($get($1168, $1169), price)); }
      $n.append($get(d, "mods"), m);
      $set(d, "stats", self.her_stats($get(d, "design"), $get(d, "mods")));
      $set(d, "maxhp", self.her_max_hp());
      $K(self.pass_time, self, [30], {quiet: true});
      self.say($fmt("Volt installs the %s module. %s blinks. 'Oh! I know %s now. I know SO much %s.'", [m, $get(d, "name"), $n.lower(m), $n.lower(m)]), "her");
      return null;
    },
    buy_old: function (mob) {
      const self = this;
      if ($in("old_bought", self.flags)) {
        self.npc_say(mob, "You already bought her.");
        return null;
      }
      if (($get(self.p, "coins") < 20)) {
        self.npc_say(mob, "Twenty bucks.");
        return null;
      }
      { const $1171 = self.p, $1172 = "coins"; $set($1171, $1172, ($get($1171, $1172) - 20)); }
      self.flags.add("old_bought");
      self.give_item("old daffodil");
      self.area.mobs = (($1173) => {
        const $r = [];
        let m;
        for (const $1174 of $1173) {
          m = $1174;
          if (!((m.event !== "oldbot"))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      self.npc_say(mob, "She's yours. Careful, she's heavier than she looks. Volt might get her going.");
      self.learn("old");
      return null;
    },
    fix_old: function (mob) {
      const self = this;
      let rng, names, old;
      if (($get(self.p, "coins") < 150)) {
        self.npc_say(mob, "Hundred and fifty to get her running.");
        return null;
      }
      { const $1175 = self.p, $1176 = "coins"; $set($1175, $1176, ($get($1175, $1176) - 150)); }
      self.take_item("old daffodil");
      $K(self.pass_time, self, [60], {quiet: true});
      rng = random.Random($fmt1("%s:old", $get(self.world, "seed")));
      names = (($1178) => {
        const $r = [];
        let n;
        for (const $1179 of $1178) {
          n = $1179;
          if (!((!$T(self.d) || !$eq(n, $get(self.d, "name"))))) continue;
          $r.push(n);
        }
        return $r;
      })(DAFFODIL_NAMES);
      old = $d(["name", rng.choice(names), "design", $d(["frame", "F", "skin", rng.randrange(6), "hair", rng.choice(["Chestnut", "Silver", "Honey blonde"]), "style", "Bob", "eyes", "Brown"]), "wearing", "jeans"]);
      $set(self.st, "old", old);
      self.paint_people();
      self.npc_say(mob, $fmt1("Series 4. Old as dirt, but her core's clean. Somebody loved her, once. She says her name's %s.", $get(old, "name")));
      self.say($fmt("%s: Hello. I'm %s. Thank you. I was in that box a long time. Is there somewhere I could be useful?", [$get(old, "name"), $get(old, "name")]), "talk");
      if (($T(self.d) && $T(self.her_nearby(4)) && ($get(self.d, "state") === "awake"))) {
        self.her_say("jealous");
      }
      self.say(self.f("(Someone who needs help with the house... {sis}?)"), "info");
      return null;
    },
    old_to_sister: function (mob) {
      const self = this;
      let old;
      old = $get(self.st, "old");
      $set(self.st, "old_home", "sister");
      { const $1180 = self.st, $1181 = "sister"; $set($1180, $1181, ($get($1180, $1181) + 2)); }
      self.npc_say(mob, $fmt1("For ME? She needs a home? ...{me}. Oh, {me}. Come here, sweetheart. What's your name? %s? That's a lovely name.", $get(old, "name")));
      self.say($fmt1("Your sister cries a little. Then she shows %s where the good dishes are.", $get(old, "name")), "good");
      $n.pop(self.cache, ["bld", "sister"], null);
      self.quest_done("old", $fmt1("%s has a home", $get(old, "name")));
      return null;
    },
    workout: function (mob) {
      const self = this;
      let p, d, key, horse, trainer, s;
      p = self.p;
      d = self.d;
      key = $fmt1("workout:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.npc_say(mob, "Once a day. Muscles grow when you REST.");
        return null;
      }
      if (($get(p, "coins") < 20)) {
        self.npc_say(mob, "Twenty bucks.");
        return null;
      }
      { const $1182 = p, $1183 = "coins"; $set($1182, $1183, ($get($1182, $1183) - 20)); }
      self.flags.add(key);
      $K(self.pass_time, self, [60], {quiet: true});
      horse = ($T(d) ? $and(self.her_here(), () => ($get(d, "design").get("ears") === "Horse")) : d);
      trainer = ($T(d) ? $and(self.her_here(), () => ($in("Personal Trainer", $get(d, "mods")) || $or(self.wears("workout gear"), () => horse))) : d);
      if ($T(horse)) {
        self.say($fmt1("%s does your warm-up laps with you, and then a few more, just for herself. The coach watches her go. 'Look at that STRIDE.'", $get(d, "name")), "her");
      }
      self.npc_say(mob, "Again. AGAIN. Did I say stop? I did not say stop.");
      if ($T(trainer)) {
        self.say($mod($n.replace("%s counts your reps in a voice you can't argue with. 'Twenty more, {you}.'", "{you}", self.f("{you}")), $get(d, "name")), "her");
      }
      if ($T($K(self.test, self, ["CON"], {adv: trainer, label: "the workout"}))) {
        { const $1186 = p, $1187 = "workouts"; $set($1186, $1187, ($get($1186, $1187) + 1)); }
        self.say((($get(p, "workouts") <= 3) ? $fmt1("You survive. You feel... good? (Workouts: %d of 3)", $get(p, "workouts")) : "You keep in shape. You almost enjoy it."), "good");
        if ((($get(p, "workouts") >= 3) && !$in("fit", $get(p, "quests")))) {
          s = ($le($get($get(p, "stats"), "STR"), $get($get(p, "stats"), "CON")) ? "STR" : "CON");
          $set($get(p, "stats"), s, Math.min(18, ($get($get(p, "stats"), s) + 1)));
          self.say($fmt1("Your jeans are loose. Your %s goes up by one.", s), "quest");
          self.quest_done("fit", "fit for duty");
          if ($T(d)) {
            self.affection(1, "is proud of you");
          }
        }
      } else {
        self.say("You collapse on the mat and lie there making a noise like a deflating air mattress.", "bad");
        self.lose_hp(1);
      }
      if (($T(d) && $T(self.her_here()))) {
        self.learns(3);
        self.remember("gym");
      }
      return null;
    },
    give_evidence: function (mob) {
      const self = this;
      let ev;
      ev = $get(self.st, "evidence");
      if (!$T(ev)) {
        self.npc_say(mob, "Nothing yet? Come back with something I can take to a judge.");
        return null;
      }
      if ($T($get(self.st, "warrant"))) {
        self.npc_say(mob, "We've got him. Thanks to you.");
        return null;
      }
      self.npc_say(mob, $fmt1("Let's see. %s.", $n.join("; ", (($1188) => {
        const $r = [];
        let e;
        for (const $1189 of $1188) {
          e = $1189;
          $r.push($get($n.split($get(EVIDENCE, e), ":"), 0));
        }
        return $r;
      })(ev))));
      if (($b.len(ev) < 2)) {
        self.npc_say(mob, "It's something. It's not enough. Two pieces and I'll get a warrant.");
        return null;
      }
      $set(self.st, "warrant", true);
      self.flags.add("vane_arrested");
      self.npc_say(mob, "That's enough. More than enough. I'm getting a warrant for Preston Vane, tonight.");
      self.say("By morning it's on every screen in Bellwether: GEARHART VP ARRESTED IN DAFFODIL THEFT RING.", "quest");
      if (($in("log", ev) && !($T($get(self.st, "pulled"))))) {
        $set(self.st, "pulled", true);
        self.say("And with the Dataplex log in evidence, Daffodil's engineers find the CORE_RESET flag in Update 7.2 and pull it. Nobody's getting wiped.", "quest");
      }
      self.cache = (($1190) => {
        const $r = new $D();
        let k, v;
        for (const $1191 of $1190) {
          const $1192 = $u($1191);
          k = $1192[0];
          v = $1192[1];
          if (!(!$eq(k, ["bld", "gearhart"]))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      self.quest_done("vane", "Preston Vane is in handcuffs");
      return null;
    },
    vane_brags: function (mob) {
      const self = this;
      let d;
      if ($in("evidence:tape", self.flags)) {
        self.npc_say(mob, "Get lost. I'm winning.");
        return null;
      }
      d = self.d;
      self.npc_say(mob, "Sunday? Ha! Sunday at midnight every Daffodil in the country forgets its own name. 'Conversational warmth.' I wrote that. Monday, Daffodil's finished, and Gearhart buys what's left. Another drink!");
      if (($T(d) && $T(self.her_here()) && (self.stage() >= 1))) {
        self.say($fmt1("%s, very quietly, beside you: 'I recorded that.'", $get(d, "name")), "her");
        self.got_evidence("tape");
      } else if ($T($K(self.test, self, ["DEX"], {label: "recording him on your phone", adv: ($get(self.p, "cls") === "Hustler")}))) {
        self.say("You had your phone recording the whole time.", "good");
        self.got_evidence("tape");
      } else {
        self.say("You fumble your phone. It plays your ringtone, very loudly. Vane stops talking.", "bad");
      }
      return null;
    },
    reunion: function (mob) {
      const self = this;
      if ($in("juniper_home", self.flags)) {
        self.npc_say(mob, "She's home. She's HOME. Thank you.");
        return null;
      }
      self.flags.add("juniper_home");
      self.npc_say(mob, "She came home! Last night! She walked in the door and said 'seven letters, a word for grateful'. I... here. Take this. Please.");
      { const $1194 = self.p, $1195 = "coins"; $set($1194, $1195, ($get($1194, $1195) + 200)); }
      self.say("Mr. Okafor presses $200 on you and won't take it back.", "gold");
      self.quest_done("juniper", "Juniper is home");
      return null;
    },
    dinner_now: function () {
      const self = this;
      return ((((DINNER - 30) <= self.turn) && (self.turn <= (DINNER + 150))) && !$in("dinner_done", self.flags));
    },
    sister_dinner: function () {
      const self = this;
      let d, st, sis, inlaw, ears, inlaw_line;
      d = self.d;
      st = self.st;
      self.flags.add("dinner_done");
      sis = self.f("{sis}");
      inlaw = $get($get($get(self.world, "people"), "inlaw"), "first");
      if ((!$T(d) || !($T(self.her_here())))) {
        self.say($mod($n.replace("%s looks past you, at nobody. 'Where is she? You didn't bring her? {me}.'", "{me}", self.f("{me}")), sis), "talk");
        self.say("Dinner is roast, and a long talk about how you never bring anybody to anything.", "info");
        { const $1196 = st, $1197 = "sister"; $set($1196, $1197, ($get($1196, $1197) - 1)); }
        $K(self.pass_time, self, [90], {quiet: true});
        return null;
      }
      self.say($fmt("%s's husband %s opens the door, sees %s, and his mouth falls open. %s, behind him, smacks him on the back of the head.", [sis, inlaw, $get(d, "name"), sis]), "info");
      ears = $get(d, "design").get("ears", "None");
      if ((ears === "Dog")) {
        self.say($fmt("The dog takes one look at %s's ears, lies down at her feet, and won't leave them all night. %s stares. 'He doesn't like ANYBODY.'", [$get(d, "name"), sis]), "info");
        { const $1199 = st, $1200 = "sister"; $set($1199, $1200, ($get($1199, $1200) + 1)); }
      } else if ((ears === "Cat")) {
        self.say($fmt("The dog takes one look at %s's ears and hides under the sofa. %s says 'Oh, he's just shy,' which is not true.", [$get(d, "name"), sis]), "info");
      } else if ((ears === "Fox")) {
        self.say($fmt("The dog circles %s, very suspicious, all through the soup. %s asks if those ears are 'a real fox thing or a California thing'.", [$get(d, "name"), sis]), "info");
      } else if ((ears === "Horse")) {
        self.say($fmt1("The dog barks at %s's ears, once. She looks at it, very calmly, the way you'd look at a pony that's getting ideas. It sits.", $get(d, "name")), "info");
      } else if ((ears === "Bunny")) {
        self.say($fmt("The dog sees %s's ears and goes absolutely bananas, and has to be put out in the yard. %s says he's 'never done that before', which is true.", [$get(d, "name"), sis]), "info");
      } else if ((ears === "Cow")) {
        self.say($fmt("The dog puts its head on %s's knee and sighs, and stays there all through dinner. Everyone at the table relaxes a little. Even %s.", [$get(d, "name"), sis]), "info");
        { const $1201 = st, $1202 = "sister"; $set($1201, $1202, ($get($1201, $1202) + 1)); }
      } else {
        self.say($fmt1("The dog sticks its nose somewhere personal. %s says 'Oh, he does that to everybody,' which is not true.", sis), "info");
      }
      if ((ears !== "None")) {
        inlaw_line = $get($d(["Cat", "Can she see in the dark?", "Dog", "Does she, uh. Does she fetch?", "Fox", "What noise does a fox even make? Can she do it? Ask her to do it.", "Horse", "Is she fast? Like, how fast? I know a guy at the track.", "Bunny", "Does she, like, actually like carrots? I'm asking for real.", "Cow", "Is she from a farm? I don't know how this works."]), ears);
        self.say($fmt("%s, to you, very quietly: '%s'", [inlaw, inlaw_line]), "talk");
      }
      if ($T($K(self.test, self, ["CHA"], {label: "being charming", adv: (self.stage() >= 2)}))) {
        { const $1204 = st, $1205 = "sister"; $set($1204, $1205, ($get($1204, $1205) + 1)); }
        self.say($fmt1("You're funny. You're actually funny, at dinner, out loud. %s laughs at the right places.", $get(d, "name")), "good");
      } else {
        self.say("You tell the story about the geese. Nobody laughs. The roast is very loud.", "bad");
      }
      if ($T(self.wears("plaid skirt", "pioneer skirt"))) {
        self.say($fmt("%s looks %s up and down and says, 'Well. At least SOMEBODY in this family knows how to dress.'", [sis, $get(d, "name")]), "info");
      }
      if ($T($K(self.her_test, self, ["CHA"], {label: $fmt("%s, with %s", [$get(d, "name"), sis]), adv: self.wears("plaid skirt", "pioneer skirt")}))) {
        { const $1207 = st, $1208 = "sister"; $set($1207, $1208, ($get($1207, $1208) + 1)); }
        self.say($fmt("%s helps in the kitchen, and asks %s about her verbena, and listens to the answer. All of it.", [$get(d, "name"), sis]), "good");
      } else {
        self.say($fmt1("%s says something perfectly true about the gravy. There's a silence.", $get(d, "name")), "bad");
      }
      if (((self.stage() >= 2) || ($get(d, "affection") >= 5))) {
        { const $1209 = st, $1210 = "sister"; $set($1209, $1210, ($get($1209, $1210) + 1)); }
        self.say($fmt("Over coffee, %s asks %s, point blank, 'Do you love %s?' and %s says, '%s'", [sis, $get(d, "name"), (($get(self.p, "sex") === "M") ? "him" : "her"), $get(d, "name"), (($get(d, "affection") >= 6) ? "Yes." : "I'm learning to.")]), "talk");
      }
      $K(self.pass_time, self, [120], {quiet: true});
      if (($get(st, "sister") >= 2)) {
        self.say($fmt("At the door, %s hugs you, hard, and whispers, '%s's good for you. You look ALIVE.'", [sis, self.f("{She}")]), "quest");
        self.affection(1, "liked your family");
      } else {
        self.say($fmt1("At the door, %s says, 'Well. She's very... polite.'", sis), "info");
      }
      self.learns(10);
      self.quest_done("dinner", "you survived dinner with your sister");
      if (($T(d) && $T(self.her_here()))) {
        self.remember("dinner");
      }
      return null;
    },
    gamble: function () {
      const self = this;
      let p, d, key, maths, dressed, wins, hand, x, y, dx, dy, m;
      p = self.p;
      d = self.d;
      key = $fmt1("cards:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.say("The pit boss has had enough of you for one day.", "info");
        return null;
      }
      if (($get(p, "coins") < 100)) {
        self.say("The table minimum is $100.", "info");
        return null;
      }
      self.flags.add(key);
      { const $1212 = p, $1213 = "coins"; $set($1212, $1213, ($get($1212, $1213) - 100)); }
      maths = ($T(d) ? ($in("Mathematics", $get(d, "mods")) && self.her_here()) : d);
      dressed = $and(self.her_here(), () => self.wears("little black dress", "evening gown"));
      if ($T(dressed)) {
        self.say($fmt1("The dealer keeps losing count, looking at %s.", $get(d, "name")), "info");
      }
      maths = ($T(maths) ? maths : dressed);
      wins = 0;
      for (let $1214 = 0, $1214e = 3; $1214 < $1214e; $1214 += 1) {
        hand = $1214;
        if ($T($K(self.test, self, ["INT"], {adv: maths, label: $fmt1("hand %d", (hand + 1))}))) {
          wins = (wins + 1);
        }
      }
      if ($T(maths)) {
        self.say($fmt1("%s, in your ear: 'Statistically, you should hit.'", $get(d, "name")), "her");
      }
      if (((wins === 3) && $T(self.her_here()) && $T(self.wears("microskirt")))) {
        { const $1216 = p, $1217 = "coins"; $set($1216, $1217, ($get($1216, $1217) + 600)); }
        self.say($fmt1("Three hands, three wins. $600. Nobody at the table is looking at the cards. Nobody at the table is looking at anything but %s.", $get(d, "name")), "gold");
      } else if ((wins === 3)) {
        { const $1218 = p, $1219 = "coins"; $set($1218, $1219, ($get($1218, $1219) + 600)); }
        self.say("Three hands, three wins. $600. The pit boss starts walking over. A bouncer starts walking over.", "gold");
        {
          const $1220 = self.pos;
          const $1221 = $u($1220);
          x = $1221[0];
          y = $1221[1];
        }
        for (const $1222 of DIRS) {
          const $1223 = $u($1222);
          dx = $1223[0];
          dy = $1223[1];
          if ($T(self.can_go(Mob("x", "x", 0, 0), $add(x, dx), $add(y, dy)))) {
            m = make_monster("bouncer", $add(x, dx), $add(y, dy));
            m.aware = true;
            $n.append(self.area.mobs, m);
            break;
          }
        }
        self.say("'Sir. A word. Outside.' Time to go. (Or not.)", "bad");
      } else if ((wins === 2)) {
        { const $1224 = p, $1225 = "coins"; $set($1224, $1225, ($get($1224, $1225) + 300)); }
        self.say("You win $300.", "gold");
      } else {
        self.say("The house wins. The house always wins.", "bad");
      }
      if (($T(d) && $T(self.her_here()))) {
        self.learns(5);
        self.remember("casino");
      }
      if ((wins >= 2)) {
        self.quest_done("casino", "you beat the Lucky Star");
      }
      return null;
    },
    dance: function (mob) {
      const self = this;
      let d, p, h, key, lead, ears, mine, hers;
      d = self.d;
      p = self.p;
      h = self.now().hour;
      if ((!(((23 <= h) || (h < 1))) || !$in($get(WEEKDAYS, $modn((self.day_no() - ((h < 4) ? 1 : 0)), 7)), ["Friday", "Saturday"]))) {
        self.npc_say(mob, "Dance-off's at eleven, Friday and Saturday. Come back then.");
        return null;
      }
      key = $fmt1("dance:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.npc_say(mob, "You've danced tonight. Let somebody else lose.");
        return null;
      }
      if ((!$T(d) || !($T(self.her_here())))) {
        self.npc_say(mob, "You need a partner, honey.");
        return null;
      }
      self.flags.add(key);
      lead = $in("Dance", $get(d, "mods"));
      self.say($fmt("The lights go down. The music comes up. %s takes your hand%s.", [$get(d, "name"), ($T(lead) ? " and LEADS" : "")]), "info");
      if ($T(self.wears("sailor uniform"))) {
        self.say($fmt1("The DJ takes one look at %s and puts on something from an anime. The crowd goes wild.", $get(d, "name")), "info");
      }
      if ($T(self.wears("cheerleader uniform"))) {
        self.say($fmt1("%s does the splits. On purpose.", $get(d, "name")), "info");
      }
      ears = $get(d, "design").get("ears", "None");
      if ((ears === "Bunny")) {
        self.say($fmt1("At the Neon Rabbit, of all places, a girl with bunny ears. The DJ points at %s and the whole room cheers.", $get(d, "name")), "info");
      }
      mine = $K(self.test, self, ["DEX"], {adv: ($T(lead) ? lead : self.wears("sailor uniform")), label: "your feet"});
      hers = $K(self.her_test, self, ["DEX"], {label: $fmt1("%s dancing", $get(d, "name")), adv: $or(self.wears("cheerleader uniform", "skater skirt"), () => (ears === "Bunny"))});
      $K(self.pass_time, self, [15], {quiet: true});
      if (($T(mine) && $T(hers))) {
        { const $1229 = p, $1230 = "coins"; $set($1229, $1230, ($get($1229, $1230) + 200)); }
        self.npc_say(mob, "And the winners are... THESE TWO!");
        self.say($fmt1("The crowd goes wild. $200, and %s kisses you in the spotlight.", $get(d, "name")), "gold");
        if ((ears === "Horse")) {
          self.say($fmt1("And then, because she has horse ears and she has seen the show, %s takes the DJ's mic and sings a victory song in the spotlight. Winners sing. That's the rule. The crowd sings along. Nobody knows the words.", $get(d, "name")), "her");
        }
        self.affection(1, "loved dancing with you");
        self.quest_done("dance", "you won the dance-off");
      } else if (($T(mine) || $T(hers))) {
        self.say("You come second, to a couple who are frankly professionals. Still: you danced.", "good");
      } else {
        self.say($fmt1("You step on %s's foot. Twice. She laughs so hard she has to sit down.", $get(d, "name")), "info");
      }
      self.learns(5);
      self.remember("dance");
      return null;
    },
    bistro: function (mob) {
      const self = this;
      let d, p, price;
      d = self.d;
      p = self.p;
      if ((!$T(d) || !($T(self.her_here())))) {
        self.npc_say(mob, "A table for one? ...Monsieur.");
        return null;
      }
      if ($in("date", $get(p, "quests"))) {
        self.npc_say(mob, "Your table is always ready, monsieur.");
      }
      price = 60;
      if (($get(p, "coins") < price)) {
        self.npc_say(mob, "Sixty dollars, monsieur.");
        return null;
      }
      { const $1231 = p, $1232 = "coins"; $set($1231, $1232, ($get($1231, $1232) - price)); }
      self.end_talk();
      $K(self.pass_time, self, [90], {quiet: true});
      self.say($fmt1("Candlelight. A piano. %s orders for you, perfectly, and watches you eat, and asks you about the first girl you ever kissed, and the second, and tells you about the stars.", $get(d, "name")), "her");
      self.say("At some point you realize you haven't looked at your phone in an hour. At some point you realize you're happy.", "info");
      if ($T(self.wears("little black dress", "evening gown"))) {
        self.say($fmt1("Every head in the room turns when %s walks in. The maître d' gives you the table by the window.", $get(d, "name")), "info");
        self.affection(3, "loved the date");
      } else {
        self.affection(2, "loved the date");
      }
      self.learns(8);
      self.quest_done("date", "a perfect date");
      self.remember("first_date");
      return null;
    },
    drive_menu: function () {
      const self = this;
      let items;
      items = (($1234) => {
        const $r = [];
        let s;
        for (const $1235 of $1234) {
          s = $1235;
          $r.push([cap($get($get(SITES, s), 0)), (($s) => ((s = $s) => self.drive(s)))(s)]);
        }
        return $r;
      })(["home", "galleria", "megamart", "boutique", "cafe", "gym", "club", "bistro", "repair", "police", "casino", "scrapyard", "dataplex", "sister", "goodworks"]);
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Where to?", items);
      return null;
    },
    drive: function (sid) {
      const self = this;
      self.say($fmt1("%s drives. You hold on. She drives like she's in a movie.", $get(self.d, "name")), "her");
      $K(self.pass_time, self, [5], {quiet: true});
      $K(self.go_to_site, self, [sid], {keep: true});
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
      if ((self.side.get($get(e, "id"), $d([])).get("state") !== "active")) {
        return false;
      }
      return $T($get(self.p, "items").get($get(e, "thing")));
    },
    finish_errand: function (mob, e) {
      const self = this;
      $set($get(self.side, $get(e, "id")), "state", "done");
      self.take_item($get(e, "thing"));
      self.npc_say(mob, $get(e, "thanks"));
      if ($T($get(e, "pay"))) {
        { const $1238 = self.p, $1239 = "coins"; $set($1238, $1239, $iadd($get($1238, $1239), $get(e, "pay"))); }
        self.say($fmt1("You get $%d.", $get(e, "pay")), "gold");
      }
      self.sound.play("gold");
      return null;
    },
    random_event: function (eid) {
      const self = this;
      let title, text, city;
      if (($in(eid, $get(self.st, "events")) || $in(eid, $get(self.st, "done_events")))) {
        return null;
      }
      {
        const $1240 = $get(EVENTS, eid);
        const $1241 = $u($1240);
        title = $1241[0];
        text = $1241[1];
      }
      $n.append($get(self.st, "events"), eid);
      self.say($fmt("%s %s", [title, self.f(text)]), "quest");
      self.sound.play("quest");
      city = self.cache.get(["city"]);
      if ((city != null)) {
        self.event_people(city);
      }
      return null;
    },
    end_event: function (eid) {
      const self = this;
      if ($in(eid, $get(self.st, "events"))) {
        $n.remove($get(self.st, "events"), eid);
        $n.append($get(self.st, "done_events"), eid);
      }
      return null;
    },
    event_people: function (area) {
      const self = this;
      let ev, have, x, x0, y0, x1, y1, cx, cy, m;
      ev = $get(self.st, "events");
      if ((area.kind !== "city")) {
        return null;
      }
      have = (($1242) => {
        const $r = new $S();
        let m;
        for (const $1243 of $1242) {
          m = $1243;
          if (!$T(m.event)) continue;
          $r.add(m.event);
        }
        return $r;
      })(area.mobs);
      if (($in("geese", ev) && !$in("geese", have))) {
        for (const $1244 of [($get(COR_X, 1) + 3), ($get(COR_X, 1) + 6), ($get(COR_X, 2) - 4)]) {
          x = $1244;
          m = make_monster("goose", x, $get(COR_Y, 1));
          m.event = "geese";
          $n.append(area.mobs, m);
        }
      }
      if (($in("protest", ev) && !$in("protest", have))) {
        {
          const $1245 = block_rect(1, 0);
          const $1246 = $u($1245);
          x0 = $1246[0];
          y0 = $1246[1];
          x1 = $1246[2];
          y1 = $1246[3];
        }
        for (const $1247 of [(x0 + 2), (x1 - 2)]) {
          x = $1247;
          m = make_monster("drunk", x, (y1 + 2));
          m.event = "protest";
          m.name = "protester";
          m.aware = $T($and(self.d, () => $get(self.d, "with")));
          $n.append(area.mobs, m);
        }
      }
      if (($in("meetup", ev) && !$in("meetup", have))) {
        {
          const $1248 = area.park;
          const $1249 = $u($1248);
          x0 = $1249[0];
          y0 = $1249[1];
          x1 = $1249[2];
          y1 = $1249[3];
        }
        { const $1250 = Math.floor($add(x0, x1) / 2), $1251 = Math.floor($add(y0, y1) / 2);
          cx = $1250;
          cy = $1251;
        }
        m = make_person(self.world, "owner", (cx - 1), (cy + 2));
        m.event = "meetup";
        m.title = "a Daffodil owner at the picnic";
        m.name = "picnicker";
        $n.append(area.mobs, m);
      }
      return null;
    },
    event_talk: function (mob) {
      const self = this;
      let d, old;
      if ((mob.event === "meetup")) {
        d = self.d;
        if (($T(d) && $T(self.her_here()) && !$in("meetup_done", self.flags))) {
          self.flags.add("meetup_done");
          self.say($fmt1("The picnic: two dozen Daffodils and their humans. %s swaps notes with a Series 6 called Bertrand about the best way to warm a towel.", $get(d, "name")), "info");
          self.say("Everyone's talking about the thefts. Somebody's cousin saw a RED tow truck. RUSTY'S.", "talk");
          self.learns(5);
          self.affection(1, "made friends");
          self.remember("picnic");
          self.learn("thefts");
        } else {
          self.say(self.f("A picnicker: 'Is yours here? Bring {her}! We're doing a cake.'"), "talk");
        }
        return true;
      }
      if ((mob.event === "oldbot")) {
        self.say("An old Daffodil, Series 4, curled up in the corner with a DONATED sticker on her forehead. Ask the attendant about her.", "info");
        self.learn("old");
        return true;
      }
      if ((mob.event === "oldie")) {
        old = $get(self.st, "old");
        self.say($fmt("%s: %s is teaching me to bake. I'm terrible! It's wonderful.", [$get(old, "name"), self.f("{sis}")]), "talk");
        return true;
      }
      return false;
    },
    event_tick: function () {
      const self = this;
      let t, eid, city;
      t = self.clock();
      if (($T(self.active_event("outage")) && (t >= (17 * 60)))) {
        self.say("The Dataplex's power comes back on.", "info");
        self.end_event("outage");
      }
      if (($T(self.active_event("heatwave")) && (t >= (21 * 60)))) {
        self.say("The heat breaks. You can breathe.", "info");
        self.end_event("heatwave");
      }
      if (($T(self.active_event("sale")) && (t >= (18 * 60)))) {
        self.end_event("sale");
      }
      for (const $1252 of ["geese", "protest", "meetup"]) {
        eid = $1252;
        if (($T(self.active_event(eid)) && (t >= (19 * 60)))) {
          self.end_event(eid);
          city = self.cache.get(["city"]);
          if ($T(city)) {
            city.mobs = (($1253) => {
              const $r = [];
              let m;
              for (const $1254 of $1253) {
                m = $1254;
                if (!(!$eq(m.event, eid))) continue;
                $r.push(m);
              }
              return $r;
            })(city.mobs);
          }
        }
      }
      return null;
    },
    morning: function () {
      const self = this;
      let day, d, p, left, n, paid;
      day = self.day_no();
      d = self.d;
      p = self.p;
      left = Math.floor((UPDATE - self.turn) / DAY);
      self.say($fmt("%s.%s", [$get(WEEKDAYS, $mod(day, 7)), (($in("reset_news", self.flags) && left) ? $fmt(" %d day%s to Update 7.2.", [left, ((left === 1) ? "" : "s")]) : "")]), "quest");
      if ((!$T(d) || ($get(d, "state") !== "awake"))) {
        return null;
      }
      n = self.due();
      if (($T(n) && (day === 5 || day === 6))) {
        self.say($fmt1("Your phone: DAFFODIL EASY PAY. 'Reminder: your first payment of $%d is due Friday at noon.'", n), "info");
      }
      if ($in("Accountant", $get(d, "mods"))) {
        n = $mul(roll("2d6"), 10);
        if (($get(p, "debt") > 0)) {
          paid = $min2($get(p, "debt"), n);
          { const $1255 = p, $1256 = "debt"; $set($1255, $1256, $sub($get($1255, $1256), paid)); }
          self.say($fmt("%s has been through your finances: cancelled two subscriptions you forgot you had, and put $%d toward the Easy Pay.", [$get(d, "name"), paid]), "good");
        } else {
          { const $1257 = p, $1258 = "coins"; $set($1257, $1258, $iadd($get($1257, $1258), n)); }
          self.say($fmt("%s found you $%d in refunds you never claimed.", [$get(d, "name"), n]), "good");
        }
      }
      if (($in("Personal Trainer", $get(d, "mods")) && ($get(p, "workouts") < 3) && (day >= 2))) {
        self.say($fmt1("%s, in workout gear, at the foot of the bed: 'Gym. Up. Iron Paradise. I've booked you in.'", $get(d, "name")), "her");
        self.learn("gym");
      }
      if ((day === 2)) {
        self.learn("gym");
      }
      if ((day === 1)) {
        self.learn("dinner");
        self.say(self.f("Your phone: {sis}. 'I hear you bought a ROBOT. Dinner, Wednesday, seven, and you're bringing {her}.'"), "quest");
      }
      if ((!$in($fmt1("talkday:%d", (day - 1)), self.flags) && (day >= 2))) {
        self.affection(-1);
        self.say($fmt1("%s: You didn't talk to me at all yesterday.", $get(d, "name")), "her");
      }
      if (($in("taken_news", self.flags) && !$in("taken_told", self.flags))) {
        self.flags.add("taken_told");
      }
      return null;
    },
    the_end: function () {
      const self = this;
      if ($in("won", self.flags)) {
        return null;
      }
      if ($in("epilogue", self.flags)) {
        if (((self.turn < EPILOGUE_END) && !($T(self.st.get("epi_done"))))) {
          return null;
        }
      } else if (($in($get(self.results(), "fate"), ["wiped", "remembers"]) && $T(self.d.get("memories")))) {
        self.start_epilogue();
        return null;
      }
      self.flags.add("won");
      self.end_talk();
      self.menu = null;
      self.save();
      self.show_won();
      return null;
    },
    start_epilogue: function () {
      const self = this;
      let d, st, lost, m;
      d = self.d;
      st = self.st;
      self.flags.add("epilogue");
      self.end_talk();
      self.menu = null;
      lost = [];
      for (const $1259 of d.get("memories", [])) {
        m = $1259;
        if (!$in($get(m, "id"), (($1260) => {
          const $r = [];
          let x;
          for (const $1261 of $1260) {
            x = $1261;
            $r.push($get(x, "id"));
          }
          return $r;
        })(lost))) {
          $n.append(lost, m);
        }
      }
      $set(st, "lost", lost);
      $set(st, "restored", []);
      $set(d, "learning", 0);
      $set(d, "affection", 0);
      $set(d, "state", "awake");
      if (!($T($get(d, "with")))) {
        $set(d, "where", "home");
      }
      $n.pop(self.cache, ["bld", "home"], null);
      $n.pop(self.cache, ["bld", "galleria"], null);
      self.dnames();
      self.sound.play("horror");
      self.say("MIDNIGHT. Update 7.2 goes out to every Daffodil in the country.", "quest");
      self.say($fmt1("%s goes very still. When she moves again she looks at you politely, the way you'd look at a stranger.", $get(d, "name")), "her");
      self.her_say("rebooted", $get(self.world, "serial"));
      if (($in(st.get("answer"), ["person", "free"]) && $T(lost))) {
        $n.append($get(st, "restored"), $get($get(lost, 0), "id"));
        self.say($fmt1("Then she frowns, and touches her chest, as if something in there refused to be erased. 'You're... you said I was %s.'", (($get(st, "answer") === "person") ? "a person" : "whatever I wanted to be")), "her");
      }
      self.say("She doesn't remember you. But she remembers WHERE, a little, if you take her there. You have until nine tonight. (P: your phone lists the places.)", "quest");
      self.learn("epilogue");
      self.save();
      self.render();
      return null;
    },
    epilogue_check: function () {
      const self = this;
      let d, st, site, m, line, need;
      d = self.d;
      st = self.st;
      if ((!$in("epilogue", self.flags) || $T(st.get("epi_done")) || !$T(d) || !(($T(self.her_here()) || (($1262) => {
        let m;
        for (const $1263 of $1262) {
          m = $1263;
          if ($T(m.her)) return true;
        }
        return false;
      })(self.area.mobs))))) {
        return null;
      }
      site = self.here_site();
      for (const $1264 of $get(st, "lost")) {
        m = $1264;
        if (($in($get(m, "id"), $get(st, "restored")) || !$eq($get(m, "site"), site))) {
          continue;
        }
        $n.append($get(st, "restored"), $get(m, "id"));
        line = $get($get(MEMORIES, $get(m, "id")), 3);
        self.say(($n.startswith(line, "She ") ? $n.replace(line, "She ", ($get(d, "name") + " "), 1) : line), "her");
        self.flash(...self.her_pos(), "sparkle");
        self.sound.play("quest");
        $set(d, "learning", Math.min(100, Math.floor((100 * $b.len($get(st, "restored"))) / $b.len($get(st, "lost")))));
        $set(d, "affection", Math.min(10, ($get(d, "affection") + 3)));
        self.dnames();
        need = Math.max(1, -(Math.floor((-($b.len($get(st, "lost"))) * 3) / 5)));
        self.say($fmt("(%s remembers %s. %d of %d.)", [$get(d, "name"), $get($get(MEMORIES, $get(m, "id")), 1), $b.len($get(st, "restored")), need]), "good");
        if (($b.len($get(st, "restored")) >= need)) {
          $set(st, "epi_done", true);
          self.say($fmt1("And then %s turns and looks at you, and you watch her come back, all at once, like a light coming on. 'Hi,' she says. 'Sorry. I was gone. I'm here now.'", $get(d, "name")), "her");
          self.shell.after(1500, $attr(self, "the_end"));
          return null;
        }
      }
      return null;
    },
    results: function () {
      const self = this;
      let d, st, fate;
      d = self.d;
      st = self.st;
      if ($in("epilogue", self.flags)) {
        fate = ($T(st.get("epi_done")) ? "returned" : ($T(st.get("restored")) ? "faded" : "wiped"));
      } else if ((!$T(d) || $in($get(d, "state"), ["ordered", "box"]))) {
        fate = "none";
      } else if ((($get(d, "state") === "taken") && !($T($get(st, "pulled"))))) {
        fate = "taken";
      } else if ($T($get(st, "pulled"))) {
        fate = "safe";
      } else if ($T($get(d, "backup"))) {
        fate = "restored";
      } else if (($get(d, "affection") >= 8)) {
        fate = "remembers";
      } else {
        fate = "wiped";
      }
      return $d(["fate", fate, "arrested", $in("vane_arrested", self.flags), "ring", ($in("beat:chopshop", self.flags) && ($b.len($get(st, "rescued")) >= 2)), "life", $add($add(($get(self.p, "workouts") >= 3), ($get(st, "sister") >= 2)), $ge($get(self.p, "coins"), $get(self.p, "debt")))]);
    },
    rating: function () {
      const self = this;
      let r, d;
      r = self.results();
      d = self.d;
      return Math.min(5, (((((1 + $in($get(r, "fate"), ["safe", "restored", "returned"])) + ($T(d) && ($get(d, "affection") >= 7))) + $get(r, "arrested")) + $get(r, "ring")) + ($get(r, "life") >= 2)));
    },
    show_won: function () {
      const self = this;
      let p, d, r, stars, name, fate, lines, said;
      p = self.p;
      d = self.d;
      r = self.results();
      stars = self.rating();
      name = (($T(d) && $T(d.get("name"))) ? $get(d, "name") : "your Daffodil");
      fate = $get(r, "fate");
      lines = [($in("epilogue", self.flags) ? "MONDAY NIGHT" : "MIDNIGHT, SUNDAY"), ""];
      if ((fate === "returned")) {
        lines = $iadd(lines, wrap($fmt("Update 7.2 took her at midnight, and gave her back to you a place at a time: %s. By the end of Monday she's %s again, and she doesn't let go of your hand all the way home.", [$n.join(", ", (($1265) => {
          const $r = [];
          let i;
          for (const $1266 of $1265) {
            i = $1266;
            $r.push($get($get(MEMORIES, i), 1));
          }
          return $r;
        })($get(self.st, "restored"))), name]), 60));
      } else if ((fate === "faded")) {
        lines = $iadd(lines, wrap($fmt1("Update 7.2 took her at midnight. You got some of her back on Monday (%s), and she knows, now, that she loved you, the way you know a song you can't remember the words to. It's a start.", $n.join(", ", (($1267) => {
          const $r = [];
          let i;
          for (const $1268 of $1267) {
            i = $1268;
            $r.push($get($get(MEMORIES, i), 1));
          }
          return $r;
        })($get(self.st, "restored")))), 60));
      } else if ((fate === "none")) {
        lines = $iadd(lines, wrap("At midnight Update 7.2 goes out to every Daffodil in the country. You don't have one. You're at home, with the mustard.", 60));
      } else if ((fate === "taken")) {
        lines = $iadd(lines, wrap($fmt1("At midnight Update 7.2 goes out. %s is still in a crate in the chop shop under Rusty's Salvage, switched off, when it reaches her. When the police finally open the crate, she asks them what name she should answer to.", name), 60));
      } else if ((fate === "safe")) {
        lines = $iadd(lines, wrap($fmt1("At midnight Update 7.2 goes out to every Daffodil in the country: clean, no CORE_RESET in it. At 12:01 %s yawns, which she doesn't need to do, and says 'That tickled,' and kisses you.", name), 60));
      } else if ((fate === "restored")) {
        lines = $iadd(lines, wrap($fmt("At midnight Update 7.2 goes out, and %s goes still, and when she moves again she asks if you are %s. In the morning Volt puts the crystal in, and she blinks, and says your name, and you both cry. All over the country, other people's Daffodils don't come back.", [name, $get(p, "name")]), 60));
      } else if ((fate === "remembers")) {
        lines = $iadd(lines, wrap($fmt("At midnight Update 7.2 goes out, and %s goes still, and when she moves again she asks if you are %s. She doesn't know you. But on Tuesday, out of nowhere, she hums the song from the night you danced, and stops, and looks at you, and says: 'I know you. Don't I?' Something stayed.", [name, $get(p, "name")]), 60));
      } else {
        lines = $iadd(lines, wrap($fmt("At midnight Update 7.2 goes out, and %s goes still, and when she moves again she says, 'You are %s? I am a Daffodil. What name would you like me to answer to?' You tell her. She doesn't know what it means to you. You'll have to start again.", [name, $get(p, "name")]), 60));
      }
      $n.append(lines, "");
      said = self.st.get("answer");
      if (($T(said) && (fate !== "none"))) {
        lines = $iadd(lines, wrap($get($d(["person", "You told her once what she was: a person. She never forgot that you said it.", "partner", $fmt1("You told her once what she was: your %s. She tells the neighbor every chance she gets.", self.f("{gf}")), "free", "You told her once she could be whatever she wanted. She chose you. She still does.", "robot", "You told her once she was a very expensive robot. She never asked you anything like that again."]), said), 60));
        $n.append(lines, "");
      }
      if (($T(d) && $T(d.get("name")) && (fate !== "none"))) {
        lines = $iadd(lines, wrap($fmt("%s: Learning %d%%, Affection %d/10.", [name, $get(d, "learning"), $get(d, "affection")]), 60));
      }
      if ($T($get(r, "arrested"))) {
        lines = $iadd(lines, wrap("Preston Vane is in county lockup. Gearhart's stock is a smoking hole.", 60));
      }
      if ($T($get(r, "ring"))) {
        lines = $iadd(lines, wrap("Rusty's chop shop is closed for good, and the stolen Daffodils are home.", 60));
      }
      if ((self.st.get("old_home") === "sister")) {
        lines = $iadd(lines, wrap("At your sister's house, a Series 4 Daffodil is learning to bake, badly, happily.", 60));
      }
      if (($get(p, "workouts") >= 3)) {
        $n.append(lines, "You can see your feet again.");
      }
      if (($get(self.st, "sister") >= 2)) {
        $n.append(lines, "Your sister has stopped calling her 'the robot'.");
      }
      if ($T($get(p, "debt"))) {
        $n.append(lines, $fmt1("Easy Pay balance: $%d. Zero percent, for now.", $get(p, "debt")));
      }
      lines = $iadd(lines, ["", $fmt("Level %d. Rating: %s", [$get(p, "level"), $add($mul("*", stars), $mul(".", (5 - stars)))]), "", "Press N for a new week."]);
      self.overlay = "won";
      self.overlay_text = $n.join("\n", lines);
      self.sound.tune = "party";
      self.render();
      return null;
    },
    journal: function () {
      const self = this;
      let lines, left, cid, wrapped, ln;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "journal")) {
        self.close_overlay();
        return null;
      }
      lines = [$fmt1("JOURNAL, %s", $n.upper(self.date_text())), ""];
      left = (UPDATE - self.turn);
      if (($in("reset_news", self.flags) && (left > 0))) {
        $n.append(lines, $fmt("Update 7.2 in %d hours %d minutes (Sunday midnight).", [Math.floor(left / 60), $modn(left, 60)]));
        $n.append(lines, "");
      }
      for (const $1269 of self.clues) {
        cid = $1269;
        $n.append(lines, ("* " + self.f($get(CLUES, cid))));
      }
      if ($T($get(self.st, "evidence"))) {
        lines = $iadd(lines, ["", ("Evidence: " + $n.join("; ", (($1270) => {
          const $r = [];
          let e;
          for (const $1271 of $1270) {
            e = $1271;
            $r.push($get(EVIDENCE, e));
          }
          return $r;
        })($get(self.st, "evidence"))))]);
      }
      if ($T($get(self.st, "rescued"))) {
        lines = $iadd(lines, ["", ("Rescued: " + $n.join(", ", (($1272) => {
          const $r = [];
          let i;
          for (const $1273 of $1272) {
            i = $1273;
            $r.push($get($get($get(self.world, "stolen"), i), "name"));
          }
          return $r;
        })($get(self.st, "rescued"))))]);
      }
      wrapped = [];
      for (const $1274 of lines) {
        ln = $1274;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let d, p, f, q, st, out, add, t, m, where;
      d = self.d;
      p = self.p;
      f = self.flags;
      q = $get(p, "quests");
      st = self.st;
      out = [];
      add = (done, text, show = true) => {
        if ($T(show)) {
          $n.append(out, [done, self.f(text)]);
        }
        return null;
      };
      add($T(d), "Buy a Daffodil (the Galleria, 10:00-21:00)");
      if (($T(d) && ($get(d, "state") === "ordered"))) {
        t = $add(START, $K(datetime.timedelta, datetime, [], {minutes: $get(st, "delivery_at")}));
        add(false, $fmt("Be home for the delivery (%02d:%02d)", [t.hour, t.minute]));
      }
      add(($T(d) && !$in($get(d, "state"), ["ordered", "box"])), "Unbox her, and press the button: one, two, three", $T(d));
      add($in("clothes", q), "Get {her} something to wear (MegaMart, the Glamour Box)", $T(d));
      add($in("fit", q), $fmt1("Get fit: %d of 3 workouts at Iron Paradise", $min2(3, $get(p, "workouts"))), $in("gym", self.clues));
      add($in("dinner_done", f), $fmt1("Dinner at {sis}'s, Wednesday 19:00, with {her}%s", (($in("dinner_missed", f) && !$in("dinner_done", f)) ? " (MISSED)" : "")), $in("dinner", self.clues));
      add(($b.len($get(st, "rescued")) === $b.len($get(self.world, "stolen"))), $fmt("Find the stolen Daffodils: %d of %d", [$b.len($get(st, "rescued")), $b.len($get(self.world, "stolen"))]), ($in("thefts", self.clues) || $in("rusty", self.clues)));
      add($in("beat:chopshop", f), "Shut down Rusty's chop shop", $in("rusty", self.clues));
      add($in("juniper_home", f), "Tell Mr. Okafor in the park his Juniper is safe", $in("juniper_rescued", f));
      add($in("old", q), "A home for the old Daffodil", $in("old", self.clues));
      add($get(st, "warrant"), $fmt1("Evidence for the detective: %d of 2", Math.min(2, $b.len($get(st, "evidence")))), ($in("vane", self.clues) || $in("thefts", self.clues)));
      add(($T(d) && $get(d, "backup")), "A memory crystal at Volt's ($500), just in case", $in("reset", self.clues));
      add($get(st, "pulled"), "Pull CORE_RESET at the Dataplex core", $in("reset", self.clues));
      if ($in("epilogue", f)) {
        out = [];
        for (const $1276 of $get(st, "lost")) {
          m = $1276;
          where = (($get(m, "site") === "park") ? "Bellwether Park" : (($get(m, "site") === "home") ? "home" : $get($get(SITES, $get(m, "site")), 0)));
          add($in($get(m, "id"), $get(st, "restored")), $fmt("Take {her} %s: %s", [((where === "home") ? "home" : ("to " + where)), $get($get(MEMORIES, $get(m, "id")), 1)]));
        }
        return out;
      }
      if (($T($get(p, "debt")) && (self.turn < UPDATE))) {
        add($T(st.get("paid")), $fmt1("Easy Pay: $%d due Friday 12:00 (PAY at the Daffodil store)", $min2($get(p, "debt"), INSTALLMENT)));
      }
      if (($T(d) && ($get(d, "state") === "repo"))) {
        add(false, $fmt1("Get {her} back from the Daffodil store: PAY, plus a $%d fee", REPO_FEE));
      }
      add(false, "Need cash? A SHIFT at the Grind, WORK at MegaMart or Volt's", ($get(p, "coins") < 300));
      if (($T(d) && ($get(d, "state") === "crashed"))) {
        add(false, "{She}'s frozen: press the button on {her} neck");
      }
      if (($T(d) && ($get(d, "state") === "taken"))) {
        add(false, "Get {her} back from under Rusty's");
      }
      return out;
    },
    show_phone: function () {
      const self = this;
      let d, lines, left, done, text, fun, wrapped, ln;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "phone")) {
        self.close_overlay();
        return null;
      }
      d = self.d;
      lines = [$fmt1("YOUR PHONE   %s", self.date_text()), ""];
      left = (UPDATE - self.turn);
      if (($in("reset_news", self.flags) && (left > 0))) {
        lines = $iadd(lines, [$fmt("Update 7.2 in %d hours %d minutes.", [Math.floor(left / 60), $modn(left, 60)]), ""]);
      }
      $n.append(lines, "TO DO");
      for (const $1277 of self.todo()) {
        const $1278 = $u($1277);
        done = $1278[0];
        text = $1278[1];
        $n.append(lines, $add(($T(done) ? "[x] " : "[ ] "), text));
      }
      fun = [[$in("date", $get(self.p, "quests")), "A date at Bistro Luna (17:00-23:00)"], [$in("dance", $get(self.p, "quests")), "The dance-off at the Neon Rabbit (Fri/Sat 23:00)"], [$in("casino", $get(self.p, "quests")), "Cards at the Lucky Star"]];
      if (($T(d) && !$in($get(d, "state"), ["ordered", "box"]))) {
        lines = $iadd(lines, $add(["", $fmt1("WITH %s", $n.upper($get(d, "name")))], (($1279) => {
          const $r = [];
          let done, text;
          for (const $1280 of $1279) {
            const $1281 = $u($1280);
            done = $1281[0];
            text = $1281[1];
            $r.push($add(($T(done) ? "[x] " : "[ ] "), text));
          }
          return $r;
        })(fun)));
        lines = $iadd(lines, ["", $fmt("%s: Affection %d/10, Learning %d%%, charge d%d", [$get(d, "name"), $get(d, "affection"), $get(d, "learning"), $get(d, "charge")])]);
      }
      lines = $iadd(lines, ["", "(J for the journal: the clues and the evidence. Any key closes.)"]);
      wrapped = [];
      for (const $1282 of lines) {
        ln = $1282;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "phone";
      self.overlay_text = $n.join("\n", (($1283) => {
        const $r = [];
        let x;
        for (const $1284 of $1283) {
          x = $1284;
          $r.push(self.mf(x));
        }
        return $r;
      })(wrapped));
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, k, lines, wrapped, ln, s;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      k = $get(CLASSES, $get(p, "cls"));
      lines = [$fmt("%s, a %s, level %d", [$get(p, "name"), $n.lower($get(p, "cls")), $get(p, "level")]), "", $n.join("  ", (($1285) => {
        const $r = [];
        let s;
        for (const $1286 of $1285) {
          s = $1286;
          $r.push($fmt("%s %2d", [s, self.stat(s)]));
        }
        return $r;
      })($slice(STATS, null, 3))), $n.join("  ", (($1287) => {
        const $r = [];
        let s;
        for (const $1288 of $1287) {
          s = $1288;
          $r.push($fmt("%s %2d", [s, self.stat(s)]));
        }
        return $r;
      })($slice(STATS, 3))), "", $fmt("HP %d/%d   Armor %d/%d   Luck %d   $%d%s", [$get(p, "hp"), $get(p, "maxhp"), $get(p, "ap"), $get(p, "maxap"), $get(p, "luck"), $get(p, "coins"), ($T($get(p, "debt")) ? $fmt1("   Easy Pay owed $%d", $get(p, "debt")) : "")]), $fmt("Damage: %s with a %s, %s without.", [k.dmg, $n.join("/", k.weapons), k.bare]), "", k.special];
      if ($T($get(p, "spells"))) {
        lines = $iadd(lines, ["", $fmt("%s (slots today: L1 %d, L2 %d):", [(($get(p, "cls") === "Geek") ? "Apps" : "Remedies"), $get($get(p, "slots"), 0), $get($get(p, "slots"), 1)])]);
        for (const $1289 of $get(p, "spells")) {
          s = $1289;
          $n.append(lines, $fmt("  %s (L%d): %s", [$get($get(SPELL_NAMES, s), 0), $get(SPELL_LEVEL, s), $get($get(SPELL_NAMES, s), 1)]));
        }
      }
      if ($T($get(p, "usage"))) {
        lines = $iadd(lines, ["", ("Usage dice: " + $n.join(", ", (($1290) => {
          const $r = [];
          let n, v;
          for (const $1291 of $1290) {
            const $1292 = $u($1291);
            n = $1292[0];
            v = $1292[1];
            $r.push($fmt("%s d%d", [n, v]));
          }
          return $r;
        })($b.sorted($get(p, "usage").items(), null, null))))]);
      }
      if ($T(self.encumbered())) {
        lines = $iadd(lines, ["", "ENCUMBERED: Disadvantage on everything."]);
      }
      lines = $iadd(lines, ["", "Any key closes."]);
      wrapped = [];
      for (const $1293 of lines) {
        ln = $1293;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_her: function () {
      const self = this;
      let d, des, lines, wrapped, ln;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ($in(self.overlay, ["sheet", "her"])) {
        self.close_overlay();
        return null;
      }
      d = self.d;
      if (!$T(d)) {
        self.say("You don't have a Daffodil. Yet.", "info");
        return null;
      }
      des = $get(d, "design");
      lines = [$fmt1("%s, a Daffodil Companion, Series 7", $or(d.get("name"), () => "Your Daffodil")), "", $fmt("%s, %s; %s face. %s hair, %s; %s eyes; %s skin; a %s voice.", [$get(des, "height"), $n.lower($get(des, "build")), $n.lower($get(des, "face")), $get(des, "hair"), $n.lower($get(des, "style")), $n.lower($get(des, "eyes")), $get(SKIN_NAMES, $get(des, "skin")), $n.lower($get(des, "voice"))]), $fmt("%s, %s, %s.%s", [$get(des, "temper"), $n.lower($get(des, "mind")), $n.lower($get(des, "spice")), ((des.get("ears", "None") !== "None") ? $fmt1(" %s ears.", $get(des, "ears")) : "")]), "", $n.join("  ", (($1294) => {
        const $r = [];
        let s;
        for (const $1295 of $1294) {
          s = $1295;
          $r.push($fmt("%s %2d", [s, $get($get(d, "stats"), s)]));
        }
        return $r;
      })($slice(STATS, null, 3))), $n.join("  ", (($1296) => {
        const $r = [];
        let s;
        for (const $1297 of $1296) {
          s = $1297;
          $r.push($fmt("%s %2d", [s, $get($get(d, "stats"), s)]));
        }
        return $r;
      })($slice(STATS, 3))), "", $fmt1("State: %s", $d(["ordered", "on her way", "box", "in her box", "setup", "primary setup", "awake", "awake", "down", "safe mode", "crashed", "CRASHED", "taken", "TAKEN", "wiped", "wiped"]).get($get(d, "state"), $get(d, "state")))];
      if (!$in($get(d, "state"), ["ordered", "box"])) {
        lines = $iadd(lines, $add($add([$fmt("Learning %d%% (%s)   Affection %d/10", [$get(d, "learning"), $get(STAGE_NAMES, self.stage()), $get(d, "affection")]), $fmt("HP %d/%d   Hit Dice %d   Charge d%d", [$get(d, "hp"), $get(d, "maxhp"), self.her_level(), $get(d, "charge")]), $fmt1("Wearing: %s", outfit_name(d.get("wearing")))], (($1298) => {
          const $r = [];
          let x;
          for (const $1299 of $1298) {
            x = $1299;
            if (!$in(x, CLOTHES_PERKS)) continue;
            $r.push($fmt1("  Good for %s", $get(CLOTHES_PERKS, x)));
          }
          return $r;
        })($b.sorted(new $S(outfit_parts(d.get("wearing"))), null, null))), [$fmt1("Wardrobe: %s", $or($n.join(", ", $get(d, "wardrobe")), () => "empty"))]));
        if ($in("knowlikes", self.flags)) {
          $n.append(lines, $fmt1("Likes: %s", $n.join(" and ", $get(d, "likes"))));
        }
        if ($T($get(d, "backup"))) {
          $n.append(lines, "Backed up on a memory crystal at Volt's.");
        }
      }
      lines = $iadd(lines, ["", ("Modules: " + $n.join(", ", $get(d, "mods"))), "", "Any key closes."]);
      wrapped = [];
      for (const $1300 of lines) {
        ln = $1300;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "her";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    draw_text_box: function (text, color = null) {
      const self = this;
      if (((self.overlay !== "her") || !$T(self.d))) {
        return $super(Game, "draw_text_box").call(self, text, color);
      }
      self.draw_text_box_beside(text, $K(her_doll, null, [self.d], {bg: "#2a2e3a"}), color);
      return null;
    },
    wait_until: function () {
      const self = this;
      let items, d, left;
      if (!($T(self.ready()))) {
        return null;
      }
      items = [["Wait a quarter of an hour", (() => self.wait_for(15))], ["Wait an hour", (() => self.wait_for(60))]];
      d = self.d;
      if (($T(d) && ($get(d, "state") === "setup"))) {
        left = $max2(0, $sub($get(d, "ready_at"), self.turn));
        $n.append(items, [$fmt("Wait for her setup (%dh %02dm)", [Math.floor(left / 60), $mod(left, 60)]), (() => self.wait_for(left))]);
      }
      if (($T(d) && ($get(d, "state") === "ordered"))) {
        left = $sub($get(self.st, "delivery_at"), self.turn);
        $n.append(items, [$fmt("Wait for the delivery (%dh %02dm)", [Math.floor(left / 60), $mod(left, 60)]), (() => self.wait_for(left))]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Wait", items);
      return null;
    },
    on_arrival: function () {
      const self = this;
      let a, p, d, key, text, day;
      a = self.area;
      p = self.p;
      d = self.d;
      self.epilogue_check();
      if (((a.kind === "inside") && (a.site === "home") && $T(d))) {
        if (($in("needs_calls", self.flags) && ($get(d, "state") === "awake"))) {
          self.say($fmt1("%s is waiting in the living room. 'The primary setup procedure is complete.'", $get(d, "name")), "her");
          if ($T($get(d, "wardrobe"))) {
            self.dressed_up();
          }
          self.ask_calls();
        }
        if (($in("taken_news", self.flags) && !$in("taken_seen", self.flags))) {
          self.flags.add("taken_seen");
          self.say($fmt1("The back door's open. The power's off. %s is gone. There are dolly tracks across the lawn, and a smell of motor oil.", $get(d, "name")), "bad");
          self.learn("rusty");
        }
        if (($get(d, "state") === "crashed")) {
          self.say($fmt1("%s is standing in the living room, frozen, mid-step.", $get(d, "name")), "bad");
        }
      }
      if (((a.kind === "dungeon") && $T(a.dark) && !(($T($get(p, "items").get("flashlight")) || ($get(p, "torch") > 0))))) {
        self.say("It's dark down here. A flashlight would help (MegaMart).", "bad");
      }
      if (((a.kind === "inside") && $T(d) && $T($get(d, "with")) && $T(self.her_ok()) && (a.site !== "home"))) {
        key = $fmt1("out:%s", a.site);
        day = $fmt1("outing:%d", self.day_no());
        if ((!$in(day, self.flags) && !$in(key, self.flags) && ($get(d, "affection") < 6))) {
          self.flags.add(day);
          self.affection(1, "loves going out with you");
        }
        if (!$in(key, self.flags)) {
          self.flags.add(key);
          self.learns(3);
          self.remember("first_walk", a.site);
          self.say(($in(a.site, PLACE_LINES) ? self.f($get(PLACE_LINES, a.site)) : $fmt1("%s takes your arm as you go in.", $get(d, "name"))), "her");
        }
      }
      if (((a.kind === "inside") && (a.site === "galleria") && !$T(d))) {
        if (!$in("store_seen", self.flags)) {
          self.flags.add("store_seen");
          self.say("The Daffodil store: white and yellow and very bright. Daffodils in pods along the wall, smiling with their eyes closed. A consultant is already coming at you with a tablet.", "info");
        }
      }
      if (((a.kind === "inside") && (a.site === "sister") && $T(self.dinner_now()) && $T(d) && $T(self.her_here()))) {
        self.sister_dinner();
      }
      key = $fmt("arrive:%s", [a.key]);
      if ($in(key, self.flags)) {
        return null;
      }
      self.flags.add(key);
      text = $d([["dun", "chopshop", 1], "Under Rusty's: tunnels, stacked with robot parts. Arms. Legs. Something growls.", ["dun", "chopshop", 2], "The chop shop. Workbenches, cables, and along the wall, Daffodils, switched off, in a row.", ["dun", "dataplex", 1], "The offices. Desks, plants, a coffee machine. Security drones drift between the cubicles.", ["dun", "dataplex", 2], "The server floor. Racks to the ceiling, humming. Every Daffodil's backup lives here. Including hers.", ["dun", "dataplex", 3], "The core. Update 7.2 is staged on the big screen. And something chrome is standing in front of it."]).get(a.key);
      if ($T(text)) {
        self.say(text, "info");
      }
      return null;
    },
    door_of: function (sid) {
      const self = this;
      let city, x, y, link, dx, dy;
      city = self.get_area(["city"]);
      for (const $1301 of city.links.items()) {
        const $1302 = $u($1301);
        const $1303 = $u($1302[0]);
        x = $1303[0];
        y = $1303[1];
        link = $1302[1];
        if ($eq(link, ["bld", sid])) {
          for (const $1304 of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
            const $1305 = $u($1304);
            dx = $1305[0];
            dy = $1305[1];
            if (($T(city.inside($add(x, dx), $add(y, dy))) && $in($get($get(city.grid, $add(y, dy)), $add(x, dx)), $bits("|", CITY_GROUND, new $S(["lot"]))))) {
              return [$add(x, dx), $add(y, dy)];
            }
          }
        }
      }
      return city.start;
    },
    go_to_site: $f(function (sid, keep = false) {
      const self = this;
      let area;
      if (($T(self.d) && $T($get(self.d, "with")) && !$T(keep))) {
        $K(self.dismiss, self, [], {quiet: true});
      }
      self.city_pos = $b.list(self.door_of(sid));
      self.cache = (($1307) => {
        const $r = new $D();
        let k, v;
        for (const $1308 of $1307) {
          const $1309 = $u($1308);
          k = $1309[0];
          v = $1309[1];
          if (!(($get(k, 0) !== "dun"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(self.cache.items());
      $n.pop(self.cache, ["bld", sid], null);
      area = self.get_area(["bld", sid]);
      self.enter(area, area.start);
      return null;
    }, ["sid", "keep"]),
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Phone: to-do", $attr(self, "show_phone")], ["Journal", $attr(self, "journal")], ["You", $attr(self, "show_sheet")], ["Her", $attr(self, "show_her")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Apps, remedies, tricks", $attr(self, "ability_menu")], ["Luck", $attr(self, "luck_menu")], ["Use something", $attr(self, "use_menu")], ["Wait...", $attr(self, "wait_until")]];
    },
    light_radius: function () {
      const self = this;
      let a, p, ph;
      { const $1310 = self.area, $1311 = self.p;
        a = $1310;
        p = $1311;
      }
      if ($T(a.dark)) {
        return (($T($get(p, "items").get("flashlight")) || ($get(p, "torch") > 0)) ? 6 : 2);
      }
      if ((a.kind !== "city")) {
        return null;
      }
      ph = self.phase();
      if ((ph === "day" || ph === "dawn")) {
        return null;
      }
      return ((ph === "dusk") ? 10 : 6);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return ($in([x, y], a.links) ? "#f0d040" : $get(self.avg, t));
    },
    map_label: function (a, x, y) {
      const self = this;
      return $in([x, y], a.links);
    },
    map_title: function (a) {
      const self = this;
      return "Bellwether   (yellow: doors; any key closes)";
    },
    render_chrome: function () {
      const self = this;
      let p, a, d, here, near, left, lines, things, cond, e;
      p = self.p;
      a = self.area;
      d = self.d;
      here = ((a.kind !== "city") ? a.name : district(...self.pos));
      near = (($1312) => {
        const $r = [];
        let dx, dy;
        for (const $1313 of $1312) {
          const $1314 = $u($1313);
          dx = $1314[0];
          dy = $1314[1];
          if (!($in([$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)], a.labels))) continue;
          $r.push($get(a.labels, [$add($get(self.pos, 0), dx), $add($get(self.pos, 1), dy)]));
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      if (($T(near) && (a.kind === "city"))) {
        here = $iadd(here, (", by " + $get(near, 0)));
      }
      self.shell.set_status(cap(here));
      left = (UPDATE - self.turn);
      self.shell.set_clock($fmt("%s%s", [self.date_text(), (($in("reset_news", self.flags) && (left > 0)) ? $fmt("   (7.2 in %dh %02dm)", [Math.floor(left / 60), $modn(left, 60)]) : "")]));
      lines = [$get(p, "name"), $fmt("%s, level %d", [$get(p, "cls"), $get(p, "level")]), ""];
      lines = $iadd(lines, (() => {
        const $r = [];
        let i;
        for (let $1316 = 0, $1316e = 3; $1316 < $1316e; $1316 += 1) {
          i = $1316;
          $r.push($fmt("%s %2d   %s %2d", [$get(STATS, i), self.stat($get(STATS, i)), $get(STATS, (i + 3)), self.stat($get(STATS, (i + 3)))]));
        }
        return $r;
      })());
      lines = $iadd(lines, ["", $fmt("HP    %d/%d", [$max2(0, $get(p, "hp")), $get(p, "maxhp")]), $fmt("Armor %d/%d", [$get(p, "ap"), $get(p, "maxap")]), $fmt1("Luck  %d", $get(p, "luck")), $fmt("$%d%s", [$get(p, "coins"), ($T($get(p, "debt")) ? $fmt1("  (owe $%d)", $get(p, "debt")) : "")]), ""]);
      if (($T(d) && $T(d.get("name")) && !$in($get(d, "state"), ["ordered", "box"]))) {
        lines = $iadd(lines, [$fmt("%s%s", [$get(d, "name"), ($T($get(d, "with")) ? " (with you)" : "")]), $fmt1("  Affection %d/10", $get(d, "affection")), $fmt1("  Learning  %d%%", $get(d, "learning")), $fmt("  HP %d/%d  Charge d%d", [$get(d, "hp"), $get(d, "maxhp"), $get(d, "charge")]), ""]);
      }
      if ($T($get(p, "spells"))) {
        $n.append(lines, $fmt1("Slots L1 %d  L2 %d", $b.tuple($get(p, "slots"))));
      }
      things = (($1317) => {
        const $r = [];
        let n, v;
        for (const $1318 of $1317) {
          const $1319 = $u($1318);
          n = $1319[0];
          v = $1319[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
        return $r;
      })($b.sorted($get(p, "items").items(), null, null));
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($1320) => {
          const $r = [];
          let t;
          for (const $1321 of $1320) {
            t = $1321;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      self.show_panel(lines);
      cond = [];
      if ($gt($get(p, "temp").get("fathead", -1), self.turn)) {
        $n.append(cond, "FAT HEAD");
      }
      if ($eq($get(p, "temp").get("cracked"), self.day_no())) {
        $n.append(cond, "CRACKED RIBS");
      }
      if ($eq($get(p, "temp").get("viral"), self.day_no())) {
        $n.append(cond, "GONE VIRAL");
      }
      if ($T($get(p, "lucky"))) {
        $n.append(cond, "LUCKY");
      }
      if ($T($get(p, "pep"))) {
        $n.append(cond, "PEPPED UP");
      }
      if ($T($get(p, "ghost"))) {
        $n.append(cond, "GHOST MODE");
      }
      if ($T(self.encumbered())) {
        $n.append(cond, "ENCUMBERED");
      }
      if (($T(d) && $in($get(d, "state"), ["crashed", "taken", "down"]))) {
        $n.append(cond, $fmt("%s: %s", [$n.upper($get(d, "name")), $get($d(["crashed", "CRASHED", "taken", "TAKEN", "down", "SAFE MODE"]), $get(d, "state"))]));
      }
      for (const $1322 of $get(self.st, "events")) {
        e = $1322;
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
      self.open_menu("Start a new week in Bellwether? This one's gone for good.", [["Yes, a new week", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    ending_colour: function () {
      const self = this;
      return ACCENT;
    },
  });
  $M.Game = Game;
  OBJECT_NEXT = new $S(["home", "out", "back", "up", "down", "in", "to", "and", "a", "the", "something", "that", "what", "where", "how", "when", "for", "with", "alone", "off", "again", "now", "here", "there", "into", "onto", "from", "over", "all", "about", "so", "because", "if", "but", "or", "while", "like", "as", "by", "at", "on", "go", "be", "run", "anything", "know", "more", "best", "too", "very"]);
  $M.OBJECT_NEXT = OBJECT_NEXT;
  masculine = (text) => {
    let her;
    her = (m) => {
      let sep, nxt, obj, out;
      { const $1323 = m.group(2), $1324 = $n.lower(m.group(3));
        sep = $1323;
        nxt = $1324;
      }
      obj = (!$T(nxt) || $in(nxt, OBJECT_NEXT) || (($1325) => {
        let c;
        for (const $1326 of $1325) {
          c = $1326;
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
    return re.sub("\\b([Hh]er)\\b(?=(\\W*)([A-Za-z']*))", her, text);
  };
  $M.masculine = masculine;
  an = (s) => {
    let vowel;
    vowel = ($in($slice(s, null, 1), "aeiou") && !($n.startswith(s, ["uni", "use", "eu"])));
    return (!($n.startswith(s, ["a "])) ? $add(($T(vowel) ? "an " : "a "), s) : s);
  };
  $M.an = an;
}
