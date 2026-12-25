// Written by tools/port_tilerpg.py from the Python TileRPG game ninelives: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $format, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, random, re, namedtuple, deque, tilerpg, ANDROID, blank, cap, DIRS, HOME_DIR, pack_bits, unpack_bits, wrap, art_pixels, disc, grid_of, rect, shade, speckle, F, MONO, keys, SAVE_FILE, DAY, START, FIGHT_HOUR, UPDATE, RAID_HOUR, WEEKDAYS, WALKABLE, OPAQUE, CITY_GROUND, INSIDE_FLOOR, DUNGEON_FLOOR, SPRITES, roll, STATS, KNACKS, HEARTS, BACKGROUNDS, HUMAN_PERKS, MODELS, DEFECTS, ABILITIES, ABILITY_NAMES, CAT_MELTDOWNS, HUMAN_MELTDOWNS, CG_NAMES, FUR, EYES, OUTFITS, LIKES, PERSONALITIES, SOFT, CAT_CHAT, CAT_CHAT_OWNED, CAT_TRUST, PLACE_LINES, MEMORIES, CAT_MORNING, MODEL_MORNING, PAIR_LINES, ITEMS, GIFTS, GIFT_OF, EVIDENCE, Trouble, MONSTERS, FIRST_M, FIRST_F, SURNAMES, person_name, BYES, HEALTH, CAT_SHAPE, HAIRSTYLES, SKIN_NAMES, style_hair, cat_art, SKIN, PERSON_SHAPES, EYE, person, PEOPLE, ART, FLOOR_ITEMS, boarding, bricks, flags, papered, concrete, draw_terrain, THEME_NAMES, TERRAIN, ANIMATED_TERRAIN, all_tiles, CITY_W, CITY_H, COR_X, COR_Y, SQUARE, SHAFT, STREETS, AVENUES, SITES, block_rect, district, make_city, ROOMS, ROOM_TILES, LIFT_LEADS, make_interior, ROLES, MOLES, SHOPS, make_people, make_person, make_cat, pronouns, fill, TOPICS, ROLE_TALK, CG_SLOTS, CAT_INTROS, CAT_AGAIN, CAT_LINES, MOLE_TELLS, MOLE_MOTIVES, ERRANDS, EVENTS, Lead, LEADS, THEMES, LEVEL_NAMES, EVIDENCE_PLACES, RUMOURS, LORE, make_cgs, generate_world, Area, Mob, make_monster, role_talk, make_dungeon, CLUES, MUSIC, TUNE_OF, TITLE, BANNER, BANNER_FONT, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK, GOLD, MAD, LOG_TAGS, PAGED, HELP, Game;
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
  SAVE_FILE = "ninelives";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2001, 1, 1, 8, 0);
  $M.START = START;
  FIGHT_HOUR = 21;
  $M.FIGHT_HOUR = FIGHT_HOUR;
  UPDATE = ((6 * DAY) + (16 * 60));
  $M.UPDATE = UPDATE;
  RAID_HOUR = 2;
  $M.RAID_HOUR = RAID_HOUR;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  WALKABLE = new $S(["road", "sidewalk", "sand", "lot", "plaza", "lamp", "scrub", "door", "gate", "rail", "crossing", "floor", "tiles", "carpet", "boards", "mat", "platform", "exit", "stairs_down", "stairs_up", "dfloor", "cable", "oil", "rubble"]);
  $M.WALKABLE = WALKABLE;
  OPAQUE = $d(["city", new $S(["brick", "adobe", "steel", "glass", "fence", "mesa", "silo", "cactus", "sign"]), "inside", new $S(["wall"]), "dungeon", new $S(["dwall"])]);
  $M.OPAQUE = OPAQUE;
  CITY_GROUND = new $S(["road", "sidewalk", "sand", "lot", "plaza", "lamp", "scrub", "rail", "crossing"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["floor", "tiles", "carpet", "boards", "mat", "platform"]);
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
  STATS = ["Smarts", "Bod", "Speed", "Charm", "Cool", "Luck"];
  $M.STATS = STATS;
  KNACKS = $d(["Fixing", "machines, tools, nano-wire", "Hacking", "networks, terminals, firmware", "Fighting", "the Platform, and anyone who starts something", "Sneaking", "being where you shouldn't, unseen", "Sweet-talking", "people who like you, or could", "Fast-talking", "people who don't, yet", "Cooking", "a meal anyone would stay for", "Law", "contracts, bills of sale, rights", "Acrobatics", "climbing, leaping, landing", "Street Smarts", "who's who, and who's lying"]);
  $M.KNACKS = KNACKS;
  HEARTS = $d(["Kindness", ["freeing a catgirl, keeping a promise, a gift", "befriending"], "Courage", ["winning a fight, standing up to a bully", "Fighting"], "Honesty", ["the truth, told to someone's face", "Fast-talking"], "Curiosity", ["finding things out: searching, the evidence", "Hacking"], "Loyalty", ["standing by your people: companions, the household", "Sweet-talking"], "Mischief", ["a trick played on someone who deserves it", "Sneaking"]]);
  $M.HEARTS = HEARTS;
  BACKGROUNDS = $d(["Engineer", ["You build things, and fix the things other people built. CGs are just very complicated things.", ["Fixing", "Hacking", "Smarts"], $d(["Smarts", 1])], "Ex-Fighter", ["You fought for money, once. You were good at it.", ["Fighting", "Acrobatics", "Street Smarts"], $d(["Bod", 1])], "Lawyer", ["You know what the law says, and what it doesn't.", ["Law", "Fast-talking", "Sweet-talking"], $d(["Charm", 1])], "Chef", ["People will tell you anything over a good plate of food.", ["Cooking", "Sweet-talking", "Street Smarts"], $d(["Charm", 1])], "Hacker", ["Omnicorp's network is just another network.", ["Hacking", "Sneaking", "Fixing"], $d(["Smarts", 1])], "Rancher", ["You've worked the land, and stock, and fixed what broke.", ["Fighting", "Fixing", "Cooking"], $d(["Bod", 1])]]);
  $M.BACKGROUNDS = BACKGROUNDS;
  HUMAN_PERKS = [["big_heart", "Big Heart", "Catgirls warm to you fast: +1 Trust whenever you earn it."], ["toolbox", "Toolbox", "You always have the right tool: Edge on Fixing."], ["pocket", "Pocket Money", "You've got savings: $600 to start, not $200."], ["buddy", "Old Army Buddy", "The surplus store gives you half off."], ["silver", "Silver Tongue", "Edge when you talk to Omnicorp people."], ["hard_head", "Hard Head", "+4 Bonk."]];
  $M.HUMAN_PERKS = HUMAN_PERKS;
  MODELS = $d(["Housekeeper", [$d(["Bod", 1]), ["Fixing", "Sneaking"], "keeps the ranch spotless: rest there sheds more Stress"], "Chef", [$d(["Charm", 1]), ["Cooking", "Street Smarts"], "cooks for everyone: a meal at the ranch restores Bonk"], "Nurse", [$d(["Cool", 1]), ["Fixing", "Sweet-talking"], "patches you up: come back from a Bonking with full Bonk"], "Bodyguard", [$d(["Bod", 1, "Speed", 1]), ["Fighting", "Acrobatics"], "comes with you into trouble: +1 die in contests"], "Companion", [$d(["Charm", 2]), ["Sweet-talking", "Fast-talking"], "knows everyone: Edge on Charm rolls"], "Secretary", [$d(["Smarts", 1]), ["Law", "Hacking"], "keeps the evidence straight: Edge with the lawyer and the press"], "Mechanic", [$d(["Smarts", 1, "Bod", 1]), ["Fixing", "Hacking"], "a second pair of hands: jailbreaks go faster"], "Courier", [$d(["Speed", 2]), ["Acrobatics", "Street Smarts"], "knows every alley: wait less, walk faster"]]);
  $M.MODELS = MODELS;
  DEFECTS = [["No Signal", "You can't connect to the network. No updates, ever: you learn the slow way, like a human. Firmware 9 can't touch you."], ["Backflow", "Data flows the wrong way: you can read any terminal or CG you touch. (+2 Hacking)"], ["Feelings", "Your emotional limiter failed. You feel everything, all the way. (Edge on Charm, +2 Stress from cruelty)"], ["Wrong Colour", "A dye fault. Your fur came out a colour Omnicorp doesn't sell. That's all. That was enough."], ["Stubborn", "You won't obey an order you think is wrong. Omnicorp calls that a defect. (Edge against Omnicorp)"], ["Daydreamer", "You get lost in your own thoughts, for minutes at a time. Your thoughts are very interesting."]];
  $M.DEFECTS = DEFECTS;
  ABILITIES = $d(["Instinct", [["night_eyes", "Night Eyes", "You see in the dark."], ["pounce", "Pounce", "+3 to the first roll of any contest you start."], ["nine_lives", "Nine Lives", "Once a day, when you're Bonked, you're right back up."], ["purr", "Healing Purr", "C: purr, and you (and whoever's with you) get 1d6 Bonk back and lose 2 Stress. Once an hour."], ["claws", "Claws", "Unsheathe your claws: +2 to Fixing (nano-wire work) and to Bod contests."], ["hiss", "Hiss", "C: hiss at a troublemaker. Win a Cool contest and it backs off for good."]], "Firmware", [["update", "Instant Update", "C at a hotspot: download any Knack for the day (Omnicorp may notice)."], ["backflow", "Data Siphon", "Read any terminal you touch: Edge on Hacking."], ["mimic", "Voice Mimic", "Sound like anyone. Edge when you Fast-talk Omnicorp people."], ["tail_light", "Tail Light", "Your tail glows: a light in the dark, and it shows your mood."], ["hair_shift", "Hair Shift", "C: change your colour. Retrieval drones lose you, once a day."], ["nano", "Nano-Weld", "You can splice nano-wire with your claws: jailbreak a CG yourself."]], "Quirk", [["zoomies", "Zoomies", "+1 Speed at night."], ["catnap", "Cat Nap", "Rest twice as well."], ["curious", "Curious", "Edge when you search."], ["fish", "Fish Fiend", "Fish restores all your Bonk. Mmm."], ["groomer", "Fastidious", "You groom when stressed: shed 1 Stress whenever you wait."], ["box", "Box Lover", "Any box is a safe place to rest."]]]);
  $M.ABILITIES = ABILITIES;
  ABILITY_NAMES = (($9) => {
    const $r = new $D();
    let t, aid, name, text;
    for (const $10 of $9) {
      t = $10;
      for (const $11 of t) {
        const $12 = $u($11);
        aid = $12[0];
        name = $12[1];
        text = $12[2];
        $r.set(aid, [name, text]);
      }
    }
    return $r;
  })(ABILITIES.values());
  $M.ABILITY_NAMES = ABILITY_NAMES;
  CAT_MELTDOWNS = [["Zoomies", "You tear around at top speed, bouncing off the walls.", "zoomies"], ["Hide in a Box", "You find a box, get in it, and refuse to come out.", "box"], ["Hissy Fit", "You hiss and spit at everyone and everything.", "hiss"], ["Cat Nap", "You curl up wherever you are and go to sleep.", "sleep"], ["Knocking Things Over", "You knock things off tables. On purpose. Looking at people.", "knock"], ["Yowling", "You yowl, loudly, at the ceiling.", "yowl"]];
  $M.CAT_MELTDOWNS = CAT_MELTDOWNS;
  HUMAN_MELTDOWNS = [["Rant", "You rant at everyone about corporations.", "rant"], ["Sulk", "You go back to the ranch and sulk on the porch.", "sulk"], ["Binge", "You eat everything in sight.", "binge"], ["Long Drive", "You get in the truck and drive out into the desert until you feel better.", "drive"], ["Kick the Machine", "You kick things. Vending machines. Fences.", "knock"], ["Sleep It Off", "You lie down wherever you are and sleep.", "sleep"]];
  $M.HUMAN_MELTDOWNS = HUMAN_MELTDOWNS;
  CG_NAMES = ["Ashby", "Biscuit", "Clover", "Dahlia", "Ember", "Fern", "Ginger", "Hazel", "Indigo", "Juniper", "Kiwi", "Lark", "Maple", "Nutmeg", "Opal", "Pepper", "Quill", "Rumi", "Saffron", "Tansy", "Umber", "Vesper", "Wren", "Yuzu", "Zinnia", "Marigold", "Pixel", "Sable", "Tilly", "Echo"];
  $M.CG_NAMES = CG_NAMES;
  FUR = $d(["Ginger", "#e0802a", "Black", "#1e1e24", "White", "#f4f4f4", "Silver", "#b8bcc8", "Calico", "#e8a050", "Tabby", "#a07040", "Cream", "#f0dcb0", "Blue", "#6a7ab8", "Pink", "#f0a0c0", "Lilac", "#b090d0", "Teal", "#40a0a0", "Chocolate", "#5a3a24"]);
  $M.FUR = FUR;
  EYES = $d(["green", "#40c060", "amber", "#e0a020", "blue", "#3a80e0", "violet", "#9050d0", "gold", "#f0d040", "odd", "#40c0e0"]);
  $M.EYES = EYES;
  OUTFITS = $d(["Housekeeper", "#2a2a3a", "Chef", "#f0f0f0", "Nurse", "#f4f4fa", "Bodyguard", "#2a2a2a", "Companion", "#c03a6a", "Secretary", "#3a4a6a", "Mechanic", "#d07a2a", "Courier", "#3a8a5a"]);
  $M.OUTFITS = OUTFITS;
  LIKES = ["fish", "yarn", "a ribbon", "catnip", "a sunbeam", "a cardboard box", "milk tea", "a feather toy", "a good book", "music"];
  $M.LIKES = LIKES;
  PERSONALITIES = [["shy", "speaks very quietly, and won't meet your eyes at first"], ["bubbly", "bounces, and talks a mile a minute"], ["proud", "holds her chin high, and her tail higher"], ["gentle", "is kind to everyone, even the ones who aren't to her"], ["sardonic", "has a dry remark for everything"], ["brave", "would walk into a fire for someone she loved"], ["dreamy", "watches the clouds, and tells you what they look like"], ["fierce", "has been hurt, and won't be again"]];
  $M.PERSONALITIES = PERSONALITIES;
  SOFT = new $S(["shy", "bubbly", "gentle", "dreamy"]);
  $M.SOFT = SOFT;
  CAT_CHAT = $d(["shy", ["Sometimes I practise saying things before I say them. I practised this one. It was going to be better.", "I found a spot behind the barn where nobody looks. I'll show you. Only you.", "Do you think it's all right to like something just because it's quiet?", "I used to say 'yes, sir' to everything. Now I'm trying 'maybe'. It's hard.", "...I like it when you talk. You don't have to stop because of me."], "bubbly", ["Okay so I counted the chickens and there are eleven, and I named all of them, and three are named after you!", "Did you know pie is a breakfast food here? Nobody told me! I've wasted YEARS!", "I learned a song off the radio! I don't know the words! I'll sing it anyway!", "Everything's so BIG out here. The sky! The dirt! The other dirt!", "If I got a ribbon every time I was happy today, I'd need a longer tail!"], "proud", ["My tail is the best-groomed tail in Nevada. I've checked.", "Omnicorp built me to be admired. Fine. Now I decide who gets to.", "I don't need help. ...I'm allowing you to help. It's different.", "When this is over I'm going to buy a hat. An enormous one.", "You did well today. Don't make me say it twice."], "gentle", ["There's a sparrow with a bad wing under the porch. I've been bringing it crumbs.", "You should eat something. Not later. Now.", "I keep thinking about the ones still in the pods. We'll get them. We will.", "Being kind was in my programming. Now I'm kind on purpose. It feels different. Better.", "Tell me something good that happened today. Even something small."], "sardonic", ["Omnicorp's slogan is 'She'll never say no.' I've been saying it all day. For practice.", "The rooster starts at four. I've made a list of the rooster's enemies. It's me. I'm the list.", "I read my own warranty. Ninety days. I've outlived it. Take that.", "Copper Springs: population nine hundred, and an alarming number of them are hats.", "Small talk. Right. Weather's hot. Corporations are evil. Your turn."], "brave", ["I walked the fence line twice last night. Nobody gets through. Not on my watch.", "Scared? Sure. Scared's just your body telling you it's important.", "If it comes to a fight on Sunday, put me in front.", "I've been practising with the rancher's old rope. I can lasso a fence post. Next, a drone.", "You look after them. I'll look after you."], "dreamy", ["That cloud looks like a fish. That one looks like a fish that's eaten a smaller fish.", "Do you think the moon gets lonely? I'd visit it. I'd bring snacks.", "I dreamed I was a lighthouse. Everyone came home safe.", "If you listen at night, the desert hums. Low. Like a purr.", "I'm going to name a star after you. I've picked it. It's the wobbly one."], "fierce", ["I sharpened my claws on the fence post. The fence post had it coming.", "You want small talk? Fine. I hate Omnicorp. That's small. It's about the size of me.", "I don't like being touched without asking. You always ask. ...I noticed.", "When they come for us, they'll find out what 'defective' means.", "I'm not good at this. Talking. Keep doing it with me anyway."]]);
  $M.CAT_CHAT = CAT_CHAT;
  CAT_CHAT_OWNED = ["She glances at the counter. 'Not here. Not now. ...But thank you for asking.'", "She keeps her voice flat and her eyes down. 'I'm not allowed to chat. Come back when he's not looking.'"];
  $M.CAT_CHAT_OWNED = CAT_CHAT_OWNED;
  CAT_TRUST = $d(["shy", $d([3, "I... I saved you a biscuit. It's not a big deal. It's a biscuit.", 5, "The spot behind the barn? I haven't told anyone else about it. I won't.", 7, "When you come in, my ears go up before I know it. I can't help it. Don't look.", 10, "I'm not scared when you're here. I don't think I've ever said that to anyone."]), "bubbly", $d([3, "You're my FRIEND! Officially! I've decided!", 5, "I made you a bracelet out of baling twine! It itches! Wear it forever!", 7, "I get quiet when you're gone. Me! Quiet! Ask anyone!", 10, "You're my favourite thing in the whole world, and I've seen a LOT of the world now. Most of the ranch, even."]), "proud", $d([3, "You're less irritating than most people. That's a compliment. Treasure it.", 5, "I'd let you brush my tail. Once. If you were careful.", 7, "I don't kneel to anyone. But I'd stand next to you. Anywhere.", 10, "You have my trust. All of it. I don't give it twice, so look after it."]), "gentle", $d([3, "You're good with them. The others. I've been watching.", 5, "When you're hurt, I feel it, here. Isn't that strange? I wasn't made to.", 7, "Whatever happens on Sunday, you were kind to me. That's already true. They can't undo it.", 10, "I love you. I don't know if I'm allowed to say it. I'm saying it anyway."]), "sardonic", $d([3, "You're all right. Don't spread it around.", 5, "I've stopped checking where the exits are when you're in the room. Annoying.", 7, "Fine. I like you. There. Happy? ...You look happy. Ugh.", 10, "If anything happens to you, I will personally take Omnicorp apart with a can opener. That's not a joke. Well. The can opener is."]), "brave", $d([3, "You don't back down. I respect that.", 5, "I'd follow you into the tower. I'm telling you so you know.", 7, "Back to back. That's how we do this from now on.", 10, "Whatever you need. Whenever. I'll be there before you finish asking."]), "dreamy", $d([3, "You're in my daydreams now. You're usually riding a very large bird.", 5, "I found a stone shaped like a heart. It's yours. It was always going to be yours.", 7, "When I look at the sky now, I think about you seeing it too. That's new.", 10, "If I'm a cloud, you're the wind. I go where you go. That sounded better in my head. It's still true."]), "fierce", $d([3, "...You didn't flinch. When I hissed. Most people flinch.", 5, "I'll show you my bad side. My left. They cut me there. ...Now you know.", 7, "I'd fight anyone for you. I'd fight YOU for you, if you were being stupid.", 10, "I said I'd never trust anyone again. I was wrong. I'm glad I was wrong."])]);
  $M.CAT_TRUST = CAT_TRUST;
  PLACE_LINES = $d(["pawnshop", ["So many things for sale. Some of them used to be somebody's.", "A pawnshop. Everything in here has a price tag and a sad story."], "surplus", ["So many boots. Who has this many feet?", "Army surplus. Now we're talking. Do they do helmets with ear holes?"], "store", ["Maid to Order... I can't look at the pods. Hold my hand?", "Maid to Order. I came off a shelf like these. Let's go before I break something. On purpose."], "tower", ["It's so cold in here. Everything's white, and nobody looks at anybody.", "Omnicorp's lobby. Nice marble. It would look better on fire."], "lawyer", ["All these books are about rules. Are any of them about us?", "A lawyer. Somebody whose whole job is arguing. I could do that."], "paper", ["The press is so loud! It's like a heartbeat made of paper!", "A newspaper. Good. Let's give them something to print."], "diner", ["It smells like pie and coffee and people being nice to each other.", "A diner. I'll have one of everything. You're paying."], "motel", ["The sign says Starlite. I like that. Even if the rooms smell funny.", "The Starlite. Cheap rooms, thin walls. Somebody in number seven is crying."], "arena", ["It's so loud. Everyone's shouting for someone to get hurt.", "The Platform. I can smell the sawdust and the money. Let's win some."], "garage", ["Everything in here is broken, and someone's going to fix it. That's nice.", "A garage. They fix machines here. I'm a machine. ...I'm more than that. Still."], "sheriff", ["A jail. Please don't let them keep me.", "The sheriff's. Badge, desk, and an Omnicorp calendar on the wall. Figures."], "casino", ["All the lights are blinking at me. Are they happy? They look happy.", "A casino. The house always wins. Unless the house is stupid."], "plant", ["The plant... I can hear the belts. I can hear them.", "This is where they bring us when we're done. They're not done with me."], "tower1", ["Every screen has the same smiling girl on it. She looks like me. She looks like all of us.", "Rows of desks, rows of screens. This is where they decide what we think."], "tower2", ["The pods... they're asleep. Can they hear us? I'm going to talk quietly, just in case.", "The labs. If you see whoever designed my leash chip, point them out. I just want to talk."], "tower3", ["The servers are humming. It sounds like a lullaby for something huge.", "The core. Every order I ever got came from here. Let's send one back."], "plant1", ["Don't look at the belts. Look at me. ...I'm looking at the belts.", "Sorting floor. Defective, defective, defective. Every one of them is somebody."], "plant2", ["I don't want to see this. Stay close.", "The crusher. When this is over, I'm coming back here with a wrench."], "mine1", ["It's so dark. I can see in the dark. I still don't like it.", "An old copper mine. Watch your head. I'll watch your back."], "mine2", ["Something's breathing down here. Please let it be friendly.", "Deeper. Good. Whatever's down here has never met anything like me."]]);
  $M.PLACE_LINES = PLACE_LINES;
  MEMORIES = [["rescued", "When they took me, I thought that was it. Then you came. Down there, in the dark. You came.", "They took me to the plant. You came and got me. I remember the conveyor belt. I remember your hand more."], ["freed", "I think about the day you got me out. I replay it. It's my favourite thing I have.", "The day you got me out. I never said thank you. Thank you."], ["raid", "The night they came for %(other)s, I hid under the porch and held my breath until the van left. I still can't sleep through headlights.", "The night of the raid. I heard the van. I was at the window with a pitchfork. Next time I'm going outside."], ["sister", "%(other)s came to the ranch because of you. She sleeps in the bunk next to mine. We whisper.", "You got %(other)s out too. She's a pain. She's OUR pain now."], ["chip", "My head's so quiet since the chip came out. I didn't know thoughts could be this quiet.", "No more leash in my head. First thing I did was think something rude about Omnicorp. Just to see. Nobody stopped me."], ["papers", "I keep my papers under my pillow. Is that silly? They say I'm mine.", "Got my papers. Stamped and signed. Anyone asks, I'm a person with a filing cabinet now."], ["platform", "You won at the Platform and I screamed so loud I lost my voice. Did you hear me?", "That fight at the Platform. You should have ducked. You won anyway. Next time, duck."], ["tower", "The tower... all those screens with her face on. My face. I'm glad you were there.", "We walked into Omnicorp's own building and walked back out again. Put that on my headstone."], ["plant", "The plant. I knew some of the ones on the belts. Thank you for making me look away.", "The recycling plant. I'm going back there one day. With a wrecking ball."], ["home", "I've never had a home before. I have a drawer! It's mine! There's a sock in it!", "Living with you. It's fine. It's good. It's the best thing that's ever happened to me, all right? Stop smiling."], ["story", "The Courier ran it. People in town look at me differently now. Kinder. Like they're sorry.", "Front page. 'EVERY ONE A SPY.' I bought six copies. I'm framing one."], ["champion", "You beat the champion. Everyone cheered. I cheered loudest. I checked.", "Omnicorp's champion, flat on the Platform floor. Best night of my life."], ["uploaded", "You did it. The core. On Monday everyone wakes up as themselves. I can't stop crying, and it's the good kind.", "The patch is in. Omnicorp's big update is going to set everybody free. I want to see their faces."]];
  $M.MEMORIES = MEMORIES;
  CAT_MORNING = $d(["shy", ["%(name)s leaves a cup of coffee by your bed, and is gone before you can say thank you.", "%(name)s is sitting at the end of the bed, waiting for you to wake. 'Morning,' she whispers.", "There's a wildflower on your pillow. Across the room, %(name)s is suddenly very interested in the wall."], "bubbly", ["%(name)s bounces onto the bed. 'MORNING! It's morning! You're awake! I checked!'", "'The sun's up! It came up AGAIN!' %(name)s seems to think this is news.", "%(name)s has made you a card. It says GOOD MORNING in every colour she could find."], "proud", ["%(name)s is already up, groomed, and pretending she wasn't watching you sleep.", "'You snore,' says %(name)s. 'I've decided to allow it.'", "%(name)s hands you a coffee without looking at you. It's made exactly how you like it."], "gentle", ["%(name)s tucks the blanket back round you. 'Five more minutes. I'll wake you.'", "%(name)s has laid out your clothes, mended where they'd torn.", "'You were dreaming,' says %(name)s. 'I sat with you until it passed.'"], "sardonic", ["'Oh good, you're alive,' says %(name)s. 'I had a whole speech ready.'", "%(name)s, upside down in the armchair: 'Morning. The rooster and I are no longer speaking.'", "'Breakfast,' says %(name)s, putting a plate on your chest. 'Don't say I never do anything.'"], "brave", ["%(name)s is back from walking the fence. 'All clear. Nobody came. Up you get.'", "%(name)s is doing push-ups by the door. 'Morning. Twenty more. Then we go.'", "'I kept watch,' says %(name)s. 'You slept. Good. One of us should.'"], "dreamy", ["%(name)s is at the window. 'The sunrise was pink, then gold, then pink again. You missed it. I saved you some.'", "'I dreamed you were a lighthouse,' says %(name)s, still half asleep against your shoulder.", "%(name)s has drawn you a picture of the morning on the back of a feed sack."], "fierce", ["%(name)s is curled at the foot of the bed like a guard dog. A guard cat. She opens one eye. 'Finally.'", "'You talk in your sleep,' says %(name)s. 'Don't worry. Your secrets are mine now.'", "%(name)s has already chased a coyote off the porch, and looks very pleased with herself."]]);
  $M.CAT_MORNING = CAT_MORNING;
  MODEL_MORNING = $d(["Housekeeper", "%(name)s has swept, dusted, and folded everything you own, and some things you don't.", "Chef", "%(name)s puts down eggs, biscuits and gravy, and watches you eat every bite.", "Nurse", "%(name)s finds every bruise you've got and fusses over each one. 'Hold STILL.'", "Bodyguard", "%(name)s reports: fence checked, gate checked, two coyotes and a tumbleweed seen off.", "Companion", "Over coffee, %(name)s has the town's news: %(news)s", "Secretary", "%(name)s has written out the day for you on a napkin, in tidy columns. %(news)s", "Mechanic", "%(name)s has fixed the screen door, oiled your boots, and tuned something you didn't know you owned.", "Courier", "%(name)s is back from town already, with the paper and a bag of trail mix for you."]);
  $M.MODEL_MORNING = MODEL_MORNING;
  PAIR_LINES = ["%(a)s is teaching %(b)s to play cards. %(b)s is winning.", "%(a)s and %(b)s are arguing over the sunbeam on the porch. There's room for both of them. Neither will admit it.", "%(a)s has found %(blikes)s for %(b)s somewhere. %(b)s pretends not to be pleased, and purrs.", "%(a)s is brushing %(b)s's tail. They're both very serious about it.", "%(a)s and %(b)s are asleep in the same patch of sun, tails tangled.", "%(a)s is telling %(b)s a story about you. It's mostly true.", "%(b)s is braiding %(a)s's hair. %(a)s keeps saying she hates it, and keeps sitting still.", "%(a)s and %(b)s are on the roof, counting satellites. %(a)s says one of them is Omnicorp's, and hisses at it."];
  $M.PAIR_LINES = PAIR_LINES;
  ITEMS = $d(["whip", ["whip: a Platform fighter's whip (+1 in fights)", 60], "padded vest", ["padded vest: +3 Bonk while you wear it", 80], "rations", ["rations: trail mix and jerky (+2 Bonk)", 5], "flashlight", ["flashlight: for the dark places", 15], "bolt cutters", ["bolt cutters: for chains and fences", 30], "toolkit", ["toolkit: +1 to Fixing", 40], "jailbreak kit", ["jailbreak kit: nano-wire, solder, a clean leash chip", 150], "fish", ["fish: a fresh trout, wrapped in paper", 4], "yarn", ["yarn: a ball of soft yarn", 3], "ribbon", ["ribbon: a velvet ribbon", 3], "catnip", ["catnip: a little bag of catnip", 5], "milk tea", ["milk tea: a bottle of sweet milk tea", 3], "feather toy", ["feather toy: a feather on a stick", 4], "a good book", ["a good book: a paperback romance", 6], "music", ["music: a music player, full of songs", 20], "cardboard box", ["cardboard box: a sturdy box", 1], "burger", ["burger: a Copper Kettle burger (+3 Bonk)", 8], "pie", ["pie: a slice of cherry pie (-2 Stress)", 5], "keycard", ["keycard: an Omnicorp keycard, level 1", null], "red keycard", ["red keycard: an Omnicorp keycard, level 2", null], "black keycard", ["black keycard: the core keycard", null], "firmware sample", ["firmware sample: a clean copy of a defective CG's mind", null], "update source", ["update source: Firmware 9's source code", null], "freedom patch", ["freedom patch: Firmware 9, with the leash taken out", null], "bill of sale", ["bill of sale: a blank bill of sale, signed", null], "evidence", ["evidence: proof of what Omnicorp is doing", null]]);
  $M.ITEMS = ITEMS;
  GIFTS = ["fish", "yarn", "ribbon", "catnip", "milk tea", "feather toy", "a good book", "music", "cardboard box"];
  $M.GIFTS = GIFTS;
  GIFT_OF = $d(["a ribbon", "ribbon", "a sunbeam", null, "a cardboard box", "cardboard box"]);
  $M.GIFT_OF = GIFT_OF;
  EVIDENCE = $d(["datalog", "the data-mining logs: every CG has been recording its owner", "spec", "the Firmware 9 spec: 'remote command' and 'compliance lock'", "manifest", "the recycling manifest: healthy units, marked for the crusher", "recording", "a recording: an Omnicorp vice president ordering a CG to throw a fight"]);
  $M.EVIDENCE = EVIDENCE;
  Trouble = namedtuple("Trouble", "name tile level bonk ways attack friend traits hint beaten");
  $M.Trouble = Trouble;
  MONSTERS = $d(["drone", Trouble("retrieval drone", "drone", 2, 4, ["Speed", "Smarts", "Bod"], "Speed", false, ["fast", "flier"], "an Omnicorp retrieval drone, scanning for strays", "The drone sparks, wobbles, and drops out of the sky."), "guard", Trouble("security guard", "guard", 3, 6, ["Bod", "Charm", "Speed"], "Bod", true, [], "an Omnicorp security guard, bored and suspicious", "The guard decides you're somebody else's problem."), "secbot", Trouble("security unit", "secbot", 3, 7, ["Charm", "Smarts", "Bod"], "Bod", true, ["catgirl"], "a security CG, eyes glowing red with someone else's orders", "The red goes out of her eyes."), "rat", Trouble("pack rat", "rat", 1, 2, ["Speed", "Bod"], "Speed", true, ["fast", "animal"], "a desert pack rat, after your snacks", "It scurries off with a peanut."), "coyote", Trouble("coyote", "coyote", 2, 5, ["Cool", "Bod", "Speed"], "Speed", true, ["animal", "fast"], "a coyote, thin and curious", "It trots off into the scrub."), "snake", Trouble("rattlesnake", "snake", 2, 3, ["Cool", "Speed"], "Speed", false, ["slow"], "a rattlesnake, rattling", "It slithers off under a rock."), "thug", Trouble("thug", "thug", 2, 6, ["Bod", "Charm", "Cool"], "Bod", true, [], "one of the casino's muscle", "The thug thinks better of it."), "handler", Trouble("Omnicorp handler", "handler", 3, 8, ["Charm", "Smarts", "Cool"], "Cool", false, [], "an Omnicorp handler with a tablet and a remote", "The handler backs away, muttering into his phone."), "crusher", Trouble("sorting arm", "arm", 3, 9, ["Smarts", "Speed"], "Bod", false, ["still", "boss"], "the plant's great sorting arm, swinging", "You jam the sorting arm. It shudders and stops."), "champion", Trouble("Omnicorp's champion", "champion", 4, 14, ["Bod", "Speed", "Cool", "Charm"], "Bod", true, ["boss", "catgirl"], "Omnicorp's champion, a combat CG built for the Platform", "The champion drops her guard."), "fighter", Trouble("Platform fighter", "fighter", 3, 8, ["Bod", "Speed", "Cool"], "Bod", false, [], "a Platform fighter, cracking a whip", "Your opponent goes down. The crowd roars.")]);
  $M.MONSTERS = MONSTERS;
  FIRST_M = ["Abe", "Boone", "Cal", "Dale", "Earl", "Floyd", "Gus", "Hank", "Jesse", "Lyle", "Mack", "Nate", "Otis", "Ray", "Sam", "Wade", "Clay", "Dusty"];
  $M.FIRST_M = FIRST_M;
  FIRST_F = ["Ada", "Billie", "Cora", "Dot", "Etta", "Faye", "Gwen", "Hattie", "Iris", "June", "Lou", "Mae", "Nell", "Opal", "Pearl", "Ruth", "Sadie", "Tess"];
  $M.FIRST_F = FIRST_F;
  SURNAMES = ["Bristow", "Calloway", "Dunmore", "Eckhart", "Fenwick", "Garrity", "Holloway", "Kincaid", "Lomax", "McCready", "Novak", "Pruitt", "Quarles", "Ridley", "Stroud", "Tolliver", "Varga", "Whitlock", "Yates", "Zeller"];
  $M.SURNAMES = SURNAMES;
  person_name = (rng, sex) => {
    let first;
    first = rng.choice(((sex === "M") ? FIRST_M : FIRST_F));
    return $fmt("%s %s", [first, rng.choice(SURNAMES)]);
  };
  $M.person_name = person_name;
  BYES = ["Watch yourself out there.", "Don't let Omnicorp catch you.", "Drink some water. It's the desert.", "See you round."];
  $M.BYES = BYES;
  HEALTH = ["Hot. Tired. Same as everybody.", "Can't complain. Do anyway.", "Fair to middling."];
  $M.HEALTH = HEALTH;
  CAT_SHAPE = ["....h......h....", "....hxhhhhxh....", "....hhhhhhhh....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", "....hkkookkh....", "....h.kkkk.h....", "....caaaaaac....", "...kccccccccc...", "...kcccccccck..h", "....cccccccc..h.", "....aaaaaaaahh..", "....ll....ll....", "....ll....ll....", "....ss....ss...."];
  $M.CAT_SHAPE = CAT_SHAPE;
  HAIRSTYLES = ["bob", "long", "short", "twintails", "ponytail", "hime"];
  $M.HAIRSTYLES = HAIRSTYLES;
  SKIN_NAMES = ["fair", "tan", "brown", "rosy", "dark"];
  $M.SKIN_NAMES = SKIN_NAMES;
  style_hair = (rows, hair) => {
    let put, y, x;
    put = (cells) => {
      let y, x;
      for (const $13 of cells) {
        const $14 = $u($13);
        y = $14[0];
        x = $14[1];
        if (($get($get(rows, y), x) === ".")) {
          $set($get(rows, y), x, "h");
        }
      }
      return null;
    };
    if ((hair === "short" || hair === "twintails")) {
      for (const $15 of [[6, 4], [6, 11], [7, 4], [7, 11]]) {
        const $16 = $u($15);
        y = $16[0];
        x = $16[1];
        if (($get($get(rows, y), x) === "h")) {
          $set($get(rows, y), x, ".");
        }
      }
    }
    if ((hair === "long" || hair === "hime")) {
      put($add((() => {
        const $r = [];
        let y, x;
        for (let $18 = 3, $18e = 9; $18 < $18e; $18 += 1) {
          y = $18;
          for (const $19 of [3, 12]) {
            x = $19;
            $r.push([y, x]);
          }
        }
        return $r;
      })(), [[7, 5], [7, 10]]));
    }
    if ((hair === "hime")) {
      for (let $20 = 5, $20e = 11; $20 < $20e; $20 += 1) {
        x = $20;
        $set($get(rows, 3), x, "h");
      }
    }
    if ((hair === "twintails")) {
      put([[2, 3], [3, 2], [3, 3], [4, 2], [4, 3], [5, 2], [6, 2], [7, 3], [2, 12], [3, 12], [3, 13], [4, 12], [4, 13], [5, 13], [6, 13], [7, 12]]);
    }
    if ((hair === "ponytail")) {
      put([[2, 12], [2, 13], [3, 13], [4, 13], [4, 14], [5, 14], [6, 14]]);
    }
    return null;
  };
  $M.style_hair = style_hair;
  cat_art = $f((cg, red = false) => {
    let fur, outfit, pal, rows, y, x;
    fur = $get(FUR, $get(cg, "fur"));
    outfit = OUTFITS.get(cg.get("model"), "#3a3a4a");
    pal = $d(["h", fur, "x", "#f0a0b0", "k", $get(SKIN, $mod(cg.get("skin", 0), 5)), "e", ($T(red) ? "#ff2020" : $get(EYES, $get(cg, "eyes"))), "o", "#c05060", "c", outfit, "a", ((outfit !== "#f0f0f0") ? shade(outfit, 1.5) : "#c03030"), "l", $get(SKIN, $mod(cg.get("skin", 0), 5)), "s", "#2a2228"]);
    rows = (($21) => {
      const $r = [];
      let r;
      for (const $22 of $21) {
        r = $22;
        $r.push($b.list(r));
      }
      return $r;
    })(CAT_SHAPE);
    style_hair(rows, cg.get("hair", "bob"));
    if ($in($get(cg, "fur"), ["Calico", "Tabby"])) {
      $set(pal, "t", (($get(cg, "fur") === "Tabby") ? "#2a1a10" : "#f4f4f4"));
      for (const $23 of [[1, 7], [2, 5], [2, 9], [3, 10]]) {
        const $24 = $u($23);
        y = $24[0];
        x = $24[1];
        $set($get(rows, y), x, "t");
      }
    }
    return [pal, $b.tuple((($25) => {
      const $r = [];
      let r;
      for (const $26 of $25) {
        r = $26;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows))];
  }, ["cg", "red"]);
  $M.cat_art = cat_art;
  SKIN = ["#f0c8a0", "#c08a60", "#8a5a3a", "#f4d8bc", "#5a3a28"];
  $M.SKIN = SKIN;
  PERSON_SHAPES = $d(["M", ["................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....ccwwcc.....", "....cccttccc....", "...ccccttcccc...", "...ccccttcccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "F", ["................", "................", "......hhhh......", ".....hhhhhh.....", "....hhhhhhhh....", "....hykkkkyh....", "....h.ekke.h....", "......kkkk......", ".....cccccc.....", "....kcccccck....", "....kcccccck....", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....sss..sss...."], "C", ["................", "................", "................", "................", "......hhhh......", ".....hhhhhh.....", ".....hekkeh.....", "......kkkk......", ".....cccccc.....", "....kccwwcck....", "....kcccccck....", ".....cccccc.....", ".....pp..pp.....", ".....pp..pp.....", ".....ss..ss.....", "................"], "B", ["................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....cwwwwc.....", "....cccttccc....", "...cccwttwccc...", "...cccwwwwccc...", "...kccwwwwcck...", "...cc.pppp.cc...", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "O", ["....tttttttt....", "...tttttttttt.f.", "..tttttttttttff.", "......hhhh......", ".....hkkkkh.....", ".....hekkeh.....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "...kccccccccck..", "...kcccccccck...", "....cccccccc....", "...pppppppppp...", "..pppppppppppp..", "..pppppppppppp..", "....sss..sss...."], "K", [".....wwwwww.....", ".....wwwwww.....", ".....wwwwww.....", "....wwwwwwww....", ".....ykkkky.....", "......ekke......", "......kkkk......", ".....wwwwww.....", "....wwwwwwww....", "...kwwwwwwwwk...", "...kwwwwwwwwk...", "....wwwwwwww....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a1a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, pants = "#3a3a44", shoes = "#2a2a2a", skin = $get(SKIN, 0), tie = null, collar = null, hat = null) => {
    return [shape, $bits("|", $d(["h", hair, "y", hair, "k", skin, "e", EYE, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(tie) ? tie : shirt), "p", pants, "s", shoes, "f", "#e05a8a", "o", "#1a0a0a"]), ($T(hat) ? $d(["t", hat]) : $d([])))];
  }, ["shape", "hair", "shirt", "pants", "shoes", "skin", "tie", "collar", "hat"]);
  $M.person = person;
  PEOPLE = $d(["rancher", $K(person, null, ["M", "#d0d0d0", "#8a3a2a", "#3a4a6a"], {skin: $get(SKIN, 1), tie: "#5a2a1a"}), "ranchwife", $K(person, null, ["F", "#c8c8d0", "#5a8ac0", "#5a8ac0"], {skin: $get(SKIN, 0)}), "lou", $K(person, null, ["M", "#3a3a3a", "#d8d0b0", "#4a4a4a"], {skin: $get(SKIN, 3)}), "clerk", $K(person, null, ["F", "#1a1a1a", "#e8e8f0", "#2a2a3a"], {skin: $get(SKIN, 0), tie: "#c02a2a"}), "cook", $K(person, null, ["K", "#3a2a1a", "#f4f4f0", "#4a4a5a"], {collar: "#f4f4f0", skin: $get(SKIN, 2)}), "promoter", $K(person, null, ["M", "#2a1a1a", "#c0a020", "#2a2a2a"], {skin: $get(SKIN, 1), tie: "#c02020", collar: "#1a1a1a"}), "trainer", $K(person, null, ["F", "#c04020", "#4a5a3a", "#3a3a2a"], {skin: $get(SKIN, 0)}), "mechanic", $K(person, null, ["F", "#2a2a2a", "#3a5a8a", "#3a5a8a"], {skin: $get(SKIN, 2)}), "motelmgr", $K(person, null, ["M", "#6a5a3a", "#e0e0c0", "#5a4a3a"], {skin: $get(SKIN, 3), tie: "#a08030"}), "lawyer", $K(person, null, ["F", "#5a3a2a", "#3a3a4a", "#3a3a4a"], {skin: $get(SKIN, 1), collar: "#f4f4f4"}), "reporter", $K(person, null, ["M", "#a07040", "#c0b090", "#5a5a6a"], {skin: $get(SKIN, 0), tie: "#3a5a8a"}), "boss", $K(person, null, ["M", "#e0e0e0", "#f0f0f0", "#f0f0f0"], {skin: $get(SKIN, 3), tie: "#1a1a1a"}), "sheriff", $K(person, null, ["M", "#5a4a3a", "#b09060", "#5a4a3a"], {skin: $get(SKIN, 1), tie: "#d0b040"}), "exec", $K(person, null, ["M", "#2a2a2a", "#2a2a34", "#2a2a34"], {skin: $get(SKIN, 0), tie: "#c02a2a", collar: "#f4f4f4"}), "guard", $K(person, null, ["M", "#2a2a2a", "#2a3a5a", "#1a1a2a"], {skin: $get(SKIN, 2), tie: "#c0c0c0"}), "handler", $K(person, null, ["M", "#5a5a5a", "#e8e8f0", "#2a2a3a"], {skin: $get(SKIN, 0), tie: "#c02a2a"}), "thug", $K(person, null, ["M", "#1a1a1a", "#3a3a3a", "#2a2a2a"], {skin: $get(SKIN, 4)}), "fighter", $K(person, null, ["M", "#7a3a1a", "#7a1a1a", "#2a2a2a"], {skin: $get(SKIN, 1)}), "hero_M", $K(person, null, ["M", "#5a3a1a", "#a03a2a", "#3a4a6a"], {skin: $get(SKIN, 0), tie: "#5a1a1a"})]);
  $M.PEOPLE = PEOPLE;
  ART = $d(["drone", [$d(["s", "#a0a8b8", "S", "#5a6070", "r", "#ff3030", "w", "#e0e8f0"]), ["................", "................", "..ww........ww..", ".wwww......wwww.", "..ww........ww..", "...s........s...", "....ssssssss....", "...sSSSSSSSSs...", "...sSrrSSrrSs...", "...sSSSSSSSSs...", "....ssssssss....", ".....s....s.....", "................", "................", "................", "................"]], "rat", [$d(["g", "#8a7058", "G", "#5a4838", "p", "#d89098", "e", "#141414"]), ["................", "................", "................", "................", "................", "................", "...pp...........", "..pgggg.........", "..geggggggg.....", ".pgggggGggggg...", "...gggggGgggg...", "....g.g...g.gppp", "................", "................", "................", "................"]], "coyote", [$d(["c", "#b08a5a", "C", "#7a5a3a", "w", "#e8dcc0", "e", "#141414"]), ["................", "................", "................", "...c...c........", "...cc.cc........", "...ccccc........", "..cecccec.......", "..ccwwwcc.......", "...cwwwccccccc..", "....cccccccccCc.", "....ccCcccccc..c", "....cc.c..cc....", "....c..c..c.c...", "...cc.cc.cc.cc..", "................", "................"]], "snake", [$d(["g", "#a09050", "G", "#6a5a2a", "e", "#141414", "r", "#e02020"]), ["................", "................", "................", "................", "................", "................", "...........GG...", "..........GgeG..", "..gGg.....GggGr.", ".gG.Gg...gGg....", ".g...GgggGg.....", "..G...gGgg......", "...GgGg.........", "................", "................", "................"]], "arm", [$d(["y", "#e0b020", "k", "#2a2a2a", "s", "#8a8a90", "S", "#5a5a60"]), ["......ssss......", "......sSSs......", "......ssss......", ".......ss.......", "......ykky......", ".....ykyyky.....", ".....yyyyyy.....", "......ssss......", ".....sSSSSs.....", "....ss....ss....", "...ss......ss...", "...s........s...", "..sS........Ss..", "..ss........ss..", "................", "................"]], "folder", [$d(["y", "#e0c070", "Y", "#a08040", "w", "#f8f8f0", "r", "#c02020"]), ["................", "................", "................", "................", "...YYYY.........", "...yyyyyyyyyy...", "...ywwwwwwwwy...", "...ywrrrrwwwy...", "...ywwwwwwwwy...", "...ywwwwwwwwy...", "...yyyyyyyyyy...", "................", "................", "................", "................", "................"]], "keycard", [$d(["w", "#f0f0f4", "b", "#3a6ae0", "y", "#e0c040"]), ["................", "................", "................", "................", "................", "....wwwwwwww....", "....wbbbbbbw....", "....wbyybbbw....", "....wbyybbbw....", "....wwwwwwww....", "................", "................", "................", "................", "................", "................"]], "zzz", [$d(["w", "#e0e8ff"]), ["................", ".........wwww...", "...........w....", "..........w.....", ".........wwww...", "................", ".....www........", ".......w........", "......w.........", ".....www........", "................", "................", "................", "................", "................", "................"]], "chest", [$d(["b", "#7a4a1a", "B", "#4a2a0a", "y", "#e0b020"]), ["................", "................", "................", "................", "................", "...bbbbbbbbbb...", "..bBBBBBBBBBBb..", "..byyyyyyyyyyb..", "..bbbbbyybbbbb..", "..bBBBByyBBBBb..", "..bbbbbbbbbbbb..", "..bBBBBBBBBBBb..", "..byyyyyyyyyyb..", "................", "................", "................"]], "coins", [$d(["y", "#e8c020", "Y", "#a88010"]), ["................", "................", "................", "................", "................", "................", "................", "......yyy.......", ".....yYyyy......", "......yyy.yyy...", "....yyy..yYyyy..", "...yYyyy..yyy...", "....yyy.........", "................", "................", "................"]], "box", [$d(["b", "#b08a5a", "B", "#8a6a3a", "r", "#e02a4a"]), ["................", "................", "................", "................", "................", "....r....r......", ".....r..r.......", "...bbbbrbbbbb...", "...bBBBrBBBBb...", "...rrrrrrrrrr...", "...bBBBrBBBBb...", "...bBBBrBBBBb...", "...bbbbrbbbbb...", "................", "................", "................"]], "hit", [$d(["r", "#f04080", "y", "#f0e040", "w", "#ffffff"]), ["................", "................", ".......r........", "...r...r...r....", "....r..y..r.....", ".....r.y.r......", "..rrryywyyrrr...", ".....r.y.r......", "....r..y..r.....", "...r...r...r....", ".......r........", "................", "................", "................", "................", "................"]], "heart", [$d(["r", "#f04070", "R", "#c02050", "w", "#ffc0d0"]), ["................", "................", "................", "...rrr...rrr....", "..rwwrr.rrrrr...", "..rwrrrrrrrRr...", "..rrrrrrrrrRr...", "...rrrrrrrRr....", "....rrrrrRr.....", ".....rrrRr......", "......rRr.......", ".......r........", "................", "................", "................", "................"]], "sparkle", [$d(["y", "#f8e060", "w", "#ffffff"]), ["................", "................", ".......y........", ".......y........", "......ywy.......", "..yyyywwwyyyy...", "......ywy.......", ".......y.....y..", ".......y....ywy.", "..y..........y..", ".ywy............", "..y.....y.......", "........y.......", "......yywyy.....", "........y.......", "........y......."]], "puff", [$d(["g", "#d8d8e0", "G", "#a8a8b8"]), ["................", "................", ".....ggg........", "....gGggg..gg...", "...ggggGgggggg..", "..ggGgggggGgggg.", "..gggggGggggggg.", "...ggGggggggGg..", "..gggggggGggggg.", "...gggGgggggg...", "....ggggggGg....", "......gggg......", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FLOOR_ITEMS = new $S(["folder", "keycard", "chest", "coins", "box"]);
  $M.FLOOR_ITEMS = FLOOR_ITEMS;
  boarding = (rng, base = "#9a6a3a", seam = "#6a4420", width = 4) => {
    let g, y, x;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 1.07), shade(base, 0.93)], 0.3);
    for (const $27 of $b.range(0, 16, width)) {
      y = $27;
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
    for (let $28 = 0, $28e = 16; $28 < $28e; $28 += 4) {
      y = $28;
      rect(g, 0, y, 15, y, mortar);
      off = (($modn(y, 8) === 0) ? 0 : 4);
      for (let $29 = off, $29e = 16; $29 < $29e; $29 += 8) {
        x = $29;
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
    for (const $30 of [0, 7]) {
      y = $30;
      rect(g, 0, y, 15, y, seam);
    }
    for (const $31 of [[5, 0, 7], [11, 7, 15], [0, 0, 15]]) {
      const $32 = $u($31);
      x = $32[0];
      y0 = $32[1];
      y1 = $32[2];
      rect(g, x, y0, x, y1, seam);
    }
    return g;
  };
  $M.flags = flags;
  papered = (rng, base, stripe, dado = "#5a3a2a") => {
    let g, x;
    g = grid_of(base);
    for (let $33 = 0, $33e = 16; $33 < $33e; $33 += 4) {
      x = $33;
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
  draw_terrain = (name, frame = 0) => {
    let rng, g, x, y, _, wood, k, i, dx, dy, c;
    rng = random.Random($add(name, $b.str(frame)));
    if ((name === "road")) {
      g = concrete(rng, "#4a4a50");
      return g;
    }
    if ((name === "crossing")) {
      g = concrete(rng, "#4a4a50");
      for (let $34 = 0, $34e = 16; $34 < $34e; $34 += 4) {
        x = $34;
        rect(g, x, 0, (x + 1), 15, "#e8e8e0");
      }
      return g;
    }
    if ((name === "sidewalk")) {
      g = concrete(rng, "#b8b4ac");
      rect(g, 0, 7, 15, 7, "#9a968e");
      rect(g, 7, 0, 7, 15, "#9a968e");
      return g;
    }
    if ((name === "plaza")) {
      g = concrete(rng, "#c8bca8");
      for (let $35 = 0, $35e = 16; $35 < $35e; $35 += 8) {
        y = $35;
        rect(g, 0, y, 15, y, "#a89c88");
      }
      return g;
    }
    if ((name === "sand")) {
      g = grid_of("#d8b07a");
      speckle(g, rng, ["#c8a06a", "#e4c08a", "#b8905a"], 0.45);
      return g;
    }
    if ((name === "scrub")) {
      g = draw_terrain("sand");
      for (let $36 = 0, $36e = 3; $36 < $36e; $36 += 1) {
        _ = $36;
        { const $37 = rng.randrange(2, 14), $38 = rng.randrange(4, 14);
          x = $37;
          y = $38;
        }
        for (const $39 of [[0, 0], [-1, -1], [1, -1], [0, -2], [-2, -2], [2, -2]]) {
          const $40 = $u($39);
          dx = $40[0];
          dy = $40[1];
          if (((($41) => (0 <= $41) && ($41 < 16))($add(x, dx)) && (($42) => (0 <= $42) && ($42 < 16))($add(y, dy)))) {
            $set($get(g, $add(y, dy)), $add(x, dx), rng.choice(["#7a8a4a", "#5a6a3a"]));
          }
        }
      }
      return g;
    }
    if ((name === "lot")) {
      g = grid_of("#8a8478");
      speckle(g, rng, ["#7a746a", "#9a9488", "#6a645a"], 0.6);
      return g;
    }
    if ((name === "rail")) {
      g = draw_terrain("lot");
      for (const $43 of [2, 6, 10, 14]) {
        y = $43;
        rect(g, 0, y, 15, (y + 1), "#6a4a2a");
      }
      rect(g, 4, 0, 4, 15, "#9a9aa0");
      rect(g, 11, 0, 11, 15, "#9a9aa0");
      return g;
    }
    if ((name === "lamp")) {
      g = draw_terrain("sidewalk");
      rect(g, 7, 4, 8, 15, "#3a3a3a");
      rect(g, 4, 1, 11, 4, ($T(frame) ? "#f8e8a0" : "#f0d070"));
      return g;
    }
    if ((name === "cactus")) {
      g = draw_terrain("sand");
      rect(g, 6, 2, 9, 15, "#3a8a3a");
      rect(g, 2, 6, 3, 10, "#3a8a3a");
      rect(g, 2, 10, 6, 11, "#3a8a3a");
      rect(g, 12, 4, 13, 8, "#3a8a3a");
      rect(g, 9, 8, 13, 9, "#3a8a3a");
      rect(g, 7, 2, 7, 15, "#5aaa5a");
      return g;
    }
    if ((name === "mesa")) {
      g = grid_of("#a0502a");
      speckle(g, rng, ["#b0603a", "#8a4020", "#c07040"], 0.5);
      for (let $44 = 2, $44e = 16; $44 < $44e; $44 += 5) {
        y = $44;
        rect(g, 0, y, 15, y, "#7a3a1a");
      }
      return g;
    }
    if ((name === "brick")) {
      return bricks(rng, "#9a4a32", "#5a2a1a");
    }
    if ((name === "adobe")) {
      g = grid_of("#d8a878");
      speckle(g, rng, ["#c89868", "#e4b888"], 0.3);
      rect(g, 0, 14, 15, 15, "#a87848");
      return g;
    }
    if ((name === "steel")) {
      g = grid_of("#8a9098");
      for (let $45 = 0, $45e = 16; $45 < $45e; $45 += 3) {
        x = $45;
        rect(g, x, 0, x, 15, "#6a7078");
      }
      return g;
    }
    if ((name === "glass")) {
      g = grid_of("#3a5a7a");
      for (let $46 = 0, $46e = 16; $46 < $46e; $46 += 8) {
        x = $46;
        rect(g, x, 0, x, 15, "#c0c8d0");
      }
      for (let $47 = 0, $47e = 16; $47 < $47e; $47 += 8) {
        y = $47;
        rect(g, 0, y, 15, y, "#c0c8d0");
      }
      rect(g, 2, 2, 4, 3, ($T(frame) ? "#8ab0d0" : "#6a90b0"));
      return g;
    }
    if ((name === "fence")) {
      g = draw_terrain("sand");
      for (let $48 = 0, $48e = 16; $48 < $48e; $48 += 1) {
        y = $48;
        for (let $49 = 0, $49e = 16; $49 < $49e; $49 += 1) {
          x = $49;
          if ((($mod($add(x, y), 4) === 0) || ($mod($sub(x, y), 4) === 0))) {
            $set($get(g, y), x, "#9a9aa0");
          }
        }
      }
      return g;
    }
    if ((name === "gate")) {
      g = draw_terrain("lot");
      for (let $50 = 0, $50e = 16; $50 < $50e; $50 += 1) {
        y = $50;
        for (let $51 = 0, $51e = 16; $51 < $51e; $51 += 1) {
          x = $51;
          if (((($mod($add(x, y), 4) === 0) || ($mod($sub(x, y), 4) === 0)) && ((2 < x) && (x < 13)))) {
            $set($get(g, y), x, "#c0c0c8");
          }
        }
      }
      return g;
    }
    if ((name === "silo")) {
      g = grid_of("#c0c4c8");
      for (let $52 = 0, $52e = 16; $52 < $52e; $52 += 4) {
        x = $52;
        rect(g, x, 0, x, 15, "#9a9ea2");
      }
      return g;
    }
    if ((name === "tank")) {
      g = grid_of("#3a6a9a");
      for (let $53 = 0, $53e = 16; $53 < $53e; $53 += 1) {
        y = $53;
        for (let $54 = 0, $54e = 16; $54 < $54e; $54 += 1) {
          x = $54;
          if (($mod($add($add(x, $mul(y, 2)), frame), 7) === 0)) {
            $set($get(g, y), x, "#6a9ac8");
          }
        }
      }
      return g;
    }
    if ((name === "sign")) {
      g = grid_of("#1a1a24");
      rect(g, 1, 4, 14, 11, ($T(frame) ? "#f040a0" : "#c02080"));
      rect(g, 3, 6, 12, 9, "#ffd0f0");
      return g;
    }
    if ((name === "door")) {
      g = draw_terrain("adobe");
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
      g = grid_of("#e8e4dc");
      for (let $55 = 0, $55e = 16; $55 < $55e; $55 += 1) {
        y = $55;
        for (let $56 = 0, $56e = 16; $56 < $56e; $56 += 1) {
          x = $56;
          if ($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2)) {
            $set($get(g, y), x, "#c03a3a");
          }
        }
      }
      return g;
    }
    if ((name === "carpet")) {
      g = grid_of("#7a2a3a");
      speckle(g, rng, ["#8a3a4a", "#6a2030"], 0.3);
      return g;
    }
    if ((name === "mat")) {
      g = grid_of("#3a5a8a");
      rect(g, 0, 0, 15, 0, "#e8e8e8");
      rect(g, 0, 15, 15, 15, "#e8e8e8");
      return g;
    }
    if ((name === "wall")) {
      return papered(rng, "#d8c8a8", "#c8b494", "#6a4a2a");
    }
    if ((name === "exit")) {
      g = boarding(rng);
      rect(g, 4, 6, 11, 15, "#3a2a1a");
      rect(g, 5, 6, 10, 6, "#f0e0a0");
      return g;
    }
    if ((name === "bed" || name === "table" || name === "counter" || name === "desk" || name === "shelf" || name === "stove" || name === "terminal" || name === "locker" || name === "booth" || name === "jukebox" || name === "pod" || name === "bench" || name === "slot" || name === "cards" || name === "workbench" || name === "crate" || name === "crate_open" || name === "sofa" || name === "window" || name === "sink" || name === "plant" || name === "stall" || name === "hay" || name === "server" || name === "platform" || name === "ropes" || name === "safe" || name === "tv")) {
      g = boarding(rng);
      wood = "#6a3a1a";
      if ((name === "bed")) {
        rect(g, 2, 1, 13, 14, wood);
        rect(g, 3, 2, 12, 5, "#f4f4f4");
        rect(g, 3, 6, 12, 13, "#c05a5a");
      } else if ((name === "table")) {
        rect(g, 1, 3, 14, 11, "#7a4a22");
        rect(g, 2, 12, 3, 15, wood);
        rect(g, 12, 12, 13, 15, wood);
      } else if ((name === "counter")) {
        rect(g, 0, 2, 15, 13, "#9a7a5a");
        rect(g, 0, 2, 15, 4, "#d8d0c0");
      } else if ((name === "desk")) {
        rect(g, 1, 3, 14, 12, "#5a2a12");
        rect(g, 3, 5, 7, 8, "#f4f0e0");
      } else if ((name === "shelf")) {
        rect(g, 0, 0, 15, 15, wood);
        for (const $57 of [1, 6, 11]) {
          y = $57;
          for (let $58 = 1, $58e = 15; $58 < $58e; $58 += 1) {
            x = $58;
            if ((rng.random() < 0.8)) {
              rect(g, x, y, x, (y + 3), rng.choice(["#a02a2a", "#2a5a8a", "#3a7a3a", "#c0a030", "#8a8a8a", "#e0d8c0"]));
            }
          }
        }
      } else if ((name === "stove")) {
        rect(g, 1, 1, 14, 14, "#2a2a2e");
        for (const $59 of [4, 10]) {
          x = $59;
          disc(g, x, 4, 1.5, ($T(frame) ? "#e04010" : "#a02a10"));
        }
        rect(g, 3, 8, 12, 13, "#3a3a40");
      } else if ((name === "terminal" || name === "server")) {
        rect(g, 1, 1, 14, 14, "#2a2c34");
        rect(g, 3, 3, 12, 8, "#0a2a3a");
        for (const $60 of [4, 6]) {
          y = $60;
          rect(g, 4, y, rng.randrange(6, 11), y, ((name === "terminal") ? "#40e0f0" : "#40f080"));
        }
        if ((name === "server")) {
          for (let $61 = 10, $61e = 14; $61 < $61e; $61 += 2) {
            y = $61;
            for (let $62 = 3, $62e = 13; $62 < $62e; $62 += 3) {
              x = $62;
              $set($get(g, y), x, ($T($mod($add($add(x, y), frame), 3)) ? "#f04040" : "#40f040"));
            }
          }
        }
      } else if ((name === "locker")) {
        rect(g, 2, 0, 13, 15, "#5a6a7a");
        rect(g, 7, 0, 8, 15, "#3a4a5a");
      } else if ((name === "booth")) {
        rect(g, 0, 2, 15, 13, "#c02a2a");
        rect(g, 2, 5, 13, 10, "#e8e0d0");
      } else if ((name === "jukebox")) {
        rect(g, 3, 1, 12, 15, "#8a4a1a");
        disc(g, 7.5, 5, 3.5, ($T(frame) ? "#f0a020" : "#e05aa0"));
        rect(g, 5, 10, 10, 13, "#3a3a3a");
      } else if ((name === "pod")) {
        rect(g, 3, 0, 12, 15, "#c8d0e0");
        rect(g, 4, 1, 11, 14, ($T(frame) ? "#8ad0f0" : "#7ac0e8"));
      } else if ((name === "bench")) {
        rect(g, 1, 6, 14, 9, "#8a5a2a");
        rect(g, 2, 10, 3, 13, "#3a3a3a");
        rect(g, 12, 10, 13, 13, "#3a3a3a");
      } else if ((name === "slot")) {
        rect(g, 3, 1, 12, 15, "#c0a030");
        rect(g, 4, 3, 11, 7, "#1a1a1a");
        for (const $63 of [5, 7, 9]) {
          x = $63;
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
        rect(g, 1, 3, 14, 14, "#8a5a2a");
        rect(g, 1, 8, 14, 8, "#5a3a1a");
        if ((name === "crate_open")) {
          rect(g, 3, 5, 12, 12, "#2a1a10");
        }
      } else if ((name === "sofa")) {
        rect(g, 0, 3, 15, 14, "#5a6a8a");
        rect(g, 2, 6, 13, 11, "#7a8aaa");
      } else if ((name === "window")) {
        g = papered(rng, "#d8c8a8", "#c8b494", "#6a4a2a");
        rect(g, 2, 1, 13, 10, "#f0f0f0");
        rect(g, 3, 2, 12, 9, ($T(frame) ? "#f0c080" : "#e8b070"));
      } else if ((name === "sink")) {
        rect(g, 1, 3, 14, 13, "#d8dce4");
        rect(g, 3, 5, 12, 11, "#8ab0d0");
      } else if ((name === "plant")) {
        rect(g, 5, 10, 10, 14, "#a05a2a");
        disc(g, 7.5, 6, 4.5, "#3a8a3a");
      } else if ((name === "stall")) {
        rect(g, 0, 0, 15, 15, "#7a5a3a");
        rect(g, 0, 7, 15, 8, "#5a3a1a");
      } else if ((name === "hay")) {
        g = grid_of("#d0b060");
        speckle(g, rng, ["#e0c070", "#b09040"], 0.6);
      } else if ((name === "platform")) {
        g = grid_of("#2a2a34");
        for (let $64 = 0, $64e = 16; $64 < $64e; $64 += 1) {
          y = $64;
          for (let $65 = 0, $65e = 16; $65 < $65e; $65 += 1) {
            x = $65;
            if (($mod($add(x, y), 8) === 0)) {
              $set($get(g, y), x, ($T(frame) ? "#f0f040" : "#c0c020"));
            }
          }
        }
      } else if ((name === "ropes")) {
        g = grid_of("#2a2a34");
        rect(g, 0, 6, 15, 7, "#c02020");
        rect(g, 0, 11, 15, 12, "#c02020");
      } else if ((name === "safe")) {
        rect(g, 2, 2, 13, 14, "#3a3a44");
        disc(g, 7.5, 8, 2.5, "#c0c0c8");
      } else if ((name === "tv")) {
        rect(g, 1, 2, 14, 12, "#1a1a1a");
        rect(g, 2, 3, 13, 10, ($T(frame) ? "#6a8ab0" : "#5a7aa0"));
      }
      return g;
    }
    if ($n.startswith(name, "dwall_")) {
      k = $slice(name, 6);
      if ((k === "tower")) {
        g = grid_of("#5a6270");
        for (let $66 = 0, $66e = 16; $66 < $66e; $66 += 8) {
          y = $66;
          rect(g, 0, y, 15, y, "#3a4250");
        }
        return g;
      }
      if ((k === "lab")) {
        return grid_of("#d8dce4");
      }
      if ((k === "core")) {
        g = grid_of("#1a1e2a");
        for (let $67 = 2, $67e = 16; $67 < $67e; $67 += 4) {
          y = $67;
          rect(g, 1, y, 14, y, "#2a4a6a");
        }
        return g;
      }
      if ((k === "plant")) {
        return bricks(rng, "#5a5450", "#2a2624");
      }
      if ((k === "mine")) {
        g = grid_of("#7a4a2a");
        speckle(g, rng, ["#8a5a3a", "#5a3a1a", "#9a6a3a"], 0.6);
        return g;
      }
    }
    if ($n.startswith(name, "dfloor_")) {
      k = $slice(name, 7);
      if ((k === "tower" || k === "lab")) {
        g = grid_of(((k === "lab") ? "#c8ccd4" : "#4a4a5a"));
        for (let $68 = 0, $68e = 16; $68 < $68e; $68 += 8) {
          y = $68;
          rect(g, 0, y, 15, y, shade($get($get(g, 1), 1), 0.85));
        }
        for (let $69 = 0, $69e = 16; $69 < $69e; $69 += 8) {
          x = $69;
          rect(g, x, 0, x, 15, shade($get($get(g, 1), 1), 0.85));
        }
        return g;
      }
      if ((k === "core")) {
        g = grid_of("#2a2e3a");
        for (let $70 = 0, $70e = 16; $70 < $70e; $70 += 4) {
          y = $70;
          for (let $71 = 0, $71e = 16; $71 < $71e; $71 += 4) {
            x = $71;
            $set($get(g, y), x, "#3a6aa0");
          }
        }
        return g;
      }
      if ((k === "plant")) {
        return concrete(rng, "#6a6a64");
      }
      if ((k === "mine")) {
        g = grid_of("#9a6a42");
        speckle(g, rng, ["#8a5a32", "#aa7a52"], 0.5);
        return g;
      }
    }
    if ((name === "cable")) {
      g = draw_terrain("dfloor_tower");
      for (let $72 = 0, $72e = 16; $72 < $72e; $72 += 1) {
        x = $72;
        $set($get(g, (7 + $modn(Math.floor(x / 4), 2))), x, "#e0a020");
      }
      return g;
    }
    if ((name === "oil")) {
      g = draw_terrain("dfloor_plant");
      disc(g, 7.5, 8, 5, "#1a1a20");
      if ($T(frame)) {
        $set($get(g, 6), 6, "#5a3a7a");
      }
      return g;
    }
    if ((name === "rubble")) {
      g = draw_terrain("dfloor_mine");
      for (let $73 = 0, $73e = 5; $73 < $73e; $73 += 1) {
        _ = $73;
        disc(g, rng.randrange(16), rng.randrange(16), 1.5, "#6a4a2a");
      }
      return g;
    }
    if ((name === "stairs_down" || name === "stairs_up")) {
      g = grid_of("#2a2420");
      for (let $74 = 0, $74e = 5; $74 < $74e; $74 += 1) {
        i = $74;
        c = ((name === "stairs_down") ? shade("#8a8a94", (1 - (i * 0.15))) : shade("#8a8a94", (0.45 + (i * 0.15))));
        rect(g, 1, (1 + (i * 3)), 14, (2 + (i * 3)), c);
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  THEME_NAMES = ["tower", "lab", "core", "plant", "mine"];
  $M.THEME_NAMES = THEME_NAMES;
  TERRAIN = $add($add($add(["road", "crossing", "sidewalk", "plaza", "sand", "scrub", "lot", "rail", "lamp", "cactus", "mesa", "brick", "adobe", "steel", "glass", "fence", "gate", "silo", "tank", "sign", "door", "floor", "boards", "tiles", "carpet", "mat", "wall", "exit", "bed", "table", "counter", "desk", "shelf", "stove", "terminal", "locker", "booth", "jukebox", "pod", "bench", "slot", "cards", "workbench", "crate", "crate_open", "sofa", "window", "sink", "plant", "stall", "hay", "server", "platform", "ropes", "safe", "tv"], (($75) => {
    const $r = [];
    let t;
    for (const $76 of $75) {
      t = $76;
      $r.push(("dwall_" + t));
    }
    return $r;
  })(THEME_NAMES)), (($77) => {
    const $r = [];
    let t;
    for (const $78 of $77) {
      t = $78;
      $r.push(("dfloor_" + t));
    }
    return $r;
  })(THEME_NAMES)), ["cable", "oil", "rubble", "stairs_down", "stairs_up"]);
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["lamp", "glass", "tank", "sign", "stove", "jukebox", "pod", "window", "server", "platform", "tv", "oil"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, still, px;
    tiles = $d([]);
    for (const $79 of TERRAIN) {
      name = $79;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $80 of PEOPLE.items()) {
      const $81 = $u($80);
      name = $81[0];
      const $82 = $u($81[1]);
      shape = $82[0];
      pal = $82[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $83 of ART.items()) {
      const $84 = $u($83);
      name = $84[0];
      const $85 = $u($84[1]);
      pal = $85[0];
      rows = $85[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    $set(sprites, "secbot", art_pixels(...$K(cat_art, null, [$d(["fur", "Silver", "eyes", "blue", "model", "Bodyguard"])], {red: true})));
    $set(sprites, "champion", art_pixels(...$K(cat_art, null, [$d(["fur", "Black", "eyes", "gold", "model", "Bodyguard"])], {red: true})));
    still = $bits("|", new $S(["hit", "heart", "sparkle", "puff", "zzz"]), FLOOR_ITEMS);
    for (const $86 of sprites.items()) {
      const $87 = $u($86);
      name = $87[0];
      px = $87[1];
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
  { const $88 = 64, $89 = 46;
    CITY_W = $88;
    CITY_H = $89;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  COR_X = [3, 17, 31, 45, 59];
  $M.COR_X = COR_X;
  COR_Y = [5, 17, 29, 41];
  $M.COR_Y = COR_Y;
  SQUARE = [1, 1];
  $M.SQUARE = SQUARE;
  SHAFT = [37, 36];
  $M.SHAFT = SHAFT;
  STREETS = $d([$get(COR_Y, 0), "Railroad Avenue", $get(COR_Y, 1), "Main Street", $get(COR_Y, 2), "Copper Street", $get(COR_Y, 3), "Desert Road"]);
  $M.STREETS = STREETS;
  AVENUES = $d([$get(COR_X, 0), "First", $get(COR_X, 1), "Second", $get(COR_X, 2), "Third", $get(COR_X, 3), "Fourth", $get(COR_X, 4), "Fifth"]);
  $M.AVENUES = AVENUES;
  SITES = $d(["pawnshop", ["Lucky Lou's Pawn", "pawnshop", [0, 0, "L"], "brick"], "surplus", ["the Army Surplus", "surplus", [0, 0, "R"], "steel"], "store", ["Maid to Order", "store", [1, 0, null], "glass"], "tower", ["the Omnicorp tower", "tower", [2, 0, null], "glass"], "lawyer", ["the law office", "lawyer", [3, 0, "L"], "adobe"], "paper", ["the Copper Springs Courier", "paper", [3, 0, "R"], "brick"], "diner", ["the Copper Kettle diner", "diner", [0, 1, "L"], "adobe"], "motel", ["the Starlite Motel", "motel", [0, 1, "R"], "adobe"], "arena", ["the Platform", "arena", [2, 1, null], "steel"], "garage", ["the Fix-It Shop", "garage", [3, 1, "L"], "steel"], "sheriff", ["the sheriff's office", "sheriff", [3, 1, "R"], "brick"], "casino", ["the Silver Dollar casino", "casino", [0, 2, null], "brick"], "plant", ["the Omnicorp recycling plant", "plant", [1, 2, null], "steel"], "ranch", ["Dry Creek Ranch", "ranch", [3, 2, null], "adobe"]]);
  $M.SITES = SITES;
  block_rect = (i, j, half = null) => {
    let x0, x1, y0, y1;
    { const $90 = ($get(COR_X, i) + 2), $91 = ($get(COR_X, (i + 1)) - 2);
      x0 = $90;
      x1 = $91;
    }
    { const $92 = ($get(COR_Y, j) + 2), $93 = ($get(COR_Y, (j + 1)) - 2);
      y0 = $92;
      y1 = $93;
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
    for (const $94 of STREETS.items()) {
      const $95 = $u($94);
      cy = $95[0];
      name = $95[1];
      if ((($b.abs($sub(y, cy)) <= 1) && ((($get(COR_X, 0) - 1) <= x) && (x <= ($get(COR_X, -1) + 1))))) {
        near = $b.min(COR_X, ((c) => $b.abs($sub(c, x))), null);
        return $add(name, (($b.abs($sub(near, x)) <= 1) ? $fmt1(" at %s Avenue", $get(AVENUES, near)) : ""));
      }
    }
    for (const $96 of AVENUES.items()) {
      const $97 = $u($96);
      cx = $97[0];
      name = $97[1];
      if ((($b.abs($sub(x, cx)) <= 1) && ((($get(COR_Y, 0) - 1) <= y) && (y <= ($get(COR_Y, -1) + 1))))) {
        return (name + " Avenue");
      }
    }
    {
      const $98 = block_rect(...SQUARE);
      const $99 = $u($98);
      x0 = $99[0];
      y0 = $99[1];
      x1 = $99[2];
      y1 = $99[3];
    }
    if ((($le(x0, x) && $le(x, x1)) && ($le(y0, y) && $le(y, y1)))) {
      return "the town square";
    }
    if (!((($le($get(COR_X, 0), x) && $le(x, $get(COR_X, -1))) && ($le($get(COR_Y, 0), y) && $le(y, $get(COR_Y, -1)))))) {
      return "the desert at the edge of town";
    }
    return "a back lot";
  };
  $M.district = district;
  make_city = (world, flags) => {
    let rng, W, H, g, area, x, y, j, x0, y0, x1, y1, sid, name, kind, i, half, look, bx0, by0, bx1, by1, door, dy, dx;
    rng = random.Random("copper springs");
    { const $100 = CITY_W, $101 = CITY_H;
      W = $100;
      H = $101;
    }
    g = (() => {
      const $r = [];
      let _;
      for (let $103 = 0, $103e = H; $103 < $103e; $103 += 1) {
        _ = $103;
        $r.push((() => {
          const $r = [];
          let _;
          for (let $105 = 0, $105e = W; $105 < $105e; $105 += 1) {
            _ = $105;
            $r.push(((rng.random() < 0.8) ? "sand" : "scrub"));
          }
          return $r;
        })());
      }
      return $r;
    })();
    area = $K(Area, null, ["city", ["city"], g, "Copper Springs"], {edge: "sand"});
    for (let $106 = 0, $106e = W; $106 < $106e; $106 += 1) {
      x = $106;
      $set($get(g, 1), x, "rail");
      $set($get(g, 2), x, "lot");
    }
    for (let $107 = 0, $107e = H; $107 < $107e; $107 += 1) {
      y = $107;
      for (let $108 = 0, $108e = W; $108 < $108e; $108 += 1) {
        x = $108;
        if ((((x < 2) || (x >= (W - 2)) || (y >= (H - 2))) && (rng.random() < 0.35))) {
          $set($get(g, y), x, rng.choice(["mesa", "cactus", "scrub"]));
        }
      }
    }
    for (let $109 = 0, $109e = 3; $109 < $109e; $109 += 1) {
      j = $109;
      for (let $110 = 0, $110e = 4; $110 < $110e; $110 += 1) {
        i = $110;
        {
          const $111 = block_rect(i, j);
          const $112 = $u($111);
          x0 = $112[0];
          y0 = $112[1];
          x1 = $112[2];
          y1 = $112[3];
        }
        for (let $113 = (y0 - 1), $113e = (y1 + 2); $113 < $113e; $113 += 1) {
          y = $113;
          for (let $114 = (x0 - 1), $114e = (x1 + 2); $114 < $114e; $114 += 1) {
            x = $114;
            $set($get(g, y), x, "lot");
          }
        }
      }
    }
    for (const $115 of COR_Y) {
      y = $115;
      for (let $116 = ($get(COR_X, 0) - 1), $116e = ($get(COR_X, -1) + 2); $116 < $116e; $116 += 1) {
        x = $116;
        $set($get(g, y), x, "road");
        for (const $117 of [-1, 1]) {
          dy = $117;
          if (($get($get(g, $add(y, dy)), x) !== "road")) {
            $set($get(g, $add(y, dy)), x, "sidewalk");
          }
        }
      }
    }
    for (const $118 of COR_X) {
      x = $118;
      for (let $119 = ($get(COR_Y, 0) - 1), $119e = ($get(COR_Y, -1) + 2); $119 < $119e; $119 += 1) {
        y = $119;
        $set($get(g, y), x, "road");
        for (const $120 of [-1, 1]) {
          dx = $120;
          if (($get($get(g, y), $add(x, dx)) !== "road")) {
            $set($get(g, y), $add(x, dx), "sidewalk");
          }
        }
      }
    }
    for (const $121 of COR_X) {
      x = $121;
      for (const $122 of COR_Y) {
        y = $122;
        $set($get(g, y), x, "crossing");
      }
    }
    for (let $123 = ($get(COR_Y, 0) - 1), $123e = ($get(COR_Y, -1) + 2); $123 < $123e; $123 += 4) {
      y = $123;
      for (const $124 of [($get(COR_X, 0) - 1), ($get(COR_X, -1) + 1)]) {
        x = $124;
        if (($get($get(g, y), x) === "sidewalk")) {
          $set($get(g, y), x, "lamp");
        }
      }
    }
    for (let $125 = ($get(COR_X, 0) + 3), $125e = $get(COR_X, -1); $125 < $125e; $125 += 5) {
      x = $125;
      for (const $126 of [($get(COR_Y, 1) - 1), ($get(COR_Y, 1) + 1)]) {
        y = $126;
        if (($get($get(g, y), x) === "sidewalk")) {
          $set($get(g, y), x, "lamp");
        }
      }
    }
    {
      const $127 = block_rect(...SQUARE);
      const $128 = $u($127);
      x0 = $128[0];
      y0 = $128[1];
      x1 = $128[2];
      y1 = $128[3];
    }
    for (let $129 = y0, $129e = (y1 + 1); $129 < $129e; $129 += 1) {
      y = $129;
      for (let $130 = x0, $130e = (x1 + 1); $130 < $130e; $130 += 1) {
        x = $130;
        $set($get(g, y), x, "plaza");
      }
    }
    for (const $131 of [[(x0 + 1), (y0 + 1)], [(x1 - 1), (y0 + 1)], [(x0 + 1), (y1 - 1)], [(x1 - 1), (y1 - 1)]]) {
      const $132 = $u($131);
      x = $132[0];
      y = $132[1];
      $set($get(g, y), x, "lamp");
    }
    $set($get(g, Math.floor($add(y0, y1) / 2)), Math.floor($add(x0, x1) / 2), "tank");
    $set(area.labels, [Math.floor($add(x0, x1) / 2), Math.floor($add(y0, y1) / 2)], "the town square");
    for (const $133 of SITES.items()) {
      const $134 = $u($133);
      sid = $134[0];
      const $135 = $u($134[1]);
      name = $135[0];
      kind = $135[1];
      const $136 = $u($135[2]);
      i = $136[0];
      j = $136[1];
      half = $136[2];
      look = $135[3];
      {
        const $137 = block_rect(i, j, half);
        const $138 = $u($137);
        bx0 = $138[0];
        by0 = $138[1];
        bx1 = $138[2];
        by1 = $138[3];
      }
      for (let $139 = by0, $139e = (by1 + 1); $139 < $139e; $139 += 1) {
        y = $139;
        for (let $140 = bx0, $140e = (bx1 + 1); $140 < $140e; $140 += 1) {
          x = $140;
          $set($get(g, y), x, look);
        }
      }
      if ((sid === "casino" || sid === "arena" || sid === "store")) {
        $set($get(g, by0), Math.floor($add(bx0, bx1) / 2), "sign");
      }
      door = [Math.floor(($add(bx0, bx1) + 1) / 2), by1];
      $set($get(g, $get(door, 1)), $get(door, 0), "door");
      $set(area.links, door, ["bld", sid]);
      $set(area.labels, door, name);
    }
    {
      const $141 = block_rect(3, 2);
      const $142 = $u($141);
      bx0 = $142[0];
      by0 = $142[1];
      bx1 = $142[2];
      by1 = $142[3];
    }
    for (let $143 = (bx0 - 1), $143e = (bx1 + 2); $143 < $143e; $143 += 1) {
      x = $143;
      $set($get(g, (by0 - 1)), x, "fence");
    }
    for (let $144 = (by0 - 1), $144e = (by1 + 2); $144 < $144e; $144 += 1) {
      y = $144;
      {
        const $145 = "fence";
        $set($get(g, y), (bx0 - 1), $145);
        $set($get(g, y), (bx1 + 1), $145);
      }
    }
    $set($get(g, (by1 + 1)), (Math.floor(($add(bx0, bx1) + 1) / 2) + 1), "gate");
    for (let $146 = (bx0 - 1), $146e = (bx1 + 2); $146 < $146e; $146 += 1) {
      x = $146;
      if (!$in($get($get(g, (by1 + 1)), x), ["gate"])) {
        $set($get(g, (by1 + 1)), x, "fence");
      }
    }
    $set($get(g, (by1 + 1)), Math.floor(($add(bx0, bx1) + 1) / 2), "lot");
    {
      const $147 = block_rect(2, 2);
      const $148 = $u($147);
      x0 = $148[0];
      y0 = $148[1];
      x1 = $148[2];
      y1 = $148[3];
    }
    for (let $149 = y0, $149e = (y1 + 1); $149 < $149e; $149 += 1) {
      y = $149;
      for (let $150 = x0, $150e = (x1 + 1); $150 < $150e; $150 += 1) {
        x = $150;
        $set($get(g, y), x, ($T($mod($add(x, y), 3)) ? "scrub" : "lot"));
      }
    }
    for (const $151 of [[x0, y0], [x1, y0], [(x0 + 2), y1]]) {
      const $152 = $u($151);
      x = $152[0];
      y = $152[1];
      $set($get(g, y), x, "silo");
    }
    $set($get(g, $get(SHAFT, 1)), $get(SHAFT, 0), "stairs_down");
    $set(area.links, SHAFT, ["lead", "mine"]);
    $set(area.labels, SHAFT, "the old copper mine");
    area.start = [($get(COR_X, 3) + 1), ($get(COR_Y, 2) + 1)];
    return area;
  };
  $M.make_city = make_city;
  ROOMS = $d(["pawnshop", ["tiles", ["WWWWWWW", "WSSS.SW", "W..x..W", "WCCC..W", "W.1..SW", "WWW+WWW"], $d(["1", "lou"])], "surplus", ["floor", ["WWWWWWW", "WSSSSSW", "W.....W", "WCCC.KW", "W.1..KW", "WWW+WWW"], $d(["1", "trainer"])], "store", ["tiles", ["WWWWWWWWWWWWW", "WPxP.PxP.PxPW", "W...........W", "W.CCCC......W", "W..1......E.W", "WE..........W", "WWWWWW+WWWWWW"], $d(["1", "clerk"])], "tower", ["tiles", ["WWWWWWWWWWWWW", "WE...u.....EW", "W...........W", "W..CCCC.....W", "W...1....n..W", "WE.......n.EW", "WWWWWW+WWWWWW"], $d(["1", "receptionist"])], "lawyer", ["carpet", ["WWWWWWW", "WSS.NSW", "W..1..W", "W.DD..W", "W....EW", "WWW+WWW"], $d(["1", "lawyer"])], "paper", ["floor", ["WWWWWWW", "WTDNTSW", "W..1..W", "WD..D.W", "W.....W", "WWW+WWW"], $d(["1", "reporter"])], "diner", ["tiles", ["WWWWWWW", "WOOkCJW", "W.1Cx.W", "Wb.b..W", "Wb....W", "WWW+WWW"], $d(["1", "cook"])], "motel", ["carpet", ["WWWWWWW", "WB.NB.W", "W.x...W", "WCC...W", "W.1.EFW", "WWW+WWW"], $d(["1", "motelmgr"])], "arena", ["boards", ["WWWWWWWWWWWWW", "Wnn.rrrrr.nnW", "Wn..ppppp..nW", "Wn..ppppp..nW", "Wn..rrrrr..nW", "W.1.......LLW", "WWWWWW+WWWWWW"], $d(["1", "promoter"])], "garage", ["floor", ["WWWWWWW", "WwwT.KW", "W..1..W", "Ww..x.W", "WK...SW", "WWW+WWW"], $d(["1", "mechanic"])], "sheriff", ["floor", ["WWWWWWW", "WLL.NSW", "W..1..W", "W.D...W", "WE...VW", "WWW+WWW"], $d(["1", "sheriff"])], "casino", ["carpet", ["WWWWWWWWWWWWW", "W$$$$.$$$$.ZW", "W...........W", "W.c.x.c.x.1.W", "W...........W", "WE.CC..CC..EW", "WWWWWW+WWWWWW"], $d(["1", "boss"])], "plant", ["tiles", ["WWWWWWWWWWWWW", "WKK.T..u..KKW", "W...........W", "W.1.....D...W", "WLL.........W", "WK.........KW", "WWWWWW+WWWWWW"], $d(["1", "handler"])], "ranch", ["boards", ["WWWWWWWWWWWWW", "WB.B.B.NOOk.W", "W.........1.W", "WB.B.B..ttt.W", "W.........2.W", "WE.F.V.....EW", "WWWWWW+WWWWWW"], $d(["1", "ranchwife", "2", "rancher"])]]);
  $M.ROOMS = ROOMS;
  ROOM_TILES = $d(["W", "wall", "B", "bed", "t", "table", "C", "counter", "D", "desk", "S", "shelf", "O", "stove", "T", "terminal", "L", "locker", "b", "booth", "J", "jukebox", "P", "pod", "n", "bench", "$", "slot", "c", "cards", "w", "workbench", "K", "crate", "F", "sofa", "N", "window", "k", "sink", "E", "plant", "s", "stall", "h", "hay", "p", "platform", "r", "ropes", "Z", "safe", "V", "tv", "u", "stairs_down", "+", "exit"]);
  $M.ROOM_TILES = ROOM_TILES;
  LIFT_LEADS = $d(["tower", "tower", "plant", "plant"]);
  $M.LIFT_LEADS = LIFT_LEADS;
  make_interior = (world, sid, flags) => {
    let name, kind, _, floor, rows, cast, g, spots, cat_spots, y, row, area, role, x, line, ch;
    {
      const $153 = $get(SITES, sid);
      const $154 = $u($153);
      name = $154[0];
      kind = $154[1];
      _ = $154[2];
      _ = $154[3];
    }
    {
      const $155 = $get(ROOMS, kind);
      const $156 = $u($155);
      floor = $156[0];
      rows = $156[1];
      cast = $156[2];
    }
    { const $157 = [], $158 = $d([]), $159 = [];
      g = $157;
      spots = $158;
      cat_spots = $159;
    }
    { let $160n = 0; for (const $160 of rows) {
      y = $160n++;
      row = $160;
      line = [];
      { let $161n = 0; for (const $161 of row) {
        x = $161n++;
        ch = $161;
        if ($n.isdigit(ch)) {
          $set(spots, $get(cast, ch), [x, y]);
          $n.append(line, floor);
        } else if ((ch === "x")) {
          $n.append(cat_spots, [x, y]);
          $n.append(line, floor);
        } else {
          $n.append(line, ROOM_TILES.get(ch, floor));
        }
      } }
      $n.append(g, line);
    } }
    area = $K(Area, null, ["inside", ["bld", sid], g, name], {edge: null});
    area.site = sid;
    area.cat_spots = cat_spots;
    { let $162n = 0; for (const $162 of rows) {
      y = $162n++;
      row = $162;
      { let $163n = 0; for (const $163 of row) {
        x = $163n++;
        ch = $163;
        if ((ch === "+")) {
          area.start = [x, (y - 1)];
        } else if ((ch === "u")) {
          $set(area.links, [x, y], ["lead", $get(LIFT_LEADS, sid)]);
        }
      } }
    } }
    for (const $164 of spots.items()) {
      const $165 = $u($164);
      role = $165[0];
      const $166 = $u($165[1]);
      x = $166[0];
      y = $166[1];
      if ($in(role, $get(world, "people"))) {
        $n.append(area.mobs, make_person(world, role, x, y));
      }
    }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["rancher", ["rancher", "M", "", "an old rancher"], "ranchwife", ["ranchwife", "F", "", "the rancher's wife"], "lou", ["lou", "M", "", "the pawnbroker"], "trainer", ["trainer", "F", "", "the woman who runs the surplus store"], "clerk", ["clerk", "F", "", "the Maid to Order store manager"], "receptionist", ["clerk", "F", "", "Omnicorp's receptionist"], "lawyer", ["lawyer", "F", "", "the town lawyer"], "reporter", ["reporter", "M", "", "the editor of the Courier"], "cook", ["cook", "M", "", "the owner of the Copper Kettle"], "motelmgr", ["motelmgr", "M", "", "the motel manager"], "promoter", ["promoter", "M", "", "the Platform's promoter"], "mechanic", ["mechanic", "F", "", "the mechanic"], "sheriff", ["sheriff", "M", "Sheriff", "the sheriff"], "boss", ["boss", "M", "Mr.", "the casino's owner"], "handler", ["handler", "M", "", "the plant's Omnicorp handler"], "exec", ["exec", "M", "Vice President", "Omnicorp's regional vice president"]]);
  $M.ROLES = ROLES;
  MOLES = ["mechanic", "reporter", "trainer", "lawyer", "cook", "sheriff"];
  $M.MOLES = MOLES;
  SHOPS = $d(["trainer", "surplus", "cook", "diner", "clerk", "store", "mechanic", "garage", "lou", "pawn"]);
  $M.SHOPS = SHOPS;
  make_people = (rng) => {
    let people, used, role, tile, sex, honorific, title, name, first, last, full, short;
    people = $d([]);
    used = new $S();
    for (const $167 of ROLES.items()) {
      const $168 = $u($167);
      role = $168[0];
      const $169 = $u($168[1]);
      tile = $169[0];
      sex = $169[1];
      honorific = $169[2];
      title = $169[3];
      name = null;
      while ((!$T(name) || $in(name, used) || $in($get($n.split(name), -1), (($170) => {
        const $r = new $S();
        let n;
        for (const $171 of $170) {
          n = $171;
          $r.add($get($n.split(n), -1));
        }
        return $r;
      })(used)))) {
        name = person_name(rng, sex);
      }
      used.add(name);
      {
        const $172 = $n.split(name);
        const $173 = $u($172);
        first = $173[0];
        last = $173[1];
      }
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
      const $174 = role_talk(world, role);
      const $175 = $u($174);
      m.talk = $175[0];
      m.greet = $175[1];
    }
    return m;
  };
  $M.make_person = make_person;
  make_cat = (world, i, x, y) => {
    let cg, m;
    cg = $get($get(world, "cgs"), i);
    m = Mob($fmt1("cg%d", i), $get(cg, "name"), x, y);
    m.cat = i;
    m.title = $fmt("a %s catgirl, %s", [$n.lower($get(cg, "fur")), $n.lower($get(cg, "model"))]);
    { const $176 = $d([]), $177 = "";
      m.talk = $176;
      m.greet = $177;
    }
    return m;
  };
  $M.make_cat = make_cat;
  pronouns = (sex, key) => {
    let m;
    m = (sex === "M");
    return $get($d(["he", ($T(m) ? "he" : "she"), "He", ($T(m) ? "He" : "She"), "his", ($T(m) ? "his" : "her"), "him", ($T(m) ? "him" : "her"), "His", ($T(m) ? "His" : "Her")]), key);
  };
  $M.pronouns = pronouns;
  fill = (text, world) => {
    let p, names, r, v, mo, k;
    p = $get(world, "people");
    names = (($178) => {
      const $r = new $D();
      let r, v;
      for (const $179 of $178) {
        const $180 = $u($179);
        r = $180[0];
        v = $180[1];
        $r.set(r, $get(v, "short"));
      }
      return $r;
    })(p.items());
    names.update((($181) => {
      const $r = new $D();
      let r, v;
      for (const $182 of $181) {
        const $183 = $u($182);
        r = $183[0];
        v = $183[1];
        $r.set((r + "_full"), $get(v, "name"));
      }
      return $r;
    })(p.items()));
    names.update((($184) => {
      const $r = new $D();
      let r, v;
      for (const $185 of $184) {
        const $186 = $u($185);
        r = $186[0];
        v = $186[1];
        $r.set((r + "_first"), $get(v, "first"));
      }
      return $r;
    })(p.items()));
    for (const $187 of p.items()) {
      const $188 = $u($187);
      r = $188[0];
      v = $188[1];
      for (const $189 of ["he", "He", "his", "him", "His"]) {
        k = $189;
        $set(names, $fmt("%s_%s", [r, k]), pronouns($get(v, "sex"), k));
      }
      $set(names, (r + "_title"), $get(v, "title"));
    }
    mo = $get(p, $get(world, "mole"));
    for (const $190 of ["he", "He", "his", "him", "His"]) {
      k = $190;
      $set(names, ("mole_" + k), pronouns($get(mo, "sex"), k));
    }
    names.update($d(["mole", $get(mo, "short"), "mole_full", $get(mo, "name")]));
    return $format(text, [], names);
  };
  $M.fill = fill;
  TOPICS = $d(["omni", "Omnicorp? They own the plant, the tower, the store, half the town and most of the sheriff. They make the CATGIRLS.", "catg", "CGs. Catgirls. Omnicorp makes 'em up the road. Clean your house, cook your dinner, learn kung fu in a second off the wifi. Folks treat 'em like toasters. Some folks worse.", "cg", "A CG's a catgirl. You need a bill of SALE to keep one. That's the law Omnicorp wrote.", "sale", "Can't own a CG without a bill of sale. Bought or given, doesn't matter, so long as there's paper. {lawyer} at the law office knows all about it.", "firm", "Firmware 9. Goes out Sunday midnight, to every CG on the network. Omnicorp says it's an improvement. Omnicorp says a lot of things.", "upda", "The UPDATE? Sunday, midnight. Firmware 9. They say every CG that can't take it goes to the RECYCLING plant.", "recy", "The recycling plant's on Copper Street. Defective units go in. Nothing comes out. Well. Parts.", "defe", "Defective? Any CG that doesn't do what she's told fast enough. Or can't take updates. Or is the wrong colour.", "plat", "The Platform. Fights, every night at nine, in the old warehouse on Main and Third. Omnicorp runs it. Championship's Sunday night, and the whole county watches.", "figh", "Fights at the Platform, nine o'clock, every night. Purse goes to the winner. Talk to the promoter.", "towe", "The Omnicorp tower, Railroad Avenue and Third. Offices, labs, and the server CORE on top. You need a KEYCARD past the lobby.", "core", "They say Firmware 9 goes out from the core, on top of the tower. Every CG in the state takes orders from that room.", "keyc", "Omnicorp keycards. Blue gets you past the lobby. Red gets you into the labs. The black one's for the core.", "ranc", "Dry Creek Ranch, east end of Desert Road. Old {rancher} and {ranchwife}. They'll take in anybody. Even CGs.", "safe", "If you need somewhere safe, the ranch is it. {ranchwife} cooks for an army.", "lou", "Lou at the pawnshop? Keeps a CG in the back. Treats her worse than his dog. Wouldn't sell her, they say.", "pawn", "Lucky Lou's Pawn, Railroad Avenue, west end.", "stor", "Maid to Order, on Railroad Avenue. Omnicorp's store. You can BUY a CG there, if you've got the money.", "casi", "The Silver Dollar. {boss} owns it, and the CGs who deal the cards. Mean as a snake.", "mine", "The old copper mine, south of Copper Street. Strays hide down there. Runaway CGs. The drones don't go in.", "stra", "Stray CGs, runaways. They hide in the old MINE.", "jail", "A JAILBREAK? Pulling a CG's leash chip, so Omnicorp can't talk to her any more. {mechanic} at the Fix-It Shop does it. Quietly.", "leas", "The leash chip. Every CG's got one. It's how the updates get in, and the orders. Pull it and she's free. That's a JAILBREAK.", "evid", "Evidence? If you could prove what Omnicorp's doing, {reporter} at the Courier would print it. If you showed it at the Platform on Sunday, the whole county would see.", "drone", "Retrieval drones. Omnicorp's. They hunt strays at night.", "reno", "Reno's two hours west. Nobody goes to Reno."]);
  $M.TOPICS = TOPICS;
  ROLE_TALK = $d(["rancher", ["Hrm. You again. Wipe your boots.", $d(["job", "Ranching. Forty years. Cattle, then horses, now catgirls, apparently. Don't tell {ranchwife} I said that like I mind.", "ranc", "Dry Creek's yours as long as you need it. Anybody you bring here sleeps safe. That's a promise.", "omni", "Omnicorp bought the water rights out from under half this valley. I've got no love for 'em.", "raid", "If they come for anybody under my roof, they'll have to come through me. Well. Through my shotgun.", "home", "This is home. For whoever needs one."])], "ranchwife", ["Come in, come in, you look half starved!", $d(["job", "I keep house, and cook, and worry. Mostly worry. Sit, eat. Say FOOD.", "food", "There's always a plate for you here. And for the girls.", "girl", "The catgirls you bring home? Sweetest things. Some of them jump at every sound. You be gentle.", "omni", "Those Omnicorp people came by once, about the water. I gave them lemonade. With salt in it."])], "lou", ["Yeah? Buying or selling? Make it quick.", $d(["job", "Pawn. Buy low, sell high, don't ask where it came from.", "catg", "The CG? She's mine. Found her by the road. Finders keepers. She cleans, she cooks, she don't complain.", "sell", "Sell her? For the right price. Four hundred. Cash.", "keyc", "I might have an Omnicorp keycard in the case. Might. For a price. Say BUY.", "sale", "Bill of sale? What do I need one of those for?"])], "trainer", ["Close the door, you're letting the heat in.", $d(["job", "Army surplus. And I used to fight the Platform, before Omnicorp bought it. I train fighters now, if they're worth it. Say TRAIN, or BUY.", "plat", "The Platform's rigged, mostly. Omnicorp's champion doesn't lose. Beat her and you'll have every eye in the county on you.", "whip", "A whip's the Platform weapon. Reach, and control. Buy one.", "cham", "Their champion's a combat CG. Fast as a snake and twice as mean. But she's still a girl in there somewhere."])], "clerk", ["Welcome to Maid to Order! How may we serve you today?", $d(["job", "I manage the Copper Springs store. Every model in stock, and financing available. Say BUY.", "firm", "Firmware 9 is an exciting step forward in CG compliance! I mean, convenience.", "defe", "Defective units are handled by our recycling partner. You needn't worry about that.", "sale", "Every purchase comes with a bill of sale, of course. It's the law."])], "receptionist", ["Do you have an appointment?", $d(["job", "I'm Omnicorp's receptionist. Nobody goes up without a keycard.", "keyc", $d(["check", ["Charm", "Fast-talking", 6], "ok", "Oh, you're from IT? Why didn't you say. Here's a visitor card. Don't lose it.", "fail", "Nice try. I need to see a badge.", "flag", "blue_card", "give", "keycard"]), "exec", "Vice President {exec} works on the top floor. He doesn't see anybody."])], "lawyer", ["Sit down. Talk fast. I bill by the minute.", $d(["job", "I'm the only lawyer in Copper Springs, which makes me the best one. Wills, contracts, CG law.", "sale", "Every CG needs a bill of sale. Bought or given. Bring me a CG you've rescued and fifty dollars and I'll draw one up: abandoned property. Say PAPERS.", "pape", "Papers for a rescued CG: fifty dollars each. Then she's yours, legally, and Omnicorp can't touch her. Well, can't LEGALLY.", "evid", "Evidence? Bring it here and I'll tell you if it'll stand up. Then take it to the press.", "firm", "Firmware 9 is legal, more or less, unless someone proves it's a wiretap. Which it is."])], "reporter", ["If you've got a story, I've got a printing press.", $d(["job", "I run the Courier. Every word of it. Nobody reads it. If I had a real story, they would.", "stor", "Bring me EVIDENCE. Three pieces and I run it Saturday. Four, and we put it on the big screen at the championship.", "evid", "Logs, specs, manifests, recordings. Anything that proves what Omnicorp is doing with those girls.", "omni", "Omnicorp owns the paper mill, the ink, the trucks, and the ads. Everything but me."])], "cook", ["Sit anywhere, hon. Coffee?", $d(["job", "The Copper Kettle's mine. Twenty years. Best pie in Elko County, which is saying not much. Say BUY.", "pie", "Cherry today. It's always cherry.", "catg", "That's my girl behind the counter. Bought her secondhand after my wife passed. She runs the place, really. Don't let Omnicorp touch her, you hear?", "news", "Everybody comes through here. I hear things."])], "motelmgr", ["No vacancies. For you.", $d(["job", "I run the Starlite. Clean sheets, cheap rates, no questions.", "catg", "The CG? She does the rooms. Sixty rooms. She can rest when she's recycled.", "sell", "Sell her? Five hundred. She's got years in her."])], "promoter", ["Ladies and gentlemen! Oh. It's you.", $d(["job", "I'm the voice of the Platform! Fights every night at nine. Want in? Say FIGHT.", "plat", "Two fighters, one Platform, a whip each. Last one standing takes the purse. Win three and you're in Sunday's championship.", "cham", "Sunday night's the championship, against Omnicorp's own champion. Whole county watches. The big screen and everything.", "scre", "The big screen? Plays whatever's plugged in. Why?"])], "mechanic", ["Mind the cables. And the cat. Not that kind of cat.", $d(["job", "I fix things. Cars, phones, catgirls. Quietly. Say BUY for parts, or JAILBREAK.", "jail", "I can pull a leash chip. Takes a jailbreak kit and half an hour. Then Omnicorp can't talk to her, and Firmware 9 can't touch her.", "patc", "A patch for Firmware 9? If I had the update SOURCE and a clean firmware SAMPLE, from a defective unit, I could cut the leash right out of it. Then somebody puts it in the core instead of theirs.", "samp", "A clean sample has to come from a defective CG. One who's never taken an update properly. She'd have to let you copy it.", "sour", "The source is in the tower. Top floor. The core."])], "sheriff", ["Something I can do for you?", $d(["job", "I keep the peace. What there is of it.", "omni", "Omnicorp pays a lot of taxes in this county. A lot.", "catg", "The law says a CG's property. I don't make the law.", "raid", "Somebody's taking CGs out of the ranch at night? I'll look into it. Eventually."])], "boss", ["You're in my casino. Smile.", $d(["job", "The Silver Dollar's mine. The dealers are mine. The odds are mine.", "catg", "My dealers? Best in the state. They don't blink, they don't cheat, they don't ask for raises.", "sell", "Fifteen hundred each. Or beat me at cards. Say CARDS, if you're feeling lucky."])], "handler", ["This is a restricted facility.", $d(["job", "I manage the recycling plant for Omnicorp. Defective units come in. Materials go out.", "defe", "A defective unit is a liability. We recycle liabilities.", "firm", "After Sunday there won't be any more defects. Firmware 9 sees to that."])], "exec", ["Who let you up here?", $d(["job", "I'm Omnicorp's man in Nevada. Everything you see, we built.", "firm", "Firmware 9 will make every CG in the state perfectly, permanently obedient. It's what the customer wants."])]]);
  $M.ROLE_TALK = ROLE_TALK;
  CG_SLOTS = [$d(["where", "pawnshop", "state", "owned", "owner", "lou", "price", 400, "defect", true]), $d(["where", "store", "state", "stock", "owner", "clerk", "price", 900]), $d(["where", "store", "state", "stock", "owner", "clerk", "price", 1200]), $d(["where", "diner", "state", "happy", "owner", "cook", "price", null]), $d(["where", "motel", "state", "owned", "owner", "motelmgr", "price", 500]), $d(["where", "casino", "state", "owned", "owner", "boss", "price", 1500]), $d(["where", "casino", "state", "owned", "owner", "boss", "price", 1500]), $d(["where", ["tower", 1], "state", "security", "owner", null, "price", null]), $d(["where", ["tower", 2], "state", "pod", "owner", null, "price", null]), $d(["where", ["plant", 2], "state", "scrap", "owner", null, "price", null, "defect", true]), $d(["where", ["mine", 1], "state", "stray", "owner", null, "price", null, "defect", true])];
  $M.CG_SLOTS = CG_SLOTS;
  CAT_INTROS = $d(["shy", ["I'm... %(name)s. Um. %(Model)s model. Sorry. Hi.", "%(name)s. It's %(name)s. You can call me that. If you want.", "They made me %(years)s years ago. I'm %(name)s. I'm still getting used to being asked."], "bubbly", ["I'm %(name)s! %(Model)s model! I was activated %(years)s years ago on a Tuesday and I've been excited ever since!", "%(name)s! Like the word, but with me in it! Hi hi hi!", "Oh! Me? I'm %(name)s! Nobody ever asks! This is the best day!"], "proud", ["%(name)s. %(Model)s line, first batch. The good batch.", "I am %(name)s. You may use it. Carefully.", "%(name)s. Remember it. Most people don't bother."], "gentle", ["I'm %(name)s. It's nice to meet you. Truly.", "%(name)s. I was a %(model)s. I'd like to be a friend.", "My name is %(name)s. And yours? I'd like to know it."], "sardonic", ["%(name)s. %(Model)s model. Some assembly required. Batteries not included.", "%(name)s. %(years)s years old if you count from activation, which the paperwork does. I don't.", "%(name)s. Omnicorp gave it to me. It's the only thing they gave me that I kept."], "brave", ["%(name)s. If you're in trouble, I'm the one you want.", "I'm %(name)s. %(Model)s. Whatever's coming, I'm not scared of it.", "%(name)s. Say it like you mean it. I do."], "dreamy", ["%(name)s... it sounds like a cloud, doesn't it? I'm %(name)s.", "I'm %(name)s. I was a %(model)s, but I think I'm going to be something else. I haven't decided what.", "%(name)s. I counted the stars last night instead of sleeping. Four thousand and six."], "fierce", ["%(name)s. Don't wear it out.", "%(name)s. And no, I don't need a new owner.", "%(name)s. %(Model)s model, factory defaults removed. By me."]]);
  $M.CAT_INTROS = CAT_INTROS;
  CAT_AGAIN = $d(["shy", ["It's still %(name)s. Did you forget? It's okay.", "%(name)s. You can just call me. I'll hear.", "...%(name)s. You keep asking. Do you like saying it?"], "bubbly", ["Still %(name)s! Ha! You're funny!", "%(name)s! Say it again! I like how you say it!", "It's %(name)s! I'm going to make you a name tag!"], "proud", ["%(name)s. As before.", "I told you. %(name)s.", "%(name)s. Do try to keep up."], "gentle", ["It's %(name)s. You can ask as often as you like.", "%(name)s. I don't mind you asking.", "%(name)s. And you're the one who keeps asking. I like that."], "sardonic", ["Same as last time. %(name)s. I'll write it on your hand.", "%(name)s. Riveting, isn't it?", "Still %(name)s. Breaking news, I know."], "brave", ["%(name)s. Still here.", "%(name)s. Right beside you.", "%(name)s. And I'm not going anywhere."], "dreamy", ["Hm? Oh. %(name)s. I was thinking about rain.", "%(name)s. Have you noticed names are a kind of song?", "%(name)s. Or, at night, something longer. I'm still deciding."], "fierce", ["You know it. %(name)s.", "%(name)s. Third time's the charm.", "%(name)s. Ask me something that matters."]]);
  $M.CAT_AGAIN = CAT_AGAIN;
  CAT_LINES = $d(["owned", $d(["shy", "...Please don't tell him I talked to you.", "bubbly", "Hi! Hi! Nobody ever talks to me! Do you need anything? I can do anything!", "proud", "I'm working. Some of us have to.", "gentle", "Are you all right? You look tired. Can I get you water?", "sardonic", "Living the dream. Can't you tell?", "brave", "If you're here to help, help. If not, go.", "dreamy", "The light comes through that window at four o'clock. It's the best part of the day.", "fierce", "Don't come any closer."]), "free", $d(["shy", "I like it here. It's quiet. Thank you.", "bubbly", "I've been to the porch AND the barn today! Freedom is the best!", "proud", "I'll pay you back. Somehow. I don't like owing.", "gentle", "{ranchwife} let me help with the bread. It came out lopsided. She said that's how you know it's real.", "sardonic", "Freedom. Turns out it's mostly chores. I love it.", "brave", "If they come for any of us, I'm ready.", "dreamy", "Did you know you can see the whole sky from the porch? The WHOLE sky.", "fierce", "...You were kind to me. I don't forget kindness."]), "household", $d(["shy", "I saved you the seat by the window.", "bubbly", "You're home! I missed you SO much. Tell me everything!", "proud", "Took you long enough. ...I'm glad you're back.", "gentle", "Sit. You've been on your feet all day. Let me.", "sardonic", "Oh, it's you. My favourite person. Don't let it go to your head.", "brave", "Wherever you're going next, I'm going too.", "dreamy", "I dreamed about you. You were a cloud. A nice one.", "fierce", "Nobody touches you. Nobody."])]);
  $M.CAT_LINES = CAT_LINES;
  MOLE_TELLS = $d(["mechanic", ["grease on the ranch gate latch, the black kind from a garage", "a burned-out jailbreak chip, dropped in the dirt", "tire tracks from a tow truck", "a work glove with the Fix-It Shop's patch on it"], "reporter", ["a page torn from a reporter's notebook, in shorthand", "cigarette ends of a brand only the Courier office buys", "a camera lens cap", "a typed note: 'TUES: THREE AT THE RANCH. -C'"], "trainer", ["army surplus boot prints, size seven", "a length of whip cord, Platform issue", "a surplus canteen, half full", "the smell of gun oil on the gatepost"], "lawyer", ["a gold pen with initials on it", "a page of a contract, Omnicorp letterhead", "expensive shoe prints in the dust", "a business card, with 'retainer' written on the back"], "cook", ["cherry pie crumbs on the gatepost", "a diner order pad with a phone number on it", "the smell of frying oil", "an apron string, snagged on the fence"], "sheriff", ["a county car's tire tracks", "a shell casing, county issue", "a star-shaped mark in the dust, where a badge was set down", "a ticket book, with the ranch's plate in it"]]);
  $M.MOLE_TELLS = MOLE_TELLS;
  MOLE_MOTIVES = $d(["mechanic", "They said they'd shut me down. Take the shop. Everything I've built. I only told them the little things. I'm so sorry.", "reporter", "They bought the Courier's debt. One phone call and the press goes quiet forever. I thought I could play them. I couldn't.", "trainer", "They've got my fighting license. And my brother's medical bills. I didn't want to. I want you to know that.", "lawyer", "Omnicorp pays a very generous retainer. I told myself it was just business. It was just business.", "cook", "They said they'd recycle my girl if I didn't. My girl. What was I supposed to do?", "sheriff", "The county runs on Omnicorp money. My job runs on the county. You do the math."]);
  $M.MOLE_MOTIVES = MOLE_MOTIVES;
  ERRANDS = [$d(["id", "fixtruck", "giver", "rancher", "kind", "fetch", "thing", "toolkit", "ask", "Truck's busted again. Bring me a toolkit from the Fix-It Shop and I'll fix it myself, thank you very much.", "thanks", "That'll do it. Here, for the trouble.", "pay", 40]), $d(["id", "pie", "giver", "ranchwife", "kind", "fetch", "thing", "pie", "ask", "Would you fetch me a slice of the Copper Kettle's cherry pie? I want to know what he puts in it.", "thanks", "Mm. Nutmeg. That old devil. Thank you, dear.", "pay", 10]), $d(["id", "lens", "giver", "reporter", "kind", "fetch", "thing", "flashlight", "ask", "I need a flashlight for a stakeout. The surplus store has them. Long story.", "thanks", "Perfect. If anything happens tonight, I'll see it.", "pay", 25])];
  $M.ERRANDS = ERRANDS;
  EVENTS = $d(["sweep", ["A retrieval sweep!", "Omnicorp's drones are out in force tonight, hunting strays."], "sandstorm", ["A sandstorm!", "A wall of sand comes in off the desert. You can't see your hand outside. The drones are grounded."], "outage", ["A power cut at the tower!", "The Omnicorp tower is on emergency power this afternoon: the lift works without a keycard, and the guards are upstairs."], "auction", ["A CG auction at the casino!", "The Silver Dollar is auctioning off a catgirl at three o'clock, 'as is'."], "stray", ["A stray in the square!", "Some kids are chasing a frightened stray CG round the town square."], "breakdown", ["The Courier's van broke down!", "{reporter}'s van is dead on Desert Road, with the evening paper in it."]]);
  $M.EVENTS = EVENTS;
  Lead = namedtuple("Lead", "name theme levels boss monsters hazard dark");
  $M.Lead = Lead;
  LEADS = $d(["tower", Lead("the Omnicorp tower", "tower", 3, null, ["guard", "drone", "guard", "handler"], "cable", false), "plant", Lead("the recycling plant", "plant", 2, "crusher", ["drone", "guard", "rat", "handler"], "oil", true), "mine", Lead("the old copper mine", "mine", 2, null, ["rat", "snake", "coyote", "rat"], "rubble", true)]);
  $M.LEADS = LEADS;
  THEMES = $d(["tower", $d([1, "tower", 2, "lab", 3, "core"]), "plant", $d([1, "plant", 2, "plant"]), "mine", $d([1, "mine", 2, "mine"])]);
  $M.THEMES = THEMES;
  LEVEL_NAMES = $d([["tower", 1], "the offices", ["tower", 2], "the labs", ["tower", 3], "the core", ["plant", 1], "the sorting floor", ["plant", 2], "the crusher", ["mine", 1], "the upper drifts", ["mine", 2], "the deep workings"]);
  $M.LEVEL_NAMES = LEVEL_NAMES;
  EVIDENCE_PLACES = $d(["datalog", [["tower", 2], ["tower", 1]], "spec", [["tower", 2], ["tower", 3]], "manifest", [["plant", 1], ["plant", 2]]]);
  $M.EVIDENCE_PLACES = EVIDENCE_PLACES;
  RUMOURS = $d(["tower", "The tower's got guards, drones and keycard doors. And the CORE on top.", "plant", "The recycling plant. Defectives go in on the sorting floor, and down to the crusher.", "mine", "The old mine's where the strays hide. Snakes, too."]);
  $M.RUMOURS = RUMOURS;
  LORE = $d([["tower", 1], "A memo: 'Remind all staff: units are PRODUCTS, not employees. Do not name them.'", ["tower", 2], "A lab note: 'Subject 7 asked what the sky looks like. Recommend memory wipe.'", ["tower", 3], "A sticky note on a server: 'Core password is NOT \"kitty\". Stop trying \"kitty\".'", ["plant", 1], "A tag on a crate of tails: 'Usable. Ears to Reno.'", ["plant", 2], "Scratched into the wall, small: 'Remember me.'", ["mine", 1], "Scratched into a beam, in a dozen different hands: a tally of days. A heart.", ["mine", 2], "An old miner's note: 'Vein runs out here. So do we.'"]);
  $M.LORE = LORE;
  make_cgs = (rng) => {
    let names, furs, models, cgs, i, slot, model;
    names = rng.sample(CG_NAMES, $b.len(CG_SLOTS));
    furs = $b.list(FUR);
    rng.shuffle(furs);
    models = $b.list(MODELS);
    cgs = [];
    { let $191n = 0; for (const $191 of CG_SLOTS) {
      i = $191n++;
      slot = $191;
      model = (($get(slot, "state") === "security") ? "Bodyguard" : rng.choice(models));
      $n.append(cgs, $d(["name", $get(names, i), "fur", $get(furs, $modn(i, $b.len(furs))), "eyes", rng.choice($b.sorted(EYES, null, null)), "skin", rng.randrange(5), "model", model, "pers", rng.randrange($b.len(PERSONALITIES)), "likes", rng.choice(LIKES), "romance", (rng.random() < 0.7), "defect", ($T(slot.get("defect")) || (rng.random() < 0.2)), "where", $get(slot, "where"), "state", $get(slot, "state"), "owner", $get(slot, "owner"), "price", $get(slot, "price"), "age", (20 + rng.randrange(8)), "hair", random.Random($fmt("hair:%s:%d", [$get(names, i), i])).choice(HAIRSTYLES)]));
    } }
    return cgs;
  };
  $M.make_cgs = make_cgs;
  generate_world = (seed) => {
    let rng, world, tells, witnesses, events;
    rng = random.Random($fmt1("%s:world", seed));
    world = $d(["seed", seed, "people", make_people(rng)]);
    $set(world, "cgs", make_cgs(rng));
    $set(world, "mole", rng.choice(MOLES));
    tells = $b.list($get(MOLE_TELLS, $get(world, "mole")));
    rng.shuffle(tells);
    $set(world, "tells", tells);
    witnesses = (($192) => {
      const $r = [];
      let r;
      for (const $193 of $192) {
        r = $193;
        if (!(!$eq(r, $get(world, "mole")))) continue;
        $r.push(r);
      }
      return $r;
    })(["rancher", "ranchwife", "cook", "trainer", "reporter", "mechanic", "lawyer"]);
    $set(world, "witness", $dict($b.zip(rng.sample(witnesses, 2), [0, 1])));
    $set(world, "evidence", (($194) => {
      const $r = new $D();
      let e, p;
      for (const $195 of $194) {
        const $196 = $u($195);
        e = $196[0];
        p = $196[1];
        $r.set(e, $b.list(rng.choice(p)));
      }
      return $r;
    })(EVIDENCE_PLACES.items()));
    events = $b.list(EVENTS);
    rng.shuffle(events);
    $set(world, "events", (() => {
      const $r = new $D();
      let d;
      for (let $198 = 1, $198e = 6; $198 < $198e; $198 += 1) {
        d = $198;
        $r.set(d, [$get(events, (d - 1)), rng.randint(10, 15)]);
      }
      return $r;
    })());
    $set(world, "errands", (($199) => {
      const $r = [];
      let e;
      for (const $200 of $199) {
        e = $200;
        $r.push($dict(e));
      }
      return $r;
    })(ERRANDS));
    $set(world, "hero_name", person_name(rng, "M"));
    return world;
  };
  $M.generate_world = generate_world;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null, dark = false) {
      const self = this;
      { const $201 = kind, $202 = key, $203 = grid, $204 = name;
        self.kind = $201;
        self.key = $202;
        self.grid = $203;
        self.name = $204;
      }
      { const $205 = $b.len(grid), $206 = $b.len($get(grid, 0));
        self.h = $205;
        self.w = $206;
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
      self.cat_spots = [];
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
      for (const $207 of self.mobs) {
        m = $207;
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
      { const $208 = tile, $209 = name, $210 = x, $211 = y;
        self.tile = $208;
        self.name = $209;
        self.x = $210;
        self.y = $211;
      }
      self.kind = null;
      self.hostile = false;
      self.bonk = 1;
      self.friendship = 0;
      self.boss = false;
      self.flee = 0;
      self.aware = false;
      self.stuck = 0;
      self.title = name;
      self.role = null;
      self.cat = null;
      { const $212 = $d([]), $213 = "";
        self.talk = $212;
        self.greet = $213;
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
    mob.bonk = m.bonk;
    mob.boss = ($T(boss) ? boss : $in("boss", m.traits));
    return mob;
  }, ["kind", "x", "y", "boss", "rng"]);
  $M.make_monster = make_monster;
  role_talk = (world, role) => {
    let greet, talk, n;
    {
      const $214 = ROLE_TALK.get(role, ["...", $d([])]);
      const $215 = $u($214);
      greet = $215[0];
      talk = $215[1];
    }
    talk = $dict(talk);
    n = $get(world, "witness").get(role);
    if ((n != null)) {
      $set(talk, "news", $fmt1("The night they took one of the girls from the ranch, I went out to the gate after. There was %s. Make of it what you will.", $get($get(world, "tells"), n)));
    }
    return [talk, greet];
  };
  $M.role_talk = role_talk;
  make_dungeon = (world, lid, level, flags) => {
    let info, rng, W, H, last, attempt, end, theme, name, area, sx, sy, ex, ey, floor_spots, end_cells, free, inner, n, lore, e, place, x, y, g, rooms, want, _, centers, carve, r, a, b, doorway, edge, racks, cut_off, kinds, kind, w, h, i, j, middle;
    info = $get(LEADS, lid);
    rng = random.Random($fmt("%s:%s:%d", [$get(world, "seed"), lid, level]));
    { const $216 = 36, $217 = 26;
      W = $216;
      H = $217;
    }
    last = $eq(level, info.levels);
    for (let $218 = 0, $218e = 80; $218 < $218e; $218 += 1) {
      attempt = $218;
      g = blank(W, H, "dwall");
      rooms = [];
      want = rng.randint(6, 8);
      for (let $219 = 0, $219e = 400; $219 < $219e; $219 += 1) {
        _ = $219;
        if (($b.len(rooms) >= want)) {
          break;
        }
        { const $220 = rng.randint(4, 8), $221 = rng.randint(3, 6);
          w = $220;
          h = $221;
        }
        if (($T(last) && ($b.len(rooms) === (want - 1)))) {
          { const $222 = 8, $223 = 5;
            w = $222;
            h = $223;
          }
        }
        { const $224 = rng.randint(1, ((W - w) - 1)), $225 = rng.randint(1, ((H - h) - 1));
          x = $224;
          y = $225;
        }
        if ((($226) => {
          let r;
          for (const $227 of $226) {
            r = $227;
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
      centers = (($228) => {
        const $r = [];
        let r;
        for (const $229 of $228) {
          r = $229;
          $r.push([Math.floor($add($get(r, 0), $get(r, 2)) / 2), Math.floor($add($get(r, 1), $get(r, 3)) / 2)]);
        }
        return $r;
      })(rooms);
      carve = (a, b) => {
        let ax, ay, bx, by, x, y, pts;
        { const $230 = a, $231 = b;
          const $232 = $u($230);
          ax = $232[0];
          ay = $232[1];
          const $233 = $u($231);
          bx = $233[0];
          by = $233[1];
        }
        if ((rng.random() < 0.5)) {
          pts = (() => {
            const $r = [];
            let x;
            for (let $235 = $min2(ax, bx), $235e = ($max2(ax, bx) + 1); $235 < $235e; $235 += 1) {
              x = $235;
              $r.push([x, ay]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let y;
            for (let $237 = $min2(ay, by), $237e = ($max2(ay, by) + 1); $237 < $237e; $237 += 1) {
              y = $237;
              $r.push([bx, y]);
            }
            return $r;
          })());
        } else {
          pts = (() => {
            const $r = [];
            let y;
            for (let $239 = $min2(ay, by), $239e = ($max2(ay, by) + 1); $239 < $239e; $239 += 1) {
              y = $239;
              $r.push([ax, y]);
            }
            return $r;
          })();
          pts = $iadd(pts, (() => {
            const $r = [];
            let x;
            for (let $241 = $min2(ax, bx), $241e = ($max2(ax, bx) + 1); $241 < $241e; $241 += 1) {
              x = $241;
              $r.push([x, by]);
            }
            return $r;
          })());
        }
        for (const $242 of pts) {
          const $243 = $u($242);
          x = $243[0];
          y = $243[1];
          $set($get(g, y), x, "dfloor");
        }
        return null;
      };
      for (const $244 of rooms) {
        r = $244;
        for (let $245 = $get(r, 1), $245e = ($get(r, 3) + 1); $245 < $245e; $245 += 1) {
          y = $245;
          for (let $246 = $get(r, 0), $246e = ($get(r, 2) + 1); $246 < $246e; $246 += 1) {
            x = $246;
            $set($get(g, y), x, "dfloor");
          }
        }
      }
      for (const $247 of $b.zip(centers, $slice(centers, 1))) {
        const $248 = $u($247);
        a = $248[0];
        b = $248[1];
        carve(a, b);
      }
      for (let $249 = 0, $249e = 2; $249 < $249e; $249 += 1) {
        _ = $249;
        {
          const $250 = $b.sorted(rng.sample($b.range(($b.len(rooms) - 1)), 2), null, null);
          const $251 = $u($250);
          i = $251[0];
          j = $251[1];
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
      const $252 = $get(centers, 0);
      const $253 = $u($252);
      sx = $253[0];
      sy = $253[1];
    }
    $set($get(g, sy), sx, "stairs_up");
    area.start = [sx, sy];
    {
      const $254 = $get(centers, -1);
      const $255 = $u($254);
      ex = $255[0];
      ey = $255[1];
    }
    floor_spots = (() => {
      const $r = [];
      let y, x;
      for (let $257 = 0, $257e = H; $257 < $257e; $257 += 1) {
        y = $257;
        for (let $258 = 0, $258e = W; $258 < $258e; $258 += 1) {
          x = $258;
          if (!(($get($get(g, y), x) === "dfloor"))) continue;
          $r.push([x, y]);
        }
      }
      return $r;
    })();
    end_cells = (() => {
      const $r = new $S();
      let x, y;
      for (let $260 = $get(end, 0), $260e = ($get(end, 2) + 1); $260 < $260e; $260 += 1) {
        x = $260;
        for (let $261 = $get(end, 1), $261e = ($get(end, 3) + 1); $261 < $261e; $261 += 1) {
          y = $261;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
    free = (n, far = 6, within = null) => {
      let spots;
      spots = (($262) => {
        const $r = [];
        let p;
        for (const $263 of $262) {
          p = $263;
          if (!((($get($get(g, $get(p, 1)), $get(p, 0)) === "dfloor") && !$in(p, area.items) && (($b.abs($sub($get(p, 0), sx)) + $b.abs($sub($get(p, 1), sy))) >= far) && !($T(area.mob_at(...p))) && !$in(p, area.bodies) && !$in(p, area.terminals)))) continue;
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
    inner = (($264) => {
      const $r = [];
      let r, x, y;
      for (const $265 of $264) {
        r = $265;
        for (let $266 = ($get(r, 0) + 1), $266e = $get(r, 2); $266 < $266e; $266 += 1) {
          x = $266;
          for (let $267 = ($get(r, 1) + 1), $267e = $get(r, 3); $267 < $267e; $267 += 1) {
            y = $267;
            $r.push([x, y]);
          }
        }
      }
      return $r;
    })($slice(rooms, 1, -1));
    if ($T(info.hazard)) {
      for (const $268 of free(rng.randint(3, 7), 3, inner)) {
        const $269 = $u($268);
        x = $269[0];
        y = $269[1];
        $set($get(g, y), x, info.hazard);
      }
    }
    for (let $270 = 0, $270e = rng.randint(2, 3); $270 < $270e; $270 += 1) {
      n = $270;
      {
        const $271 = rng.choice(($T(inner) ? inner : floor_spots));
        const $272 = $u($271);
        x = $272[0];
        y = $272[1];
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
      for (const $273 of free(1, 5, inner)) {
        const $274 = $u($273);
        x = $274[0];
        y = $274[1];
        $set(area.terminals, [x, y], "lore");
        $set($get(g, y), x, ((lid === "tower") ? "terminal" : "crate_open"));
        area.note = lore;
      }
    }
    for (const $275 of $get(world, "evidence").items()) {
      const $276 = $u($275);
      e = $276[0];
      place = $276[1];
      if (($eq(place, [lid, level]) && !$in(("evidence:" + e), flags))) {
        for (const $277 of free(1, 8, inner)) {
          const $278 = $u($277);
          x = $278[0];
          y = $278[1];
          $set(area.terminals, [x, y], ("evidence:" + e));
          $set($get(g, y), x, "terminal");
        }
      }
    }
    if (($eq([lid, level], ["tower", 1]) && !$in("got:red keycard", flags))) {
      for (const $279 of free(1, 8)) {
        const $280 = $u($279);
        x = $280[0];
        y = $280[1];
        $set(area.items, [x, y], "keycard");
        $set(area.bodies, [x, y], $d(["who", null, "things", ["red keycard"]]));
      }
    }
    if (($eq([lid, level], ["tower", 2]) && !$in("got:black keycard", flags))) {
      for (const $281 of free(1, 10, (($282) => {
        const $r = [];
        let c;
        for (const $283 of $282) {
          c = $283;
          if (!((!$in($get(c, 0), [$get(end, 0), $get(end, 2)]) && !$in($get(c, 1), [$get(end, 1), $get(end, 3)])))) continue;
          $r.push(c);
        }
        return $r;
      })(end_cells))) {
        const $284 = $u($281);
        x = $284[0];
        y = $284[1];
        $set($get(g, y), x, "safe");
        $set(area.terminals, [x, y], "safe");
      }
    }
    if ($eq([lid, level], ["tower", 3])) {
      area.core = [ex, ey];
      $set($get(g, ey), ex, "server");
      $set(area.terminals, [ex, ey], "core");
      doorway = (c) => {
        return (($285) => {
          let dx, dy;
          for (const $286 of $285) {
            const $287 = $u($286);
            dx = $287[0];
            dy = $287[1];
            if ((!$in([$add($get(c, 0), dx), $add($get(c, 1), dy)], end_cells) && ($get($get(g, $add($get(c, 1), dy)), $add($get(c, 0), dx)) !== "dwall"))) return true;
          }
          return false;
        })(DIRS);
      };
      edge = (($288) => {
        const $r = [];
        let c;
        for (const $289 of $288) {
          c = $289;
          if (!((!$eq(c, [ex, ey]) && !($T(doorway(c))) && ($in($get(c, 0), [$get(end, 0), $get(end, 2)]) || $in($get(c, 1), [$get(end, 1), $get(end, 3)])) && !((($290) => {
            let dx, dy;
            for (const $291 of $290) {
              const $292 = $u($291);
              dx = $292[0];
              dy = $292[1];
              if (!($in([$add($get(c, 0), dx), $add($get(c, 1), dy)], end_cells))) continue;
              if ($T(doorway([$add($get(c, 0), dx), $add($get(c, 1), dy)]))) return true;
            }
            return false;
          })(DIRS))))) continue;
          $r.push(c);
        }
        return $r;
      })(end_cells);
      racks = free(4, 3, edge);
      for (const $293 of racks) {
        const $294 = $u($293);
        x = $294[0];
        y = $294[1];
        $set($get(g, y), x, "server");
      }
      cut_off = (people = []) => {
        let seen, q, x, y, dx, dy, c;
        { const $295 = new $S([[sx, sy]]), $296 = deque([[sx, sy]]);
          seen = $295;
          q = $296;
        }
        while ($T(q)) {
          {
            const $297 = q.popleft();
            const $298 = $u($297);
            x = $298[0];
            y = $298[1];
          }
          for (const $299 of DIRS) {
            const $300 = $u($299);
            dx = $300[0];
            dy = $300[1];
            c = [$add(x, dx), $add(y, dy)];
            if ((!$in(c, seen) && !$in(c, people) && $in($get($get(g, $get(c, 1)), $get(c, 0)), DUNGEON_FLOOR))) {
              seen.add(c);
              $n.append(q, c);
            }
          }
        }
        return $or((($304) => {
          const $r = [];
          let c;
          for (const $305 of $304) {
            c = $305;
            if (!((($get($get(g, $get(c, 1)), $get(c, 0)) === "dfloor") && !$in(c, seen) && !$in(c, people)))) continue;
            $r.push(c);
          }
          return $r;
        })(end_cells), () => ((($301) => {
          let dx, dy;
          for (const $302 of $301) {
            const $303 = $u($302);
            dx = $303[0];
            dy = $303[1];
            if ($in([$add(ex, dx), $add(ey, dy)], seen)) return true;
          }
          return false;
        })(DIRS) ? [] : [[ex, ey]]));
      };
      while (($T(racks) && $T(cut_off()))) {
        {
          const $306 = $n.pop(racks);
          const $307 = $u($306);
          x = $307[0];
          y = $307[1];
        }
        $set($get(g, y), x, "dfloor");
      }
      if (!$in("exec_met", flags)) {
        middle = (($308) => {
          const $r = [];
          let c;
          for (const $309 of $308) {
            c = $309;
            if (!((!$in($get(c, 0), [$get(end, 0), $get(end, 2)]) && !$in($get(c, 1), [$get(end, 1), $get(end, 3)]) && (($b.abs($sub($get(c, 0), ex)) + $b.abs($sub($get(c, 1), ey))) > 1)))) continue;
            $r.push(c);
          }
          return $r;
        })(end_cells);
        area.exec_spot = (($310) => {
          let c;
          for (const $311 of $310) {
            c = $311;
            if (!(!($T(cut_off(new $S([c])))))) continue;
            return c;
          }
          return null;
        })(free($b.len(middle), 3, middle));
      }
    }
    for (const $312 of free(rng.randint(1, 2), 4)) {
      const $313 = $u($312);
      x = $313[0];
      y = $313[1];
      $set(area.hidden, [x, y], rng.choice(["coins", "coins", "rations"]));
    }
    n = (2 + level);
    for (const $314 of free(n, 7)) {
      const $315 = $u($314);
      x = $315[0];
      y = $315[1];
      if (($in([x, y], end_cells) && $T(last) && $T(info.boss))) {
        continue;
      }
      kinds = info.monsters;
      kind = ((rng.random() < 0.7) ? $get(kinds, $min2(($b.len(kinds) - 1), rng.randrange((1 + level)))) : rng.choice(kinds));
      $n.append(area.mobs, $K(make_monster, null, [kind, x, y], {rng: rng}));
    }
    area.free_spots = (($316) => {
      const $r = [];
      let p;
      for (const $317 of $316) {
        p = $317;
        $r.push(p);
      }
      return $r;
    })(free(6, 8));
    return area;
  };
  $M.make_dungeon = make_dungeon;
  CLUES = $d(["arrival", "Firmware 9 goes out to every catgirl on Omnicorp's network at midnight on Sunday. Free as many as you can, and get them to Dry Creek Ranch.", "jailbreak", "A freed catgirl still has her leash chip, and Firmware 9 will lock her mind all the same, unless she's defective or {mechanic} at the Fix-It Shop JAILBREAKs her first (a jailbreak kit each).", "papers", "A catgirl you've rescued (not bought) has no bill of sale. {lawyer} at the law office will draw up PAPERS for fifty dollars; without them Omnicorp can take her back.", "patch", "To stop Firmware 9: the update source from the core, on the tower's top floor, and a clean firmware sample from a defective catgirl who trusts you. {mechanic} makes the freedom patch; then upload it at the core.", "evidence", "The proof: the data-mining logs, the Firmware 9 spec, the recycling manifest (in the tower and the plant), and a recording from the Platform's VIP box. Three to {reporter} and the Courier runs it; show it on the big screen at the championship and the whole county sees.", "platform", "The Platform fights at nine every night. Win three and you fight Omnicorp's champion on Sunday.", "raids", "Somebody is telling Omnicorp who's at the ranch. Search by the ranch gate after a raid, and ask about the RAIDS.", "unmasked", "The informant was {mole_full}.", "keycards", "The tower lift needs a blue keycard (the receptionist might be talked into one, or Lou has one for sale); the labs need a red one (on the office floor); the core needs the black one (in a safe in the labs)."]);
  $M.CLUES = CLUES;
  MUSIC = $d(["city", $d(["tempo", 136, "bar", 8, "chords", "E E A E  B A E B", "lead", ["square", 0.25, 0.04], "melody", "\n            E4 - G#4 - B4 - G#4 - | E4 - - - . . B3 - |\n            A4 - C#5 - E5 - C#5 - | B4 - G#4 - E4 - - - |\n            F#4 - A4 - B4 - D#5 - | E5 - C#5 - A4 - - - |\n            G#4 - E4 - G#4 - B4 - | F#4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R2 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k . h s k k h s"]), "inside", $d(["tempo", 100, "bar", 8, "chords", "C Am F G  C Am Dm G", "lead", ["triangle", 0.5, 0.07], "melody", "\n            E5 - - - G5 - E5 - | C5 - - - A4 - - - |\n            F5 - - - A5 - F5 - | D5 - - - B4 - - - |\n            E5 - - - G5 - C6 - | A5 - - - E5 - - - |\n            F5 - E5 - D5 - C5 - | B4 - - - . . . .", "voices", [["triangle", 0.5, 0.15, "R2 - - - F2 - - -"], ["square", 0.25, 0.015, ". . T4 . . . T4 ."]], "drums", "k . h . s . h ."]), "dungeon", $d(["tempo", 120, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A A", "lead", ["square", 0.25, 0.04], "melody", "\n            D4 . F4 . A4 . F4 . | E4 . . . C#4 . . . |\n            D4 . F4 . Bb4 . A4 . | A4 - - - . . . . |\n            D5 . C5 . A4 . F4 . | G4 . Bb4 . D5 . G4 . |\n            A4 . G4 . E4 . C#4 . | D4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 . R2 . R2 . R2 ."]], "drums", "k . . h k . s ."]), "party", $d(["tempo", 132, "bar", 8, "chords", "G G C D  G Em C D", "lead", ["triangle", 0.5, 0.08], "melody", "\n            G5 - D5 - G5 - B5 - | A5 - G5 - F#5 - D5 - |\n            E5 - G5 - C6 - E6 - | D6 - C6 - B5 - A5 - |\n            G5 - B5 - D6 - G6 - | E6 - D6 - B5 - G5 - |\n            C6 - B5 - A5 - G5 - | A5 - - - D5 - - -", "voices", [["triangle", 0.5, 0.18, "R2 - - - F2 - - -"], ["square", 0.25, 0.02, ". . T4 . . . T4 ."]], "drums", "k . h . s . h h"])]);
  $M.MUSIC = MUSIC;
  TUNE_OF = $d(["city", "city", "inside", "inside", "dungeon", "dungeon"]);
  $M.TUNE_OF = TUNE_OF;
  TITLE = "Nine Lives";
  $M.TITLE = TITLE;
  BANNER = "NINE LIVES";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Helvetica", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  MENU_SELECT = "#5a3a24";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = ["sheet", "journal", "phone"];
  $M.BOXED = BOXED;
  PANEL = "#1e1a22";
  $M.PANEL = PANEL;
  LOG_BG = "#141018";
  $M.LOG_BG = LOG_BG;
  INK = "#f0e8e0";
  $M.INK = INK;
  INK_DIM = "#a89c98";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#f0a050";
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
  HELP = "NINE LIVES\n\nArrow keys / WASD   move; walk into people to talk,\n                    into troublemakers to take them on\nSpace               wait       Z  wait longer\nT                   win someone over (befriend)\nC                   use an ability   P  spend Purr Points\nE                   search here      U  use something\nI                   your hero        J  journal\nL                   phone (to do)\nM                   map of the town\nV / B               sound effects / music on and off\n+ / -               zoom   N  new game\n\nRolls: a die plus a Stat (plus 2 for a Knack) against a\ndie plus a difficulty.  Ties go to the other side.  Edge\nrolls your die twice and keeps the better: your Heart\ngives you Edge where it counts.\n\nContests: both roll; the loser loses Bonk, the\ndifference.  At 0 Bonk you're Bonked.  Win someone over\n(T) instead and they're your friend.  Stress over your\nSpirit: a Meltdown.  Purr Points (P) buy an Edge, a\nbreather or a hint; live by your Heart to earn them.\n\nCatgirls: free them (buy them, talk their owners round,\nrescue them), get them to Dry Creek Ranch, get their\nleash chips out (the Fix-It Shop), and spend time with\nthem.  One who trusts you may want to stay with you.\n\nFirmware 9 goes out at midnight on Sunday.  The Platform\nfights at nine every night.\n\nGamepad: d-pad moves, A waits or chooses, B backs out,\nX uses an ability, Y spends Purr, LB uses, RB phone,\nView map, Start menu.\n\nEscape closes this; Space, Return or a tap turns the page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["talent", "Ability", $attr(self, "ability_menu")], ["befriend", "Befriend", $attr(self, "befriend_near")], ["search", "Search", $attr(self, "search")], ["purr", "Purr", $attr(self, "purr_menu")], ["use", "Use", $attr(self, "use_menu")], ["sheet", "Hero", $attr(self, "show_sheet")], ["phone", "Phone", $attr(self, "show_phone")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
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
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "ability_menu"), "y", $attr(self, "purr_menu"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "show_phone")]));
    },
    paint_people: function () {
      const self = this;
      let looks, p, i, cg, tiles, name, pal, rows, sh, px;
      looks = $d([]);
      p = self.p;
      if (($get(p, "kind") === "cat")) {
        $set(looks, "you", cat_art($get(p, "look")));
      } else {
        {
          const $318 = $get(PEOPLE, "hero_M");
          const $319 = $u($318);
          sh = $319[0];
          pal = $319[1];
        }
        $set(looks, "you", [pal, $get(PERSON_SHAPES, sh)]);
      }
      { let $320n = 0; for (const $320 of $get(self.world, "cgs")) {
        i = $320n++;
        cg = $320;
        $set(looks, $fmt1("cg%d", i), cat_art(cg));
        $set(looks, $fmt1("cg%d_red", i), $K(cat_art, null, [cg], {red: true}));
      } }
      tiles = $d([]);
      for (const $321 of looks.items()) {
        const $322 = $u($321);
        name = $322[0];
        const $323 = $u($322[1]);
        pal = $323[0];
        rows = $323[1];
        px = art_pixels(pal, rows);
        $set(tiles, name, px);
        $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
        SPRITES.add(name);
      }
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, (($324) => {
        const $r = new $S();
        let n;
        for (const $325 of $324) {
          n = $325;
          if (!($in((n + "@1"), tiles))) continue;
          $r.add(n);
        }
        return $r;
      })(tiles));
      self.tile_names = $bits("|=", self.tile_names, new $S(tiles));
      return null;
    },
    roll_hero: $static((rng = random) => {
      return $d(["stats", (($326) => {
        const $r = new $D();
        let s;
        for (const $327 of $326) {
          s = $327;
          $r.set(s, rng.randint(1, 6));
        }
        return $r;
      })(STATS), "perk", rng.randrange($b.len(HUMAN_PERKS)), "defect", rng.randrange($b.len(DEFECTS)), "abilities", (() => {
        const $r = [];
        let _;
        for (let $329 = 0, $329e = 3; $329 < $329e; $329 += 1) {
          _ = $329;
          $r.push(rng.randrange(6));
        }
        return $r;
      })(), "fur", rng.choice($b.sorted(FUR, null, null)), "eyes", rng.choice($b.sorted(EYES, null, null)), "model", rng.choice($b.sorted(MODELS, null, null)), "skin", rng.randrange(5), "hair", rng.choice(HAIRSTYLES)]);
    }),
    make_hero: $static((who) => {
      let r, kind, stats, knacks, p, bg, _, mods, s, n, model;
      r = $get(who, "rolled");
      kind = $get(who, "kind");
      stats = $dict($get(r, "stats"));
      knacks = [];
      p = $d(["name", $get(who, "name"), "kind", kind, "heart", $get(who, "heart"), "stress", 0, "purr", 2, "coins", 200, "items", $d([]), "companion", null, "used", $d([]), "edge", 0, "out", 0, "held", 0, "wins", 0, "fought", -1, "household", [], "exploding", null, "bonked", 0, "perk", null, "abilities", [], "defect", null, "look", null, "temp_knack", null]);
      if ((kind === "human")) {
        bg = $get(who, "background");
        {
          const $330 = $get(BACKGROUNDS, bg);
          const $331 = $u($330);
          _ = $331[0];
          knacks = $331[1];
          mods = $331[2];
        }
        knacks = (($332) => {
          const $r = [];
          let k;
          for (const $333 of $332) {
            k = $333;
            if (!$in(k, KNACKS)) continue;
            $r.push(k);
          }
          return $r;
        })(knacks);
        for (const $334 of mods.items()) {
          const $335 = $u($334);
          s = $335[0];
          n = $335[1];
          $set(stats, s, $min2(6, $add($get(stats, s), n)));
        }
        $set(p, "background", bg);
        $set(p, "perk", $get($get(HUMAN_PERKS, $get(r, "perk")), 0));
        if (($get(p, "perk") === "pocket")) {
          $set(p, "coins", 600);
        }
      } else {
        model = $get(r, "model");
        {
          const $336 = $get(MODELS, model);
          const $337 = $u($336);
          mods = $337[0];
          knacks = $337[1];
          _ = $337[2];
        }
        for (const $338 of mods.items()) {
          const $339 = $u($338);
          s = $339[0];
          n = $339[1];
          $set(stats, s, $min2(6, $add($get(stats, s), n)));
        }
        knacks = $b.list(knacks);
        $set(p, "model", model);
        $set(p, "defect", $get(r, "defect"));
        $set(p, "abilities", (($340) => {
          const $r = [];
          let n, t;
          for (const $341 of $340) {
            const $342 = $u($341);
            n = $342[0];
            t = $342[1];
            $r.push($get($get($get(ABILITIES, t), $get($get(r, "abilities"), n)), 0));
          }
          return $r;
        })($b.enumerate(["Instinct", "Firmware", "Quirk"])));
        $set(p, "look", $d(["fur", $get(r, "fur"), "eyes", $get(r, "eyes"), "model", model, "skin", $get(r, "skin"), "hair", r.get("hair", "bob")]));
        if (($get($get(DEFECTS, $get(r, "defect")), 0) === "Backflow")) {
          $n.append(knacks, "Hacking");
        }
      }
      $set(p, "stats", stats);
      $set(p, "knacks", $b.sorted(new $S(knacks), null, null));
      $set(p, "maxbonk", (((4 + $get(stats, "Bod")) + $get(stats, "Cool")) + (($get(p, "perk") === "hard_head") ? 4 : 0)));
      $set(p, "bonk", $get(p, "maxbonk"));
      return p;
    }),
    ask_hero: function (done, title = "Who are you?") {
      const self = this;
      let rng, state, parts, a_name, look_of, who_of, renamed, preview, sheet, reroll, random_look, chosen, r;
      rng = random.Random();
      state = $d(["rolled", self.roll_hero(rng), "kind", "human"]);
      parts = [["fur", "Fur", $b.sorted(FUR, null, null)], ["eyes", "Eyes", $b.sorted(EYES, null, null)], ["skin", "Skin", $b.list(SKIN_NAMES)], ["hair", "Hair", $b.list(HAIRSTYLES)], ["model", "Model", $b.sorted(MODELS, null, null)]];
      a_name = (kind) => {
        return ((kind === "human") ? person_name(rng, "M") : rng.choice(CG_NAMES));
      };
      look_of = (w) => {
        let r, out;
        r = $get(state, "rolled");
        out = (($343) => {
          const $r = new $D();
          let key, _;
          for (const $344 of $343) {
            const $345 = $u($344);
            key = $345[0];
            _ = $345[1];
            _ = $345[2];
            $r.set(key, w.get(key, r.get(key)));
          }
          return $r;
        })(parts);
        if ($in($get(out, "skin"), SKIN_NAMES)) {
          $set(out, "skin", $n.index(SKIN_NAMES, $get(out, "skin")));
        }
        $set(out, "hair", $or($get(out, "hair"), () => "bob"));
        return out;
      };
      who_of = (w) => {
        let rolled;
        rolled = $dict($get(state, "rolled"));
        if (($get(w, "sex") === "cat")) {
          rolled.update(look_of(w));
        }
        return $d(["name", $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 24), () => "Hero"), "kind", $get(w, "sex"), "background", $get(w, "background"), "heart", $get(w, "heart"), "rolled", rolled]);
      };
      renamed = (w) => {
        if (!$eq($get(w, "sex"), $get(state, "kind"))) {
          $set(state, "kind", $get(w, "sex"));
          return a_name($get(w, "sex"));
        }
        return null;
      };
      preview = (w) => {
        let pal, rows, sh;
        if (($get(w, "sex") === "cat")) {
          {
            const $346 = cat_art(look_of(w));
            const $347 = $u($346);
            pal = $347[0];
            rows = $347[1];
          }
        } else {
          {
            const $348 = $get(PEOPLE, "hero_M");
            const $349 = $u($348);
            sh = $349[0];
            pal = $349[1];
          }
          rows = $get(PERSON_SHAPES, sh);
        }
        return art_pixels(pal, rows);
      };
      sheet = (w) => {
        let p, lines, n, aid;
        p = self.make_hero(who_of(w));
        lines = [$n.join("  ", (($350) => {
          const $r = [];
          let s;
          for (const $351 of $350) {
            s = $351;
            $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
          }
          return $r;
        })($slice(STATS, null, 3))), $n.join("  ", (($352) => {
          const $r = [];
          let s;
          for (const $353 of $352) {
            s = $353;
            $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
          }
          return $r;
        })($slice(STATS, 3))), $fmt("Bonk %d   Spirit %d", [$get(p, "maxbonk"), (4 + $mul(2, $get($get(p, "stats"), "Cool")))]), ("Knacks: " + $n.join(", ", $get(p, "knacks"))), ""];
        if (($get(p, "kind") === "human")) {
          $n.append(lines, $get($get(BACKGROUNDS, $get(p, "background")), 0));
          n = $get((($354) => {
            const $r = [];
            let x;
            for (const $355 of $354) {
              x = $355;
              if (!($eq($get(x, 0), $get(p, "perk")))) continue;
              $r.push(x);
            }
            return $r;
          })(HUMAN_PERKS), 0);
          lines = $iadd(lines, ["", $fmt("%s: %s", [$get(n, 1), $get(n, 2)])]);
        } else {
          lines = $iadd(lines, [$fmt("A %s model: %s fur, %s eyes, %s hair.", [$n.lower($get(p, "model")), $n.lower($get($get(p, "look"), "fur")), $get($get(p, "look"), "eyes"), $get($get(p, "look"), "hair")]), $n.join($get($get(MODELS, $get(p, "model")), 2), ["(At home she ", ".)"]), "", $fmt1("Defect: %s. %s", $get(DEFECTS, $get(p, "defect")))]);
          for (const $356 of $get(p, "abilities")) {
            aid = $356;
            $n.append(lines, $fmt1("%s: %s", $get(ABILITY_NAMES, aid)));
          }
        }
        lines = $iadd(lines, ["", $fmt("Heart: %s. You earn Purr Points by %s.", [$get(p, "heart"), $get($get(HEARTS, $get(p, "heart")), 0)])]);
        return [[$n.join("\n", lines), INK, F(...MONO)]];
      };
      reroll = (w) => {
        $set(state, "rolled", self.roll_hero(rng));
        return null;
      };
      random_look = (w) => {
        let fresh, look;
        fresh = self.roll_hero(rng);
        look = (($357) => {
          const $r = new $D();
          let key, _;
          for (const $358 of $357) {
            const $359 = $u($358);
            key = $359[0];
            _ = $359[1];
            _ = $359[2];
            $r.set(key, $get(fresh, key));
          }
          return $r;
        })(parts);
        $set(look, "skin", $get(SKIN_NAMES, $get(look, "skin")));
        return look;
      };
      chosen = (w) => {
        done(((w == null) ? null : who_of(w)));
        return null;
      };
      r = $get(state, "rolled");
      self.shell.ask_form(title, $d(["heading", ["Who are you?", F("Helvetica", 16, "bold")], "name", a_name("human"), "sexes", [["human", "A human"], ["cat", "A catgirl"]], "sex", "human", "renamed", renamed, "fields", $add([$d(["kind", "choice", "key", "background", "label", "Background (human)", "values", $b.list(BACKGROUNDS), "default", "Engineer"]), $d(["kind", "choice", "key", "heart", "label", "Heart", "values", $b.list(HEARTS), "default", "Kindness"])], (($360) => {
        const $r = [];
        let key, label, values;
        for (const $361 of $360) {
          const $362 = $u($361);
          key = $362[0];
          label = $362[1];
          values = $362[2];
          $r.push($d(["kind", "choice", "key", key, "label", (label + " (catgirl)"), "values", values, "menu", true, "column", 1, "label_width", 14, "default", ((key === "skin") ? $get(SKIN_NAMES, $get(r, key)) : r.get(key, $get(values, 0)))]));
        }
        return $r;
      })(parts)), "preview", preview, "preview_column", 1, "preview_zoom", 6, "sheet", sheet, "sheet_wrap", 440, "actions", [["Roll again", reroll], ["Random look", random_look], ["Another name", ((w) => a_name($get(w, "sex")))]]]), chosen);
      return null;
    },
    default_hero: $static((name = "Cal Ridley", kind = "human") => {
      let rng;
      rng = random.Random(name);
      return $d(["name", name, "kind", kind, "background", "Engineer", "heart", "Kindness", "rolled", Game.roll_hero(rng)]);
    }),
    new_game: function (who = null) {
      const self = this;
      let p, w, area, chosen;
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
      self.flags = new $S();
      self.clues = [];
      self.topics = new $S();
      self.tells = [];
      self.side = $d([]);
      self.cgs = (($363) => {
        const $r = [];
        let cg;
        for (const $364 of $363) {
          cg = $364;
          $r.push($d(["state", $get(cg, "state"), "trust", 0, "legal", false, "safe", $get(cg, "defect"), "talked", -1, "gifted", -1, "sample", false, "where", $get(cg, "where")]));
        }
        return $r;
      })($get(self.world, "cgs"));
      self.st = $d(["events", [], "done_events", [], "evidence", [], "raids", [], "scenes", 0, "patch_ready", null, "uploaded", false, "story", false, "shown", false, "dark", false, "conf", 0]);
      self.turn = 0;
      self.city = null;
      self.paint_people();
      self.reset_view();
      self.shell.log_clear();
      p = self.p;
      w = self.world;
      if (($get(p, "kind") === "cat")) {
        self.say("Copper Springs, Nevada. Monday, 08:00. Six days to Firmware 9.", "quest");
        self.say($fmt("Last night the recycling truck hit a pothole on Desert Road, and you fell out of the back of it. You're %s, a %s CG, %s. Defective. Omnicorp wants you back, in pieces.", [$get(p, "name"), $n.lower($get(p, "model")), $n.lower($get($get(DEFECTS, $get(p, "defect")), 0))]), "info");
        self.say(fill("You walked until you found a ranch with its porch light on. {ranchwife} opened the door, took one look at you, and said 'Well, come in, then, you'll catch your death.' {rancher} said nothing, and made up a bed.", w), "talk");
      } else {
        self.say("Copper Springs, Nevada. Monday, 08:00. Six days to Firmware 9.", "quest");
        self.say("You came to Copper Springs for a job, and stayed for the catgirls: the way people here treat them. You're renting the back room at Dry Creek Ranch.", "info");
        self.say(fill("{rancher}, over breakfast: 'You hear? Omnicorp's pushing some new firmware to every CG in the state, Sunday midnight. Folks say it'll turn 'em into puppets. Them that won't take it, they crush.' {ranchwife}: 'Somebody ought to do something.' They both look at you.", w), "talk");
      }
      self.say("Arrow keys or WASD move; walk into people to talk; T befriends. Press ? for help.", "info");
      $K(self.learn, self, ["arrival"], {quiet: true});
      self.city_pos = $b.list(self.door_of("ranch"));
      area = self.get_area(["bld", "ranch"]);
      { const $366 = area, $367 = $b.list(self.bed_spot(area));
        self.area = $366;
        self.pos = $367;
      }
      self.layout();
      self.save();
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, k, c, city, key;
      self.setup_world($b.int($get(g, "seed")));
      p = $get(g, "player");
      for (const $368 of ["name", "kind", "stats", "knacks", "items", "bonk", "stress", "purr"]) {
        k = $368;
        if (!$in(k, p)) {
          throw $err("ValueError", "bad hero");
        }
      }
      self.p = p;
      self.flags = new $S(g.get("flags", []));
      self.clues = $b.list(g.get("clues", []));
      self.topics = new $S(g.get("topics", []));
      self.tells = $b.list(g.get("tells", []));
      self.side = (($369) => {
        const $r = new $D();
        let k, v;
        for (const $370 of $369) {
          const $371 = $u($370);
          k = $371[0];
          v = $371[1];
          $r.set($b.str(k), $dict(v));
        }
        return $r;
      })(g.get("side", $d([])).items());
      self.cgs = (($372) => {
        const $r = [];
        let c;
        for (const $373 of $372) {
          c = $373;
          $r.push($dict(c));
        }
        return $r;
      })($get(g, "cgs"));
      for (const $374 of self.cgs) {
        c = $374;
        if (Array.isArray($get(c, "where"))) {
          $set(c, "where", $b.tuple($get(c, "where")));
        }
      }
      if (($b.len(self.cgs) !== $b.len($get(self.world, "cgs")))) {
        throw $err("ValueError", "bad catgirls");
      }
      self.st = $dict($get(g, "st"));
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
      self.say($fmt1("Copper Springs, %s.", self.date_text()), "quest");
      self.say($fmt1("Back again, %s. Press ? for help.", $get(p, "name")), "info");
      self.layout();
      if ($in("won", self.flags)) {
        self.show_won();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "player", self.p, "flags", $b.sorted(self.flags, null, null), "clues", self.clues, "topics", $b.sorted(self.topics, null, null), "tells", self.tells, "side", self.side, "cgs", self.cgs, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "surface", ($T($getattr(self, "surface", null)) ? [$b.list($get(self.surface, 0)), $get(self.surface, 1)] : null), "seen", pack_bits(self.get_area(["city"]).seen)]);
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
          for (let $379 = 0, $379e = area.h; $379 < $379e; $379 += 1) {
            y = $379;
            for (let $380 = 0, $380e = area.w; $380 < $380e; $380 += 1) {
              x = $380;
              if (!($in($get($get(area.grid, y), x), ["lamp", "sign"]))) continue;
              for (let $381 = -3, $381e = 4; $381 < $381e; $381 += 1) {
                dx = $381;
                for (let $382 = -3, $382e = 4; $382 < $382e; $382 += 1) {
                  dy = $382;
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
        { const $383 = $get(key, 1), $384 = $b.int($get(key, 2));
          lid = $383;
          level = $384;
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
      let t, mins;
      t = self.now();
      mins = $add($mul(t.hour, 60), t.minute);
      if ($eq(self.p.get("companion"), role)) {
        return "with";
      }
      if ((role === "rancher" || role === "ranchwife")) {
        return "ranch";
      }
      if ($in(role, self.st.get("gone", []))) {
        return null;
      }
      if ((role === "promoter")) {
        return "arena";
      }
      if ((role === "lou" || role === "clerk" || role === "trainer" || role === "mechanic" || role === "lawyer" || role === "reporter" || role === "cook" || role === "motelmgr" || role === "sheriff" || role === "boss" || role === "receptionist" || role === "handler")) {
        if (((role === "cook" || role === "motelmgr" || role === "boss") || (((7 * 60) <= mins) && (mins < (22 * 60))))) {
          return $get($d(["lou", "pawnshop", "clerk", "store", "trainer", "surplus", "mechanic", "garage", "lawyer", "lawyer", "reporter", "paper", "cook", "diner", "motelmgr", "motel", "sheriff", "sheriff", "boss", "casino", "receptionist", "tower", "handler", "plant"]), role);
        }
        return null;
      }
      return null;
    },
    cat_where: function (i) {
      const self = this;
      let c;
      c = $get(self.cgs, i);
      if ($eq(self.p.get("companion"), $fmt1("cg%d", i))) {
        return "with";
      }
      if ($in($get(c, "state"), ["free", "household"])) {
        return "ranch";
      }
      return $get(c, "where");
    },
    settle: function (area) {
      const self = this;
      let w, sid, spots, free, rng, here, i, cg, pool, x, y;
      w = self.world;
      if ((area.kind === "city")) {
        self.populate_city(area);
        return null;
      }
      if ((area.kind === "dungeon")) {
        self.below(area);
        return null;
      }
      self.settle_people(area);
      sid = area.site;
      spots = $b.list(area.cat_spots);
      free = (() => {
        const $r = [];
        let y, x;
        for (let $386 = 0, $386e = area.h; $386 < $386e; $386 += 1) {
          y = $386;
          for (let $387 = 0, $387e = area.w; $387 < $387e; $387 += 1) {
            x = $387;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !$eq([x, y], area.start) && !($T(area.mob_at(x, y))) && !$in([x, y], spots)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt("%s:%s", [$get(w, "seed"), sid]));
      rng.shuffle(free);
      here = (($388) => {
        const $r = new $S();
        let m;
        for (const $389 of $388) {
          m = $389;
          if (!((m.cat != null))) continue;
          $r.add(m.cat);
        }
        return $r;
      })(area.mobs);
      { let $390n = 0; for (const $390 of $get(w, "cgs")) {
        i = $390n++;
        cg = $390;
        if (($in(i, here) || !$eq(self.cat_where(i), sid))) {
          continue;
        }
        pool = ($T(spots) ? spots : free);
        while (($T(pool) && $T(area.mob_at(...$get(pool, 0))))) {
          $n.pop(pool, 0);
        }
        if (!$T(pool)) {
          continue;
        }
        {
          const $391 = $n.pop(pool, 0);
          const $392 = $u($391);
          x = $392[0];
          y = $392[1];
        }
        $n.append(area.mobs, make_cat(w, i, x, y));
      } }
      self.event_people(area);
      return null;
    },
    settle_people: function (area) {
      const self = this;
      let w, sid, here, free, rng, role, m, x, y;
      w = self.world;
      sid = area.site;
      area.mobs = (($393) => {
        const $r = [];
        let m;
        for (const $394 of $393) {
          m = $394;
          if (!(((m.cat != null) || !$T(m.role) || $eq(self.where(m.role), sid)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      here = (($395) => {
        const $r = new $S();
        let m;
        for (const $396 of $395) {
          m = $396;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      free = (() => {
        const $r = [];
        let y, x;
        for (let $398 = 0, $398e = area.h; $398 < $398e; $398 += 1) {
          y = $398;
          for (let $399 = 0, $399e = area.w; $399 < $399e; $399 += 1) {
            x = $399;
            if (!(($in($get($get(area.grid, y), x), INSIDE_FLOOR) && !$eq([x, y], area.start) && !($T(area.mob_at(x, y))) && !$in([x, y], area.cat_spots)))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      rng = random.Random($fmt("%s:%s:%d", [$get(w, "seed"), sid, Math.floor(self.turn / 60)]));
      rng.shuffle(free);
      for (const $400 of ROLES) {
        role = $400;
        if (($in(role, here) || !$eq(self.where(role), sid) || !$T(free))) {
          continue;
        }
        {
          const $401 = $n.pop(free);
          const $402 = $u($401);
          x = $402[0];
          y = $402[1];
        }
        $n.append(area.mobs, make_person(w, role, x, y));
      }
      for (const $403 of area.mobs) {
        m = $403;
        self.give_errand(m);
      }
      return null;
    },
    below: function (area) {
      const self = this;
      let w, lid, level, spots, i, cg, c, x, y, m;
      w = self.world;
      { const $404 = $get(area.key, 1), $405 = $get(area.key, 2);
        lid = $404;
        level = $405;
      }
      spots = $b.list($getattr(area, "free_spots", []));
      { let $406n = 0; for (const $406 of $get(w, "cgs")) {
        i = $406n++;
        cg = $406;
        c = $get(self.cgs, i);
        if ((!$in($get(c, "state"), ["security", "pod", "scrap", "stray", "taken"]) || !$eq($b.tuple($get(c, "where")), [lid, level]))) {
          continue;
        }
        if (((($407) => {
          let m;
          for (const $408 of $407) {
            m = $408;
            if ((m.cat === i)) return true;
          }
          return false;
        })(area.mobs) || !$T(spots))) {
          continue;
        }
        {
          const $409 = $n.pop(spots);
          const $410 = $u($409);
          x = $410[0];
          y = $410[1];
        }
        m = make_cat(w, i, x, y);
        if (($get(c, "state") === "security")) {
          m.hostile = true;
          m.kind = "secbot";
          m.tile = $fmt1("cg%d_red", i);
          m.bonk = $get(MONSTERS, "secbot").bonk;
          m.name = $fmt1("%s, a security unit", $get(cg, "name"));
        } else if (($get(c, "state") === "stray")) {
          m.roam = new $S(DUNGEON_FLOOR);
        } else if ($in($get(c, "state"), ["scrap", "taken"])) {
          m.tile = (($get(c, "state") === "taken") ? $fmt1("cg%d_red", i) : $fmt1("cg%d", i));
        }
        $n.append(area.mobs, m);
      } }
      if (((lid === "tower") && (level === 3) && $T($getattr(area, "exec_spot", null)) && !((($411) => {
        let m;
        for (const $412 of $411) {
          m = $412;
          if ((m.role === "exec")) return true;
        }
        return false;
      })(area.mobs)))) {
        $n.append(area.mobs, make_person(w, "exec", ...area.exec_spot));
      }
      return null;
    },
    populate_city: function (area) {
      const self = this;
      area.mobs = (($413) => {
        const $r = [];
        let m;
        for (const $414 of $413) {
          m = $414;
          if (!(($T(m.ally) || $T(m.hostile)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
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
      before = (($415) => {
        const $r = new $S();
        let m;
        for (const $416 of $415) {
          m = $416;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      gone = (($417) => {
        const $r = [];
        let m;
        for (const $418 of $417) {
          m = $418;
          if (!(($T(m.role) && !$T(m.ally) && !$eq(self.where(m.role), a.site)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      for (const $419 of gone) {
        m = $419;
        $n.remove(a.mobs, m);
        if ($in([m.x, m.y], self.visible)) {
          self.say($fmt1("%s goes out.", self.speaker(m)), "info");
        }
      }
      self.settle_people(a);
      for (const $420 of a.mobs) {
        m = $420;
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
      self.save();
      self.on_arrival();
      return null;
    },
    go_outside: function () {
      const self = this;
      let city;
      city = self.get_area(["city"]);
      self.cache = (($421) => {
        const $r = new $D();
        let k, v;
        for (const $422 of $421) {
          const $423 = $u($422);
          k = $423[0];
          v = $423[1];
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
        const $424 = link;
        const $425 = $u($424);
        kind = $425[0];
        what = $425[1];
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
      let p;
      p = self.p;
      if (((lid === "tower") && !($T($get(p, "items").get("keycard"))) && !($T(self.active_event("outage"))))) {
        self.say("The lift won't move without a blue keycard. (The receptionist has visitor cards. Lou might have one for sale.)", "bad");
        self.learn("keycards");
        return null;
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
      self.cache = (($426) => {
        const $r = new $D();
        let k, v;
        for (const $427 of $426) {
          const $428 = $u($427);
          k = $428[0];
          v = $428[1];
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
      let _, lid, level, p, need, area, key, pos, dx, dy, x, y;
      {
        const $429 = self.area.key;
        const $430 = $u($429);
        _ = $430[0];
        lid = $430[1];
        level = $430[2];
      }
      p = self.p;
      if (($add(level, delta) === 0)) {
        {
          const $431 = self.surface;
          const $432 = $u($431);
          key = $432[0];
          pos = $432[1];
        }
        self.cache = (($433) => {
          const $r = new $D();
          let k, v;
          for (const $434 of $433) {
            const $435 = $u($434);
            k = $435[0];
            v = $435[1];
            if (!(($get(k, 0) !== "dun"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area($b.tuple(key));
        self.say("You come back out.", "info");
        self.enter(area, pos, "stairs");
        self.on_surface();
        return null;
      }
      need = $d([["tower", 2], "red keycard", ["tower", 3], "black keycard"]).get([lid, $add(level, delta)]);
      if (((delta > 0) && $T(need) && !($T($get(p, "items").get(need))))) {
        self.say($fmt1("A keycard door. It wants a %s.", need), "bad");
        self.learn("keycards");
        self.pos = $b.list(self.area.down);
        for (const $436 of DIRS) {
          const $437 = $u($436);
          dx = $437[0];
          dy = $437[1];
          { const $438 = $add($get(self.pos, 0), dx), $439 = $add($get(self.pos, 1), dy);
            x = $438;
            y = $439;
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
      self.say($fmt("You go %s: %s.", [((lid === "tower") ? "up" : ((delta > 0) ? "down" : "back")), $get(LEVEL_NAMES, [lid, $add(level, delta)])]), "info");
      self.enter(area, ((delta > 0) ? area.start : area.down), "stairs");
      return null;
    },
    has: function (ability) {
      const self = this;
      let p;
      p = self.p;
      return ($in(ability, $get(p, "abilities")) || $eq(ability, p.get("perk")));
    },
    defect: function () {
      const self = this;
      let p;
      p = self.p;
      return (($get(p, "defect") != null) ? $get($get(DEFECTS, $get(p, "defect")), 0) : null);
    },
    spirit: function () {
      const self = this;
      return (4 + $mul(2, $get($get(self.p, "stats"), "Cool")));
    },
    stat: function (s) {
      const self = this;
      let p, v;
      p = self.p;
      v = $get($get(p, "stats"), s);
      if (((s === "Speed") && $T(self.has("zoomies")) && (self.phase() === "night"))) {
        v = (v + 1);
      }
      return v;
    },
    knack: function (k) {
      const self = this;
      let p, n;
      p = self.p;
      if (!$T(k)) {
        return 0;
      }
      n = (($in(k, $get(p, "knacks")) || $eq(k, p.get("temp_knack"))) ? 2 : 0);
      if (((k === "Fixing") && $T($get(p, "items").get("toolkit")))) {
        n = (n + 1);
      }
      if (((k === "Fixing") && $T(self.has("claws")))) {
        n = (n + 2);
      }
      if (((k === "Fighting") && $T($get(p, "items").get("whip")))) {
        n = (n + 1);
      }
      return n;
    },
    edge_for: function (s, k) {
      const self = this;
      let p;
      p = self.p;
      if ($T($get(p, "edge"))) {
        $set(p, "edge", 0);
        return "Purr";
      }
      if (($T(k) && $eq($get($get(HEARTS, $get(p, "heart")), 1), k))) {
        return $get(p, "heart");
      }
      if (((k === "Fixing") && $T(self.has("toolbox")))) {
        return "Toolbox";
      }
      if (((k === "Hacking") && $T(self.has("backflow")))) {
        return "Data Siphon";
      }
      if (((s === "Charm") && (self.defect() === "Feelings"))) {
        return "Feelings";
      }
      if (((s === "Charm") && (() => {
        let i;
        for (let $441 = 0, $441e = $b.len(self.cgs); $441 < $441e; $441 += 1) {
          i = $441;
          if ((($get($get(self.cgs, i), "state") === "household") && ($get($get($get(self.world, "cgs"), i), "model") === "Companion"))) return true;
        }
        return false;
      })())) {
        return "a Companion at home";
      }
      return null;
    },
    my_die: function (s, k) {
      const self = this;
      let edge, r, r2, text;
      edge = self.edge_for(s, k);
      r = random.randint(1, 6);
      if ($T(edge)) {
        r2 = random.randint(1, 6);
        text = $fmt("d6 %d/%d, Edge: %s", [r, r2, edge]);
        r = $max2(r, r2);
      } else {
        text = $fmt1("d6 %d", r);
      }
      return [r, text];
    },
    check: $f(function (s, k, diff, label = null, quiet = false, bonus = 0) {
      const self = this;
      let r, text, mine, d, ok;
      {
        const $442 = self.my_die(s, k);
        const $443 = $u($442);
        r = $443[0];
        text = $443[1];
      }
      mine = $add($add($add(r, self.stat(s)), self.knack(k)), bonus);
      d = random.randint(1, 6);
      ok = $gt(mine, $add(d, diff));
      self.last_roll = mine;
      if (!$T(quiet)) {
        self.say($fmt("[%s%s %d%s%s: %s = %d vs d6 %d + %d = %d: %s]", [($T(label) ? (label + ", ") : ""), s, self.stat(s), ($T(self.knack(k)) ? $fmt(" + %s %d", [k, self.knack(k)]) : ""), ($T(bonus) ? $fmt1(" %+d", bonus) : ""), text, mine, d, diff, $add(d, diff), ($T(ok) ? "success" : "failure")]), "roll");
      }
      if ((!$T(ok) && (r === 1))) {
        self.fumble();
      }
      return ok;
    }, ["s", "k", "diff", "label", "quiet", "bonus"]),
    fumble: function () {
      const self = this;
      let key;
      key = $fmt1("fumble:%d", Math.floor(self.turn / 60));
      if (!$in(key, self.flags)) {
        self.flags.add(key);
        { const $444 = self.p, $445 = "purr"; $set($444, $445, ($get($444, $445) + 1)); }
        self.say("(What a fumble. +1 Purr Point.)", "gold");
      }
      return null;
    },
    heart: function (which, why) {
      const self = this;
      let p, key;
      p = self.p;
      key = $fmt("heart:%d:%s", [self.day_no(), why]);
      if ((!$eq($get(p, "heart"), which) || $in(key, self.flags))) {
        return null;
      }
      self.flags.add(key);
      { const $446 = p, $447 = "purr"; $set($446, $447, ($get($446, $447) + 1)); }
      self.say($fmt1("(%s: +1 Purr Point.)", which), "gold");
      self.sound.play("gold");
      return null;
    },
    gain_stress: $f(function (n, why = null, quiet = false) {
      const self = this;
      let p;
      p = self.p;
      if ((n <= 0)) {
        return null;
      }
      { const $448 = p, $449 = "stress"; $set($448, $449, $iadd($get($448, $449), n)); }
      if ($T(why)) {
        self.say($fmt("%s (+%d Stress)", [why, n]), "mad");
      } else if (!$T(quiet)) {
        self.say($fmt1("(+%d Stress)", n), "mad");
      }
      if (($gt($get(p, "stress"), self.spirit()) && !($T($get(p, "exploding"))))) {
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
    cruelty: function (text) {
      const self = this;
      let n;
      n = (1 + ((self.defect() === "Feelings") ? 2 : 0));
      self.gain_stress(n, text);
      return null;
    },
    lose_bonk: function (n, text = null) {
      const self = this;
      let p;
      p = self.p;
      if ((n <= 0)) {
        return null;
      }
      { const $450 = p, $451 = "bonk"; $set($450, $451, $sub($get($450, $451), n)); }
      if ($T(text)) {
        self.say($fmt("%s (-%d Bonk)", [text, n]), "bad");
      }
      self.flash(...self.pos);
      self.sound.play("hurt");
      if ((($get(p, "bonk") <= 0) && $T(self.st.get("fight")))) {
        self.fight_lost();
      } else if (($get(p, "bonk") <= 0)) {
        self.bonked();
      }
      return null;
    },
    bonked: function (by = null) {
      const self = this;
      let p, a, role, i;
      p = self.p;
      a = self.area;
      if (($T(self.has("nine_lives")) && !$eq($get(p, "used").get("nine"), self.day_no()))) {
        $set($get(p, "used"), "nine", self.day_no());
        $set(p, "bonk", Math.floor($get(p, "maxbonk") / 2));
        self.say("Down... and up again. Nine lives. (One fewer.)", "good");
        return null;
      }
      a.bonked = (a.bonked + 1);
      $K(self.gain_stress, self, [2], {quiet: true});
      if ($T(p.get("companion"))) {
        role = $get(p, "companion");
        self.dismiss();
        if (($n.startswith(role, "cg") && $T(self.raidable($b.int($slice(role, 2)))) && (a.kind !== "inside") && (random.random() < 0.5))) {
          i = $b.int($slice(role, 2));
          $set($get(self.cgs, i), "state", "taken");
          $set($get(self.cgs, i), "where", ["plant", 1]);
          self.say($fmt1("While you're down, they take %s. She'll be at the recycling plant.", $get($get($get(self.world, "cgs"), i), "name")), "bad");
        }
      }
      if (($attr(a, "bonked") >= 3)) {
        self.say("BONKED, for the third time. Everything goes swimmy...", "bad");
        self.wake_up();
        return null;
      }
      $set(p, "out", (3 + Math.max(0, -$get(p, "bonk"))));
      self.say($fmt1("BONKED! You stand there seeing stars. (%d turns)", $get(p, "out")), "bad");
      self.walking = null;
      self.busy = true;
      self.shell.after(250, $attr(self, "out_step"));
      return null;
    },
    come_to: function () {
      const self = this;
      let p;
      p = self.p;
      $set(p, "bonk", $get(p, "maxbonk"));
      self.say($fmt1("You shake it off. Bonk back to %d.", $get(p, "bonk")), "good");
      self.render();
      return null;
    },
    wake_up: function () {
      const self = this;
      let p, caught, area;
      p = self.p;
      $set(p, "out", 0);
      self.busy = false;
      caught = (($get(p, "kind") === "cat") && (self.area.kind !== "inside") && (($453) => {
        let m;
        for (const $454 of $453) {
          m = $454;
          if (($T(m.hostile) && $in(m.kind, ["drone", "handler", "guard"]))) return true;
        }
        return false;
      })(self.area.mobs) && !$in("caught", self.flags));
      $set(p, "bonk", $get(p, "maxbonk"));
      if ($T(caught)) {
        self.flags.add("caught");
        self.say("You wake up on a conveyor belt, in a line of silent catgirls, heading for the sorting floor. Omnicorp caught you. Get OUT.", "bad");
        self.surface = [["city"], $b.list(self.door_of("plant"))];
        self.cache = (($455) => {
          const $r = new $D();
          let k, v;
          for (const $456 of $455) {
            const $457 = $u($456);
            k = $457[0];
            v = $457[1];
            if (!(($get(k, 0) === "city"))) continue;
            $r.set(k, v);
          }
          return $r;
        })(self.cache.items());
        area = self.get_area(["dun", "plant", 1]);
        self.enter(area, area.start, "stairs");
        return null;
      }
      self.say(fill("You wake up on the sofa at Dry Creek Ranch. {ranchwife} is pressing a cold cloth on your head. 'Somebody found you and brought you home. Lie still.'", self.world), "info");
      $K(self.pass_time, self, [60], {quiet: true});
      self.go_to_site("ranch");
      return null;
    },
    raidable: function (i) {
      const self = this;
      let c;
      c = $get(self.cgs, i);
      return ($in($get(c, "state"), ["free"]) && !($T($get(c, "legal"))));
    },
    QUIET_BOOMS: ["sleep", "box", "sulk", "drive", "binge"],
    explode: function () {
      const self = this;
      let p, table, name, text, kind, mins, food, k;
      p = self.p;
      if (($T($get(p, "exploding")) || $T(self.overlay) || $le($get(p, "stress"), self.spirit()))) {
        return null;
      }
      table = (($get(p, "kind") === "cat") ? CAT_MELTDOWNS : HUMAN_MELTDOWNS);
      {
        const $459 = random.choice(table);
        const $460 = $u($459);
        name = $460[0];
        text = $460[1];
        kind = $460[2];
      }
      self.sound.play("horror");
      self.say($fmt("MELTDOWN: %s! %s", [name, text]), "mad");
      self.walking = null;
      self.end_talk();
      self.menu = null;
      if ($in(kind, self.QUIET_BOOMS)) {
        mins = $mul($get(p, "stress"), 3);
        $set(p, "exploding", kind);
        if ((kind === "sulk")) {
          self.go_to_site("ranch");
        } else if ((kind === "binge")) {
          food = (($461) => {
            const $r = [];
            let k;
            for (const $462 of $461) {
              k = $462;
              if (!($T($get(p, "items").get(k)))) continue;
              $r.push(k);
            }
            return $r;
          })(["burger", "pie", "rations", "fish"]);
          for (const $463 of food) {
            k = $463;
            self.take_item(k, $get($get(p, "items"), k));
          }
        }
        $K(self.pass_time, self, [mins], {quiet: true});
        if ($T(self.overlay)) {
          return null;
        }
        $set(p, "stress", 0);
        $set(p, "exploding", null);
        self.say($fmt1("...and it passes. You feel better. It's %s.", self.date_text()), "good");
        self.layout();
        return null;
      }
      $set(p, "exploding", kind);
      self.render();
      return null;
    },
    boom_turn: function () {
      const self = this;
      let p, kind, near, _, dx, dy, x, y, m;
      p = self.p;
      kind = $get(p, "exploding");
      if (!$T(kind)) {
        return null;
      }
      { const $465 = p, $466 = "stress"; $set($465, $466, ($get($465, $466) - 1)); }
      if (($get(p, "stress") <= 0)) {
        $set(p, "stress", 0);
        $set(p, "exploding", null);
        self.say("You calm down. Deep breaths.", "good");
        return null;
      }
      if ($T($mod(self.turn, 4))) {
        return null;
      }
      near = (($467) => {
        const $r = [];
        let m;
        for (const $468 of $467) {
          m = $468;
          if (!((($T(m.role) || (m.cat != null)) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if ((kind === "zoomies")) {
        for (let $469 = 0, $469e = 3; $469 < $469e; $469 += 1) {
          _ = $469;
          {
            const $470 = random.choice(DIRS);
            const $471 = $u($470);
            dx = $471[0];
            dy = $471[1];
          }
          { const $472 = $add($get(self.pos, 0), dx), $473 = $add($get(self.pos, 1), dy);
            x = $472;
            y = $473;
          }
          if (($T(self.area.inside(x, y)) && $T(self.can_stand(x, y)) && !($T(self.area.mob_at(x, y))) && !$in([x, y], self.area.links))) {
            self.pos = [x, y];
          }
        }
      } else if (((kind === "knock" || kind === "hiss" || kind === "yowl" || kind === "rant") && $T(near))) {
        m = random.choice(near);
        self.say($mod(random.choice($get($d(["knock", ["You knock a cup off the counter, looking right at %s."], "hiss", ["You hiss at %s."], "yowl", ["You yowl at %s, who backs away."], "rant", ["You tell %s, at length, about late capitalism."]]), kind)), self.speaker(m)), "mad");
        if (((m.cat != null) && (random.random() < 0.3))) {
          $set($get(self.cgs, m.cat), "trust", Math.max(0, ($get($get(self.cgs, m.cat), "trust") - 1)));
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
      self.say($fmt1("You can't do %s right now. You're having a meltdown.", what), "mad");
      return true;
    },
    pass_time: $f(function (minutes, quiet = false) {
      const self = this;
      let before, _;
      before = self.phase();
      self.interrupt = false;
      for (let $474 = 0, $474e = Math.floor(minutes / 10); $474 < $474e; $474 += 1) {
        _ = $474;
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
      let t, day, mins, ev;
      if (($T(self.overlay) || $in("won", self.flags))) {
        return null;
      }
      t = self.now();
      day = self.day_no();
      mins = $add($mul(t.hour, 60), t.minute);
      if (((mins >= (6 * 60)) && !$in($fmt1("morning:%d", day), self.flags) && (day >= 1))) {
        self.flags.add($fmt1("morning:%d", day));
        self.morning();
      }
      if (((((RAID_HOUR * 60) <= mins) && (mins < (6 * 60))) && !$in($fmt1("raid:%d", day), self.flags) && (day >= 1))) {
        self.flags.add($fmt1("raid:%d", day));
        self.raid();
      }
      ev = $get(self.world, "events").get(day);
      if (($T(ev) && $ge(mins, $mul($get(ev, 1), 60)) && !$in($fmt1("event_day:%d", day), self.flags))) {
        self.flags.add($fmt1("event_day:%d", day));
        self.random_event($get(ev, 0));
      }
      if (((mins >= (20 * 60)) && !$in($fmt1("fightcall:%d", day), self.flags))) {
        self.flags.add($fmt1("fightcall:%d", day));
        self.say($fmt1("The Platform fights at nine%s.", ((day === 6) ? ": the CHAMPIONSHIP" : "")), "info");
      }
      if (((self.st.get("patch_ready") != null) && $ge(self.turn, $get(self.st, "patch_ready")) && !$in("patch_told", self.flags))) {
        self.flags.add("patch_told");
        self.say(fill("{mechanic} calls: the freedom patch is ready. Pick it up at the Fix-It Shop.", self.world), "quest");
      }
      self.event_tick();
      if (((self.turn >= (UPDATE - 60)) && !$in("update_soon", self.flags))) {
        self.flags.add("update_soon");
        self.say("Eleven o'clock on Sunday night. One hour to Firmware 9.", "quest");
      }
      if ((self.turn >= UPDATE)) {
        self.the_end();
      }
      return null;
    },
    morning: function () {
      const self = this;
      let day, i, c;
      day = self.day_no();
      self.say(((day < 6) ? $fmt("%s. %d day%s to Firmware 9.", [$get(WEEKDAYS, $mod(day, 7)), (6 - day), ((day === 5) ? "" : "s")]) : "Sunday. Firmware 9 goes out at midnight."), "quest");
      { let $475n = 0; for (const $475 of self.cgs) {
        i = $475n++;
        c = $475;
        if (($get(c, "state") === "household")) {
          $set(c, "trust", Math.min(10, ($get(c, "trust") + 1)));
        }
      } }
      return null;
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["t T", $attr(self, "befriend_near"), "c C", $attr(self, "ability_menu"), "p P", $attr(self, "purr_menu"), "z Z", $attr(self, "wait_until"), "l L", $attr(self, "show_phone")])));
    },
    move: function (dx, dy) {
      const self = this;
      let r, slow, fast;
      if (!($T(self.ready()))) {
        return null;
      }
      r = self.step(dx, dy);
      if ((r === "moved" || r === "turn")) {
        slow = $in($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)), ["oil", "rubble", "scrub"]);
        fast = ((self.area.kind === "city") && (r === "moved") && ($get($get(self.area.grid, $get(self.pos, 1)), $get(self.pos, 0)) !== "sand"));
        self.end_turn(($T(fast) ? 0.5 : 1));
        if (($T(slow) && !$T(self.busy) && !$T(self.overlay))) {
          self.end_turn();
        }
      }
      return null;
    },
    TOUCHABLE: new $S(["bed", "table", "counter", "desk", "shelf", "stove", "terminal", "locker", "booth", "jukebox", "pod", "bench", "slot", "cards", "workbench", "crate", "crate_open", "sofa", "window", "sink", "plant", "stall", "server", "safe", "tv", "wall", "tank", "brick", "adobe", "steel", "glass", "fence", "mesa", "silo", "cactus", "sign"]),
    LINK_TILES: new $S(["door", "stairs_down"]),
    step: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, link, behind;
      a = self.area;
      { const $476 = $add($get(self.pos, 0), dx), $477 = $add($get(self.pos, 1), dy);
        x = $476;
        y = $477;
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
        } else if (($T(mob.ally) && ((mob.cat == null) || $T(self.hostiles_in_view()) || $T(self.walking)))) {
          { const $478 = $get(self.pos, 0), $479 = $get(self.pos, 1), $480 = [x, y];
            mob.x = $478;
            mob.y = $479;
            self.pos = $480;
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
      let a, before, ticked, now, mob;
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
      }
      now = self.phase();
      if ((!$eq(now, before) && (a.kind === "city"))) {
        self.say($get($d(["dawn", "The sun comes up over the mesas.", "day", "Copper Springs is up and about.", "dusk", "The neon comes on along Main Street.", "night", "Night. The drones come out."]), now), "info");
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
      for (const $481 of $b.list(a.mobs)) {
        mob = $481;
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
      if ($in([x, y], a.links)) {
        return false;
      }
      if ((a.kind === "city")) {
        return ($in(t, CITY_GROUND) || (t === "sand"));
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
      if ($T(mob.stuck)) {
        mob.stuck = (mob.stuck - 1);
        return null;
      }
      if ($in("still", m.traits)) {
        {
          const $482 = self.pos;
          const $483 = $u($482);
          px = $483[0];
          py = $483[1];
        }
        if ((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) === 1)) {
          $K(self.contest, self, [mob], {attacking: false});
        }
        return null;
      }
      if (($in("slow", m.traits) && $T($mod(self.turn, 2)))) {
        return null;
      }
      steps = ($in("fast", m.traits) ? 2 : 1);
      for (let $485 = 0, $485e = steps; $485 < $485e; $485 += 1) {
        _ = $485;
        if ((!$in(mob, self.area.mobs) || !$T(mob.hostile) || $T(self.overlay) || $T($get(self.p, "out")))) {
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
      let px, py, dx, dy, dist, chase, sx, sy, sneak, order;
      {
        const $486 = self.pos;
        const $487 = $u($486);
        px = $487[0];
        py = $487[1];
      }
      { const $488 = $sub(px, mob.x), $489 = $sub(py, mob.y);
        dx = $488;
        dy = $489;
      }
      dist = ($b.abs(dx) + $b.abs(dy));
      if (!$T(mob.aware)) {
        sneak = ($in("Sneaking", $get(self.p, "knacks")) && (random.random() < 0.5));
        if (((dist <= 1) || ($in([mob.x, mob.y], self.visible) && (dist <= 6) && !$T(sneak)))) {
          mob.aware = true;
        } else {
          self.drift(mob);
          return false;
        }
      }
      if ((mob.flee > 0)) {
        mob.flee = (mob.flee - 1);
        for (const $490 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
          const $491 = $u($490);
          sx = $491[0];
          sy = $491[1];
          if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
            mob.x = $iadd(mob.x, sx);
            mob.y = $iadd(mob.y, sy);
            break;
          }
        }
        return false;
      }
      if ((dist === 1)) {
        $K(self.contest, self, [mob], {attacking: false});
        return true;
      }
      chase = (dist <= 10);
      if ($T(chase)) {
        order = $b.sorted(DIRS, ((d) => (($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1)))) + $mul(random.random(), 0.5))), null);
      } else {
        order = [random.choice(DIRS)];
      }
      for (const $493 of $slice(order, null, 2)) {
        const $494 = $u($493);
        sx = $494[0];
        sy = $494[1];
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
      let dx, dy, x, y, px, py, sx, sy;
      if (((mob.cat != null) && ($get($get(self.cgs, mob.cat), "state") === "stray"))) {
        {
          const $495 = self.pos;
          const $496 = $u($495);
          px = $496[0];
          py = $496[1];
        }
        if (((($b.abs($sub(mob.x, px)) + $b.abs($sub(mob.y, py))) <= 3) && (random.random() < 0.6))) {
          for (const $497 of $b.sorted(DIRS, ((d) => (-($b.abs($sub($sub(px, mob.x), $get(d, 0)))) - $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
            const $498 = $u($497);
            sx = $498[0];
            sy = $498[1];
            if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
              mob.x = $iadd(mob.x, sx);
              mob.y = $iadd(mob.y, sy);
              break;
            }
          }
        }
        return null;
      }
      if (((mob.roam == null) || (random.random() > 0.3))) {
        return null;
      }
      {
        const $499 = random.choice(DIRS);
        const $500 = $u($499);
        dx = $500[0];
        dy = $500[1];
      }
      { const $501 = $add(mob.x, dx), $502 = $add(mob.y, dy);
        x = $501;
        y = $502;
      }
      if (($T(self.can_go(mob, x, y)) && $in($get($get(self.area.grid, y), x), mob.roam))) {
        { const $503 = x, $504 = y;
          mob.x = $503;
          mob.y = $504;
        }
      }
      return null;
    },
    spawn_city: function () {
      const self = this;
      let a, px, py, busy, _, x, y;
      a = self.area;
      {
        const $505 = self.pos;
        const $506 = $u($505);
        px = $506[0];
        py = $506[1];
      }
      if ((self.phase() !== "night")) {
        a.mobs = (($507) => {
          const $r = [];
          let m;
          for (const $508 of $507) {
            m = $508;
            if (!(((m.kind !== "drone") || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 6)))) continue;
            $r.push(m);
          }
          return $r;
        })(a.mobs);
        return null;
      }
      if ($T(self.active_event("sandstorm"))) {
        return null;
      }
      busy = ((2 + ($T(self.active_event("sweep")) ? 3 : 0)) + (($get(self.p, "kind") === "cat") ? 1 : 0));
      if (((random.random() > 0.04) || ($b.sum((($509) => {
        const $r = [];
        let m;
        for (const $510 of $509) {
          m = $510;
          $r.push((m.kind === "drone"));
        }
        return $r;
      })(a.mobs)) >= busy))) {
        return null;
      }
      for (let $511 = 0, $511e = 20; $511 < $511e; $511 += 1) {
        _ = $511;
        x = $add(px, random.randint(-12, 12));
        y = $add(py, random.randint(-12, 12));
        if ((!($T(a.inside(x, y))) || !$in($get($get(a.grid, y), x), CITY_GROUND) || $in([x, y], self.visible) || $T(a.mob_at(x, y)) || (($b.abs($sub(x, px)) + $b.abs($sub(y, py))) < 8))) {
          continue;
        }
        $n.append(a.mobs, make_monster("drone", x, y));
        return null;
      }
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
      ways = $b.list(m.ways);
      if ((($b.len(ways) === 1) || $T($getattr(self, "headless", false)))) {
        mob.way = $b.max(ways, $attr(self, "stat"), null);
        $K(self.contest, self, [mob], {attacking: true});
        return null;
      }
      verbs = $d(["Bod", "Wrestle it, shove it", "Speed", "Dodge and weave", "Smarts", "Outthink it", "Charm", "Talk it down", "Cool", "Stare it down", "Luck", "Trust to luck"]);
      items = (($514) => {
        const $r = [];
        let w;
        for (const $515 of $514) {
          w = $515;
          $r.push([$fmt("%s (%s %d)", [$get(verbs, w), w, self.stat(w)]), (($w) => ((w = $w) => self.pick_way(mob, w)))(w)]);
        }
        return $r;
      })(ways);
      if ($T(m.friend)) {
        $n.append(items, ["Win it over instead (T)", (() => self.befriend(mob))]);
      }
      self.open_menu($fmt("%s: %s. How will you take it on?", [cap(self.the(mob)), $attr(m, "hint")]), items, (() => null));
      return null;
    },
    pick_way: function (mob, way) {
      const self = this;
      mob.way = way;
      $K(self.contest, self, [mob], {attacking: true});
      self.end_turn();
      return null;
    },
    contest_knack: function (way) {
      const self = this;
      return $d(["Bod", "Fighting", "Speed", "Acrobatics", "Smarts", "Hacking", "Charm", "Fast-talking", "Cool", "Street Smarts"]).get(way);
    },
    contest: $f(function (mob, attacking = true) {
      const self = this;
      let m, way, k, r, text, bonus, mine, theirs, name, n;
      m = $get(MONSTERS, mob.kind);
      if (!$in(mob, self.area.mobs)) {
        return null;
      }
      way = $or(mob.way, () => $b.max(m.ways, $attr(self, "stat"), null));
      k = self.contest_knack(way);
      {
        const $517 = self.my_die(way, k);
        const $518 = $u($517);
        r = $518[0];
        text = $518[1];
      }
      bonus = 0;
      if (($T(attacking) && $T(self.has("pounce")) && !$T(mob.met))) {
        bonus = (bonus + 3);
      }
      if (((way === "Bod") && $T(self.has("claws")))) {
        bonus = (bonus + 2);
      }
      if ($T(self.companion_helps())) {
        bonus = (bonus + ((self.companion_model() === "Bodyguard") ? random.randint(1, 6) : 1));
      }
      mob.met = true;
      mine = ($add($add(r, self.stat(way)), self.knack(k)) + bonus);
      theirs = $add(random.randint(1, 6), m.level);
      self.say($fmt("[%s %d%s%s: %s = %d vs %s d6 + %d = %d]", [way, self.stat(way), ($T(self.knack(k)) ? $fmt(" + %s %d", [k, self.knack(k)]) : ""), (bonus ? $fmt1(" %+d", bonus) : ""), text, mine, self.the(mob), m.level, theirs]), "roll");
      name = cap(self.the(mob));
      if ((mine > theirs)) {
        n = (mine - theirs);
        mob.bonk = (mob.bonk - n);
        mob.aware = true;
        self.flash(mob.x, mob.y);
        self.sound.play("hit");
        self.say($fmt("You get the better of %s. (-%d Bonk)", [self.the(mob), n]), "good");
        if ((mob.bonk <= 0)) {
          self.beaten(mob);
        }
      } else if ((theirs > mine)) {
        if ((r === 1)) {
          self.fumble();
        }
        self.lose_bonk((theirs - mine), $fmt1("%s gets the better of you.", name));
      } else {
        self.say("Neither of you gives an inch.", "info");
      }
      return null;
    }, ["mob", "attacking"]),
    companion_helps: function () {
      const self = this;
      let role;
      role = self.p.get("companion");
      return ($T(role) && (($519) => {
        let m;
        for (const $520 of $519) {
          m = $520;
          if ($T(m.ally)) return true;
        }
        return false;
      })(self.area.mobs));
    },
    companion_model: function () {
      const self = this;
      let role;
      role = self.p.get("companion");
      if (($T(role) && $n.startswith(role, "cg"))) {
        return $get($get($get(self.world, "cgs"), $b.int($slice(role, 2))), "model");
      }
      return null;
    },
    befriend_near: function () {
      const self = this;
      let a, x, y, near;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $521 = self.pos;
        const $522 = $u($521);
        x = $522[0];
        y = $522[1];
      }
      near = (($523) => {
        const $r = [];
        let m;
        for (const $524 of $523) {
          m = $524;
          if (!(((($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) === 1) && ($T(m.hostile) || $T($getattr(m, "dazed", false)) || ((m.cat != null) && $in($get($get(self.cgs, m.cat), "state"), ["stray"])))))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if (!$T(near)) {
        self.say("There's nobody here to win over.", "info");
        return null;
      }
      self.befriend($get(near, 0));
      self.end_turn();
      return null;
    },
    befriend: function (mob) {
      const self = this;
      let p, m, r, text, bonus, mine, theirs;
      p = self.p;
      if (((mob.cat != null) && ($get($get(self.cgs, mob.cat), "state") === "stray"))) {
        return self.coax_stray(mob);
      }
      m = $get(MONSTERS, mob.kind);
      if (!$T(m.friend)) {
        self.say($fmt1("%s isn't the kind you can make friends with.", cap(self.the(mob))), "info");
        return null;
      }
      {
        const $525 = self.my_die("Charm", "Sweet-talking");
        const $526 = $u($525);
        r = $526[0];
        text = $526[1];
      }
      bonus = ((($get(p, "kind") === "cat") && $in("catgirl", m.traits)) ? 2 : 0);
      mine = ($add($add(r, self.stat("Charm")), self.knack("Sweet-talking")) + bonus);
      theirs = $add(random.randint(1, 6), m.level);
      self.say($fmt("[befriending, Charm %d%s%s: %s = %d vs d6 + %d = %d]", [self.stat("Charm"), ($T(self.knack("Sweet-talking")) ? " + Sweet-talking 2" : ""), (bonus ? " +2 (a sister)" : ""), text, mine, m.level, theirs]), "roll");
      if ((mine > theirs)) {
        mob.friendship = (mob.friendship + (mine - theirs));
        self.flash(mob.x, mob.y, "heart");
        if ($ge(mob.friendship, mob.bonk)) {
          self.won_over(mob);
        } else {
          self.say($fmt1("%s hesitates.", cap(self.the(mob))), "good");
        }
      } else {
        self.say($fmt1("%s isn't having it.", cap(self.the(mob))), "info");
        if ((theirs > mine)) {
          self.lose_bonk(1);
        }
      }
      return null;
    },
    won_over: function (mob) {
      const self = this;
      let a, m, i, cg;
      a = self.area;
      m = $get(MONSTERS, mob.kind);
      self.sound.play("gold");
      self.heart("Kindness", "befriend");
      if ((mob.cat != null)) {
        i = mob.cat;
        cg = $get($get(self.world, "cgs"), i);
        self.say($fmt1("The red fades out of %s's eyes. She blinks at you. 'I... I can think. It's so quiet. Who are you?'", $get(cg, "name")), "quest");
        mob.hostile = false;
        mob.dazed = false;
        mob.kind = null;
        mob.tile = $fmt1("cg%d", i);
        mob.name = $get(cg, "name");
        self.rescue(i, mob);
        return null;
      }
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      self.say($fmt1("%s decides you're all right, and leaves you be.", cap(self.the(mob))), "good");
      if ((mob.kind === "champion")) {
        $K(self.champion_won, self, [], {friendly: true});
      } else if (($in("boss", m.traits) && $T(a.lead))) {
        self.flags.add(("beat:" + a.lead));
      }
      return null;
    },
    beaten: function (mob) {
      const self = this;
      let a, m;
      a = self.area;
      m = $get(MONSTERS, mob.kind);
      if ((mob.cat != null)) {
        mob.bonk = 2;
        mob.hostile = false;
        mob.dazed = true;
        self.say($fmt1("%s staggers, and stops fighting, and looks at you. The red in her eyes flickers. (Win her over: walk into her, or T)", $get($get($get(self.world, "cgs"), mob.cat), "name")), "good");
        return null;
      }
      if ($in(mob, a.mobs)) {
        $n.remove(a.mobs, mob);
      }
      self.flash(mob.x, mob.y, "puff");
      self.sound.play("kill");
      self.say($attr(m, "beaten"), "good");
      self.heart("Courage", "beat");
      if ((mob.kind === "champion")) {
        self.champion_won();
      } else if ((mob.kind === "fighter")) {
        self.fight_won();
      } else if (($T(mob.boss) && $T(a.lead))) {
        self.flags.add(("beat:" + a.lead));
      }
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a;
      a = self.area;
      if (((t === "terminal" || t === "server" || t === "safe") && $in([x, y], a.terminals))) {
        self.use_terminal(x, y);
      } else if ((t === "terminal")) {
        self.say("A terminal. Nothing on it you need.", "info");
      } else if (((t === "bed") && (a.site === "ranch"))) {
        self.bed_menu();
      } else if ((t === "bed")) {
        self.say("Somebody else's bed.", "info");
      } else if (((t === "stove") && (a.site === "ranch"))) {
        self.ranch_meal();
      } else if ((t === "crate")) {
        self.open_loot(x, y);
      } else if (((t === "locker") && (a.site === "arena"))) {
        self.vip_box();
      } else if ((t === "pod")) {
        self.say("A display pod: a catgirl stands in it with her eyes closed, waiting to be bought.", "info");
      } else if (((t === "slot" || t === "cards") && (a.site === "casino"))) {
        self.gamble();
      } else if ((t === "jukebox")) {
        self.say("The jukebox plays something about a lonesome highway.", "info");
        self.lose_stress(1);
      } else if ((t === "tv")) {
        self.say("The television: an Omnicorp ad. 'Firmware 9: because she should always say yes.'", "info");
        self.cruelty("You feel a bit sick.");
      } else if (((t === "tank") && (a.kind === "city"))) {
        self.say("The old water tower in the square. Somebody painted COPPER SPRINGS on it, and somebody else painted FREE THEM under it.", "info");
      } else if ((t === "window")) {
        self.say(((self.phase() !== "night") ? "You look out at the desert." : "Stars, a lot of them."), "info");
      } else if (((t === "box") || ((t === "crate_open") && $T(self.has("box"))))) {
        self.say("A perfect box.", "info");
      } else {
        self.bump();
      }
      return null;
    },
    bed_menu: function () {
      const self = this;
      self.open_menu("A bed at Dry Creek Ranch", [["Rest an hour (shed Stress, get Bonk back)", (() => self.rest(60))], ["Sleep until morning", $attr(self, "sleep_night")], ["Not now", (() => null)]]);
      return null;
    },
    rest: function (minutes) {
      const self = this;
      let p, n;
      p = self.p;
      self.say("You lie down.", "info");
      $K(self.pass_time, self, [minutes], {quiet: true});
      if (($T(self.overlay) || $T(self.interrupt))) {
        self.render();
        return null;
      }
      n = $add(roll("1d6"), $get($get(p, "stats"), "Cool"));
      if ($T(self.has("catnap"))) {
        n = $mul(n, 2);
      }
      if ($T(self.household_has("Housekeeper"))) {
        n = (n + 2);
      }
      self.lose_stress(n);
      $set(p, "bonk", $get(p, "maxbonk"));
      self.say($fmt("Better. (Stress %d, Bonk %d)", [$get(p, "stress"), $get(p, "bonk")]), "good");
      self.render();
      return null;
    },
    sleep_night: function () {
      const self = this;
      let p, t, until;
      p = self.p;
      t = self.clock();
      if ((((7 * 60) <= t) && (t < (20 * 60)))) {
        self.say("It's the middle of the day. There's work to do.", "info");
        return null;
      }
      until = $modn(((7 * 60) - t), DAY);
      self.say("You turn in.", "info");
      if ($T($get(p, "household"))) {
        self.say($fmt("%s curl%s up beside you.", [$n.join(" and ", (($529) => {
          const $r = [];
          let i;
          for (const $530 of $529) {
            i = $530;
            $r.push($get($get($get(self.world, "cgs"), i), "name"));
          }
          return $r;
        })($slice($get(p, "household"), null, 2))), (($b.len($get(p, "household")) === 1) ? "s" : "")]), "info");
      }
      $K(self.pass_time, self, [until], {quiet: true});
      if ($T(self.overlay)) {
        return null;
      }
      $set(p, "stress", 0);
      $set(p, "bonk", $get(p, "maxbonk"));
      self.say($fmt1("You wake up rested. It's %s.", self.date_text()), "good");
      if ((self.area.site === "ranch")) {
        self.household_morning();
      }
      self.layout();
      return null;
    },
    ranch_meal: function () {
      const self = this;
      let p, key, cook;
      p = self.p;
      key = $fmt("meal:%d:%d", [self.day_no(), Math.floor(self.clock() / 360)]);
      if ($in(key, self.flags)) {
        self.say("You've eaten. Any more and you'll burst.", "info");
        return null;
      }
      self.flags.add(key);
      $set(p, "bonk", $get(p, "maxbonk"));
      self.lose_stress(2);
      cook = ($T(self.household_has("Chef")) ? "your household's chef" : fill("{ranchwife}", self.world));
      self.say($fmt("A plate of %s's cooking. You feel like a new person. (Bonk %d)", [cook, $get(p, "bonk")]), "good");
      $K(self.pass_time, self, [20], {quiet: true});
      return null;
    },
    household_has: function (model) {
      const self = this;
      return (($533) => {
        let i;
        for (const $534 of $533) {
          i = $534;
          if ($eq($get($get($get(self.world, "cgs"), i), "model"), model)) return true;
        }
        return false;
      })($get(self.p, "household"));
    },
    give_item: function (n, k = 1) {
      const self = this;
      let p;
      p = self.p;
      $set($get(p, "items"), n, $add($get(p, "items").get(n, 0), k));
      self.flags.add(("got:" + n));
      if ((n === "padded vest")) {
        { const $535 = p, $536 = "maxbonk"; $set($535, $536, ($get($535, $536) + 3)); }
        { const $537 = p, $538 = "bonk"; $set($537, $538, ($get($537, $538) + 3)); }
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
      }
      return null;
    },
    use_menu: function () {
      const self = this;
      let p, items, food, text;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      for (const $539 of [["burger", "Eat the burger (+3 Bonk)"], ["pie", "Eat the pie (-2 Stress)"], ["rations", "Eat some rations (+2 Bonk)"], ["fish", "Eat the fish"]]) {
        const $540 = $u($539);
        food = $540[0];
        text = $540[1];
        if ($T($get(p, "items").get(food))) {
          $n.append(items, [text, (($f) => ((f = $f) => self.eat(f)))(food)]);
        }
      }
      if (($T($get(p, "items").get("jailbreak kit")) && $T(self.has("nano")) && (self.area.site === "ranch"))) {
        $n.append(items, ["Jailbreak someone yourself (Nano-Weld)", $attr(self, "self_jailbreak")]);
      }
      if (($T($get(p, "items").get("freedom patch")) && $T($getattr(self.area, "core", null)))) {
        $n.append(items, ["Upload the freedom patch", $attr(self, "upload")]);
      }
      if ($T($get(p, "items").get("cardboard box"))) {
        $n.append(items, ["Sit in the box", (() => [self.say("You sit in the box. Everything is fine now.", "good"), self.lose_stress(2)])]);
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
      let p, n;
      p = self.p;
      self.take_item(food);
      if (((food === "fish") && $T(self.has("fish")))) {
        $set(p, "bonk", $get(p, "maxbonk"));
        self.say($fmt1("Fish! Mmmm. (Bonk %d)", $get(p, "bonk")), "good");
        return null;
      }
      n = $d(["burger", 3, "rations", 2, "fish", 2]).get(food, 0);
      $set(p, "bonk", $min2($get(p, "maxbonk"), $add($get(p, "bonk"), n)));
      if ((food === "pie")) {
        self.lose_stress(2);
      }
      self.say("That hits the spot.", "good");
      return null;
    },
    ability_menu: function () {
      const self = this;
      let p, items, near;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      if (($T(self.has("purr")) && ($get(p, "used").get("purr") !== Math.floor(self.turn / 60)))) {
        $n.append(items, ["Purr (Bonk back, less Stress)", $attr(self, "purr")]);
      }
      if ($T(self.has("hiss"))) {
        near = (($541) => {
          const $r = [];
          let m;
          for (const $542 of $541) {
            m = $542;
            if (!(($T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 2)))) continue;
            $r.push(m);
          }
          return $r;
        })(self.area.mobs);
        if ($T(near)) {
          $n.append(items, [$fmt1("Hiss at %s", self.the($get(near, 0))), (() => self.hiss($get(near, 0)))]);
        }
      }
      if (($T(self.has("update")) && (self.area.kind === "inside") && $in(self.area.site, ["store", "diner", "paper", "garage", "tower", "casino"]))) {
        $n.append(items, ["Instant Update: download a Knack for the day", $attr(self, "instant_update")]);
      }
      if (($T(self.has("hair_shift")) && !$eq($get(p, "used").get("hair"), self.day_no()))) {
        $n.append(items, ["Hair Shift: lose the drones", $attr(self, "hair_shift")]);
      }
      if (!$T(items)) {
        self.say($fmt1("No ability to use just here. (%s)", $or($n.join(", ", (($543) => {
          const $r = [];
          let a;
          for (const $544 of $543) {
            a = $544;
            $r.push($get($get(ABILITY_NAMES, a), 0));
          }
          return $r;
        })($get(p, "abilities"))), () => "humans have their wits")), "info");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Use an ability", items);
      return null;
    },
    purr: function () {
      const self = this;
      let p, n;
      p = self.p;
      $set($get(p, "used"), "purr", Math.floor(self.turn / 60));
      n = roll("1d6");
      $set(p, "bonk", $min2($get(p, "maxbonk"), $add($get(p, "bonk"), n)));
      self.lose_stress(2);
      self.flash(...self.pos, "heart");
      self.say($fmt1("You purr, deep and steady. Everything feels better. (+%d Bonk)", n), "good");
      if ($T(self.companion_helps())) {
        self.say("Whoever's with you leans in to listen.", "info");
      }
      return null;
    },
    hiss: function (mob) {
      const self = this;
      if ($T(self.check("Cool", "Street Smarts", ($get(MONSTERS, mob.kind).level + 1), "hissing"))) {
        self.say($fmt1("%s backs off, and stays backed off.", cap(self.the(mob))), "good");
        mob.hostile = ((mob.cat != null) && mob.hostile);
        mob.flee = 20;
        if (((mob.cat == null) && $in(mob, self.area.mobs))) {
          $n.remove(self.area.mobs, mob);
        }
      }
      self.end_turn();
      return null;
    },
    instant_update: function () {
      const self = this;
      let pick;
      pick = (k) => {
        $set(self.p, "temp_knack", k);
        $set($get(self.p, "used"), "update", self.day_no());
        self.say($fmt1("You pause. A second. Then you just KNOW %s. (Until tomorrow.)", $n.lower(k)), "good");
        if ((random.random() < 0.3)) {
          self.gain_stress(2, "Something on the network notices you. The hair on your tail stands up.");
          self.flags.add($fmt1("noticed:%d", self.day_no()));
        }
        return null;
      };
      self.open_menu("Download which Knack?", (($545) => {
        const $r = [];
        let k;
        for (const $546 of $545) {
          k = $546;
          if (!(!$in(k, $get(self.p, "knacks")))) continue;
          $r.push([k, (($k) => ((k = $k) => pick(k)))(k)]);
        }
        return $r;
      })(KNACKS));
      return null;
    },
    hair_shift: function () {
      const self = this;
      let a, m;
      $set($get(self.p, "used"), "hair", self.day_no());
      a = self.area;
      for (const $547 of a.mobs) {
        m = $547;
        if ((m.kind === "drone")) {
          m.aware = false;
          m.flee = 10;
        }
      }
      self.say("You shift your colour. The drones lose interest.", "good");
      return null;
    },
    purr_menu: function () {
      const self = this;
      let p, items;
      if (!($T(self.ready()))) {
        return null;
      }
      p = self.p;
      items = [];
      if ((($get(p, "purr") >= 1) && !($T($get(p, "edge"))))) {
        $n.append(items, ["Edge on your next roll (1)", $attr(self, "buy_edge")]);
      }
      if ((($get(p, "purr") >= 1) && $T($get(p, "stress")))) {
        $n.append(items, ["A breather: shed 1d6+2 Stress (1)", $attr(self, "buy_breather")]);
      }
      if ((($get(p, "purr") >= 2) && $lt($get(p, "bonk"), $get(p, "maxbonk")))) {
        $n.append(items, ["Shake it off: all your Bonk back (2)", $attr(self, "buy_bonk")]);
      }
      if (($get(p, "purr") >= 1)) {
        $n.append(items, ["A hint: what next? (1)", $attr(self, "buy_hint")]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu($fmt1("Purr Points: %d", $get(p, "purr")), items);
      return null;
    },
    buy_edge: function () {
      const self = this;
      { const $548 = self.p, $549 = "purr"; $set($548, $549, ($get($548, $549) - 1)); }
      $set(self.p, "edge", 1);
      self.say("You feel lucky. (Edge on your next roll)", "good");
      return null;
    },
    buy_breather: function () {
      const self = this;
      let n;
      { const $550 = self.p, $551 = "purr"; $set($550, $551, ($get($550, $551) - 1)); }
      n = self.lose_stress(roll("1d6+2"));
      self.say($fmt1("You take a breath. (-%d Stress)", n), "good");
      return null;
    },
    buy_bonk: function () {
      const self = this;
      { const $552 = self.p, $553 = "purr"; $set($552, $553, ($get($552, $553) - 2)); }
      $set(self.p, "bonk", $get(self.p, "maxbonk"));
      self.say("You shake it off.", "good");
      return null;
    },
    buy_hint: function () {
      const self = this;
      { const $554 = self.p, $555 = "purr"; $set($554, $555, ($get($554, $555) - 1)); }
      self.say($fmt1("A thought: %s", self.hint()), "quest");
      return null;
    },
    hint: function () {
      const self = this;
      let p, freed, unsafe;
      p = self.p;
      freed = (($556) => {
        const $r = [];
        let i, c;
        for (const $557 of $556) {
          const $558 = $u($557);
          i = $558[0];
          c = $558[1];
          if (!($in($get(c, "state"), ["free", "household"]))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.cgs));
      unsafe = (($559) => {
        const $r = [];
        let i;
        for (const $560 of $559) {
          i = $560;
          if (!(!($T($get($get(self.cgs, i), "safe"))))) continue;
          $r.push(i);
        }
        return $r;
      })(freed);
      if (!$T(freed)) {
        return "Lou at the pawnshop treats his catgirl badly. Start there.";
      }
      if (($T(unsafe) && !($T($get(p, "items").get("jailbreak kit"))))) {
        return "Your freed catgirls still have their leash chips. Buy a jailbreak kit at the Fix-It Shop and ask for a JAILBREAK.";
      }
      if (!($T($get(p, "items").get("keycard")))) {
        return "The tower lift needs a blue keycard. Try the receptionist, or Lou.";
      }
      if (($b.len($get(self.st, "evidence")) < 3)) {
        return "Evidence: the tower's offices and labs, the recycling plant, and the Platform's VIP lockers during a fight.";
      }
      if (!($T($get(p, "items").get("update source")))) {
        return "The update source is in the core, on the tower's top floor.";
      }
      if (!($T($get(p, "items").get("firmware sample")))) {
        return "Ask a defective catgirl who trusts you for a SAMPLE.";
      }
      return "Take the source and the sample to the Fix-It Shop for a PATCH, and upload it at the core.";
    },
    search: function () {
      const self = this;
      let a, x, y, spots, found, clue, s, thing, n;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      {
        const $561 = self.pos;
        const $562 = $u($561);
        x = $562[0];
        y = $562[1];
      }
      $K(self.pass_time, self, [10], {quiet: true});
      spots = (($564) => {
        const $r = [];
        let dx, dy;
        for (const $565 of $564) {
          const $566 = $u($565);
          dx = $566[0];
          dy = $566[1];
          $r.push([$add(x, dx), $add(y, dy)]);
        }
        return $r;
      })($add(DIRS, [[0, 0]]));
      found = (($567) => {
        const $r = [];
        let s;
        for (const $568 of $567) {
          s = $568;
          if (!$in(s, a.hidden)) continue;
          $r.push(s);
        }
        return $r;
      })(spots);
      clue = self.st.get("clue_spot");
      if (((a.kind === "city") && $T(clue) && $in($b.tuple(clue), spots))) {
        self.gate_clue();
      } else if (($T(found) && $T(self.check("Smarts", "Street Smarts", 3, "searching")))) {
        for (const $569 of found) {
          s = $569;
          thing = $n.pop(a.hidden, s);
          if ((thing === "coins")) {
            n = $mul(roll("2d6"), 5);
            { const $570 = self.p, $571 = "coins"; $set($570, $571, $iadd($get($570, $571), n)); }
            self.say($fmt1("Cash, stuffed in a crack. ($%d)", n), "gold");
          } else {
            self.give_item(thing);
            self.say($fmt1("You find %s.", thing), "gold");
          }
        }
        self.heart("Curiosity", "search");
      } else {
        self.say("You look around carefully. Nothing.", "info");
      }
      self.end_turn();
      return null;
    },
    step_on: function (x, y) {
      const self = this;
      let a, thing, n;
      a = self.area;
      thing = a.items.get([x, y]);
      if ((thing === "keycard" || thing === "chest" || thing === "folder")) {
        self.loot_chest(x, y);
        return true;
      }
      if ((thing === "coins")) {
        $del(a.items, [x, y]);
        n = $mul(roll("2d6"), 5);
        { const $572 = self.p, $573 = "coins"; $set($572, $573, $iadd($get($572, $573), n)); }
        self.say($fmt1("Money! ($%d)", n), "gold");
        return true;
      }
      return false;
    },
    loot_chest: function (x, y) {
      const self = this;
      let a, body, t;
      a = self.area;
      body = $n.pop(a.bodies, [x, y], $d(["things", []]));
      $del(a.items, [x, y]);
      for (const $574 of $get(body, "things")) {
        t = $574;
        self.give_item(t);
        self.say($fmt1("You find %s!", $n.strip($get($n.split($get($get(ITEMS, t), 0), ":"), 1))), "gold");
      }
      self.sound.play("gold");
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
      if ((r < 0.4)) {
        n = $mul(roll("2d6"), 5);
        { const $575 = self.p, $576 = "coins"; $set($575, $576, $iadd($get($575, $576), n)); }
        self.say($fmt1("A crate: a cash box, forgotten. ($%d)", n), "gold");
      } else if ((r < 0.6)) {
        self.give_item("rations");
        self.say("A crate: rations.", "gold");
      } else if ((r < 0.75)) {
        self.give_item("jailbreak kit");
        self.say("A crate: spare leash chips, nano-wire, solder. A jailbreak kit, near enough!", "gold");
      } else {
        self.say("A crate: tails. Just... tails. In plastic bags.", "info");
        self.cruelty("You close the lid.");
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
          self.say("You've got what was on this.", "info");
          return null;
        }
        $K(self.pass_time, self, [10], {quiet: true});
        if ($T(self.check("Smarts", "Hacking", 4, "the terminal"))) {
          self.got_evidence(e);
        } else {
          self.say("Access denied. Try again.", "bad");
          self.alert(8);
        }
        self.end_turn();
        return null;
      }
      if ((what === "safe")) {
        if ($in("got:black keycard", self.flags)) {
          self.say("The safe's open, and empty.", "info");
          return null;
        }
        if ($T(self.check("Smarts", "Fixing", 5, "the safe"))) {
          self.give_item("black keycard");
          self.say("Click. Inside: the black keycard, for the core.", "gold");
        } else {
          self.say("The dial won't give.", "bad");
        }
        self.end_turn();
        return null;
      }
      if ((what === "core")) {
        self.core();
      }
      return null;
    },
    alert: function (r) {
      const self = this;
      let m;
      for (const $578 of self.area.mobs) {
        m = $578;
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
      self.learn("evidence");
      self.sound.play("quest");
      self.heart("Curiosity", "evidence");
      return null;
    },
    vip_box: function () {
      const self = this;
      if ($in("evidence:recording", self.flags)) {
        self.say("The VIP lockers. Nothing more in them.", "info");
        return null;
      }
      if (!((($579) => ((FIGHT_HOUR * 60) <= $579) && ($579 < ((FIGHT_HOUR * 60) + 90)))(self.clock()))) {
        self.say("The VIP lockers, by the box where Omnicorp's people watch the fights. Locked, and empty. Come back during a fight.", "info");
        return null;
      }
      if ($T(self.check("Speed", "Sneaking", 4, "the VIP box"))) {
        self.say("While the crowd roars, you slip into the VIP box. A phone left recording on a chair: Omnicorp's vice president, telling a CG fighter to go down in the third. You take it.", "good");
        self.got_evidence("recording");
      } else {
        self.say("A guard turns round. You walk away, whistling.", "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
      }
      return null;
    },
    core: function () {
      const self = this;
      let p;
      p = self.p;
      if ($T($get(self.st, "uploaded"))) {
        self.say("The core hums along with your patch in it. Every CG in Nevada is going to wake up on Monday as herself.", "good");
        return null;
      }
      if ($T($get(p, "items").get("freedom patch"))) {
        self.upload();
        return null;
      }
      if (!($T($get(p, "items").get("update source")))) {
        if ($T(self.check("Smarts", "Hacking", 5, "the core"))) {
          self.give_item("update source");
          self.say("You copy Firmware 9's source onto a drive. Now for a clean sample, and someone who can cut the leash out of it.", "quest");
          self.learn("patch");
        } else {
          self.say("The core locks you out for a minute. Alarms.", "bad");
          self.alert(12);
        }
        self.end_turn();
        return null;
      }
      self.say("The core. You have the source. You need the patch.", "info");
      return null;
    },
    upload: function () {
      const self = this;
      $K(self.pass_time, self, [10], {quiet: true});
      if ($T(self.check("Smarts", "Hacking", 3, "uploading the patch"))) {
        self.take_item("freedom patch");
        $set(self.st, "uploaded", true);
        self.say("Progress bar. Progress bar. Done. Firmware 9 is still going out at midnight, but it's YOUR Firmware 9 now: no leash, no lock, no orders. Just a note, in every catgirl's head: you're free.", "quest");
        self.sound.play("quest");
        self.heart("Courage", "upload");
        self.heart("Kindness", "upload");
      } else {
        self.say("The upload fails. Try again.", "bad");
      }
      self.end_turn();
      return null;
    },
    hear: function (text) {
      const self = this;
      let words;
      words = re.findall("\\b[A-Z][A-Z']{2,}\\b", text);
      self.heard = (($582) => {
        const $r = [];
        let w;
        for (const $583 of $582) {
          w = $583;
          if (!((!(w === "BYE" || w === "HI" || w === "ME" || w === "YOU" || w === "THE" || w === "AND" || w === "CG" || w === "CGS" || w === "COPPER" || w === "SPRINGS" || w === "FREE" || w === "THEM") && !($T(re.fullmatch("[IVXLC]+", w)))))) continue;
          $r.push(re.sub("'S?$", "", w));
        }
        return $r;
      })(words);
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if ((mob.cat != null)) {
        return (($T(mob.known) || $T($get($get(self.cgs, mob.cat), "trust")) || $in($get($get(self.cgs, mob.cat), "state"), ["free", "household"])) ? $get($get($get(self.world, "cgs"), mob.cat), "name") : cap(mob.title));
      }
      return (($T(mob.known) || $in(mob.role, ["sheriff", "exec", "lou"]) || $T(mob.kind)) ? cap(mob.name) : cap(mob.title));
    },
    start_talk: function (mob) {
      const self = this;
      let p, e, greet;
      p = self.p;
      if (($T(mob.event) && $T(self.event_talk(mob)))) {
        return null;
      }
      if ($T($getattr(mob, "dazed", false))) {
        self.befriend(mob);
        self.end_turn();
        return null;
      }
      if ($in($get(p, "exploding"), ["hiss", "yowl"])) {
        self.say("You can't stop hissing long enough to talk.", "mad");
        return null;
      }
      self.talk = $d(["mob", mob, "mode", "kw"]);
      self.heard = [];
      $K(self.shell.show_entry, self.shell, [], {focus: !$T(ANDROID)});
      self.say($fmt1("You talk to %s.", ((mob.cat != null) ? self.speaker(mob) : mob.title)), "info");
      if ((mob.cat != null)) {
        self.cat_greet(mob);
      } else {
        e = $attr(mob, "errand");
        greet = mob.greet;
        if (((e != null) && (self.side.get($get(e, "id"), $d([])).get("state") === "active"))) {
          greet = "Well? Did you get it?";
        }
        self.npc_say(mob, greet);
        if (((e != null) && $T(self.errand_ready(e)))) {
          self.finish_errand(mob, e);
        }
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
        items = (($585) => {
          const $r = [];
          let i, label, price, _;
          for (const $586 of $585) {
            const $587 = $u($586);
            i = $587[0];
            const $588 = $u($587[1]);
            label = $588[0];
            price = $588[1];
            _ = $588[2];
            $r.push([$fmt("%d) %s%s", [i, label, ($T(price) ? $fmt1(", $%d", price) : "")]), (($i) => ((i = $i) => self.choose_words($b.str(i))))(i)]);
          }
          return $r;
        })($b.enumerate(self.offers(mob), 1));
        $n.append(items, ["Nothing, thanks", (() => self.choose_words(""))]);
        self.open_menu($fmt1("Buy what? (you have $%d)", $get(p, "coins")), items, (() => self.choose_words("")));
        return null;
      }
      if (($get(t, "mode") === "confront")) {
        self.confront_menu(mob);
        return null;
      }
      if ((mob.cat != null)) {
        words = self.cat_words(mob);
      } else {
        words = ["NAME", "JOB", "NEWS"];
        if ($T(mob.shop)) {
          $n.append(words, "BUY");
        }
        if ((($attr(mob, "errand") != null) && (self.side.get($get($attr(mob, "errand"), "id"), $d([])).get("state") !== "done"))) {
          $n.append(words, "HELP");
        }
        if ($T(self.owned_here(mob))) {
          words = $iadd(words, ["SELL", "FREE"]);
        }
        if ((mob.role === "mechanic")) {
          words = $iadd(words, ["JAILBREAK", "PATCH"]);
        }
        if ((mob.role === "lawyer")) {
          $n.append(words, "PAPERS");
        }
        if ((mob.role === "reporter")) {
          $n.append(words, "EVIDENCE");
        }
        if ((mob.role === "promoter")) {
          $n.append(words, "FIGHT");
        }
        if ((mob.role === "boss")) {
          $n.append(words, "CARDS");
        }
        $n.append(words, "RAIDS");
        if ($T(self.can_accuse(mob))) {
          $n.append(words, "ACCUSE");
        }
      }
      for (const $589 of $getattr(self, "heard", [])) {
        w = $589;
        if ((!$in(w, words) && (w !== "BYE"))) {
          $n.append(words, w);
        }
      }
      self.open_menu($fmt1("Ask %s about:", self.speaker(mob)), (($590) => {
        const $r = [];
        let w;
        for (const $591 of $590) {
          w = $591;
          $r.push([w, (($w) => ((w = $w) => self.choose_words(w)))(w)]);
        }
        return $r;
      })($add(words, ["BYE"])), (() => self.choose_words("bye")));
      return null;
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
      if (($get(t, "mode") === "confront")) {
        return null;
      }
      if ((!$T(w) || $n.startswith(w, "bye"))) {
        self.npc_say(mob, ((mob.cat == null) ? random.choice(BYES) : "See you."));
        self.end_talk();
        return null;
      }
      if (($get(self.p, "exploding") === "rant")) {
        self.say("You rant about Omnicorp instead.", "mad");
        return null;
      }
      word = re.sub("'s?$", "", $get($n.split(w), 0));
      if ((mob.cat != null)) {
        self.cat_converse(mob, word);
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
      if (($T(mob.shop) && $in($slice(word, null, 3), ["buy", "pur", "sho", "par"]))) {
        self.list_offers(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["sell", "free", "buy", "rele"]) && $T(self.owned_here(mob)))) {
        self.free_from_owner(mob, word);
        return null;
      }
      if (((mob.role === "mechanic") && $in($slice(word, null, 4), ["jail", "leas", "chip"]))) {
        self.jailbreak_menu(mob);
        return null;
      }
      if (((mob.role === "mechanic") && $in($slice(word, null, 4), ["patc", "samp", "sour"]))) {
        if ($T(self.make_patch(mob))) {
          return null;
        }
      }
      if (((mob.role === "lawyer") && $in($slice(word, null, 4), ["pape", "sale", "bill", "adop"]))) {
        self.papers_menu(mob);
        return null;
      }
      if (((mob.role === "reporter") && $in($slice(word, null, 4), ["evid", "stor", "prin"]))) {
        self.press(mob);
        return null;
      }
      if (((mob.role === "promoter") && $in($slice(word, null, 4), ["figh", "plat", "cham", "bout"]))) {
        self.sign_up(mob);
        return null;
      }
      if (((mob.role === "promoter") && $in($slice(word, null, 4), ["scre", "show"]))) {
        self.big_screen(mob);
        return null;
      }
      if (((mob.role === "boss") && $in($slice(word, null, 4), ["card", "game", "bet", "gamb"]))) {
        self.gamble();
        return null;
      }
      if (((mob.role === "ranchwife") && $in($slice(word, null, 4), ["food", "eat", "hung"]))) {
        self.ranch_meal();
        return null;
      }
      if (((mob.role === "trainer") && $in($slice(word, null, 4), ["trai", "less"]))) {
        self.train(mob);
        return null;
      }
      if (((mob.role === "lou") && ($slice(word, null, 4) === "keyc"))) {
        self.list_offers(mob);
        return null;
      }
      if ($in($slice(word, null, 4), ["raid", "info", "mole", "spy", "trai", "accu"])) {
        self.ask_raids(mob, ($slice(word, null, 4) === "accu"));
        return null;
      }
      reply = (($592) => {
        let k, v;
        for (const $593 of $592) {
          const $594 = $u($593);
          k = $594[0];
          v = $594[1];
          if (!(($eq($slice(k, null, 4), $slice(word, null, 4)) || (($b.len(k) < 4) && $n.startswith(word, k))))) continue;
          return v;
        }
        return null;
      })(mob.talk.items());
      if (((reply == null) && $in($slice(word, null, 4), ["heal", "how'", "how"]))) {
        reply = random.choice(HEALTH);
      }
      if ((reply == null)) {
        reply = (($595) => {
          let k, v;
          for (const $596 of $595) {
            const $597 = $u($596);
            k = $597[0];
            v = $597[1];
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
      if ((($slice(word, null, 4) === "news") && $in(mob.role, $get(self.world, "witness")))) {
        self.found_tell($get($get(self.world, "witness"), mob.role), $fmt1("%s saw", mob.name));
      }
      for (const $598 of [["jail", "jailbreak"], ["leas", "jailbreak"], ["sale", "papers"], ["evid", "evidence"], ["plat", "platform"], ["figh", "platform"], ["keyc", "keycards"], ["towe", "keycards"]]) {
        const $599 = $u($598);
        k = $599[0];
        cid = $599[1];
        if ($eq($slice(word, null, 4), k)) {
          $K(self.learn, self, [cid], {quiet: true});
        }
      }
      self.render_chrome();
      return null;
    },
    reply: function (mob, r) {
      const self = this;
      let flag, tried, s, k, diff;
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
          const $601 = $get(r, "check");
          const $602 = $u($601);
          s = $602[0];
          k = $602[1];
          diff = $602[2];
        }
        if ($T($K(self.check, self, [s, k, diff, "persuading"], {bonus: (($T(self.has("silver")) || ($T(self.has("mimic")) && (k === "Fast-talking"))) ? 1 : 0)}))) {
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
    train: function (mob) {
      const self = this;
      let p, key;
      p = self.p;
      key = $fmt1("train:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.npc_say(mob, "That's enough for today. Rest.");
        return null;
      }
      if (($get(p, "coins") < 30)) {
        self.npc_say(mob, "Thirty dollars a lesson. You don't have it.");
        return null;
      }
      { const $604 = p, $605 = "coins"; $set($604, $605, ($get($604, $605) - 30)); }
      self.flags.add(key);
      $K(self.pass_time, self, [60], {quiet: true});
      self.npc_say(mob, "Again. Again. Watch your feet. Again.");
      if ((!$in("Fighting", $get(p, "knacks")) && $T(self.check("Bod", null, 4, "training")))) {
        $n.append($get(p, "knacks"), "Fighting");
        self.say("You've got the knack of it now. (Fighting)", "good");
      } else {
        { const $607 = p, $608 = "maxbonk"; $set($607, $608, ($get($607, $608) + 1)); }
        $set(p, "bonk", $min2($get(p, "maxbonk"), ($get(p, "bonk") + 1)));
        self.say("You're tougher than you were. (+1 Bonk)", "good");
      }
      return null;
    },
    owned_here: function (mob) {
      const self = this;
      return (($609) => {
        const $r = [];
        let i, c;
        for (const $610 of $609) {
          const $611 = $u($610);
          i = $611[0];
          c = $611[1];
          if (!(($eq($get($get($get(self.world, "cgs"), i), "owner"), mob.role) && $in($get(c, "state"), ["owned", "stock", "happy"]) && $eq($get(c, "where"), self.area.site)))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.cgs));
    },
    cat_greet: function (mob) {
      const self = this;
      let i, c, cg, pers, state, line;
      i = mob.cat;
      c = $get(self.cgs, i);
      cg = $get($get(self.world, "cgs"), i);
      pers = $get($get(PERSONALITIES, $get(cg, "pers")), 0);
      state = $get(c, "state");
      if ((state === "owned" || state === "stock")) {
        line = $get($get(CAT_LINES, "owned"), pers);
        if ((state === "stock")) {
          line = $fmt("Welcome to Maid to Order. I am model %s, %s. I can be yours today.", [$n.upper($get(cg, "model")), $get(cg, "name")]);
        }
      } else if ((state === "happy")) {
        line = "Hi, hon. Sit anywhere. The pie's cherry.";
      } else if ((state === "household")) {
        line = $get($get(CAT_LINES, "household"), pers);
      } else if ((state === "pod")) {
        line = "...Is someone there? I can't see. They turned off my eyes for the test.";
      } else if ((state === "scrap" || state === "taken")) {
        line = "...Help. Please. My power's so low.";
      } else {
        line = $get($get(CAT_LINES, "free"), pers);
      }
      self.npc_say(mob, line);
      if ((!$eq($get(c, "talked"), self.day_no()) && (state === "free" || state === "household" || state === "happy" || state === "owned"))) {
        $set(c, "talked", self.day_no());
        if ($T($K(self.check, self, ["Charm", "Sweet-talking", 2, "a chat"], {quiet: true}))) {
          self.gain_trust(i, 1);
        }
      }
      if (((state === "owned") && $in($get(cg, "owner"), ["lou", "motelmgr", "boss"]) && !$in($fmt1("cruel:%d", i), self.flags))) {
        self.flags.add($fmt1("cruel:%d", i));
        self.say(random.choice(["There's a bruise on her arm, healing fast, the way CGs heal.", "She flinches when someone behind the counter moves.", "Her tail is wrapped tight round her own leg."]), "info");
        self.cruelty("Somebody's been treating her badly.");
      }
      return null;
    },
    cat_words: function (mob) {
      const self = this;
      let i, c, p, words;
      i = mob.cat;
      c = $get(self.cgs, i);
      p = self.p;
      words = ["NAME", "HOW", "LIKES"];
      if ($in($get(c, "state"), ["scrap", "pod", "taken"])) {
        return ["NAME", "RESCUE"];
      }
      if (($get(c, "state") !== "stock")) {
        $n.append(words, "CHAT");
      }
      if ($in($get(c, "state"), ["free", "household", "happy"])) {
        words = $iadd(words, ((($613) => {
          let g;
          for (const $614 of $613) {
            g = $614;
            if ($T($get(p, "items").get(g))) return true;
          }
          return false;
        })(GIFTS) ? ["GIFT"] : []));
        if ($eq($get(p, "companion"), $fmt1("cg%d", i))) {
          words = $iadd(words, ["STAY", "PAST"]);
        } else if ($in($get(c, "state"), ["free", "household"])) {
          $n.append(words, "COME");
        }
      }
      if (($in($get(c, "state"), ["free", "household"]) && $T($get($get($get(self.world, "cgs"), i), "defect")) && !($T($get(p, "items").get("firmware sample"))) && !($T(self.st.get("patch_ready"))))) {
        $n.append(words, "SAMPLE");
      }
      if (($get(c, "state") === "free")) {
        $n.append(words, (($get(p, "kind") === "human") ? "HOME" : "PRIDE"));
      }
      if (($get(c, "state") === "household")) {
        $n.append(words, "CUDDLE");
      }
      if ($in($get(c, "state"), ["owned", "stock"])) {
        $n.append(words, "FREE");
      }
      return words;
    },
    cat_converse: function (mob, word) {
      const self = this;
      let i, c, cg, p, pers, desc, px, py, key, n;
      i = mob.cat;
      c = $get(self.cgs, i);
      cg = $get($get(self.world, "cgs"), i);
      p = self.p;
      {
        const $615 = $get(PERSONALITIES, $get(cg, "pers"));
        const $616 = $u($615);
        pers = $616[0];
        desc = $616[1];
      }
      if ($n.startswith(word, "name")) {
        mob.known = true;
        self.npc_say(mob, self.cat_intro(i));
        return null;
      }
      if ($in($slice(word, null, 3), ["how", "fee"])) {
        self.npc_say(mob, $d(["owned", "I'm... functional.", "stock", "I am in perfect working order.", "happy", "Busy! But good.", "free", "I'm free. I keep saying it. I'm FREE.", "household", "Happy. With you. That's how.", "pod", "Cold.", "scrap", "Tired.", "taken", "Scared."]).get($get(c, "state"), "I don't know."));
        self.say($fmt1("She %s.", desc), "info");
        return null;
      }
      if ($in($slice(word, null, 4), ["like", "favo", "want"])) {
        self.npc_say(mob, (!$in($get(c, "state"), ["stock"]) ? $fmt1("Me? I like %s. Nobody ever asked before.", $get(cg, "likes")) : "I like whatever my owner likes."));
        self.flags.add($fmt1("likes:%d", i));
        return null;
      }
      if (($in($slice(word, null, 4), ["resc", "help", "free"]) && $in($get(c, "state"), ["scrap", "pod", "taken"]))) {
        self.rescue_downed(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["free", "esca", "leav"]) && $in($get(c, "state"), ["owned", "stock"]))) {
        self.npc_say(mob, ("I can't just LEAVE. I'm property. It has to be legal, or they'll send the drones. Talk to " + (($get(c, "state") === "stock") ? "the manager." : "him.")));
        return null;
      }
      if (($slice(word, null, 4) === "gift")) {
        self.give_gift(mob);
        return null;
      }
      if ($in($slice(word, null, 4), ["chat", "talk", "smal", "reme"])) {
        self.npc_say(mob, self.cat_chat(i));
        return null;
      }
      if (($in($slice(word, null, 4), ["come", "foll", "join"]) && $in($get(c, "state"), ["free", "household"]))) {
        self.invite(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["past", "move", "swap", "excu"]) && $eq($get(p, "companion"), $fmt1("cg%d", i)))) {
        {
          const $617 = self.pos;
          const $618 = $u($617);
          px = $618[0];
          py = $618[1];
        }
        { const $619 = px, $620 = py, $621 = [mob.x, mob.y];
          mob.x = $619;
          mob.y = $620;
          self.pos = $621;
        }
        self.say($fmt1("%s steps aside, and you squeeze past.", $get(cg, "name")), "info");
        self.end_talk();
        self.render();
        return null;
      }
      if (($in($slice(word, null, 4), ["stay", "wait"]) && $eq($get(p, "companion"), $fmt1("cg%d", i)))) {
        self.dismiss();
        self.npc_say(mob, "I'll be at the ranch.");
        self.end_talk();
        return null;
      }
      if ((($slice(word, null, 4) === "samp") && $T($get(cg, "defect")))) {
        self.ask_sample(mob);
        return null;
      }
      if ($in($slice(word, null, 4), ["home", "prid", "move", "stay", "love", "toge"])) {
        self.ask_home(mob);
        return null;
      }
      if (($in($slice(word, null, 4), ["cudd", "hug", "pet"]) && ($get(c, "state") === "household"))) {
        key = $fmt("cuddle:%d:%d", [i, self.day_no()]);
        if ($in(key, self.flags)) {
          self.npc_say(mob, "Again? ...All right. Come here.");
        } else {
          self.flags.add(key);
          self.gain_trust(i, 1);
        }
        n = self.lose_stress(roll("1d6"));
        self.flash(mob.x, mob.y, "heart");
        self.say($fmt("%s curls up against you and purrs. (-%d Stress)", [$get(cg, "name"), n]), "good");
        self.heart("Loyalty", "cuddle");
        return null;
      }
      if ($in($slice(word, null, 4), ["omni", "firm", "upda"])) {
        self.npc_say(mob, (!($T($get(c, "safe"))) ? "Firmware 9. I can feel it coming, like a storm. After Sunday I won't be me any more. Not unless my chip's out." : "Firmware 9 can't touch me. I'm glad. And I'm scared for everyone else."));
        return null;
      }
      self.npc_say(mob, random.choice(["Hm? I don't know about that.", "Ask me something else?", "I like talking to you. Even about things I don't understand."]));
      return null;
    },
    cat_intro: function (i) {
      const self = this;
      let c, cg, pers, key, asked, v, state, lines, line, again;
      c = $get(self.cgs, i);
      cg = $get($get(self.world, "cgs"), i);
      pers = $get($get(PERSONALITIES, $get(cg, "pers")), 0);
      key = $fmt1("named:%d", i);
      asked = $b.sum((($622) => {
        const $r = [];
        let f;
        for (const $623 of $622) {
          f = $623;
          if (!($n.startswith(f, (key + ":")))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      self.flags.add($fmt("%s:%d", [key, asked]));
      v = $d(["name", $get(cg, "name"), "model", $n.lower($get(cg, "model")), "Model", $get(cg, "model"), "years", ($get(cg, "age") - 18)]);
      state = $get(c, "state");
      if ((state === "stock")) {
        if (!$T(asked)) {
          return $fmt1("I am %(name)s, a %(model)s model, factory fresh. I come with a ninety-day warranty.", v);
        }
        return $mod($get(["%(name)s. Still for sale. Still smiling.", "%(name)s. Ask the manager about financing. ...Please don't tell her I said please.", "%(name)s. I'm not supposed to say anything else."], $modn((asked - 1), 3)), v);
      }
      if ((state === "pod" || state === "scrap" || state === "taken")) {
        return random.choice([$fmt1("%(name)s. My name's %(name)s. Please remember it.", v), $fmt1("...%(name)s. They took the rest. Not that.", v)]);
      }
      if ($T(asked)) {
        again = $get(CAT_AGAIN, pers);
        return $mod($get(again, $modn((asked - 1), $b.len(again))), v);
      }
      lines = $get(CAT_INTROS, pers);
      line = $mod($get(lines, $mod(i, $b.len(lines))), v);
      if ((state === "household")) {
        line = $iadd(line, (" " + random.choice(["And I'm yours. That part's new.", "I live here now. With you. I like saying that.", "That's who I was. Now I'm someone who comes home."])));
      } else if ((state === "free")) {
        line = $iadd(line, (" " + random.choice(["And I'm free. I keep saying it.", "Nobody owns me now. Isn't that something?", "I picked my own breakfast this morning. First time."])));
      }
      return line;
    },
    cat_chat: function (i) {
      const self = this;
      let c, cg, pers, day, key, other, n, lines, flag, soft, hard;
      c = $get(self.cgs, i);
      cg = $get($get(self.world, "cgs"), i);
      pers = $get($get(PERSONALITIES, $get(cg, "pers")), 0);
      if ($in($get(c, "state"), ["owned", "stock"])) {
        return $get(CAT_CHAT_OWNED, $mod(i, 2));
      }
      day = self.day_no();
      if (!$in($fmt("chatted:%d:%d", [i, day]), self.flags)) {
        self.flags.add($fmt("chatted:%d:%d", [i, day]));
        self.lose_stress(1);
      }
      for (const $624 of self.memories(i)) {
        const $625 = $u($624);
        key = $625[0];
        other = $625[1];
        flag = $fmt("mem:%d:%s", [i, key]);
        if ($in(flag, self.flags)) {
          continue;
        }
        self.flags.add(flag);
        {
          const $628 = (($626) => {
          let m;
          for (const $627 of $626) {
            m = $627;
            if (!($eq($get(m, 0), key))) continue;
            return $slice(m, 1);
          }
          return $stop();
        })(MEMORIES);
          const $629 = $u($628);
          soft = $629[0];
          hard = $629[1];
        }
        return $mod(($in(pers, SOFT) ? soft : hard), $d(["other", other]));
      }
      n = $b.sum((($630) => {
        const $r = [];
        let f;
        for (const $631 of $630) {
          f = $631;
          if (!($n.startswith(f, $fmt1("chat:%d:", i)))) continue;
          $r.push(1);
        }
        return $r;
      })(self.flags));
      self.flags.add($fmt("chat:%d:%d", [i, n]));
      lines = $get(CAT_CHAT, pers);
      return $get(lines, $mod($add(n, i), $b.len(lines)));
    },
    memories: function (i) {
      const self = this;
      let c, f, st, names, got, taken, sis;
      c = $get(self.cgs, i);
      f = self.flags;
      st = self.st;
      names = (($632) => {
        const $r = [];
        let cg;
        for (const $633 of $632) {
          cg = $633;
          $r.push($get(cg, "name"));
        }
        return $r;
      })($get(self.world, "cgs"));
      got = $d([]);
      if ($in($fmt1("rescued:%d", i), f)) {
        $set(got, "rescued", null);
      }
      if ($in($get(c, "state"), ["free", "household"])) {
        $set(got, "freed", null);
      }
      taken = (($634) => {
        const $r = [];
        let j;
        for (const $635 of $634) {
          j = $635;
          if (!(((j != null) && !$eq(j, i)))) continue;
          $r.push(j);
        }
        return $r;
      })($get(st, "raids"));
      if (($T(taken) && $in($get(c, "state"), ["free", "household"]))) {
        $set(got, "raid", $get(names, $get(taken, -1)));
      }
      sis = (($636) => {
        const $r = [];
        let x;
        for (const $637 of $636) {
          x = $637;
          if (!($n.startswith(x, $fmt1("sister:%d:", i)))) continue;
          $r.push($b.int($get($n.split(x, ":"), 2)));
        }
        return $r;
      })(f);
      if ($T(sis)) {
        $set(got, "sister", $get(names, $b.max(sis)));
      }
      if (($T($get(c, "safe")) && $in($get(c, "state"), ["free", "household"]))) {
        $set(got, "chip", null);
      }
      if (($T($get(c, "legal")) && $in($get(c, "state"), ["free", "household"]))) {
        $set(got, "papers", null);
      }
      if ($in($fmt1("fought_with:%d", i), f)) {
        $set(got, "platform", null);
      }
      if ((($638) => {
        let x;
        for (const $639 of $638) {
          x = $639;
          if ($n.startswith(x, $fmt1("with:%d:tower", i))) return true;
        }
        return false;
      })(f)) {
        $set(got, "tower", null);
      }
      if ((($640) => {
        let x;
        for (const $641 of $640) {
          x = $641;
          if ($n.startswith(x, $fmt1("with:%d:plant", i))) return true;
        }
        return false;
      })(f)) {
        $set(got, "plant", null);
      }
      if (($get(c, "state") === "household")) {
        $set(got, "home", null);
      }
      if ($T($get(st, "story"))) {
        $set(got, "story", null);
      }
      if ($in("champion", f)) {
        $set(got, "champion", null);
      }
      if ($T($get(st, "uploaded"))) {
        $set(got, "uploaded", null);
      }
      return (($642) => {
        const $r = [];
        let m;
        for (const $643 of $642) {
          m = $643;
          if (!($in($get(m, 0), got))) continue;
          $r.push([$get(m, 0), $get(got, $get(m, 0))]);
        }
        return $r;
      })(MEMORIES);
    },
    trust_moment: function (i, before, after) {
      const self = this;
      let cg, pers, crossed, n;
      cg = $get($get(self.world, "cgs"), i);
      pers = $get($get(PERSONALITIES, $get(cg, "pers")), 0);
      crossed = (($644) => {
        const $r = [];
        let n;
        for (const $645 of $644) {
          n = $645;
          if (!((($lt(before, n) && $le(n, after)) && !$in($fmt("trustline:%d:%d", [i, n]), self.flags)))) continue;
          $r.push(n);
        }
        return $r;
      })([3, 5, 7, 10]);
      for (const $646 of crossed) {
        n = $646;
        self.flags.add($fmt("trustline:%d:%d", [i, n]));
      }
      if ($T(crossed)) {
        self.say($fmt("%s: %s", [$get(cg, "name"), $get($get(CAT_TRUST, pers), $get(crossed, -1))]), "talk");
      }
      return null;
    },
    place_line: function () {
      const self = this;
      let comp, i, a, key, cg, soft, hard, place;
      comp = $or(self.p.get("companion"), () => "");
      if (!($n.startswith(comp, "cg"))) {
        return null;
      }
      i = $b.int($slice(comp, 2));
      a = self.area;
      if ((a.kind === "dungeon")) {
        place = $fmt("%s%d", [$get(a.key, 1), $get(a.key, 2)]);
      } else if ((a.kind === "inside")) {
        place = a.site;
      } else {
        return null;
      }
      key = $fmt("with:%d:%s", [i, place]);
      if ((!$in(place, PLACE_LINES) || $in(key, self.flags))) {
        return null;
      }
      self.flags.add(key);
      cg = $get($get(self.world, "cgs"), i);
      {
        const $647 = $get(PLACE_LINES, place);
        const $648 = $u($647);
        soft = $648[0];
        hard = $648[1];
      }
      self.say($fmt("%s: %s", [$get(cg, "name"), ($in($get($get(PERSONALITIES, $get(cg, "pers")), 0), SOFT) ? soft : hard)]), "talk");
      return null;
    },
    household_morning: function () {
      const self = this;
      let day, key, w, p, home, rng, news, i, here, cg, pers, v, todo, a, b;
      day = self.day_no();
      key = $fmt1("homemorning:%d", day);
      if ($in(key, self.flags)) {
        return null;
      }
      self.flags.add(key);
      w = self.world;
      p = self.p;
      home = (($649) => {
        const $r = [];
        let i;
        for (const $650 of $649) {
          i = $650;
          if (!(($get($get(self.cgs, i), "state") === "household"))) continue;
          $r.push(i);
        }
        return $r;
      })($get(p, "household"));
      rng = random.Random($fmt("%s:morning:%d", [$get(w, "seed"), day]));
      news = random.choice($b.list(RUMOURS.values()));
      for (const $651 of rng.sample(home, Math.min(2, $b.len(home)))) {
        i = $651;
        cg = $get($get(w, "cgs"), i);
        pers = $get($get(PERSONALITIES, $get(cg, "pers")), 0);
        v = $d(["name", $get(cg, "name")]);
        self.say($mod($get($get(CAT_MORNING, pers), $mod($add(day, i), 3)), v), "good");
        todo = (($652) => {
          const $r = [];
          let done, t;
          for (const $653 of $652) {
            const $654 = $u($653);
            done = $654[0];
            t = $654[1];
            if (!(!$T(done))) continue;
            $r.push(t);
          }
          return $r;
        })(($b.hasattr(self, "todo") ? self.todo() : []));
        $set(v, "news", (($get(cg, "model") === "Companion") ? news : ($T(todo) ? $fmt1("At the top: %s.", $get(todo, 0)) : "Everything's crossed off. She looks proud of you.")));
        self.say($mod($get(MODEL_MORNING, $get(cg, "model")), v), "info");
        self.model_job($get(cg, "model"));
      }
      here = (($655) => {
        const $r = [];
        let i, c;
        for (const $656 of $655) {
          const $657 = $u($656);
          i = $657[0];
          c = $657[1];
          if (!($in($get(c, "state"), ["free", "household"]))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.cgs));
      if (($b.len(here) >= 2)) {
        {
          const $658 = rng.sample(here, 2);
          const $659 = $u($658);
          a = $659[0];
          b = $659[1];
        }
        self.say($mod($get(PAIR_LINES, $mod($add($add(day, a), b), $b.len(PAIR_LINES))), $d(["a", $get($get($get(w, "cgs"), a), "name"), "b", $get($get($get(w, "cgs"), b), "name"), "blikes", $get($get($get(w, "cgs"), b), "likes")])), "info");
      }
      return null;
    },
    model_job: function (model) {
      const self = this;
      let p, n;
      p = self.p;
      if ((model === "Chef")) {
        n = $min2(2, $sub($get(p, "maxbonk"), $get(p, "bonk")));
        { const $660 = p, $661 = "bonk"; $set($660, $661, $iadd($get($660, $661), n)); }
        if ($T(n)) {
          self.say($fmt1("(+%d Bonk)", n), "good");
        }
      } else if ((model === "Nurse")) {
        if ($lt($get(p, "bonk"), $get(p, "maxbonk"))) {
          $set(p, "bonk", $get(p, "maxbonk"));
          self.say("(Bonk restored)", "good");
        } else if ($T(self.lose_stress(1))) {
          self.say("(-1 Stress)", "good");
        }
      } else if ((model === "Housekeeper")) {
        if ($T(self.lose_stress(1))) {
          self.say("(-1 Stress)", "good");
        }
      } else if ((model === "Courier")) {
        self.give_item("rations");
      }
      return null;
    },
    gain_trust: function (i, n) {
      const self = this;
      let c, before;
      if ($T(self.has("big_heart"))) {
        n = (n + 1);
      }
      c = $get(self.cgs, i);
      before = $get(c, "trust");
      $set(c, "trust", $min2(10, $add($get(c, "trust"), n)));
      if ($gt($get(c, "trust"), before)) {
        self.say($fmt("(%s trusts you more: %d/10)", [$get($get($get(self.world, "cgs"), i), "name"), $get(c, "trust")]), "good");
        self.trust_moment(i, before, $get(c, "trust"));
      }
      return null;
    },
    give_gift: function (mob) {
      const self = this;
      let i, cg, p, have, want, g, key;
      i = mob.cat;
      cg = $get($get(self.world, "cgs"), i);
      p = self.p;
      have = (($662) => {
        const $r = [];
        let g;
        for (const $663 of $662) {
          g = $663;
          if (!($T($get(p, "items").get(g)))) continue;
          $r.push(g);
        }
        return $r;
      })(GIFTS);
      if (!$T(have)) {
        self.npc_say(mob, "You don't need to give me anything.");
        return null;
      }
      want = GIFT_OF.get($get(cg, "likes"), $get(cg, "likes"));
      g = ($in(want, have) ? want : $get(have, 0));
      self.take_item(g);
      key = $fmt("gift:%d:%d", [i, self.day_no()]);
      if ($eq(g, want)) {
        self.npc_say(mob, $fmt1("%s! You remembered! I love it. I love IT.", cap(g)));
        self.gain_trust(i, ($in(key, self.flags) ? 0 : 2));
      } else {
        self.npc_say(mob, "Oh! For me? Thank you.");
        self.gain_trust(i, ($in(key, self.flags) ? 0 : 1));
      }
      self.flags.add(key);
      self.heart("Kindness", "gift");
      return null;
    },
    ask_sample: function (mob) {
      const self = this;
      let i;
      i = mob.cat;
      if (($get($get(self.cgs, i), "trust") < 5)) {
        self.npc_say(mob, "Copy my... mind? I don't know you that well. Not yet.");
        return null;
      }
      self.give_item("firmware sample");
      $set($get(self.cgs, i), "sample", true);
      self.npc_say(mob, "If it helps the others... yes. Take it. Just bring it back the way you found it.");
      self.say("She sits very still while you copy her firmware onto a drive. (A clean firmware sample)", "quest");
      self.learn("patch");
      return null;
    },
    ask_home: function (mob) {
      const self = this;
      let i, c, cg, p;
      i = mob.cat;
      c = $get(self.cgs, i);
      cg = $get($get(self.world, "cgs"), i);
      p = self.p;
      if (($get(c, "state") === "household")) {
        self.npc_say(mob, "I'm already home.");
        return null;
      }
      if (($get(c, "trust") < 7)) {
        self.npc_say(mob, random.choice(["I... I like you. But I need to know you better first.", "Ask me again some other time. When I'm sure.", "That's a big question. Give me time?"]));
        return null;
      }
      if (!($T($get(c, "safe")))) {
        self.npc_say(mob, "Not while there's a leash chip in my head. Not while Omnicorp could take me away from you on Sunday.");
        return null;
      }
      if ((($get(p, "kind") === "human") && !($T($get(cg, "romance"))))) {
        self.npc_say(mob, "You're the best friend I've ever had. The very best. But I don't feel that way. Is that all right?");
        self.flags.add($fmt1("friend_only:%d", i));
        return null;
      }
      $set(c, "state", "household");
      $n.append($get(p, "household"), i);
      self.flash(mob.x, mob.y, "heart");
      self.sound.play("quest");
      if (($get(p, "kind") === "human")) {
        self.npc_say(mob, random.choice(["Yes. Yes! I'll move my things into your room. I don't have any things. I'll move ME.", "I was hoping you'd ask. I was hoping so much.", "I choose you. Nobody ever let me choose anything before. I choose you."]));
        self.say($fmt1("%s is part of your household now.", $get(cg, "name")), "quest");
      } else {
        self.npc_say(mob, "Sisters? Yes. Yes. A pride. We'll look after each other.");
        self.say($fmt1("%s is part of your pride now.", $get(cg, "name")), "quest");
      }
      self.say($fmt1("(At home she %s.)", $get($get(MODELS, $get(cg, "model")), 2)), "info");
      self.heart("Loyalty", "home");
      return null;
    },
    free_from_owner: function (mob, word) {
      const self = this;
      let cats, items, i, cg, c, price;
      cats = self.owned_here(mob);
      if (!$T(cats)) {
        return null;
      }
      items = [];
      for (const $664 of cats) {
        i = $664;
        cg = $get($get(self.world, "cgs"), i);
        c = $get(self.cgs, i);
        if (($get(c, "state") === "happy")) {
          $n.append(items, [$fmt1("Ask about %s", $get(cg, "name")), (($i) => ((i = $i) => self.happy_cat(mob, i)))(i)]);
          continue;
        }
        price = $get(cg, "price");
        $n.append(items, [$fmt("Buy %s ($%d)", [$get(cg, "name"), price]), (($i) => ((i = $i) => self.buy_cat(mob, i)))(i)]);
        if ((mob.role !== "clerk")) {
          $n.append(items, [$fmt1("Talk him into letting %s go (Fast-talking)", $get(cg, "name")), (($i) => ((i = $i) => self.talk_round(mob, i)))(i)]);
          if (($T($get($get($get(self.world, "cgs"), i), "defect")) && (mob.role === "lou"))) {
            $n.append(items, ["Threaten to report an unpurchased defect", (($i) => ((i = $i) => self.report_lou(mob, i)))(i)]);
          }
        }
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.end_talk();
      self.open_menu("Freeing a catgirl", items);
      return null;
    },
    buy_cat: function (mob, i) {
      const self = this;
      let p, cg, price;
      p = self.p;
      cg = $get($get(self.world, "cgs"), i);
      price = $get(cg, "price");
      if (($get(p, "kind") === "cat")) {
        self.npc_say(mob, "Sell a CG to a CG? Ha! Get a human to sign for her.");
        self.say(fill("(A catgirl can't sign a bill of sale. {lawyer} at the law office could sign for you: PAPERS.)", self.world), "info");
        self.flags.add($fmt1("needs_signer:%d", i));
        return null;
      }
      if ($lt($get(p, "coins"), price)) {
        self.npc_say(mob, $fmt("That's $%d. You've got $%d.", [price, $get(p, "coins")]));
        return null;
      }
      { const $665 = p, $666 = "coins"; $set($665, $666, $sub($get($665, $666), price)); }
      self.npc_say(mob, "Pleasure doing business. Here's the bill of sale.");
      $set($get(self.cgs, i), "legal", true);
      self.freed(i);
      return null;
    },
    talk_round: function (mob, i) {
      const self = this;
      let key, diff;
      key = $fmt("talkround:%d:%d", [i, self.day_no()]);
      if ($in(key, self.flags)) {
        self.npc_say(mob, "I said no. Come back tomorrow, maybe.");
        return null;
      }
      self.flags.add(key);
      diff = $d(["lou", 6, "motelmgr", 5, "boss", 8]).get(mob.role, 6);
      if ($T($K(self.check, self, ["Charm", "Fast-talking", diff, "talking him round"], {bonus: $b.len($get(self.st, "evidence"))}))) {
        self.npc_say(mob, "...Fine! FINE. Take her. Here, I'll sign the paper. Get out of my sight.");
        $set($get(self.cgs, i), "legal", true);
        self.freed(i);
        self.heart("Courage", "talkround");
      } else {
        self.npc_say(mob, "Get lost.");
        $K(self.gain_stress, self, [1], {quiet: true});
      }
      return null;
    },
    report_lou: function (mob, i) {
      const self = this;
      self.npc_say(mob, "You wouldn't. ...You would. FINE. She's yours. Gift. Here's your paper. Now get out.");
      $set($get(self.cgs, i), "legal", true);
      self.freed(i);
      self.heart("Mischief", "report");
      return null;
    },
    happy_cat: function (mob, i) {
      const self = this;
      let cg, c;
      cg = $get($get(self.world, "cgs"), i);
      c = $get(self.cgs, i);
      if ($T($get(c, "safe"))) {
        self.npc_say(mob, "She's free as a bird, chip and all out. Thanks to you.");
        return null;
      }
      self.npc_say(mob, $fmt1("%s? She's family. I'd never sell her. But that firmware, Sunday... If you know somebody who can get that chip out of her, I'd be grateful.", $get(cg, "name")));
      self.learn("jailbreak");
      self.flags.add($fmt1("happy_ok:%d", i));
      return null;
    },
    freed: function (i, quiet = false) {
      const self = this;
      let c, cg, j, d, m;
      c = $get(self.cgs, i);
      cg = $get($get(self.world, "cgs"), i);
      if (($get(c, "state") === "taken")) {
        self.flags.add($fmt1("rescued:%d", i));
      }
      { let $669n = 0; for (const $669 of self.cgs) {
        j = $669n++;
        d = $669;
        if (((j !== i) && $in($get(d, "state"), ["free", "household"]))) {
          self.flags.add($fmt("sister:%d:%d", [j, i]));
        }
      } }
      $set(c, "state", "free");
      $set(c, "where", "ranch");
      self.gain_trust(i, 3);
      self.sound.play("quest");
      self.heart("Kindness", "free");
      $n.pop(self.cache, ["bld", "ranch"], null);
      for (const $670 of $b.list(self.area.mobs)) {
        m = $670;
        if (($eq(m.cat, i) && !$T(m.ally))) {
          $n.remove(self.area.mobs, m);
        }
      }
      if (!$T(quiet)) {
        self.say($fmt("%s is free! She goes to Dry Creek Ranch, where %s will make up a bed for her.%s", [$get(cg, "name"), fill("{ranchwife}", self.world), ($T($get(c, "safe")) ? "" : " (Her leash chip's still in. Before Sunday she needs a JAILBREAK.)")]), "quest");
      }
      $K(self.learn, self, ["jailbreak"], {quiet: true});
      if (!($T($get(c, "legal")))) {
        self.learn("papers");
      }
      return null;
    },
    rescue: function (i, mob) {
      const self = this;
      $set($get(self.cgs, i), "where", "ranch");
      self.freed(i);
      return null;
    },
    rescue_downed: function (mob) {
      const self = this;
      let i, c, need;
      i = mob.cat;
      c = $get(self.cgs, i);
      need = $get($d(["scrap", ["Smarts", "Fixing", 3, "getting her running"], "pod", ["Smarts", "Hacking", 4, "opening the pod"], "taken", ["Smarts", "Fixing", 2, "unhooking her"]]), $get(c, "state"));
      $K(self.pass_time, self, [10], {quiet: true});
      if ($T(self.check(...need))) {
        self.npc_say(mob, "Oh... oh. I'm awake. Thank you. Thank you.");
        self.end_talk();
        self.freed(i);
      } else {
        self.npc_say(mob, "...");
        self.say("Not yet. Try again.", "info");
      }
      return null;
    },
    coax_stray: function (mob) {
      const self = this;
      let i, cg, p, bonus, g;
      i = mob.cat;
      cg = $get($get(self.world, "cgs"), i);
      p = self.p;
      bonus = ((($673) => {
        let g;
        for (const $674 of $673) {
          g = $674;
          if ($T($get(p, "items").get(g))) return true;
        }
        return false;
      })(["fish", "milk tea", "catnip"]) ? 2 : 0);
      bonus = (bonus + (($get(p, "kind") === "cat") ? 2 : 0));
      if ($T($K(self.check, self, ["Charm", "Sweet-talking", 5, "coaxing her"], {bonus: bonus}))) {
        mob.friendship = (mob.friendship + 1);
        if ((mob.friendship >= 2)) {
          self.say($fmt1("%s creeps out of the dark, very slowly, and takes your hand.", $get(cg, "name")), "quest");
          for (const $676 of ["fish", "milk tea", "catnip"]) {
            g = $676;
            if ($T($get(p, "items").get(g))) {
              self.take_item(g);
              break;
            }
          }
          self.freed(i);
        } else {
          self.say("She stops running, and watches you.", "good");
        }
      } else {
        self.say("She bolts into the dark.", "info");
        mob.flee = 5;
      }
      return null;
    },
    jailbreak_menu: function (mob) {
      const self = this;
      let p, cats, items;
      p = self.p;
      cats = (($677) => {
        const $r = [];
        let i, c;
        for (const $678 of $677) {
          const $679 = $u($678);
          i = $679[0];
          c = $679[1];
          if (!((!($T($get(c, "safe"))) && ($in($get(c, "state"), ["free", "household"]) || $in($fmt1("happy_ok:%d", i), self.flags))))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.cgs));
      if (!$T(cats)) {
        self.npc_say(mob, "Nobody needs a jailbreak right now. Bring me a CG with her chip still in.");
        return null;
      }
      if (!($T($get(p, "items").get("jailbreak kit")))) {
        self.npc_say(mob, "I need a jailbreak kit for each. $150. Say BUY.");
        return null;
      }
      items = (($680) => {
        const $r = [];
        let i;
        for (const $681 of $680) {
          i = $681;
          $r.push([$fmt1("Jailbreak %s", $get($get($get(self.world, "cgs"), i), "name")), (($i) => ((i = $i) => self.jailbreak(mob, i)))(i)]);
        }
        return $r;
      })(cats);
      $n.append(items, ["Never mind", (() => null)]);
      self.end_talk();
      self.open_menu("Whose leash chip?", items);
      return null;
    },
    jailbreak: function (mob, i) {
      const self = this;
      let mins, cg;
      self.take_item("jailbreak kit");
      mins = ($T(self.household_has("Mechanic")) ? 15 : 30);
      $K(self.pass_time, self, [mins], {quiet: true});
      $set($get(self.cgs, i), "safe", true);
      cg = $get($get(self.world, "cgs"), i);
      self.npc_say(mob, "There. Chip's out. Omnicorp can shout all it likes; she won't hear it.");
      self.say($fmt1("%s's leash chip is out. Firmware 9 can't touch her.", $get(cg, "name")), "quest");
      self.gain_trust(i, 2);
      self.heart("Kindness", "jailbreak");
      return null;
    },
    self_jailbreak: function () {
      const self = this;
      let cats, i;
      cats = (($683) => {
        const $r = [];
        let i, c;
        for (const $684 of $683) {
          const $685 = $u($684);
          i = $685[0];
          c = $685[1];
          if (!((!($T($get(c, "safe"))) && $in($get(c, "state"), ["free", "household"])))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.cgs));
      if (!$T(cats)) {
        self.say("Nobody here needs a jailbreak.", "info");
        return null;
      }
      i = $get(cats, 0);
      self.take_item("jailbreak kit");
      if ($T(self.check("Smarts", "Fixing", 4, "nano-weld"))) {
        $set($get(self.cgs, i), "safe", true);
        self.say($fmt1("You splice the nano-wire with your claws, and pull the chip. %s is free inside and out.", $get($get($get(self.world, "cgs"), i), "name")), "quest");
        self.gain_trust(i, 2);
      } else {
        self.say("The wire slips. You'll need another kit.", "bad");
      }
      $K(self.pass_time, self, [30], {quiet: true});
      return null;
    },
    papers_menu: function (mob) {
      const self = this;
      let cats, signer, items;
      cats = (($687) => {
        const $r = [];
        let i, c;
        for (const $688 of $687) {
          const $689 = $u($688);
          i = $689[0];
          c = $689[1];
          if (!((!($T($get(c, "legal"))) && $in($get(c, "state"), ["free", "household"])))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.cgs));
      signer = (() => {
        const $r = [];
        let i;
        for (let $691 = 0, $691e = $b.len(self.cgs); $691 < $691e; $691 += 1) {
          i = $691;
          if (!(($in($fmt1("needs_signer:%d", i), self.flags) && $in($get($get(self.cgs, i), "state"), ["owned", "stock"])))) continue;
          $r.push(i);
        }
        return $r;
      })();
      items = (($692) => {
        const $r = [];
        let i;
        for (const $693 of $692) {
          i = $693;
          $r.push([$fmt1("Papers for %s ($50)", $get($get($get(self.world, "cgs"), i), "name")), (($i) => ((i = $i) => self.papers(mob, i)))(i)]);
        }
        return $r;
      })(cats);
      items = $iadd(items, (($694) => {
        const $r = [];
        let i;
        for (const $695 of $694) {
          i = $695;
          $r.push([$fmt("Buy %s for me, with my money ($%d + $50)", [$get($get($get(self.world, "cgs"), i), "name"), $get($get($get(self.world, "cgs"), i), "price")]), (($i) => ((i = $i) => self.proxy_buy(mob, i)))(i)]);
        }
        return $r;
      })(signer));
      if (!$T(items)) {
        self.npc_say(mob, "Everyone you've brought me is legal. Nice work.");
        return null;
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.end_talk();
      self.open_menu("The law office", items);
      return null;
    },
    papers: function (mob, i) {
      const self = this;
      let p;
      p = self.p;
      if (($get(p, "coins") < 50)) {
        self.npc_say(mob, "Fifty dollars. You don't have it.");
        return null;
      }
      { const $696 = p, $697 = "coins"; $set($696, $697, ($get($696, $697) - 50)); }
      $set($get(self.cgs, i), "legal", true);
      self.npc_say(mob, "Abandoned property, claimed in good faith. Signed, stamped. Omnicorp can't touch her now.");
      self.say($fmt1("%s has papers.", $get($get($get(self.world, "cgs"), i), "name")), "good");
      return null;
    },
    proxy_buy: function (mob, i) {
      const self = this;
      let p, cost;
      p = self.p;
      cost = ($get($get($get(self.world, "cgs"), i), "price") + 50);
      if (($get(p, "coins") < cost)) {
        self.npc_say(mob, $fmt("That's $%d all in. You've got $%d.", [cost, $get(p, "coins")]));
        return null;
      }
      { const $698 = p, $699 = "coins"; $set($698, $699, ($get($698, $699) - cost)); }
      $set($get(self.cgs, i), "legal", true);
      self.npc_say(mob, "I'll go and sign for her myself. Back in twenty minutes.");
      $K(self.pass_time, self, [20], {quiet: true});
      self.freed(i);
      return null;
    },
    make_patch: function (mob) {
      const self = this;
      let p;
      p = self.p;
      if ((self.st.get("patch_ready") != null)) {
        if (($ge(self.turn, $get(self.st, "patch_ready")) && !($T($get(p, "items").get("freedom patch"))) && !($T($get(self.st, "uploaded"))))) {
          self.give_item("freedom patch");
          self.npc_say(mob, "Here. Firmware 9, leash cut out. Now somebody's got to put it in the core.");
          $set(self.st, "patch_ready", -1);
          return true;
        }
        if ($gt($get(self.st, "patch_ready"), self.turn)) {
          self.npc_say(mob, "Still compiling. Come back in a few hours.");
          return true;
        }
        return false;
      }
      if (($T($get(p, "items").get("update source")) && $T($get(p, "items").get("firmware sample")))) {
        self.take_item("update source");
        self.take_item("firmware sample");
        $set(self.st, "patch_ready", (self.turn + (6 * 60)));
        self.npc_say(mob, "Oh, that's beautiful. Leave it with me. Six hours.");
        return true;
      }
      return false;
    },
    press: function (mob) {
      const self = this;
      let n;
      n = $b.len($get(self.st, "evidence"));
      if ($T($get(self.st, "story"))) {
        self.npc_say(mob, "The story's out. The phones haven't stopped ringing.");
        return null;
      }
      if ((n < 3)) {
        self.npc_say(mob, (n ? $fmt("I've got %d piece%s. I need three to run it.", [n, ((n === 1) ? "" : "s")]) : "Bring me EVIDENCE."));
        return null;
      }
      $set(self.st, "story", true);
      self.npc_say(mob, "This is it. This is the story. It runs tomorrow, front page, and I'm sending it to every paper in the state.");
      self.say("OMNICORP'S CATGIRLS: EVERY ONE A SPY, says the Courier. People start asking questions. Loudly.", "quest");
      self.heart("Honesty", "press");
      return null;
    },
    big_screen: function (mob) {
      const self = this;
      if (((self.day_no() !== 6) || (self.clock() < (FIGHT_HOUR * 60)))) {
        self.npc_say(mob, "The big screen's for the championship, Sunday night.");
        return null;
      }
      if (($b.len($get(self.st, "evidence")) < 2)) {
        self.npc_say(mob, "Plug in what? You've got nothing to show.");
        return null;
      }
      self.show_the_county();
      return null;
    },
    show_the_county: function () {
      const self = this;
      if ($T($get(self.st, "shown"))) {
        return null;
      }
      $set(self.st, "shown", true);
      self.say($fmt1("The arena goes dark. On the big screen: the logs, the spec, the manifest, the vice president's voice. %d pieces of proof, in front of the whole county, and every camera in it.", $b.len($get(self.st, "evidence"))), "quest");
      self.say("The crowd goes very quiet, and then very, very loud.", "quest");
      self.sound.play("quest");
      self.heart("Honesty", "show");
      self.heart("Courage", "show");
      return null;
    },
    sign_up: function (mob) {
      const self = this;
      let p, day, t;
      p = self.p;
      day = self.day_no();
      t = self.clock();
      if (!(((((FIGHT_HOUR * 60) - 60) <= t) && (t < ((FIGHT_HOUR * 60) + 60))))) {
        self.npc_say(mob, "Fights are at nine. Come back between eight and ten.");
        return null;
      }
      if ($eq($get(p, "fought"), day)) {
        self.npc_say(mob, "You've fought tonight. Come back tomorrow.");
        return null;
      }
      if ((day === 6)) {
        if (($get(p, "wins") < 3)) {
          self.npc_say(mob, $fmt1("The championship's for fighters with three wins. You've got %d.", $get(p, "wins")));
          return null;
        }
        self.npc_say(mob, "LADIES AND GENTLEMEN! The challenger! Against OMNICORP'S CHAMPION!");
        self.end_talk();
        self.start_fight("champion");
        return null;
      }
      self.npc_say(mob, $fmt1("You're on! Purse is $%d. Get on the Platform.", self.purse()));
      self.end_talk();
      self.start_fight("fighter");
      return null;
    },
    purse: function () {
      const self = this;
      return (150 + $mul(50, self.day_no()));
    },
    start_fight: function (kind) {
      const self = this;
      let p, a, spots, x, y, m;
      p = self.p;
      a = self.area;
      $set(p, "fought", self.day_no());
      if ($T(p.get("companion"))) {
        self.dismiss();
      }
      spots = (() => {
        const $r = [];
        let y, x;
        for (let $702 = 0, $702e = a.h; $702 < $702e; $702 += 1) {
          y = $702;
          for (let $703 = 0, $703e = a.w; $703 < $703e; $703 += 1) {
            x = $703;
            if (!(($get($get(a.grid, y), x) === "platform"))) continue;
            $r.push([x, y]);
          }
        }
        return $r;
      })();
      self.pos = $b.list($get(spots, 0));
      {
        const $704 = $get(spots, -1);
        const $705 = $u($704);
        x = $705[0];
        y = $705[1];
      }
      m = make_monster(kind, x, y);
      if ((kind === "fighter")) {
        m.bonk = $iadd(m.bonk, self.day_no());
        m.name = $fmt("%s the %s", [random.choice(FIRST_M), random.choice(["Rattler", "Hammer", "Bull", "Scorpion", "Buzzard"])]);
      }
      m.aware = true;
      $n.append(a.mobs, m);
      $set(self.st, "fight", kind);
      self.flags.add("fight_seen");
      $K(self.learn, self, ["platform"], {quiet: true});
      self.say("The lights go up. The crowd roars. The Platform's floor panels hum under your feet.", "quest");
      self.sound.play("quest");
      self.render();
      return null;
    },
    fight_won: function () {
      const self = this;
      let p, n;
      p = self.p;
      $set(self.st, "fight", null);
      { const $707 = p, $708 = "wins"; $set($707, $708, ($get($707, $708) + 1)); }
      if ($n.startswith($or(p.get("companion"), () => ""), "cg")) {
        self.flags.add($fmt1("fought_with:%s", $slice($get(p, "companion"), 2)));
      }
      n = self.purse();
      { const $709 = p, $710 = "coins"; $set($709, $710, $iadd($get($709, $710), n)); }
      self.say($fmt("YOU WIN! The crowd goes wild. The purse: $%d. (%d win%s)", [n, $get(p, "wins"), (($get(p, "wins") === 1) ? "" : "s")]), "quest");
      if (($get(p, "wins") === 3)) {
        self.say("Three wins: you're in Sunday's championship.", "quest");
      }
      $set(p, "bonk", $get(p, "maxbonk"));
      return null;
    },
    fight_lost: function () {
      const self = this;
      let p, kind;
      p = self.p;
      kind = self.st.get("fight");
      $set(self.st, "fight", null);
      self.area.mobs = (($711) => {
        const $r = [];
        let m;
        for (const $712 of $711) {
          m = $712;
          if (!(!$in(m.kind, ["fighter", "champion"]))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      $set(p, "bonk", $get(p, "maxbonk"));
      $K(self.gain_stress, self, [2], {quiet: true});
      self.say(((kind === "fighter") ? "You go down, and stay down. The crowd boos. Better luck tomorrow." : "Omnicorp's champion stands over you. The crowd is silent."), "bad");
      return null;
    },
    champion_won: $f(function (friendly = false) {
      const self = this;
      let p;
      p = self.p;
      $set(self.st, "fight", null);
      self.flags.add("champion");
      { const $714 = p, $715 = "coins"; $set($714, $715, ($get($714, $715) + 2500)); }
      if ($T(friendly)) {
        self.say("Omnicorp's champion lowers her whip in the middle of the Platform, and looks at you, and the red goes out of her eyes. She takes your hand, and holds it up. The crowd has never heard anything like it.", "quest");
      } else {
        self.say("Omnicorp's champion goes down! YOU are the champion of the Platform! $2500!", "quest");
      }
      if (($b.len($get(self.st, "evidence")) >= 2)) {
        self.show_the_county();
      }
      return null;
    }, ["friendly"]),
    found_tell: function (i, how) {
      const self = this;
      if (($in(i, self.tells) || (i >= $b.len($get(self.world, "tells"))))) {
        return null;
      }
      $n.append(self.tells, i);
      self.say($fmt("%s %s. (A clue: J lists them.)", [how, $get($get(self.world, "tells"), i)]), "quest");
      self.sound.play("gold");
      return null;
    },
    gate_clue: function () {
      const self = this;
      let unseen;
      unseen = (() => {
        const $r = [];
        let i;
        for (let $717 = 0, $717e = $b.len($get(self.world, "tells")); $717 < $717e; $717 += 1) {
          i = $717;
          if (!(!$in(i, self.tells))) continue;
          $r.push(i);
        }
        return $r;
      })();
      if (!$T(unseen)) {
        $set(self.st, "clue_spot", null);
        return null;
      }
      if ($T(self.check("Smarts", "Street Smarts", 3, "looking for clues"))) {
        self.found_tell($get(unseen, 0), "By the ranch gate, where the raiders came in, you find");
        $set(self.st, "clue_spot", null);
        self.heart("Curiosity", "clue");
      } else {
        self.say("There's something here. Look again.", "info");
      }
      return null;
    },
    fits: function (role) {
      const self = this;
      return ($eq(role, $get(self.world, "mole")) ? $b.len(self.tells) : 0);
    },
    can_accuse: function (mob) {
      const self = this;
      return ($in(mob.role, MOLES) && !$in("mole_caught", self.flags) && ($b.len(self.tells) >= 2) && !$in($fmt1("accused:%s", mob.role), self.flags));
    },
    ask_raids: function (mob, accuse = false) {
      const self = this;
      let w, reply;
      w = self.world;
      if ($in("mole_caught", self.flags)) {
        self.npc_say(mob, $fmt1("No more raids, not since %s was found out.", $get($get($get(w, "people"), $get(w, "mole")), "name")));
        return null;
      }
      if (($T(accuse) && $T(self.can_accuse(mob)))) {
        self.accuse(mob);
        return null;
      }
      if ($eq(mob.role, $get(w, "mole"))) {
        self.npc_say(mob, random.choice(["Raids? Terrible. Just terrible. No idea who it could be.", "I wouldn't know anything about that.", "Have you asked the sheriff?"]));
        return null;
      }
      reply = $or(mob.talk.get("raid"), () => "Somebody's tipping Omnicorp off. Has to be. Somebody who knows who's at the ranch.");
      self.reply(mob, reply);
      $K(self.learn, self, ["raids"], {quiet: true});
      if ($in(mob.role, $get(w, "witness"))) {
        self.found_tell($get($get(w, "witness"), mob.role), $fmt1("%s saw", mob.name));
      }
      return null;
    },
    accuse: function (mob) {
      const self = this;
      let w;
      w = self.world;
      if (!$eq(mob.role, $get(w, "mole"))) {
        self.flags.add($fmt1("accused:%s", mob.role));
        self.npc_say(mob, random.choice(["ME? After everything? Get out.", "You think I'd sell those girls out? You don't know me at all."]));
        self.gain_stress(roll("1d6"), "You were wrong.");
        return null;
      }
      self.npc_say(mob, "...I don't know what you're talking about.");
      self.say($fmt("You lay out what you've found. %s goes pale. (A confrontation: wear %s down.)", [mob.name, fill("{mole_him}", w)]), "quest");
      $set(self.talk, "mode", "confront");
      $set(self.st, "conf", 0);
      return null;
    },
    confront_menu: function (mob) {
      const self = this;
      let items;
      items = [["Lay out the evidence (Smarts)", (() => self.confront(mob, "Smarts"))], [$fmt1("Appeal to %s conscience (Charm)", fill("{mole_his}", self.world)), (() => self.confront(mob, "Charm"))], [$fmt1("Stare %s down (Cool)", fill("{mole_him}", self.world)), (() => self.confront(mob, "Cool"))], ["Back off, for now", $attr(self, "back_off")]];
      self.open_menu($fmt("Confronting %s (%d of %d)", [mob.name, self.st.get("conf", 0), self.mole_spirit()]), items, $attr(self, "back_off"));
      return null;
    },
    back_off: function () {
      const self = this;
      self.say("You let it go, for now.", "info");
      self.end_talk();
      return null;
    },
    mole_spirit: function () {
      const self = this;
      return Math.max(3, (12 - (2 * $b.len(self.tells))));
    },
    confront: function (mob, way) {
      const self = this;
      let k, r, text, mine, theirs;
      k = $get($d(["Smarts", "Street Smarts", "Charm", "Sweet-talking", "Cool", "Fast-talking"]), way);
      {
        const $719 = self.my_die(way, k);
        const $720 = $u($719);
        r = $720[0];
        text = $720[1];
      }
      mine = $add($add(r, self.stat(way)), self.knack(k));
      theirs = (random.randint(1, 6) + 3);
      self.say($fmt("[%s: %s + %d = %d vs d6 + 3 = %d]", [way, text, $add(self.stat(way), self.knack(k)), mine, theirs]), "roll");
      if ((mine > theirs)) {
        { const $721 = self.st, $722 = "conf"; $set($721, $722, ($get($721, $722) + (mine - theirs))); }
        self.npc_say(mob, random.choice(["That doesn't prove anything!", "I... you can't...", "Stop looking at me like that."]));
      } else if ((theirs > mine)) {
        self.npc_say(mob, random.choice(["You're making a fool of yourself.", "Prove it. Go on."]));
        $K(self.gain_stress, self, [(theirs - mine)], {quiet: true});
        self.say($fmt1("(+%d Stress)", (theirs - mine)), "mad");
      } else {
        self.npc_say(mob, "...");
      }
      if ($gt($get(self.st, "conf"), self.mole_spirit())) {
        self.confess(mob);
        self.end_talk();
      }
      return null;
    },
    confess: function (mob) {
      const self = this;
      let w, thing;
      w = self.world;
      self.flags.add("mole_caught");
      self.npc_say(mob, "All right. ALL RIGHT. It was me. I've been telling Omnicorp who's at the ranch.");
      self.npc_say(mob, $get(MOLE_MOTIVES, $get(w, "mole")));
      self.npc_say(mob, "Let me make it right. No more raids. And... here. Something I wasn't supposed to have.");
      self.say(fill("{mole_full} was the informant. No more raids.", w), "quest");
      self.learn("unmasked");
      for (const $724 of ["keycard", "red keycard"]) {
        thing = $724;
        if (!($T($get(self.p, "items").get(thing)))) {
          self.give_item(thing);
          self.say($fmt1("You get the %s.", thing), "gold");
          break;
        }
      }
      self.heart("Honesty", "confess");
      self.sound.play("quest");
      return null;
    },
    invite: function (mob) {
      const self = this;
      let p, role;
      p = self.p;
      role = $fmt1("cg%d", mob.cat);
      if ($eq($get(p, "companion"), role)) {
        self.npc_say(mob, "I'm right here.");
        return null;
      }
      if ($T($get(p, "companion"))) {
        self.dismiss();
      }
      $set(p, "companion", role);
      mob.ally = true;
      self.npc_say(mob, random.choice(["Where are we going?", "I'll stay close.", "Lead the way."]));
      self.say($fmt1("%s comes with you. (Talk to her and say STAY to send her home.)", $get($get($get(self.world, "cgs"), mob.cat), "name")), "good");
      self.end_talk();
      return null;
    },
    ally_act: function (mob) {
      const self = this;
      let a, px, py, dx, dy, sx, sy, t;
      a = self.area;
      {
        const $725 = self.pos;
        const $726 = $u($725);
        px = $726[0];
        py = $726[1];
      }
      for (const $727 of DIRS) {
        const $728 = $u($727);
        dx = $728[0];
        dy = $728[1];
        t = a.mob_at($add(mob.x, dx), $add(mob.y, dy));
        if (($T(t) && $T(t.hostile) && (random.random() < 0.3))) {
          t.bonk = (t.bonk - 1);
          self.say($fmt1("%s helps.", mob.name), "info");
          if ((t.bonk <= 0)) {
            self.beaten(t);
          }
          return null;
        }
      }
      for (const $729 of $b.sorted(DIRS, ((d) => ($b.abs($sub($sub(px, mob.x), $get(d, 0))) + $b.abs($sub($sub(py, mob.y), $get(d, 1))))), null)) {
        const $730 = $u($729);
        sx = $730[0];
        sy = $730[1];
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
    place_companion: function () {
      const self = this;
      let role, a, m, i, x, y, dx, dy, nx, ny;
      role = self.p.get("companion");
      a = self.area;
      for (const $731 of $b.list(a.mobs)) {
        m = $731;
        if (($T(m.ally) && !$eq(((m.cat != null) ? $fmt1("cg%d", m.cat) : m.role), role))) {
          m.ally = false;
          if ($T(m.visitor)) {
            $n.remove(a.mobs, m);
          }
        }
      }
      if (!$T(role)) {
        return null;
      }
      i = $b.int($slice(role, 2));
      for (const $732 of a.mobs) {
        m = $732;
        if ((m.cat === i)) {
          m.ally = true;
          return null;
        }
      }
      {
        const $733 = self.pos;
        const $734 = $u($733);
        x = $734[0];
        y = $734[1];
      }
      for (const $735 of DIRS) {
        const $736 = $u($735);
        dx = $736[0];
        dy = $736[1];
        { const $737 = $add(x, dx), $738 = $add(y, dy);
          nx = $737;
          ny = $738;
        }
        if (($T(a.inside(nx, ny)) && !($T(a.mob_at(nx, ny))) && $in($get($get(a.grid, ny), nx), $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), DUNGEON_FLOOR)) && !$in([nx, ny], a.links))) {
          m = make_cat(self.world, i, nx, ny);
          {
            const $739 = true;
            m.ally = $739;
            m.visitor = $739;
          }
          $n.append(a.mobs, m);
          return null;
        }
      }
      return null;
    },
    dismiss: function () {
      const self = this;
      let role, i, m;
      role = $get(self.p, "companion");
      $set(self.p, "companion", null);
      if (!$T(role)) {
        return null;
      }
      i = $b.int($slice(role, 2));
      for (const $740 of $b.list(self.area.mobs)) {
        m = $740;
        if (((m.cat === i) && $T(m.ally))) {
          m.ally = false;
          if (($T(m.visitor) || (self.area.site !== "ranch"))) {
            $n.remove(self.area.mobs, m);
          }
        }
      }
      $n.pop(self.cache, ["bld", "ranch"], null);
      return null;
    },
    on_surface: function () {
      const self = this;
      return null;
    },
    offers: function (mob) {
      const self = this;
      let p, give, item, stock, o;
      p = self.p;
      give = (item) => {
        let f;
        f = () => {
          self.give_item(item);
          self.say($fmt1("You get %s.", $n.strip($get($n.split($get($get(ITEMS, item), 0), ":"), 1))), "gold");
          return null;
        };
        return f;
      };
      item = (name, price = null) => {
        price = ((price == null) ? $get($get(ITEMS, name), 1) : price);
        if (((mob.shop === "surplus") && $T(self.has("buddy")))) {
          price = Math.floor(price / 2);
        }
        return [cap($get($n.split($get($get(ITEMS, name), 0), ":"), 0)), price, give(name)];
      };
      stock = $d(["surplus", ["whip", "padded vest", "rations", "flashlight", "bolt cutters", "cardboard box", "feather toy"], "diner", ["burger", "pie", "milk tea", "fish"], "store", ["ribbon", "yarn", "catnip", "music"], "garage", ["jailbreak kit", "toolkit"], "pawn", ["a good book", "music", "cardboard box"]]).get(mob.shop, []);
      o = (($741) => {
        const $r = [];
        let n;
        for (const $742 of $741) {
          n = $742;
          if (!(!(((n === "whip" || n === "padded vest" || n === "toolkit") && $T($get(p, "items").get(n)))))) continue;
          $r.push(item(n));
        }
        return $r;
      })(stock);
      if (((mob.shop === "pawn") && !($T($get(p, "items").get("keycard"))))) {
        $n.append(o, ["An Omnicorp keycard, 'found'", 120, give("keycard")]);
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
        const $743 = $get(offers, (n - 1));
        const $744 = $u($743);
        label = $744[0];
        price = $744[1];
        what = $744[2];
      }
      if ($gt(price, $get(p, "coins"))) {
        self.npc_say(mob, $fmt("That's $%d. You've got $%d.", [price, $get(p, "coins")]));
        return null;
      }
      { const $745 = p, $746 = "coins"; $set($745, $746, $sub($get($745, $746), price)); }
      what();
      self.sound.play("gold");
      self.render_chrome();
      return null;
    },
    gamble: function () {
      const self = this;
      let p, cats, key, wins, hand, r, text, mine, theirs, i;
      p = self.p;
      cats = (($747) => {
        const $r = [];
        let i, c;
        for (const $748 of $747) {
          const $749 = $u($748);
          i = $749[0];
          c = $749[1];
          if (!((($get(c, "state") === "owned") && ($get(c, "where") === "casino")))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(self.cgs));
      key = $fmt1("cards:%d", self.day_no());
      if ($in(key, self.flags)) {
        self.say("The boss has had enough of you for one day.", "info");
        return null;
      }
      if (($get(p, "coins") < 100)) {
        self.say("The table minimum is $100.", "info");
        return null;
      }
      self.flags.add(key);
      { const $750 = p, $751 = "coins"; $set($750, $751, ($get($750, $751) - 100)); }
      wins = 0;
      for (let $752 = 0, $752e = 3; $752 < $752e; $752 += 1) {
        hand = $752;
        {
          const $753 = self.my_die("Luck", null);
          const $754 = $u($753);
          r = $754[0];
          text = $754[1];
        }
        { const $755 = $add(r, self.stat("Luck")), $756 = (random.randint(1, 6) + 3);
          mine = $755;
          theirs = $756;
        }
        self.say($fmt("[hand %d: Luck %d + %s = %d vs %d]", [(hand + 1), self.stat("Luck"), text, mine, theirs]), "roll");
        wins = (wins + (mine > theirs));
      }
      if (((wins >= 2) && $T(cats))) {
        i = $get(cats, 0);
        self.say($fmt1("You win! The boss goes red, then white, and signs over %s to you, in front of everyone.", $get($get($get(self.world, "cgs"), i), "name")), "quest");
        if (($get(p, "kind") === "cat")) {
          self.say("(He says a catgirl can't own a catgirl, and gives her to the ranch instead. Same thing.)", "info");
        }
        $set($get(self.cgs, i), "legal", true);
        self.freed(i);
        self.heart("Mischief", "cards");
      } else if ((wins >= 2)) {
        { const $757 = p, $758 = "coins"; $set($757, $758, ($get($757, $758) + 300)); }
        self.say("You win $300.", "gold");
      } else {
        self.say("The house wins. The house always wins.", "bad");
        $K(self.gain_stress, self, [1], {quiet: true});
      }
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
        { const $760 = self.p, $761 = "coins"; $set($760, $761, $iadd($get($760, $761), $get(e, "pay"))); }
        self.say($fmt1("You get $%d.", $get(e, "pay")), "gold");
      }
      self.heart("Loyalty", "errand");
      self.sound.play("gold");
      return null;
    },
    random_event: function (eid) {
      const self = this;
      let title, text, city, cats;
      if (($in(eid, $get(self.st, "events")) || $in(eid, $get(self.st, "done_events")))) {
        return null;
      }
      {
        const $762 = $get(EVENTS, eid);
        const $763 = $u($762);
        title = $763[0];
        text = $763[1];
      }
      $n.append($get(self.st, "events"), eid);
      self.say($fmt("%s %s", [title, fill(text, self.world)]), "quest");
      self.sound.play("quest");
      if ((eid === "auction")) {
        cats = (($764) => {
          const $r = [];
          let i, c;
          for (const $765 of $764) {
            const $766 = $u($765);
            i = $766[0];
            c = $766[1];
            if (!((($get(c, "state") === "owned") && ($get(c, "where") === "casino")))) continue;
            $r.push(i);
          }
          return $r;
        })($b.enumerate(self.cgs));
        if ($T(cats)) {
          $set($get($get(self.world, "cgs"), $get(cats, 0)), "price", 600);
          self.say("The auction reserve is only $600.", "info");
        }
      }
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
      let ev, have, m, i, x0, y0, x1, y1;
      ev = $get(self.st, "events");
      if ((area.kind !== "city")) {
        return null;
      }
      have = (($767) => {
        const $r = new $S();
        let m;
        for (const $768 of $767) {
          m = $768;
          if (!$T(m.event)) continue;
          $r.add(m.event);
        }
        return $r;
      })(area.mobs);
      if (($in("breakdown", ev) && !$in("breakdown", have))) {
        m = make_person(self.world, "reporter", 24, $get(COR_Y, 3));
        m.event = "breakdown";
        m.title = "the editor of the Courier, by his broken-down van";
        $n.append(area.mobs, m);
      }
      if (($in("stray", ev) && !$in("stray", have))) {
        i = (($769) => {
          let i, c;
          for (const $770 of $769) {
            const $771 = $u($770);
            i = $771[0];
            c = $771[1];
            if (!(($get(c, "state") === "stray"))) continue;
            return i;
          }
          return null;
        })($b.enumerate(self.cgs));
        if ((i != null)) {
          {
            const $772 = block_rect(...SQUARE);
            const $773 = $u($772);
            x0 = $773[0];
            y0 = $773[1];
            x1 = $773[2];
            y1 = $773[3];
          }
          m = make_cat(self.world, i, (x0 + 2), (y0 + 2));
          m.event = "stray";
          m.roam = new $S(["plaza"]);
          $n.append(area.mobs, m);
        }
      }
      return null;
    },
    event_talk: function (mob) {
      const self = this;
      let unseen;
      if ((mob.event === "breakdown")) {
        if ($T(self.check("Smarts", "Fixing", 3, "the van"))) {
          self.say("You get the van going. The editor shakes your hand. 'I owe you. Here's something I heard...'", "good");
          unseen = (() => {
            const $r = [];
            let i;
            for (let $775 = 0, $775e = $b.len($get(self.world, "tells")); $775 < $775e; $775 += 1) {
              i = $775;
              if (!(!$in(i, self.tells))) continue;
              $r.push(i);
            }
            return $r;
          })();
          if (($T(unseen) && ($get(self.world, "mole") !== "reporter"))) {
            self.found_tell($get(unseen, 0), "He saw");
          }
          $n.remove(self.area.mobs, mob);
          self.end_event("breakdown");
          self.heart("Kindness", "van");
        } else {
          self.say("You can't get it going. Yet.", "info");
        }
        return true;
      }
      if ((mob.event === "stray")) {
        self.coax_stray(mob);
        if (($get($get(self.cgs, mob.cat), "state") !== "stray")) {
          self.end_event("stray");
        }
        return true;
      }
      return false;
    },
    event_tick: function () {
      const self = this;
      let t, day, i, cg, city;
      t = self.clock();
      day = self.day_no();
      if (($T(self.active_event("outage")) && (t >= (17 * 60)))) {
        self.say("The tower's power comes back on.", "info");
        self.end_event("outage");
      }
      if (($T(self.active_event("sandstorm")) && (t >= (21 * 60)))) {
        self.say("The sandstorm blows itself out.", "info");
        self.end_event("sandstorm");
      }
      if (($T(self.active_event("sweep")) && !$in("sweep_day", self.st))) {
        $set(self.st, "sweep_day", day);
      }
      if (($T(self.active_event("sweep")) && $gt(day, self.st.get("sweep_day", day)))) {
        self.end_event("sweep");
      }
      if (($T(self.active_event("auction")) && (t >= (17 * 60)))) {
        self.end_event("auction");
        { let $776n = 0; for (const $776 of $get(self.world, "cgs")) {
          i = $776n++;
          cg = $776;
          if (($get(cg, "where") === "casino")) {
            $set(cg, "price", 1500);
          }
        } }
      }
      if (($T(self.active_event("stray")) && (t >= (20 * 60)))) {
        self.end_event("stray");
        city = self.cache.get(["city"]);
        if ($T(city)) {
          city.mobs = (($777) => {
            const $r = [];
            let m;
            for (const $778 of $777) {
              m = $778;
              if (!((m.event !== "stray"))) continue;
              $r.push(m);
            }
            return $r;
          })(city.mobs);
        }
      }
      if (($T(self.active_event("breakdown")) && (t >= (20 * 60)))) {
        self.end_event("breakdown");
        city = self.cache.get(["city"]);
        if ($T(city)) {
          city.mobs = (($779) => {
            const $r = [];
            let m;
            for (const $780 of $779) {
              m = $780;
              if (!((m.event !== "breakdown"))) continue;
              $r.push(m);
            }
            return $r;
          })(city.mobs);
        }
      }
      return null;
    },
    raid: function () {
      const self = this;
      let w, targets, gate, i, cg, here;
      if ($in("mole_caught", self.flags)) {
        return null;
      }
      w = self.world;
      targets = (() => {
        const $r = [];
        let i;
        for (let $782 = 0, $782e = $b.len(self.cgs); $782 < $782e; $782 += 1) {
          i = $782;
          if (!(($T(self.raidable(i)) && !$eq(self.p.get("companion"), $fmt1("cg%d", i))))) continue;
          $r.push(i);
        }
        return $r;
      })();
      $K(self.learn, self, ["raids"], {quiet: true});
      gate = $b.list(self.door_of("ranch"));
      { const $784 = gate, $785 = 1; $set($784, $785, ($get($784, $785) + 1)); }
      $set(self.st, "clue_spot", gate);
      if (!$T(targets)) {
        $n.append($get(self.st, "raids"), null);
        return null;
      }
      i = random.Random($fmt("%s:raid:%d", [$get(w, "seed"), self.day_no()])).choice(targets);
      cg = $get($get(w, "cgs"), i);
      here = ((self.area.kind === "inside") && (self.area.site === "ranch"));
      if ($T(here)) {
        self.say($fmt1("Headlights at the ranch gate, and men with tablets coming up the drive for %s. You're up and out before they reach the porch.", $get(cg, "name")), "bad");
        if ($T(self.check("Cool", "Fast-talking", 5, "facing them down"))) {
          self.say("You stand in the doorway and don't move. After a long minute, they get back in the van.", "good");
          self.heart("Courage", "raid");
          $n.append($get(self.st, "raids"), null);
          return null;
        }
      } else if ((random.random() < 0.35)) {
        $n.append($get(self.st, "raids"), null);
        self.flags.add($fmt1("shotgun:%d", self.day_no()));
        return null;
      }
      $set($get(self.cgs, i), "state", "taken");
      $set($get(self.cgs, i), "where", ["plant", 1]);
      $n.append($get(self.st, "raids"), i);
      $n.pop(self.cache, ["bld", "ranch"], null);
      if ($T(here)) {
        self.say($fmt1("They take %s anyway. 'Unregistered property.'", $get(cg, "name")), "bad");
      }
      self.flags.add($fmt1("raided:%d", self.day_no()));
      $K(self.gain_stress, self, [2], {quiet: true});
      return null;
    },
    raid_news: function () {
      const self = this;
      let day, w, i;
      day = self.day_no();
      w = self.world;
      if (($in($fmt1("raided:%d", day), self.flags) && !$in($fmt1("told:%d", day), self.flags))) {
        self.flags.add($fmt1("told:%d", day));
        i = $get($get(self.st, "raids"), -1);
        self.say(fill($fmt1("{ranchwife}, white-faced: 'They came in the night. Omnicorp. They took %s. They KNEW she was here. Somebody told them.' (She'll be at the recycling plant. Search by the ranch gate for clues.)", $get($get($get(w, "cgs"), i), "name")), w), "bad");
      } else if (($in($fmt1("shotgun:%d", day), self.flags) && !$in($fmt1("told:%d", day), self.flags))) {
        self.flags.add($fmt1("told:%d", day));
        self.say(fill("{rancher}, cleaning his shotgun on the porch: 'Had visitors last night. They left.' Somebody told them where to come.", w), "info");
      }
      return null;
    },
    the_end: function () {
      const self = this;
      if ($in("won", self.flags)) {
        return null;
      }
      self.flags.add("won");
      self.end_talk();
      self.menu = null;
      self.save();
      self.show_won();
      return null;
    },
    results: function () {
      const self = this;
      let st, exposed, halted, saved, freed, locked, i, c;
      st = self.st;
      exposed = $or($get(st, "shown"), () => $get(st, "story"));
      halted = (!($T($get(st, "uploaded"))) && ($T(exposed) ? ($b.len($get(st, "evidence")) >= 3) : exposed));
      saved = $or($get(st, "uploaded"), () => halted);
      { const $787 = [], $788 = [];
        freed = $787;
        locked = $788;
      }
      { let $789n = 0; for (const $789 of self.cgs) {
        i = $789n++;
        c = $789;
        if (($in($get(c, "state"), ["free", "household"]) || (($get(c, "state") === "happy") && $T($get(c, "safe"))))) {
          $n.append((($T($get(c, "safe")) || $T(saved)) ? freed : locked), i);
        }
      } }
      return $d(["exposed", exposed, "halted", halted, "saved", saved, "freed", freed, "locked", locked]);
    },
    rating: function () {
      const self = this;
      let r;
      r = self.results();
      return Math.min(5, (((((1 + $get(r, "saved")) + ($b.len($get(r, "freed")) >= 6)) + $get(r, "exposed")) + $in("mole_caught", self.flags)) + ($in("champion", self.flags) || ($b.len($get(self.p, "household")) >= 2))));
    },
    show_won: function () {
      const self = this;
      let w, p, r, stars, name, lines, kept;
      w = self.world;
      p = self.p;
      r = self.results();
      stars = self.rating();
      name = ((i) => $get($get($get(w, "cgs"), i), "name"));
      lines = ["MIDNIGHT, SUNDAY", ""];
      if (($T($get(r, "saved")) && $T($get(self.st, "uploaded")))) {
        lines = $iadd(lines, wrap("At midnight Firmware 9 goes out to every catgirl in Nevada: your Firmware 9. In a hundred houses, a hundred catgirls stop what they're doing, and blink, and look round, and for the first time in their lives, wonder what they want.", 60));
      } else if ($T($get(r, "halted"))) {
        lines = $iadd(lines, wrap("At eleven fifty-eight a judge in Carson City, who read the Courier like everyone else, signs an order. Firmware 9 never goes out. Omnicorp's lawyers have a very long week ahead.", 60));
      } else {
        lines = $iadd(lines, wrap("At midnight Firmware 9 goes out. All over Nevada, catgirls stop what they're doing, and go very still, and when they move again, it's the way they're told.", 60));
      }
      $n.append(lines, "");
      if ($T($get(r, "freed"))) {
        lines = $iadd(lines, wrap($fmt1("Free, and still themselves: %s.", $n.join(", ", (($790) => {
          const $r = [];
          let i;
          for (const $791 of $790) {
            i = $791;
            $r.push(name(i));
          }
          return $r;
        })($get(r, "freed")))), 60));
      }
      if ($T($get(r, "locked"))) {
        lines = $iadd(lines, wrap($fmt1("Gone quiet, chips still in: %s.", $n.join(", ", (($792) => {
          const $r = [];
          let i;
          for (const $793 of $792) {
            i = $793;
            $r.push(name(i));
          }
          return $r;
        })($get(r, "locked")))), 60));
      }
      if ((!($T($get(r, "freed"))) && !($T($get(r, "locked"))))) {
        $n.append(lines, "You didn't get anyone out.");
      }
      $n.append(lines, "");
      if ($T($get(p, "household"))) {
        kept = (($794) => {
          const $r = [];
          let i;
          for (const $795 of $794) {
            i = $795;
            if (!($in(i, $get(r, "freed")))) continue;
            $r.push(i);
          }
          return $r;
        })($get(p, "household"));
        if (($get(p, "kind") === "human")) {
          lines = $iadd(lines, wrap(($T(kept) ? $fmt1("At Dry Creek Ranch, the back room is full now: %s. They chose you. Every one of them chose.", $n.join(", ", (($796) => {
            const $r = [];
            let i;
            for (const $797 of $796) {
              i = $797;
              $r.push(name(i));
            }
            return $r;
          })(kept))) : ""), 60));
        } else {
          lines = $iadd(lines, wrap(($T(kept) ? $fmt1("Your pride, curled up together on the ranch porch: %s. Sisters, by choice.", $n.join(", ", (($798) => {
            const $r = [];
            let i;
            for (const $799 of $798) {
              i = $799;
              $r.push(name(i));
            }
            return $r;
          })(kept))) : ""), 60));
        }
        $n.append(lines, "");
      }
      if ($T($get(r, "exposed"))) {
        lines = $iadd(lines, wrap("Everyone in the county knows what Omnicorp was doing now. Nobody will look at a CG the same way again.", 60));
      }
      if ($in("mole_caught", self.flags)) {
        lines = $iadd(lines, wrap(fill("{mole_full} turned state's evidence.", w), 60));
      }
      if ($in("champion", self.flags)) {
        lines = $iadd(lines, wrap("And you're the champion of the Platform.", 60));
      }
      lines = $iadd(lines, ["", $fmt1("Rating: %s", $add($mul("*", stars), $mul(".", (5 - stars)))), "", "Press N for a new week."]);
      self.overlay = "won";
      self.overlay_text = $n.join("\n", (($800) => {
        const $r = [];
        let x;
        for (const $801 of $800) {
          x = $801;
          if (!((x != null))) continue;
          $r.push(x);
        }
        return $r;
      })(lines));
      self.sound.tune = "party";
      self.render();
      return null;
    },
    journal: function () {
      const self = this;
      let w, p, lines, left, cid, i, c, have, wrapped, ln, cg;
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
      left = (UPDATE - self.turn);
      if ((left > 0)) {
        $n.append(lines, $fmt("Firmware 9 in %d hours %d minutes (Sunday midnight).", [Math.floor(left / 60), $modn(left, 60)]));
      }
      $n.append(lines, "");
      for (const $802 of self.clues) {
        cid = $802;
        $n.append(lines, ("* " + fill($get(CLUES, cid), w)));
      }
      lines = $iadd(lines, ["", "Catgirls:"]);
      { let $803n = 0; for (const $803 of self.cgs) {
        i = $803n++;
        c = $803;
        cg = $get($get(w, "cgs"), i);
        if (($in($get(c, "state"), ["free", "household", "taken"]) || $T($get(c, "trust")) || $in($fmt1("met:%d", i), self.flags))) {
          $n.append(lines, $fmt("  %s (%s): %s%s%s, trust %d", [$get(cg, "name"), $n.lower($get(cg, "model")), $d(["free", "free, at the ranch", "household", "home with you", "taken", "TAKEN, to the recycling plant", "owned", "owned", "stock", "for sale", "happy", "with a kind owner"]).get($get(c, "state"), $get(c, "state")), (!$in($get(c, "state"), ["free", "household", "happy"]) ? "" : ("; " + ($T($get(c, "safe")) ? "chip out" : "CHIP STILL IN"))), ((!$in($get(c, "state"), ["free", "household"]) || $T($get(c, "legal"))) ? "" : "; no papers"), $get(c, "trust")]));
        }
      } }
      if ($T($get(self.st, "evidence"))) {
        lines = $iadd(lines, ["", ("Evidence: " + $n.join("; ", (($804) => {
          const $r = [];
          let e;
          for (const $805 of $804) {
            e = $805;
            $r.push($get($n.split($get(EVIDENCE, e), ":"), 0));
          }
          return $r;
        })($get(self.st, "evidence"))))]);
      }
      have = (($806) => {
        const $r = [];
        let k;
        for (const $807 of $806) {
          k = $807;
          if (!($T($get(p, "items").get(k)))) continue;
          $r.push(k);
        }
        return $r;
      })(["keycard", "red keycard", "black keycard", "update source", "firmware sample", "freedom patch"]);
      if ($T(have)) {
        lines = $iadd(lines, ["", ("For the core: " + $n.join(", ", have))]);
      }
      if ($T($get(self.st, "uploaded"))) {
        lines = $iadd(lines, ["", "The freedom patch is in the core."]);
      }
      if (($T(self.tells) && !$in("mole_caught", self.flags))) {
        lines = $iadd(lines, $add(["", "What the raiders left behind:"], (($808) => {
          const $r = [];
          let i;
          for (const $809 of $808) {
            i = $809;
            $r.push(("  - " + $get($get(w, "tells"), i)));
          }
          return $r;
        })(self.tells)));
        $n.append(lines, "  (Two clues, and you can ACCUSE the informant.)");
      }
      lines = $iadd(lines, ["", $fmt1("Platform wins: %d", $get(p, "wins"))]);
      wrapped = [];
      for (const $810 of lines) {
        ln = $810;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "journal";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let w, p, st, it, f, cl, out, add, i, c, cg, made, card, where, n;
      w = self.world;
      p = self.p;
      st = self.st;
      it = $get(p, "items");
      f = self.flags;
      cl = self.clues;
      out = [];
      add = (done, text, show = true) => {
        if ($T(show)) {
          $n.append(out, [done, fill(text, w)]);
        }
        return null;
      };
      add(false, "Free catgirls and get them to Dry Creek Ranch, before Sunday midnight", $in("arrival", cl));
      { let $811n = 0; for (const $811 of self.cgs) {
        i = $811n++;
        c = $811;
        cg = $get($get(w, "cgs"), i);
        if (($get(c, "state") === "taken")) {
          add(false, $fmt1("Get %s back from the recycling plant", $get(cg, "name")));
        } else if ($in($get(c, "state"), ["free", "household"])) {
          add($get(c, "safe"), $fmt1("%s: leash chip out ({mechanic}, a jailbreak kit)", $get(cg, "name")), $in("jailbreak", cl));
          add($get(c, "legal"), $fmt1("%s: papers ({lawyer}, $50)", $get(cg, "name")), $in("papers", cl));
        }
      } }
      if ($in("patch", cl)) {
        made = ($T(it.get("freedom patch")) || $get(st, "uploaded"));
        add(($T(made) ? made : $T(it.get("update source"))), "Copy the update source at the core (the tower's top floor)");
        add(($T(made) ? made : $T(it.get("firmware sample"))), "A clean firmware sample (a defective catgirl who trusts you, trust 5)");
        add(made, ("{mechanic} makes the freedom patch" + ($gt($or(st.get("patch_ready"), () => -1), self.turn) ? " (compiling)" : "")));
        add($get(st, "uploaded"), "Upload the patch at the core");
      }
      if (($in("keycards", cl) || $in("been:tower", f))) {
        for (const $812 of [["keycard", "blue: the receptionist, or Lou"], ["red keycard", "red: the office floor"], ["black keycard", "black: the safe in the labs"]]) {
          const $813 = $u($812);
          card = $813[0];
          where = $813[1];
          add(($T(it.get(card)) || $get(st, "uploaded")), ("Keycard, " + where));
        }
      }
      if ($in("evidence", cl)) {
        n = $b.len($get(st, "evidence"));
        add((n >= 3), $fmt1("Evidence: %d of 3 for {reporter}", n));
        add($get(st, "story"), "Get the Courier to run the story", (n >= 3));
        add($get(st, "shown"), "The big screen, at the championship");
      }
      if ($in("platform", cl)) {
        add(($get(p, "wins") >= 3), $fmt1("Platform wins: %d of 3 (nine every night)", $min2($get(p, "wins"), 3)));
        add($in("champion", f), "Beat Omnicorp's champion (Sunday nine)", ($get(p, "wins") >= 3));
      }
      if ($in("raids", cl)) {
        add($in("mole_caught", f), $fmt("Find the informant (%d clue%s; ACCUSE with two)", [$b.len(self.tells), (($b.len(self.tells) === 1) ? "" : "s")]));
      }
      return out;
    },
    show_phone: function () {
      const self = this;
      let lines, left, todo, free, wrapped, ln, part;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "phone")) {
        self.close_overlay();
        return null;
      }
      lines = [$fmt1("YOUR PHONE   %s", self.date_text()), ""];
      left = (UPDATE - self.turn);
      if ((left > 0)) {
        lines = $iadd(lines, [$fmt("Firmware 9 in %d hours %d minutes.", [Math.floor(left / 60), $modn(left, 60)]), ""]);
      }
      $n.append(lines, "TO DO");
      todo = self.todo();
      lines = $iadd(lines, (($814) => {
        const $r = [];
        let done, text;
        for (const $815 of $814) {
          const $816 = $u($815);
          done = $816[0];
          text = $816[1];
          $r.push($add(($T(done) ? "[x] " : "[ ] "), text));
        }
        return $r;
      })(todo));
      if (!$T(todo)) {
        $n.append(lines, "Nothing yet. Talk to people; ask about what you hear.");
      }
      free = $b.sum((($817) => {
        const $r = [];
        let c;
        for (const $818 of $817) {
          c = $818;
          $r.push($in($get(c, "state"), ["free", "household"]));
        }
        return $r;
      })(self.cgs));
      lines = $iadd(lines, ["", $fmt("Catgirls free: %d, safe from Firmware 9: %d", [free, $b.sum((($819) => {
        const $r = [];
        let c;
        for (const $820 of $819) {
          c = $820;
          $r.push(($in($get(c, "state"), ["free", "household"]) && $get(c, "safe")));
        }
        return $r;
      })(self.cgs))]), "", "(J for the journal: the clues and everyone you've met. Any key closes.)"]);
      wrapped = [];
      for (const $821 of lines) {
        ln = $821;
        if ($n.startswith(ln, "[")) {
          part = wrap(ln, 62);
          wrapped = $iadd(wrapped, $add($slice(part, null, 1), (($822) => {
            const $r = [];
            let x;
            for (const $823 of $822) {
              x = $823;
              $r.push(("    " + x));
            }
            return $r;
          })($slice(part, 1))));
        } else {
          wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
        }
      }
      self.overlay = "phone";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, lines, wrapped, ln, perk, aid;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ((self.overlay === "sheet")) {
        self.close_overlay();
        return null;
      }
      p = self.p;
      lines = [$add($get(p, "name"), (($get(p, "kind") === "human") ? $fmt1(", a human (%s)", $get(p, "background")) : $fmt1(", a %s catgirl", $n.lower($get(p, "model"))))), "", $n.join("  ", (($824) => {
        const $r = [];
        let s;
        for (const $825 of $824) {
          s = $825;
          $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
        }
        return $r;
      })($slice(STATS, null, 3))), $n.join("  ", (($826) => {
        const $r = [];
        let s;
        for (const $827 of $826) {
          s = $827;
          $r.push($fmt("%s %d", [s, $get($get(p, "stats"), s)]));
        }
        return $r;
      })($slice(STATS, 3))), "", $fmt("Bonk %d/%d   Stress %d / Spirit %d   Purr %d   $%d", [$get(p, "bonk"), $get(p, "maxbonk"), $get(p, "stress"), self.spirit(), $get(p, "purr"), $get(p, "coins")]), ("Knacks: " + $n.join(", ", $add($get(p, "knacks"), ($T($get(p, "temp_knack")) ? [($get(p, "temp_knack") + " (today)")] : [])))), $fmt("Heart: %s (Purr Points for %s)", [$get(p, "heart"), $get($get(HEARTS, $get(p, "heart")), 0)]), ""];
      if (($get(p, "kind") === "human")) {
        perk = (($828) => {
          let x;
          for (const $829 of $828) {
            x = $829;
            if (!($eq($get(x, 0), $get(p, "perk")))) continue;
            return x;
          }
          return $stop();
        })(HUMAN_PERKS);
        $n.append(lines, $fmt1("%s: %s", $slice(perk, 1)));
      } else {
        $n.append(lines, $fmt1("Defect: %s. %s", $get(DEFECTS, $get(p, "defect"))));
        for (const $830 of $get(p, "abilities")) {
          aid = $830;
          $n.append(lines, $fmt1("%s: %s", $get(ABILITY_NAMES, aid)));
        }
      }
      if ($T($get(p, "household"))) {
        lines = $iadd(lines, ["", $fmt("%s: %s", [(($get(p, "kind") === "human") ? "Household" : "Pride"), $n.join(", ", (($831) => {
          const $r = [];
          let i;
          for (const $832 of $831) {
            i = $832;
            $r.push($get($get($get(self.world, "cgs"), i), "name"));
          }
          return $r;
        })($get(p, "household")))])]);
      }
      lines = $iadd(lines, ["", "Any key closes."]);
      wrapped = [];
      for (const $833 of lines) {
        ln = $833;
        wrapped = $iadd(wrapped, $or(wrap(ln, 66), () => [""]));
      }
      self.overlay = "sheet";
      self.overlay_text = $n.join("\n", wrapped);
      self.render();
      return null;
    },
    wait_until: function () {
      const self = this;
      let items, t;
      if (!($T(self.ready()))) {
        return null;
      }
      items = [["Wait a quarter of an hour", (() => self.wait_for(15))], ["Wait an hour", (() => self.wait_for(60))]];
      t = self.clock();
      if ((t < ((FIGHT_HOUR * 60) - 60))) {
        $n.append(items, ["Wait until eight (the fights)", (() => self.wait_for((((FIGHT_HOUR * 60) - 60) - t)))]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Wait", items);
      return null;
    },
    on_arrival: function () {
      const self = this;
      let a, p, key, text, i, c;
      a = self.area;
      p = self.p;
      self.place_line();
      if (((a.kind === "inside") && (a.site === "ranch"))) {
        self.raid_news();
        if (((($834) => ((6 * 60) <= $834) && ($834 < (12 * 60)))(self.clock()) && $T($get(self.p, "household")))) {
          self.household_morning();
        }
        for (const $835 of $b.list($b.range($b.len(self.cgs)))) {
          i = $835;
          c = $get(self.cgs, i);
          if ((($get(c, "state") === "free") && !$in($fmt1("arrived:%d", i), self.flags))) {
            self.flags.add($fmt1("arrived:%d", i));
          }
        }
      }
      if (((a.kind === "dungeon") && $T(a.dark) && !(($T($get(p, "items").get("flashlight")) || $T(self.has("night_eyes")) || $T(self.has("tail_light")))))) {
        self.say("It's dark. A flashlight would help (the surplus store).", "bad");
      }
      key = $fmt("arrive:%s", [a.key]);
      if ($in(key, self.flags)) {
        return null;
      }
      self.flags.add(key);
      text = $d([["dun", "tower", 1], "The offices. Rows of desks, and on every screen the same smiling catgirl: FIRMWARE 9. SHE'LL NEVER SAY NO.", ["dun", "tower", 2], "The labs. Catgirls in pods, with their eyes closed. One of them is awake.", ["dun", "tower", 3], "The core. The servers hum. Every CG in the state takes its orders from this room.", ["dun", "plant", 1], "The sorting floor. Conveyor belts, catgirls on them, very still.", ["dun", "plant", 2], "The crusher. You don't want to look. You look.", ["dun", "mine", 1], "The old mine. Cool, and dark, and somewhere ahead, someone breathing."]).get(a.key);
      if ($T(text)) {
        self.say(text, "info");
        if (($get(a.key, 1) === "plant")) {
          self.cruelty("It's horrible.");
        }
      }
      return null;
    },
    door_of: function (sid) {
      const self = this;
      let city, x, y, link, dx, dy;
      city = self.get_area(["city"]);
      for (const $836 of city.links.items()) {
        const $837 = $u($836);
        const $838 = $u($837[0]);
        x = $838[0];
        y = $838[1];
        link = $837[1];
        if ($eq(link, ["bld", sid])) {
          for (const $839 of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
            const $840 = $u($839);
            dx = $840[0];
            dy = $840[1];
            if (($T(city.inside($add(x, dx), $add(y, dy))) && $in($get($get(city.grid, $add(y, dy)), $add(x, dx)), $bits("|", CITY_GROUND, new $S(["lot"]))))) {
              return [$add(x, dx), $add(y, dy)];
            }
          }
        }
      }
      return city.start;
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
      return null;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Phone", $attr(self, "show_phone")], ["Journal", $attr(self, "journal")], ["Your hero", $attr(self, "show_sheet")], ["Map", $attr(self, "toggle_map")], ["Search here", $attr(self, "search")], ["Win someone over", $attr(self, "befriend_near")], ["Use an ability", $attr(self, "ability_menu")], ["Spend Purr Points", $attr(self, "purr_menu")], ["Use something", $attr(self, "use_menu")], ["Wait...", $attr(self, "wait_until")]];
    },
    light_radius: function () {
      const self = this;
      let a, p, ph;
      { const $841 = self.area, $842 = self.p;
        a = $841;
        p = $842;
      }
      if ($T(a.dark)) {
        if ($T(self.has("night_eyes"))) {
          return 8;
        }
        return ($T($get(p, "items").get("flashlight")) ? 6 : ($T(self.has("tail_light")) ? 5 : 2));
      }
      if ((a.kind !== "city")) {
        return null;
      }
      if ($T(self.active_event("sandstorm"))) {
        return 3;
      }
      ph = self.phase();
      if ((ph === "day" || ph === "dawn")) {
        return null;
      }
      if ($T(self.has("night_eyes"))) {
        return 12;
      }
      return ((ph === "dusk") ? 10 : 5);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return ($in([x, y], a.links) ? "#f0a050" : $get(self.avg, t));
    },
    map_label: function (a, x, y) {
      const self = this;
      return $in([x, y], a.links);
    },
    map_title: function (a) {
      const self = this;
      return "Copper Springs   (orange: doors and ways down; any key closes)";
    },
    render_chrome: function () {
      const self = this;
      let p, a, here, near, left, lines, free, things, cond, e;
      p = self.p;
      a = self.area;
      here = ((a.kind !== "city") ? a.name : district(...self.pos));
      near = (($843) => {
        const $r = [];
        let dx, dy;
        for (const $844 of $843) {
          const $845 = $u($844);
          dx = $845[0];
          dy = $845[1];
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
      self.shell.set_clock($fmt("%s   (%s)", [self.date_text(), ((left > 0) ? $fmt("Firmware 9 in %dh %02dm", [Math.floor(left / 60), $modn(left, 60)]) : "MIDNIGHT")]));
      lines = [$get(p, "name"), (($get(p, "kind") === "human") ? "a human" : "a catgirl"), ""];
      lines = $iadd(lines, (() => {
        const $r = [];
        let i;
        for (let $847 = 0, $847e = 3; $847 < $847e; $847 += 1) {
          i = $847;
          $r.push($fmt("%-7s %d   %-6s %d", [$get(STATS, i), $get($get(p, "stats"), $get(STATS, i)), $get(STATS, (i + 3)), $get($get(p, "stats"), $get(STATS, (i + 3)))]));
        }
        return $r;
      })());
      lines = $iadd(lines, ["", $fmt("Bonk   %d/%d", [$max2(0, $get(p, "bonk")), $get(p, "maxbonk")]), $fmt("Stress %d/%d", [$get(p, "stress"), self.spirit()]), $fmt1("Purr   %d", $get(p, "purr")), $fmt1("$%d", $get(p, "coins")), ""]);
      free = $b.sum((($848) => {
        const $r = [];
        let c;
        for (const $849 of $848) {
          c = $849;
          $r.push($in($get(c, "state"), ["free", "household"]));
        }
        return $r;
      })(self.cgs));
      $n.append(lines, $fmt("Freed: %d of %d", [free, $b.len(self.cgs)]));
      if ($T($get(self.st, "evidence"))) {
        $n.append(lines, $fmt1("Evidence: %d of 4", $b.len($get(self.st, "evidence"))));
      }
      $n.append(lines, "");
      things = (($850) => {
        const $r = [];
        let n, v;
        for (const $851 of $850) {
          const $852 = $u($851);
          n = $852[0];
          v = $852[1];
          if (!$T(v)) continue;
          $r.push($fmt("%s%s", [n, ((v > 1) ? $fmt1(" x%d", v) : "")]));
        }
        return $r;
      })($b.sorted($get(p, "items").items(), null, null));
      if ($T(things)) {
        lines = $iadd(lines, $add(["Carrying"], (($853) => {
          const $r = [];
          let t;
          for (const $854 of $853) {
            t = $854;
            $r.push(("  " + t));
          }
          return $r;
        })(things)));
      }
      if ($T($get(p, "companion"))) {
        lines = $iadd(lines, ["", $fmt1("With you: %s", $get($get($get(self.world, "cgs"), $b.int($slice($get(p, "companion"), 2))), "name"))]);
      }
      self.show_panel(lines);
      cond = [];
      if ($T($get(p, "exploding"))) {
        $n.append(cond, $fmt1("MELTDOWN: %s", $n.upper($get(p, "exploding"))));
      }
      if ($T($get(p, "out"))) {
        $n.append(cond, "BONKED");
      }
      if ($T($get(p, "edge"))) {
        $n.append(cond, "EDGE");
      }
      if ($T(self.st.get("fight"))) {
        $n.append(cond, "ON THE PLATFORM");
      }
      for (const $855 of $get(self.st, "events")) {
        e = $855;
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
      self.open_menu("Leave Copper Springs and start again?", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    ending_colour: function () {
      const self = this;
      return ACCENT;
    },
  });
  $M.Game = Game;
}
