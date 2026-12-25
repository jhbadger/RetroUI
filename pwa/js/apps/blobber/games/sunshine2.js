// Written by tools/port_blobber.py from the Python Blobber game sunshine2: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $d, $dict, $f, $fmt, $fmt1, $get, $getattr, $iadd, $in, $lt, $max2, $min2, $mod, $n, $or, $put, $set, $setattr, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let os, random, sys, blobber, carry, rules, town, GameOverMode, picture_view, scene_with, Character, ITEMS, R, squad, Q, A, CHROME, WARDROBE, reward, ID, TITLE, SUBTITLE, TITLE_ART, ICON, COMBAT, FILES, IMPORT, INTRO, WELCOME, DEATH, DEATH_ART, GOLD, START, HELP, WORDS, HQ, NEW_CLOTHES, CITY, lost, plaster, DRESS, SURF, SLUMBER, WORKS, HALL1, HALL2, LEVELS, MUSIC, _months_on, PARTY, PAST, LAST_FAME, ALL_LOST, saved, begin, SAVE_DIR, bring, create, keep, SLIPS, objective, briefing, STAGES, courier, odette, radio, diner, shop_door, posing, guards, plaster_hook, missing, shop_won, pier_gate, vera_down, halloran_door, plinths, maniac_down, SHOP_NAMES, art, wipe, step, sheet, ending, HOOKS;
  $M.os = os;
  random = $req("random");
  $M.random = random;
  $M.sys = sys;
  $M.blobber = blobber;
  carry = $req("carry");
  rules = $req("rules");
  town = $req("town");
  $M.carry = carry;
  $M.rules = rules;
  $M.town = town;
  GameOverMode = $req("modes").GameOverMode;
  picture_view = $req("modes").picture_view;
  scene_with = $req("modes").scene_with;
  $M.GameOverMode = GameOverMode;
  $M.picture_view = picture_view;
  $M.scene_with = scene_with;
  Character = $req("rules").Character;
  ITEMS = $req("rules").ITEMS;
  $M.Character = Character;
  $M.ITEMS = ITEMS;
  R = $req("sunshine_rules");
  $M.R = R;
  squad = $req("sunshine_squad");
  $M.squad = squad;
  Q = $req("sunshine2_rules");
  $M.Q = Q;
  A = $req("sunshine2_art");
  $M.A = A;
  CHROME = $req("sunshine_squad").CHROME;
  WARDROBE = $req("sunshine_squad").WARDROBE;
  reward = $req("sunshine_squad").reward;
  $M.CHROME = CHROME;
  $M.WARDROBE = WARDROBE;
  $M.reward = reward;
  ID = "sunshine2";
  $M.ID = ID;
  TITLE = "The Sunshine Squad #2";
  $M.TITLE = TITLE;
  SUBTITLE = "In \"Window Dressing\"!";
  $M.SUBTITLE = SUBTITLE;
  TITLE_ART = "sun2_title";
  $M.TITLE_ART = TITLE_ART;
  ICON = "sun2_icon";
  $M.ICON = ICON;
  COMBAT = Q.WindowCombat;
  $M.COMBAT = COMBAT;
  FILES = ["sunshine_rules.py", "sunshine_squad.py", "sunshine_combat.py", "sunshine_build.py", "sunshine_doll.py", "sunshine_art.py"];
  $M.FILES = FILES;
  IMPORT = ["sunshine", "The Sunshine Squad #1"];
  $M.IMPORT = IMPORT;
  INTRO = ["PORT VALENCIA, FLORIDA, 1995. It is spring, the pelicans are back, and there are new mannequins in the shop windows.\n\nThey are very good. People stop and look. Nobody can remember when they last saw a mannequin with freckles.", "In other news, nine women have gone missing since the fourth of the month. A judge. A lifeguard. The lady who runs the Blue Flamingo. The police say people do go away for a few days.\n\nThe VALENCIA COURIER does not think so. The Courier had its best reporter on it.", "She went out on Tuesday night with a torch and a notebook. It is Friday. Her editor has rung the beach house, and he has said please.\n\n\"It's BEA,\" says Dottie, with her hand over the receiver. \"It's Bea Marlow, girls. She's gone too.\""];
  $M.INTRO = INTRO;
  WELCOME = "The beach house. The VALENCIA COURIER is in the middle of town: the front door is south-east of the hall. There are points to spend in the Danger Den, north-west.";
  $M.WELCOME = WELCOME;
  DEATH = "A lorry comes on Thursday. The new window at the Mall of Omaha is much admired. Children say the orange one blinked.";
  $M.DEATH = DEATH;
  DEATH_ART = "decor";
  $M.DEATH_ART = DEATH_ART;
  GOLD = 600;
  $M.GOLD = GOLD;
  START = ["hq", 6, 5, 1];
  $M.START = START;
  HELP = (squad.HELP + "\n\nLACQUER stiffens whoever it lands on: slower, and easier to hit. At the third coat she's a mannequin. It wears off in time, if she isn't finished; nail polish remover takes it all off. A forcefield keeps it out, and rainwear and wetsuits keep off a good part of it.");
  $M.HELP = HELP;
  WORDS = $dict(squad.WORDS, $d(["stoned", "Mannequin", "new_game", "Start issue #2", "can_train", "%s has made a new level! See the board at the beach house."]));
  $M.WORDS = WORDS;
  HQ = $d(["name", "The Beach House", "music", "hq", "theme", squad.HQ_THEME, "map", (($1) => {
    const $r = [];
    let i, row;
    for (const $2 of $1) {
      const $3 = $u($2);
      i = $3[0];
      row = $3[1];
      $r.push(((i === 8) ? $n.replace(row, ".J.", "uJ.") : row));
    }
    return $r;
  })($b.enumerate(squad.HQ_MAP)), "legend", $dict(squad.HQ_LEGEND, $d(["X", $d(["solid", true, "wall", "hq_door", "goto", ["city", 3, 4, 2], "ask", "Out into Port Valencia?"]), "k", $d(["sprite", "sun_desk", "title", "The Police Radio", "msg", "\"...fourth call this week about a mannequin that looks like somebody's aunt. Repeat, we do not arrest mannequins.\""]), "u", $d(["requires", "past:cured", "sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "6d20+200", "items", ["oilcape", "trauma", "cannoli"], "look", "A parcel from Golden Palms. The card says: \"It rains in April. Dress for it. Mama B.\""])]), "J", $d(["requires", "past:hilda", "sprite", "hilda2_s", "block", true, "talk", $d(["id", "hilda", "name", "Hilda Eisenmann", "art", "hilda2_face", "backdrop", "hq_bunks", "mind", "The blue dress has pockets. I did not know they were allowed to have pockets.", "greeting", "Hilda is mending the bunk she broke. \"I am only visiting,\" she says. \"It is parole. I do the ROOF. Lotte is at the HOSPITAL with her hip, and is winning at cards. You go to fight? I have a thing for you.\"", "bye", "\"Hit them once for me. Politely.\"", "topics", $d(["NAME", "\"Just Hilda. There is no iron in it. I had a blood test.\"", "JOB", "\"I carry shopping. I am very good.\"", "ROOF", "\"It leaks because of the gulls. I have spoken to the gulls.\"", "HOSPITAL", "\"Mercy General. If you go stiff as a plank, they can take it off, for money. NAIL POLISH REMOVER is cheaper.\"", "THING", $d(["gives", "surfboard", "flag", "hilda_gift", "text", "She goes away, and comes back with a SURFBOARD. \"I win it in a raffle. I do not float. Columbia can hit things with it.\""]), "MANNEQUINS", "\"I saw one through the glass at the dress shop. She looks at me like somebody who cannot shout. I know this look. It was two years before they thawed me.\""])])]), "d", $d(["sprite", "dottie_s", "block", true, "talk", $d(["id", "dottie", "name", "Dottie Farrow", "art", "dottie_face", "backdrop", "hq_window", "mind", "Nine women. And I've been past that window twice a day and thought, what a nice frock.", "greeting", "Dottie has the Courier spread over the table. \"Nine of them, and now BEA. Go and see her editor, girls. And if anybody points a hair dryer at you, DUCK.\"", "bye", "\"Home by ten! And moving!\"", "topics", $d(["NAME", "\"Dorothy Farrow. I'll answer to Sunbeam.\"", "JOB", "\"Cooking, mending, worrying.\"", "BEA", "\"That girl walked into Gator Kingdom with a FLASHBULB. If she's stopped writing, somebody stopped her.\"", "DUCK", "\"I've seen it before. Well, I've read about it. LACQUER, that sets as hard as a plate, and you inside.\"", "LACQUER", "\"One coat, you're slow. Two, you're slower. Three, and you're an ornament. A FORCEFIELD keeps it off, and so does rainwear: ask Odette. NAIL POLISH REMOVER gets it out. I do it here for nothing, overnight.\"", "NAIL", "\"The Blue Flamingo keeps it under the counter, don't ask me why. Everybody carry one.\"", "FORCEFIELD", "\"Kilowatt and Calamine have one. Skip sells a belt.\"", "WINDOW", "\"If he got all six of you I should have to go round the shops and BUY you. I've a little put by. It would not do three times.\"", "POSING", "\"You want to get past people who look after mannequins? Be mannequins! Wear what the shop sells, all of you, and hold STILL. I did forty minutes in a fountain once.\"", "STILL", "\"Evening things at Monique's. Beach things at Wipeout. Nightclothes at Whispers. Nobody in a torn one, and nobody in a mask and tights.\"", "TORN", "\"I can do two pieces a night. A torn thing has no power in it, and half its armour. A SEWING KIT does it on the spot.\""])])])]))]);
  $M.HQ = HQ;
  NEW_CLOTHES = ["ballgown", "cocktail", "swimsuit", "rashguard", "wetsuit", "pyjamas", "nightgown", "bathrobe", "raincoat", "slippers", "flipflops", "sleepmask", "divemask", "oilcape", "boa"];
  $M.NEW_CLOTHES = NEW_CLOTHES;
  CITY = $d(["name", "Port Valencia", "outdoor", true, "music", "city", "theme", $d(["floor", "street", "wall", "stucco_a", "fog", "#d8b0d0", "light", 8.0, "sky_top", "#40306c", "sky_horizon", "#f8a890"]), "rate", 0.015, "encounters", [[3, [["clerk", 2, 4]]], [2, [["dummy", 1, 2]]], [1, [["hangers", 2, 4]]]], "map", ["~~~~~~~~~~~~~~~~~~~~", "~p,,,p,,,,p,,,,p,,,~", "~,aaaa,,bbbb,,cccc,~", "~,aUaa,,bNbb,,cMcc,~", "~..................~", "~,,,p,,,,p,,,p,,,p,~", "~,bbbb,,cccc,,aaaa,~", "~,bTbb,,cDcc,,aHaa,~", "~................j.~", "~..................G", "~,cccc,,aaaa,,bbbb,~", "~,cWcc,,aRaa,,bSbb,~", "~..................~", "~,p,h,dwwXwwd,h,,p,~", "~~~~~~~~~~~~~~~~~~~~"], "legend", $d(["~", $d(["solid", true, "wall", "seawall"]), ",", $d(["floor", "sidewalk"]), "a", $d(["solid", true, "wall", squad.PLAIN]), "b", $d(["solid", true, "wall", squad.PLAIN]), "c", $d(["solid", true, "wall", squad.PLAIN]), "d", $d(["solid", true, "wall", "stone_hall"]), "w", $d(["solid", true, "wall", "halloran_window", "msg_bump", "Halloran's windows. The shop has been shut since 1979. The glass is very clean, and the dresses are this year's."]), "p", $d(["floor", "lawn", "sprite", "palmtree"]), "h", $d(["floor", "lawn", "sprite", "deckchair"]), "U", $d(["solid", true, "wall", "front_house", "goto", ["hq", 11, 8, 3], "ask", "The beach house. Go in?"]), "N", $d(["solid", true, "wall", "front_news", "shop", "courier", "name", "The Valencia Courier", "art", "editor_face", "backdrop", "palms_wall"]), "T", $d(["solid", true, "wall", "front_boutique", "shop", "odette", "name", "A Stitch in Time", "art", "tailor_face", "backdrop", "hq_closet", "greeting", "Madame Odette has pins in her mouth. \"Darlings. Everyone buys from Monique this month. Her new mannequins! So lifelike! ME, I think a thing that does not breathe should not have PORES. You want raincoats. Trust me.\"", "stock", $add(NEW_CLOTHES, squad.FASHIONS)]), "R", $d(["solid", true, "wall", "front_radio", "shop", "radio", "name", "Radio Barn", "art", "gadgetman_face", "backdrop", "store_shelf", "greeting", "Skip has solder in both eyebrows now. \"Hey! Okay. So if you ever get hold of whatever he's DOING it with, bring it here. Anything that has a lever can have another lever.\"", "stock", squad.GADGETS]), "H", $d(["solid", true, "wall", "front_hosp", "shop", "temple", "name", "Mercy General", "art", "doctor_face", "backdrop", "lab_wall", "greeting", "Dr. Reyes taps a patient on the knee. It goes tock. \"Delivery man,\" she says. \"Picked up the wrong end of something. Acetone and patience. What have YOU done?\""]), "D", $d(["solid", true, "wall", "front_diner", "shop", "diner", "name", "The Blue Flamingo", "art", "manager_face", "backdrop", "store_wall", "stock", ["cola", "smoothie", "bandage", "salts", "trauma", "remover", "sewkit"], "greeting", "Mr. Pell, who used to have a drugstore, is wearing Marge's apron. \"She just didn't come in. MARGE. In nineteen years! I'm only minding it. I have put everything in alphabetical order.\""]), "M", $d(["solid", true, "wall", "front_monique", "hook", "shop_door", "name", "Chez Monique", "into", ["dress", 6, 8, 0], "look", "CHEZ MONIQUE. In the window a woman in green satin looks straight past you. She has freckles, and ink on one finger."]), "W", $d(["solid", true, "wall", "front_wipeout", "hook", "shop_door", "name", "Wipeout Surf & Swim", "into", ["surf", 6, 9, 0], "look", "WIPEOUT SURF & SWIM. Over the door is an inflatable surfer two storeys high. He was facing the other way yesterday."]), "S", $d(["solid", true, "wall", "front_whispers", "hook", "shop_door", "name", "Whispers", "into", ["slumber", 7, 10, 0], "look", "WHISPERS: FINE SLUMBERWEAR. A lady in a dressing gown stands by a lamp, with one hand up, as if she had been about to send somebody's eggs back."]), "X", $d(["solid", true, "wall", "front_halloran", "hook", "halloran_door", "name", "Halloran's"]), "G", $d(["solid", true, "wall", "front_gate", "hook", "pier_gate", "name", "The Pier"]), "j", $d(["sprite", "harbour_s", "block", true, "talk", $d(["id", "harbour", "name", "Captain Abel Boone", "art", "harbour_face", "mind", "I signed for those crates. Forty a week. I never once asked why they were marked KEEP UPRIGHT.", "greeting", "\"Harbour master. PIER's locked of a night, ladies, on account of the CRATES.\"", "bye", "\"Mind the pelicans.\"", "topics", $d(["NAME", "\"Abel Boone. Captain, if it's about a parking ticket.\"", "JOB", "\"Boats in, boats out. Lately it's mostly CRATES.\"", "PIER", "\"Sheds one to twelve. I've the keys to the gate, but there's twelve sheds, and I can't have folk trying doors. Get me a NUMBER and a name.\"", "CRATES", "\"Tall ones. This side up. Come out in a plain van and go to the three shops: the DRESS shop, the BEACH shop, and the one with the nighties.\"", "DRESS", "\"Chez Monique, north-east corner. Very dear.\"", "BEACH", "\"Wipeout, south-west. They've a big balloon fella on the roof. He WAVED at me.\"", "NIGHTIES", "\"Whispers, south-east. I'm told.\"", "NUMBER", "\"It'll be on the DELIVERY SLIPS. Three shops, three slips. Find me those.\"", "HALLORANS", "\"The old department store. My mother bought my christening shoes there. They had a window dresser, people came from MIAMI to look at his windows. VANE, was it? He wouldn't let customers stand in front of them.\"", "VANE", "\"They let him go, at the end. He'd started telling people in the street to stop FIDGETING.\""])])])])]);
  $M.CITY = CITY;
  lost = (who, name, desc, mind, back, art = null) => {
    return $d(["sprite", $fmt1("m_%s_s", who), "sprite_after", "", "block", true, "hook", "missing", "unless", ("saved:" + who), "who", who, "name", name, "desc", desc, "mind", mind, "back", back, "art", $fmt1("m_%s_face", who)]);
  };
  $M.lost = lost;
  plaster = (kind, text = "A mannequin. You knock on it: plaster, and hollow. This one was always a mannequin.") => {
    return $d(["sprite", $fmt1("plaster_%s_s", kind), "block", true, "hook", "plaster", "text", text, "name", "A Mannequin", "art", $fmt1("plaster_%s_face", kind), "mind", "..."]);
  };
  $M.plaster = plaster;
  DRESS = $d(["name", "Chez Monique", "music", "mall", "shop", "dress", "theme", $d(["wall", "dress_wall", "door", "dress_curtain", "floor", "dress_floor", "ceil", "shop_ceil", "ambient", 6.0, "variants", [["dress_show", 0.25]]]), "rate", 0.04, "encounters", [[3, [["dummy", 1, 2]]], [2, [["hangers", 2, 4]]], [1, [["spritzer", 1, 1], ["dummy", 1, 1]]]], "map", ["##############", "#a..|..w..|.e#", "#...|.....|..#", "#.g.+..m..+r.#", "#...|p...p|..#", "##+###...###+#", "#P...|...|..r#", "#.h..+...+.i.#", "#r..P|...|..l#", "######X#######"], "legend", $d(["|", $d(["solid", true, "wall", "dress_curtain"]), "X", $d(["solid", true, "wall", "hq_door", "goto", ["city", 15, 4, 2], "ask", "Back out to the street?"]), "r", $d(["sprite", "rack"]), "p", plaster("a"), "P", plaster("d", "A gentleman in plaster, in a very good suit. His hand comes off. You put it back."), "a", lost("bea", "Bea Marlow", "A mannequin in green satin, one hand out as if it were holding a pencil. There are freckles on her shoulders. There is INK on her finger.\n\nYou know that face. You have seen it upside down behind a camera. It is BEA MARLOW.", "oh thank GOD. Can you hear me? Get this down. HALLORAN'S. He lives in HALLORAN'S. The shop's been shut sixteen years and he never left. Are you getting this down?", "\"...OTEBOOK,\" says Bea Marlow, who has been in the middle of that word since Tuesday, and falls off her stand.\n\n\"HALLORAN'S,\" she says, from the floor. \"The old department store. South side. He was their window dresser. MORTIMER VANE. They shut in seventy-nine and he just never went home. Has anybody got a pencil?\""), "e", lost("judge", "Judge Whitlock", "An older lady in a purple ball gown. Somebody has put a fan in her hand. Her expression says that the fan will be mentioned in sentencing.", "I have had eleven days to consider my ruling. It runs to forty pages. There is a section about the fan.", "Judge Constance Whitlock lowers the fan, folds it, and breaks it over her knee. \"I shall want a telephone,\" she says, \"and a cardigan. And then I shall want HIM.\""), "i", lost("darleen", "Darleen Fry", "A mannequin in a red cocktail dress and an enormous hat. Her left wrist has a scar, nicely healed. Did Monique order one with a scar?", "First the drugstore and now THIS. I'm moving to Ohio.", "\"AGAIN?\" says Darleen, from Farwell Drugs, looking at six women in costume. \"No, it's fine. It's fine. Is it still April? I have a SHIFT.\""), "g", $d(["hook", "guards", "gang", [["clerk", 3], ["dummy", 1]], "look", "Three stock clerks in purple aprons are dusting a mannequin. The mannequin is dusting them back."]), "h", $d(["hook", "guards", "gang", [["dummy", 3]], "look", "Three mannequins turn their heads. They do it all together, with a small click."]), "m", $d(["hook", "guards", "gang", [["clerk", 2], ["spritzer", 2]], "look", "Two clerks with clipboards, and two smiling girls with perfume bottles who do not blink."]), "w", $d(["sprite", "emptygown_s", "sprite_after", "", "fight", [["emptygown", 1], ["hangers", 3]], "flag", "dress_won", "run", false, "fight_msg", "At the end of the salon, on a stand of its own, is a black ball gown with red gloves. It is the finest thing you have ever seen. Midnight Rose puts out a hand to it.\n\nIt curtsies. There is nobody in it.", "item", "slip_dress", "item_msg", "Under the stand, in a drift of tissue paper: a DELIVERY SLIP, with half the address torn away.", "hook", "shop_won", "stock_of", "Monique"]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "8d20+120", "items", ["boa", "smoothie", "remover"], "look", "The till, and what was under it."])])])]);
  $M.DRESS = DRESS;
  SURF = $d(["name", "Wipeout Surf & Swim", "music", "mall", "shop", "surf", "theme", $d(["wall", "surf_wall", "door", "works_door", "floor", "surf_floor", "ceil", "shop_ceil", "ambient", 6.0, "variants", [["surf_show", 0.3]]]), "rate", 0.04, "encounters", [[3, [["surfer", 1, 2]]], [2, [["clerk", 2, 4]]], [1, [["surfer", 1, 1], ["sprayer", 1, 1]]]], "map", ["##############", "#c..b....b..k#", "#....b..b....#", "###+######+###", "#......#.....#", "#.n..o.+..o..#", "#......#....j#", "#o.s...#.q...#", "###..#####.###", "#o.....m....l#", "######X#######"], "legend", $d(["X", $d(["solid", true, "wall", "hq_door", "goto", ["city", 3, 12, 2], "ask", "Back out to the street?"]), "b", $d(["sprite", "surfrack"]), "o", plaster("b"), "n", lost("guard2", "Kit Moreno", "A mannequin in a red racing swimsuit, with a whistle. Her left shoulder is sunburnt. Plaster does not burn.", "There is a kid on an inflatable crocodile two hundred yards out and I cannot MOVE.", "Kit Moreno, tower six, blows her whistle before she is all the way round. \"Who's on the BEACH?\" she says. \"Nine days? Who has been on my BEACH?\""), "j", lost("wilma", "Wilma Teague", "An old lady in board shorts, with a surfboard. She looks very much like somebody you met counting alligators. There is a fish in the pocket of her shorts.", "Somebody go feed Snapper. I don't mind for me. He frets.", "\"Shorts,\" says Wilma Teague. She looks down at them. \"At my age. With FLAMINGOS on.\" She thinks about it. \"I'll be keeping these. Who's been feeding my gators?\""), "c", lost("coach", "Coach Dunn", "A very large mannequin in a wetsuit and a diving mask, flexing. The card says: THE STRONG SILENT TYPE.", "TWENTY more seconds. You can hold it. TWENTY more. That is what I told me on the fourth, and on the fifth.", "Coach Bertha Dunn comes out of it with a noise like a cork. \"ELEVEN DAYS,\" she says. \"That is an ISOMETRIC RECORD.\" She shakes everybody's hand. It hurts."), "m", $d(["hook", "guards", "gang", [["clerk", 4], ["sprayer", 1]], "look", "Four clerks are waxing a surfboard. Something like a paint tin with a propeller is watching them do it."]), "s", $d(["hook", "guards", "gang", [["surfer", 3]], "look", "Three tanned figures lean on three boards, smiling at a sea that is not there. One of them swivels."]), "q", $d(["hook", "guards", "gang", [["surfer", 1], ["sprayer", 2]], "look", "Two spray drones are doing a second coat on a fellow with a surfboard. He holds his arms up to help."]), "k", $d(["sprite", "kahuna_s", "sprite_after", "", "fight", [["kahuna", 1], ["surfer", 2]], "flag", "surf_won", "run", false, "fight_msg", "The back yard is full of beach, and the beach is full of the BIG KAHUNA, down off the roof and fourteen feet across.\n\n\"SURF'S UP,\" he says. It comes out of the valve.", "after", "He goes round the yard four times, and over the wall, and away across the bay, with a noise that Marmalade will be doing impressions of for weeks.", "item", "slip_surf", "item_msg", "Where his left foot was: a DELIVERY SLIP, rather sandy, with half the address torn away.", "hook", "shop_won", "stock_of", "Wipeout"]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "8d20+100", "items", ["divemask", "trauma", "remover"], "look", "LOST PROPERTY. It is mostly one flip-flop each."])])])]);
  $M.SURF = SURF;
  SLUMBER = $d(["name", "Whispers", "music", "mall", "shop", "slumber", "theme", $d(["wall", "slumber_wall", "door", "slumber_door", "floor", "slumber_floor", "ceil", "shop_ceil", "ambient", 5.0, "variants", [["slumber_show", 0.3]]]), "rate", 0.04, "encounters", [[3, [["sleeper", 1, 2]]], [2, [["clerk", 2, 3]]], [1, [["sleeper", 1, 1], ["spritzer", 1, 1]]]], "map", ["##############", "#t..#.u..#..v#", "#.b.+..b.+.b.#", "#...#....#...#", "##+####+####+#", "#....y.......#", "#..P....P..z.#", "##+####+######", "#..l#.....#q.#", "#.x.+.....+..#", "#...#.....#..#", "#######X######"], "legend", $d(["X", $d(["solid", true, "wall", "hq_door", "goto", ["city", 15, 12, 2], "ask", "Back out to the street?"]), "b", $d(["sprite", "bed"]), "P", plaster("c"), "t", lost("marge", "Marge", "A pink-haired mannequin in a teal dressing gown and bunny slippers. One hand is up. There ought to be a coffee pot in it.", "If that man has touched my grill I'll know. I'll KNOW.", "\"—and don't you 'ma'am' ME,\" says Marge, finishing. She looks round at the beds. \"Huh. Well, the slippers are nice.\" Then: \"Who's minding my GRILL?\""), "v", lost("okafor", "Dr. Okafor", "A woman in yellow pyjamas with a candlestick. Behind her ear, under the lacquer, is a pencil. It has been chewed.", "Polymerising at skin temperature. That is REMARKABLE. If I can remember the ratio I can be furious about it later.", "\"It's an alkyd,\" says Dr. Adaeze Okafor, at once, \"with a photo-initiator. That's why he needs the LAMP. That's why it runs BACKWARDS. Does anybody have a sandwich?\""), "q", lost("librarian", "Philippa Grey", "A mannequin in a long white nightgown, one finger to her lips. The sign says: SWEET DREAMS. Her finger has a paper cut.", "Shhh. Somebody is coming. Shhh. ... They have gone. They always go.", "Philippa Grey, of the Valencia Public Library, takes the finger down from her lips. Then she screams, for quite a long time, in a shop full of pillows. \"Thank you,\" she says. \"I have been saving that.\""), "x", $d(["hook", "guards", "gang", [["clerk", 3], ["sleeper", 1]], "look", "Three clerks are asleep on the stock. The one who is standing up in the nightgown is not asleep, or not in the usual way."]), "y", $d(["hook", "guards", "gang", [["sleeper", 3]], "look", "Three ladies in nightgowns drift between the beds with their arms out."]), "z", $d(["hook", "guards", "gang", [["sleeper", 1], ["spritzer", 2]], "look", "Two girls with atomisers are giving a sleepwalker a touch of lavender, and a touch of lacquer."]), "u", $d(["sprite", "ted_s", "sprite_after", "", "fight", [["ted", 1], ["sleeper", 2]], "flag", "slumber_won", "run", false, "fight_msg", "The best bed in the shop has a bear on it. A tag round his neck says MISTER SNUGGLES: NIGHT WATCHMAN.\n\nOne eye is a button. The other one opens. He gets up, and goes on getting up, and holds out his arms for a HUG.", "after", "Mister Snuggles sits down with a sigh and a good deal of sawdust. Calamine tucks him in. \"He was only doing his job,\" she says.", "item", "slip_slumber", "item_msg", "Round his neck, behind the bow: a DELIVERY SLIP, with half the address torn away.", "hook", "shop_won", "stock_of", "Whispers"]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "8d20+100", "items", ["slippers", "smoothie", "sewkit", "remover"], "look", "The sewing room cupboard."])])])]);
  $M.SLUMBER = SLUMBER;
  WORKS = $d(["name", "Halloran Display Co., Pier 9", "music", "works", "theme", $d(["wall", "works_wall", "door", "works_door", "locked", "works_door", "floor", "works_floor", "ceil", "works_ceil", "ambient", 3.2, "variants", [["works_shelf", 0.25], ["works_vat", 0.12]]]), "rate", 0.05, "encounters", [[3, [["clerk", 3, 5]]], [2, [["sprayer", 1, 3]]], [2, [["dressform", 1, 2]]], [1, [["dummy", 2, 3], ["sprayer", 1, 1]]]], "map", ["################", "#V.N.#....#..c.#", "#....+....+....#", "#..b.#.v..#.d..#", "###+####+####+##", "#......#.......#", "#.f..b.+..s..b.#", "#......#.......#", "##+#####+#######", "#..c.#....#..l.#", "#.e..+.g..+....#", "####X###########"], "legend", $d(["X", $d(["solid", true, "wall", "works_door", "goto", ["city", 18, 9, 3], "ask", "Back along the pier to town?"]), "b", $d(["sprite", "crates", "once", true, "title", "A Crate", "msg", "KEEP UPRIGHT. DO NOT STACK. Somebody on the inside has scratched a very small HELLO."]), "v", $d(["sprite", "plinth", "once", true, "title", "The Order Book", "msg", "\"Monique: 11. Wipeout: 9. Whispers: 6.\" Under that, in a beautiful copperplate hand: \"The Squad: 6. NOT FOR SALE. My window. Columbia, centre. Find out whether the cat can be made to sit.\""]), "e", $d(["fight", [["clerk", 5]], "fight_msg", "\"We're closed!\" says a man in a purple apron, standing in front of a great many crates with his arms out. \"There's nobody in here!\""]), "g", $d(["fight", [["sprayer", 3], ["clerk", 2]], "fight_msg", "The spraying room. Three tins with propellers come up off the bench and shake themselves. You can hear the little ball rattle."]), "f", $d(["fight", [["dressform", 3]], "fight_msg", "The pattern room. Three tailor's dummies, stuck all over with pins. All the pins point at you."]), "s", $d(["fight", [["dummy", 2], ["spritzer", 2]], "fight_msg", "Finishing. Two girls are putting the smile on a pair of mannequins, with a small brush. \"Oh good,\" they say. \"SAMPLES.\""]), "d", $d(["fight", [["sprayer", 2], ["dressform", 2]], "fight_msg", "Dispatch. Everything in it that can move, does."]), "V", $d(["sprite", "vera_s", "sprite_after", "", "fight", [["vera", 1], ["sprayer", 2]], "flag", "vera_won", "run", false, "fight_msg", "The office. A woman with white hair and a black suit is doing accounts. She does not look round.\n\n\"Six,\" says VERA SIMILITUDE. \"He said you would come. He has made the PLINTHS.\" She puts down the pen, and picks up a pair of shears as long as your leg. \"Do try to finish on a good expression. You'll be wearing it.\"", "hook", "vera_down"]), "N", $d(["requires", "vera_won", "sprite", "vera_s", "block", true, "talk", $d(["id", "vera", "name", "Vera Similitude", "art", "vera_face", "backdrop", "works_shelf", "mind", "He has never once asked me to stand in a window. Nineteen years.", "greeting", "Vera is tied to her own filing cabinet with her own tape measure. \"You'll find nothing out from me,\" she says. \"I'm DISCREET. Ask anyone he's sold.\"", "bye", "\"Shoulders back, dear.\"", "topics", $d(["NAME", "\"Vera Similitude. It's Welsh.\"", "JOB", "\"Business manager. He's the ARTIST. Somebody has to do invoices.\"", "ARTIST", "\"Mr. VANE does not do mannequins. He does PEOPLE, without the part that spoils it.\"", "SOLD", "\"To the trade. They think they are plaster. Well. Monique stopped asking when she saw what they did for skirts.\"", "VANE", "\"He had windows people cried at. Then the shop closed, and they wanted VIDEO RENTAL. He has been very patient.\"", "LAMP", "\"It sets. That's all it does. One lever. He never put a second on. He couldn't think why anyone would WANT one.\"", "WHERE", "\"I shan't say. Though I expect that REPORTER could have told you. She got all the way in, with a camera. She is in a window now. She is our best seller.\"", "REPORTER", "\"Green satin. Chez Monique, the fitting room, north-west. We had to take the pencil out of her hand.\""])])]), "c", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "10d20+100", "items", ["tapewhip", "trauma"], "look", "TOOLS: PUT BACK."])]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "10d20+150", "items", ["raincoat", "remover", "remover"], "look", "STAFF ONLY. Aprons, gloves, and a raincoat for the messy days.", "trap", "poison"])])])]);
  $M.WORKS = WORKS;
  HALL1 = $d(["name", "Halloran's, Ground Floor", "music", "hall", "theme", $d(["wall", "hall_wall", "door", "hall_door", "locked", "hall_locked", "floor", "hall_floor", "ceil", "hall_ceil", "ambient", 3.6, "variants", [["hall_show", 0.16], ["hall_mirror", 0.16]]]), "rate", 0.05, "encounters", [[3, [["floorwalker", 1, 2]]], [2, [["lackey", 3, 5]]], [2, [["spritzer", 2, 3]]], [1, [["till", 1, 1]]], [1, [["floorwalker", 1, 1], ["dummy", 2, 3]]]], "map", ["################", "#h....#..#....T#", "#.....+..+.....#", "#..r..#..#..r..#", "####+##..##+####", "#.....c..c.....#", "D=.....g.......#", "#.....c..c.....#", "####+##..##+####", "#..k..#..#..r..#", "#.....+..+.m...#", "#l....#..#....q#", "#######X########"], "legend", $d(["X", $d(["solid", true, "wall", "hall_door", "goto", ["city", 9, 12, 0], "ask", "Out through the revolving door, to the street?"]), "D", $d(["goto", ["hall2", 1, 11, 1], "floor", "hall_floor", "ask", "The staff lift. It smells of varnish. Go up to the workroom?"]), "=", $d(["solid", true, "door", "locked", "key", "floorkey", "wall", "hall_locked", "nopick", true, "locked_msg", "The staff lift. It wants a key, the old brass sort. A card on the gate says: \"KEY WITH SANTA. Toys, north-east. Do not wake him before December.\""]), "r", $d(["sprite", "rack"]), "c", $d(["sprite", "counter"]), "g", $d(["fight", [["spritzer", 3], ["lackey", 3]], "fight_msg", "PERFUMERY. Three girls on three stools, three bottles, three smiles. \"Would madam,\" they say, \"care to be PRESERVED?\""]), "h", $d(["fight", [["floorwalker", 2], ["hangers", 4]], "fight_msg", "GENTLEMEN'S OUTFITTING. Two floorwalkers with white carnations bow from the waist. It makes a noise like a deckchair."]), "m", $d(["fight", [["till", 2]], "fight_msg", "ACCOUNTS. Two cash registers look up. \"SALE,\" they say, and it is not a noun."]), "k", $d(["fight", [["dummy", 4], ["dressform", 1]], "fight_msg", "LADIES' MODES. Four models on a little revolving stage. It stops revolving."]), "T", $d(["sprite", "santa_s", "sprite_after", "", "fight", [["santa", 1], ["dummy", 3]], "flag", "santa_won", "run", false, "fight_msg", "TOYS. The Christmas window of 1979 was never taken down. There is cotton-wool snow, and a sleigh, and a very large SANTA with a list.\n\nHe runs a finger down it. He stops. His eyes come on.", "after", "Santa sits down in the snow. His voice runs down with him. \"Ho,\" he says. \"Ho.\" Somewhere behind the sleigh, a music box finishes its tune, for the first time in sixteen years.", "item", "floorkey", "item_msg", "On a ribbon round his neck, with a whistle: the key to the STAFF LIFT, on the west side."]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "12d20+200", "items", ["evergreen", "trauma"], "look", "LOST CHILDREN. There are no children in it, happily. There is a tin of capsules somebody confiscated from a pensioner."])]), "q", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "20d20+300", "items", ["smoothie", "remover"], "look", "The safe. The combination is on a card on the front, because who would dare?", "trap", "blast"])])])]);
  $M.HALL1 = HALL1;
  HALL2 = $d(["name", "Halloran's, The Workroom", "music", "hall", "theme", $d(["wall", "hall_wall", "door", "hall_door", "locked", "hall_door", "floor", "works_floor", "ceil", "hall_ceil", "ambient", 3.4, "variants", [["hall_mirror", 0.2], ["works_shelf", 0.2]]]), "rate", 0.05, "encounters", [[3, [["floorwalker", 1, 3]]], [2, [["sprayer", 2, 3], ["lackey", 1, 3]]], [1, [["till", 1, 1], ["floorwalker", 1, 1]]]], "map", ["################", "#......M.......#", "#..p........p..#", "#..............#", "#######=########", "#l...#...#....q#", "#..a.+...+.b...#", "#....#...#.....#", "###+###.###+####", "#....O.........#", "#..r.........r.#", "D.......w......#", "################"], "legend", $d(["D", $d(["goto", ["hall1", 2, 6, 1], "floor", "hall_floor", "ask", "Take the lift back down?"]), "=", $d(["solid", true, "door", "locked", "key", "", "wall", "hall_door", "alarm", [["floorwalker", 2]], "locked_msg", "WINDOW DRESSER. KNOCK. From behind the door, a man's voice: \"Chin UP. No. Up. THERE. Now do not. Move. Ever.\""]), "r", $d(["sprite", "rack"]), "p", $d(["sprite", "plinth", "hook", "plinths"]), "O", $d(["sprite", "m_odette2_s", "sprite_after", "", "block", true, "hook", "missing", "unless", "saved:odette", "who", "odette", "name", "Madame Odette", "art", "m_odette2_face", "desc", "It is MADAME ODETTE, in her own purple suit and her own dark glasses, with a pin held out in front of her like a sword. He has only given her the one coat. You can see her not being able to bear the hem of the curtains.", "mind", "POLYESTER. He has made the curtains of POLYESTER. I will die here and it will be of the CURTAINS.", "back", "Madame Odette finishes the lunge, and sticks the pin in a tailor's dummy. \"He said I was FIDGETING,\" she says. \"ME.\"\n\nShe looks you up and down, all six, for some time.\n\n\"No,\" she says. \"Not for this. For this, you wear the one I was saving.\" It was in the lining of her coat."]), "w", $d(["fight", [["floorwalker", 2], ["lackey", 4]], "fight_msg", "\"FOURTH floor,\" says the lift attendant, with his back to you. \"Haberdashery, foundations, and...\" He turns round. \"Oh, SUGAR.\""]), "a", $d(["fight", [["till", 1], ["dressform", 2]], "fight_msg", "The cutting room. Everything here is sharp, and has been waiting for somebody to cut."]), "b", $d(["fight", [["floorwalker", 2], ["spritzer", 2]], "fight_msg", "The fitting room. \"Madam is a little LATE,\" says a man with a painted moustache."]), "M", $d(["sprite", "maniac_s", "sprite_after", "", "fight", [["maniac", 1], ["floorwalker", 2]], "flag", "maniac_won", "run", false, "fight_msg", "The biggest window in Port Valencia, seen from the back. Moonlight, velvet, six empty plinths. A thin man in a purple suit is up a stepladder with a tape measure round his neck.\n\n\"Thirty years,\" says MORTIMER VANE, the MANNEQUIN MANIAC. \"Thirty years I made windows, and people would stand in front of them and SCRATCH. You'll never scratch again, ladies. You'll never slouch, or sneeze, or get a day older. I am doing you a KINDNESS.\"\n\nHe comes down the ladder. The thing on the long flex begins to hum. \"Positions, please.\"", "hook", "maniac_down"]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "12d20+200", "items", ["trauma", "smoothie", "remover"], "look", "PROPS. A wax apple. A stuffed pheasant. Everything a window could want."])]), "q", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "12d20+200", "items", ["psihelm", "battery"], "look", "THINGS TAKEN OFF THEM. Nine handbags, tied up with ribbon and labelled."])])])]);
  $M.HALL2 = HALL2;
  LEVELS = $d(["hq", HQ, "city", CITY, "dress", DRESS, "surf", SURF, "slumber", SLUMBER, "works", WORKS, "hall1", HALL1, "hall2", HALL2]);
  $M.LEVELS = LEVELS;
  MUSIC = $dict(squad.MUSIC);
  $M.MUSIC = MUSIC;
  MUSIC.update($d(["mall", $d(["tempo", 210, "bar", 8, "chords", "C Am F G  C Em F G", "lead", ["triangle", 0.5, 0.08], "melody", "\n            E4 - G4 - C5 - - B4   | A4 - - E4 - - . .     |\n            F4 - A4 - C5 - - A4   | G4 - - - D4 - . .     |\n            E4 - G4 - C5 - - D5   | B4 - - G4 - - . .     |\n            A4 - G4 - F4 - D4 -   | G4 - - - . . B4 .", "voices", [["triangle", 0.5, 0.15, "R2 - - F2 R3 - F2 -"], ["square", 0.125, 0.018, ". T4 . F4 . T4 . F4"]], "drums", "h . h . s . h ."]), "works", $d(["tempo", 260, "bar", 8, "chords", "Dm Dm Bb A  Dm Gm A Dm", "lead", ["square", 0.125, 0.05], "melody", "\n            D4 D4 . D4 F4 - D4 .  | D4 D4 . D4 A4 - G#4 . |\n            Bb4 - A4 - F4 - D4 -  | C#4 - E4 - A4 - - -   |\n            D4 D4 . D4 F4 - A4 .  | Bb4 - G4 - D5 - Bb4 - |\n            A4 - G4 - E4 - C#4 -  | D4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . R2 . F2 . R2 ."], ["square", 0.125, 0.018, ". . T4 . . . T4 ."]], "drums", "k h s h k h s s"]), "hall", $d(["tempo", 200, "bar", 6, "chords", "Am Am Dm E  Am F E Am", "lead", ["triangle", 0.25, 0.1], "melody", "\n            E5 - - C5 - A4  | B4 - C5 A4 - -  |\n            F5 - - D5 - A4  | G#4 - B4 E5 - - |\n            E5 - - C5 - A4  | A4 - C5 F5 - -  |\n            E5 - D5 B4 - G#4 | A4 - - - . .", "voices", [["triangle", 0.5, 0.15, "R2 - . . . ."], ["square", 0.125, 0.022, ". . T4 . F4 ."]], "drums", "k . h . h ."])]));
  _months_on = (spec) => {
    let rng, c, k, v, grown;
    rng = random.Random($get(spec, "name"));
    c = Character.roll_new($get(spec, "name"), $get(spec, "race"), $get(spec, "cls"), rng);
    for (const $4 of $get(spec, "set").items()) {
      const $5 = $u($4);
      k = $5[0];
      v = $5[1];
      $setattr(c, k, ((v instanceof $D) ? $dict(v) : v));
    }
    R.refresh(c);
    Q.grow(c, rng);
    Q.practise(c, 50);
    grown = (($6) => {
      const $r = new $D();
      let k, _;
      for (const $7 of $6) {
        const $8 = $u($7);
        k = $8[0];
        _ = $8[1];
        $r.set(k, $getattr(c, k));
      }
      return $r;
    })(R.STATS);
    return $dict(spec, $d(["set", $dict($get(spec, "set"), $d(["level", c.level, "xp", c.xp, "pow", $dict(c.pow), "extra", $dict(c.extra)]), grown), "pack", $add($get(spec, "pack"), ["remover"])]));
  };
  $M._months_on = _months_on;
  PARTY = (($9) => {
    const $r = [];
    let p;
    for (const $10 of $9) {
      p = $10;
      $r.push(_months_on(p));
    }
    return $r;
  })(squad.PARTY);
  $M.PARTY = PARTY;
  PAST = ["past:hilda", "past:cured"];
  $M.PAST = PAST;
  LAST_FAME = 4;
  $M.LAST_FAME = LAST_FAME;
  ALL_LOST = ["bea", "judge", "darleen", "guard2", "wilma", "coach", "marge", "okafor", "librarian", "odette"];
  $M.ALL_LOST = ALL_LOST;
  saved = (g) => {
    return (($11) => {
      const $r = [];
      let w;
      for (const $12 of $11) {
        w = $12;
        if (!($T(g.flag(("saved:" + w))))) continue;
        $r.push(w);
      }
      return $r;
    })(ALL_LOST);
  };
  $M.saved = saved;
  begin = (g) => {
    let f, saves, ready, pick, brought, ask;
    for (const $13 of PAST) {
      f = $13;
      g.set_flag(f);
    }
    g.set_flag("squad_fame", LAST_FAME);
    saves = carry.old_saves(g, ", issue finished", SAVE_DIR);
    ready = (note = "") => {
      g.save();
      g.say($fmt1("The Squad: %s.", $n.join(", ", (($14) => {
        const $r = [];
        let c;
        for (const $15 of $14) {
          c = $15;
          $r.push(c.name);
        }
        return $r;
      })(g.party))));
      if ($T(note)) {
        $K(g.tell, g, [note], {title: "Old Friends"});
      }
      return null;
    };
    pick = (v) => {
      if ((v === "squad")) {
        ready();
        return null;
      }
      $K(g.ask, g, ["Which Squad?", (($18) => {
        const $r = [];
        let k, who, when, _;
        for (const $19 of $18) {
          const $20 = $u($19);
          k = $20[0];
          const $21 = $u($20[1]);
          who = $21[0];
          when = $21[1];
          _ = $21[2];
          $r.push([$fmt("%s\t%s", [who, when]), k]);
        }
        return $r;
      })($b.enumerate(saves)), ((k) => brought($get($get(saves, k), 2))), $fmt1("Saved games of the first issue. They come as they were, with their clothes, their money and their fame. Anyone under level %d has had a busy winter.", Q.START_LEVEL)], {on_cancel: ask});
      return null;
    };
    brought = (data) => {
      let notes;
      notes = bring(g, data);
      if ((notes == null)) {
        g.tell("Nobody could be brought from that game.", ask);
        return null;
      }
      g.sound.play("level");
      ready($n.join("\n", notes));
      return null;
    };
    ask = $f(() => {
      let text;
      text = $fmt1("The Squad as everyone knows them, a few months on (level %d). Or your own, from a saved game of the first issue. New recruits can be tried out at the board in the hall.", Q.START_LEVEL);
      if (!$T(saves)) {
        text = $iadd(text, "\n\n(No saved game of the first issue was found.)");
      }
      $K(g.ask, g, ["Who answers the phone?", [["The Sunshine Squad", "squad"], ["Bring a Squad from issue #1", "old", $T(saves)]], pick, text], {on_cancel: (() => pick("squad"))});
      return null;
    }, []);
    ask();
    return null;
  };
  $M.begin = begin;
  SAVE_DIR = null;
  $M.SAVE_DIR = SAVE_DIR;
  bring = (g, data) => {
    let kept, party, roster, notes, c, flags, now, then;
    kept = (key) => {
      return (($23) => {
        const $r = [];
        let c;
        for (const $24 of $23) {
          c = $24;
          if (!(($in(c.race, R.ORIGINS) && $in(c.cls, R.KINDS)))) continue;
          $r.push(Q.freshen(c));
        }
        return $r;
      })($b.map($attr(Character, "from_dict"), $or(data.get(key), () => [])));
    };
    { const $25 = $slice(kept("party"), null, 6), $26 = kept("roster");
      party = $25;
      roster = $26;
    }
    if (!$T(party)) {
      return null;
    }
    notes = [];
    for (const $27 of $add(party, roster)) {
      c = $27;
      if ($lt(c.level, Q.START_LEVEL)) {
        $n.append(notes, $fmt("%s has had a busy winter (level %d, and points to spend).", [c.name, Q.START_LEVEL]));
      }
      Q.grow(c, g.rng);
    }
    for (const $28 of party) {
      c = $28;
      if (!($T(c.equip.get("suit")))) {
        $set(c.equip, "suit", "tee");
      }
      if (($b.len(c.pack) < rules.PACK)) {
        $n.append(c.pack, "remover");
      }
    }
    $put(g.party, null, null, null, party);
    g.st.roster = roster;
    g.st.wardrobe = (($29) => {
      const $r = [];
      let i;
      for (const $30 of $29) {
        i = $30;
        if (!$in(i, ITEMS)) continue;
        $r.push($or($get(ITEMS, i).get("torn"), () => i));
      }
      return $r;
    })($or(data.get("wardrobe"), () => []));
    g.st.gold = Math.max(GOLD, $b.int(data.get("gold", 0)));
    flags = $or(data.get("flags"), () => $d([]));
    for (const $31 of [["past:hilda", "hilda_reformed"], ["past:cured", "cured"]]) {
      const $32 = $u($31);
      now = $32[0];
      then = $32[1];
      $n.pop(g.st.flags, now, null);
      if ($T(flags.get(then))) {
        g.set_flag(now);
      }
    }
    g.set_flag("squad_fame", $max2(LAST_FAME, $or(flags.get("squad_fame"), () => 0)));
    $n.append(notes, "Everyone is rested, everything is mended, and Dottie has put a bottle of nail polish remover in every bag.");
    return notes;
  };
  $M.bring = bring;
  create = $f((g, back, view, name) => {
    let before, done;
    before = (($33) => {
      const $r = new $S();
      let c;
      for (const $34 of $33) {
        c = $34;
        $r.add($b.id(c));
      }
      return $r;
    })($add(g.party, g.st.roster));
    done = () => {
      let c;
      for (const $35 of $add(g.party, g.st.roster)) {
        c = $35;
        if ((!$in($b.id(c), before) && $lt(c.level, Q.START_LEVEL))) {
          Q.grow(c, g.rng);
        }
      }
      back();
      return null;
    };
    squad.create(g, done, view, name);
    return null;
  }, ["g", "back", "view", "name"]);
  $M.create = create;
  keep = (g, iid) => {
    if (!($T(g.give_party(iid)))) {
      $n.append($get(g.party, 0).pack, iid);
    }
    return null;
  };
  $M.keep = keep;
  SLIPS = ["slip_dress", "slip_surf", "slip_slumber"];
  $M.SLIPS = SLIPS;
  objective = (g) => {
    let n, left, where;
    n = ($b.len(ALL_LOST) - $b.len(saved(g)));
    if ($T(g.flag("maniac_won"))) {
      if (n) {
        return $fmt("The Maniac is in custody! But %d of the missing %s still standing in a window. Take the UN-FIXER back round the shops.", [n, ((n === 1) ? "is" : "are")]);
      }
      return (!$T(g.st.won) ? "The Maniac is in custody, and everybody is home." : "Port Valencia can move freely. So can you.");
    }
    if ($T(g.flag("know_halloran"))) {
      return ("MORTIMER VANE is in HALLORAN'S, the old department store on the south side of town." + (!($T(g.flag("saved:odette"))) ? " And Madame Odette's shop is empty, with the kettle still on. Hurry." : ""));
    }
    if ($T(g.has_item("reviver"))) {
      return "Skip has put the lamp in reverse. Use it on the women in the shops. BEA MARLOW is in the fitting rooms at CHEZ MONIQUE, north-west corner, and she will know where he is.";
    }
    if ($T(g.has_item("lamp"))) {
      return "The LACQUER LAMP has one lever, and it says FIX. Skip, at RADIO BARN, is good with levers.";
    }
    if ($T(g.flag("case"))) {
      left = (($36) => {
        const $r = [];
        let s;
        for (const $37 of $36) {
          s = $37;
          if (!(!($T(g.has_item(s))))) continue;
          $r.push(s);
        }
        return $r;
      })(SLIPS);
      if ($T(left)) {
        where = $d(["slip_dress", "CHEZ MONIQUE, north-east", "slip_surf", "WIPEOUT, south-west", "slip_slumber", "WHISPERS, south-east"]);
        return $fmt1("The new mannequins come from somewhere. Each shop must have a DELIVERY SLIP. Still to search: %s.\n\nWatch the mannequins. READ MINDS might be worth a try.", $n.join("; ", (($38) => {
          const $r = [];
          let s;
          for (const $39 of $38) {
            s = $39;
            $r.push($get(where, s));
          }
          return $r;
        })(left)));
      }
      return "Three slips make an address: HALLORAN DISPLAY CO., PIER 9. The pier gate is at the east end of town.";
    }
    return "BEA MARLOW of the Courier is missing. Her editor is at the VALENCIA COURIER, in the middle of the north side of town.";
  };
  $M.objective = objective;
  briefing = (g, sq, nxt) => {
    if (($T(g.flag("maniac_won")) && !$T(g.st.won))) {
      if (($b.len(saved(g)) < $b.len(ALL_LOST))) {
        $K(g.ask, g, ["The Situation", [["Not until everyone is home", false], ["Close the case", true]], ((v) => ($T(v) ? ending(g) : nxt())), objective(g)], {on_cancel: nxt});
        return null;
      }
      ending(g);
      return null;
    }
    $K(g.tell, g, [objective(g), nxt], {title: "The Situation", view: $K(picture_view, null, ["dottie_face"], {texture: "hq_map"})});
    return null;
  };
  $M.briefing = briefing;
  STAGES = ["dress_won", "surf_won", "slumber_won", "vera_won", "saved:bea", "santa_won", "saved:odette"];
  $M.STAGES = STAGES;
  courier = (g, sq) => {
    if (!($T(g.flag("case")))) {
      g.set_flag("case");
      keep(g, "notebook");
      g.sound.play("door");
      $K(g.tell, g, ["The editor of the Courier is called Perlman, and he has not slept. \"She said it was the story of the year. I said it was about MANNEQUINS. I said have it in by Wednesday.\"\n\nHe pushes a notebook across the desk. Her writing gets faster as it goes on. \"Monique's: eleven new ones. Wipeout: nine. Whispers: six. All different FACES. Who makes one of each?\"\n\n\"Those three shops,\" says Perlman. \"Find out where they come from. Please.\""], {view: $K(picture_view, null, [$get(sq, "art")], {texture: $get(sq, "backdrop")}), title: $get(sq, "name")});
      return true;
    }
    if ($T(g.flag("saved:bea"))) {
      sq = $dict(sq, $d(["art", "reporter_face"]));
      squad.interview(g, sq, STAGES, "Bea Marlow has not sat down since she could. \"I was THERE, dolls, and I still need a quote.\" ", "Her pencil is out. Nobody could get it off her now.", "\"Nothing new? Then go and MAKE some.\"");
    } else {
      squad.interview(g, sq, STAGES, "Perlman has a hat of Bea's on his desk. \"Got something?\" ", "He finds a pen.", "\"Then don't stand here talking to me.\"");
    }
    return true;
  };
  $M.courier = courier;
  odette = (g, sq) => {
    if (($T(g.flag("odette_taken")) && !($T(g.flag("saved:odette"))))) {
      sq = $dict(sq, $d(["empty", true, "art", "rack", "greeting", "The door is open. The kettle is on. There are pins all over the floor, in the shape of a fight, and nobody here.\n\nYou can leave money in the biscuit tin. She would want you DRESSED for this."]));
    } else if ($T(g.flag("saved:odette"))) {
      sq = $dict(sq, $d(["greeting", "\"I have burned the curtains,\" says Madame Odette. \"Sit. Stand. Turn. FIDGET, please, all of you, as much as you like.\""]));
    }
    return squad.boutique(g, sq);
  };
  $M.odette = odette;
  radio = (g, sq) => {
    if (!($T(g.has_item("lamp")))) {
      return squad.boutique(g, sq);
    }
    g.take_item("lamp");
    keep(g, "reviver");
    g.sound.play("magic");
    $K(g.tell, g, ["Skip turns the LACQUER LAMP over. He looks in the end, which you all shout at him not to do.\n\n\"It's a HAIR DRYER,\" he says. \"It's a hair dryer and a sunbed and, like, a really bad idea. One lever. FIX.\" He looks about for something. He takes the handle off the fridge.\n\nEleven minutes later there are two levers. The new one says UN.\n\n\"Try it on somebody you LIKE,\" says Skip. \"First. In case.\"", (() => squad.boutique(g, sq))], {title: "The Un-Fixer", view: $K(picture_view, null, ["gadgetman_face"], {texture: "store_shelf"})});
    return true;
  };
  $M.radio = radio;
  diner = (g, sq) => {
    if ($T(g.flag("saved:marge"))) {
      sq = $dict(sq, $d(["art", "waitress_face", "greeting", "\"He ALPHABETISED it,\" says Marge. \"Where's the eggs? Under O. For 'ova'. Sit down, hon, it's on the house. Well, half of it.\""]));
    }
    town.shop(g, sq);
    return true;
  };
  $M.diner = diner;
  shop_door = (g, sq, nxt) => {
    let lid, x, y, d, tag, text;
    if (!($T(g.flag("case")))) {
      g.sound.play("bump");
      $K(g.tell, g, [($get(sq, "look") + "\n\nCLOSED, says the card. You have no reason to break in. Yet."), nxt], {title: $get(sq, "name")});
      return null;
    }
    {
      const $45 = $get(sq, "into");
      const $46 = $u($45);
      lid = $46[0];
      x = $46[1];
      y = $46[2];
      d = $46[3];
    }
    tag = $get($get(LEVELS, lid), "shop");
    text = ($get(sq, "look") + "\n\nIt is after hours, and the back door was never much of a door.");
    if (!($T(g.flag((tag + "_won"))))) {
      text = $iadd(text, ("\n\n" + ($T(posing(g, tag)) ? "Dressed like that, you could be part of the stock." : $fmt1("The staff will be about. (If all of you wore %s, you might pass for the stock.)", $get($d(["dress", "gowns, business suits or good frocks", "surf", "swimsuits, wetsuits or sundresses", "slumber", "pyjamas, nightgowns or dressing gowns"]), tag)))));
    }
    g.yesno((text + " Go in?"), (() => g.change_level(lid, x, y, d)), nxt);
    return null;
  };
  $M.shop_door = shop_door;
  posing = (g, tag) => {
    let c, it;
    for (const $47 of g.party) {
      c = $47;
      if ((c.status === "stoned")) {
        continue;
      }
      it = ITEMS.get(c.equip.get("suit"), $d([]));
      if (($T(it.get("torn")) || !$in(tag, $n.split(it.get("shop", ""))) || (($48) => {
        let s;
        for (const $49 of $48) {
          s = $49;
          if (($T(c.equip.get(s)) && !($T($get(ITEMS, $get(c.equip, s)).get("civvy"))))) return true;
        }
        return false;
      })(["cape", "mask"]))) {
        return false;
      }
    }
    return true;
  };
  $M.posing = posing;
  guards = (g, sq, nxt) => {
    let tag;
    tag = $get(g.level.spec, "shop");
    squad.slip_by(g, sq, nxt, posing(g, tag), "Hold Very Still", "Strike a pose", $fmt1("You stop, one hand out, smiling at nothing. A duster goes over your nose. Somebody turns %s round to face the light, and stands back, and turns her round again.\n\n\"Did we have this many?\" says a voice.\n\n\"Do I look like I count them?\"\n\nThey go away.", g.rng.choice((($50) => {
      const $r = [];
      let c;
      for (const $51 of $50) {
        c = $51;
        $r.push(c.name);
      }
      return $r;
    })(g.party))), "It is not a costume they sell here. Every head in the room comes round.");
    return null;
  };
  $M.guards = guards;
  plaster_hook = (g, sq, nxt) => {
    g.sound.play("bump");
    $K(g.tell, g, [$get(sq, "text"), nxt], {title: $get(sq, "name"), view: scene_with($get(sq, "art"))});
    return null;
  };
  $M.plaster_hook = plaster_hook;
  missing = (g, sq, nxt) => {
    let who, view, go;
    { const $53 = $get(sq, "who"), $54 = scene_with($get(sq, "art"));
      who = $53;
      view = $54;
    }
    if (!($T(g.has_item("reviver")))) {
      g.sound.play("bump");
      $K(g.tell, g, [($get(sq, "desc") + "\n\nShe is cold, and hard as a plate, and her eyes are wet. You can't shift her, and nail polish remover only takes off the shine. She has been done PROPERLY."), nxt], {title: "A Mannequin", view: view});
      return null;
    }
    go = () => {
      let text;
      g.set_flag(("saved:" + who));
      g.sound.play("magic");
      g.flash("#ffe8a0", 0.5);
      g.set_flag("squad_fame", ($or(g.flag("squad_fame"), () => 0) + 1));
      text = $get(sq, "back");
      if ((who === "bea")) {
        g.set_flag("know_halloran");
        g.set_flag("odette_taken");
      }
      if ((who === "odette")) {
        g.give_party("masterpiece");
        text = $iadd(text, "\n\n(ODETTE'S MASTERPIECE is in the wardrobe.)");
      }
      $K(g.tell, g, [reward(g, 3600, text), nxt], {title: $get(sq, "name"), view: scene_with(((who === "odette") ? "tailor_face" : (who + "_face")))});
      return null;
    };
    g.yesno(($get(sq, "desc") + "\n\nPoint the UN-FIXER at her, and pull the lever that says UN?"), go, nxt);
    return null;
  };
  $M.missing = missing;
  shop_won = (g, sq, nxt) => {
    let key, n;
    key = ("clue:" + $get(sq, "stock_of"));
    if ($T(g.flag(key))) {
      nxt();
      return null;
    }
    g.set_flag(key);
    n = $b.len((($57) => {
      const $r = [];
      let s;
      for (const $58 of $57) {
        s = $58;
        if (!($T(g.has_item(s)))) continue;
        $r.push(s);
      }
      return $r;
    })(SLIPS));
    if ((n < 3)) {
      $K(g.tell, g, [reward(g, 3000, $fmt1("One torn slip is not an address. But all three shops had deliveries, and nobody tears three things the same way. %s to go.", ((n === 1) ? "Two" : "One")), 1), nxt], {title: "A Clue!"});
    } else {
      $K(g.tell, g, [reward(g, 4200, "Midnight Rose lays the three slips edge to edge, as if it were a trick.\n\nHALLORAN DISPLAY CO. PIER. 9.\n\n\"East end of town,\" says Kilowatt. \"By the old causeway gate.\"", 1), nxt], {title: "An Address!"});
    }
    return null;
  };
  $M.shop_won = shop_won;
  pier_gate = (g, sq, nxt) => {
    if (!((($61) => {
      let s;
      for (const $62 of $61) {
        s = $62;
        if (!($T(g.has_item(s)))) return false;
      }
      return true;
    })(SLIPS))) {
      g.sound.play("bump");
      $K(g.tell, g, ["The pier gate. Twelve sheds in a row, all dark, all locked, and Captain Boone's dog.\n\nYou need to know which, and whose.", nxt], {title: "The Pier"});
      return null;
    }
    g.yesno("\"Pier 9,\" says Captain Boone, unlocking it. \"Halloran Display. I thought they went BUST.\" Go in?", (() => g.change_level("works", 4, 10, 0)), nxt);
    return null;
  };
  $M.pier_gate = pier_gate;
  vera_down = (g, sq, nxt) => {
    if ($T(g.flag("vera_done"))) {
      nxt();
      return null;
    }
    g.set_flag("vera_done");
    keep(g, "lamp");
    g.give_party("shears");
    $K(g.tell, g, [reward(g, 6000, "Vera Similitude sits down at her desk and straightens the blotter. \"He will be so CROSS,\" she says.\n\nOn the hook behind the door is a spare: a salon hood, a sprayer, a humming box. A LACQUER LAMP. It has one lever. The lever says FIX.\n\n\"There must be a way to run it BACKWARDS,\" says Calamine.\n\nKilowatt is already thinking of a man with solder in his eyebrows.\n\n(VERA'S SHEARS are in the wardrobe.)", 2), nxt], {title: "Cut Short"});
    return null;
  };
  $M.vera_down = vera_down;
  halloran_door = (g, sq, nxt) => {
    if (!($T(g.flag("know_halloran")))) {
      g.sound.play("bump");
      $K(g.tell, g, ["HALLORAN'S. EVERYTHING FOR EVERYBODY. 1921 to 1979.\n\nThe revolving door is boarded up. The boards are on hinges, which is odd, but a good many things are odd, and you don't know that it matters.", nxt], {title: "Halloran's"});
      return null;
    }
    g.yesno("The boards swing back like a cupboard. Behind them the revolving door is oiled, and turning, very slowly, on its own. Go in?", (() => g.change_level("hall1", 7, 11, 0)), nxt);
    return null;
  };
  $M.halloran_door = halloran_door;
  plinths = (g, sq, nxt) => {
    if ($T(g.flag("saw_plinths"))) {
      nxt();
      return null;
    }
    g.set_flag("saw_plinths");
    $K(g.tell, g, [$fmt1("A row of plinths, freshly painted. Each has a small brass plate.\n\n%s.\n\nThey are exactly the right size.", $n.join(". ", (($67) => {
      const $r = [];
      let c;
      for (const $68 of $67) {
        c = $68;
        $r.push($n.upper(c.name));
      }
      return $r;
    })(g.party))), nxt], {title: "Reserved"});
    return null;
  };
  $M.plinths = plinths;
  maniac_down = (g, sq, nxt) => {
    let n;
    if ($T(g.flag("maniac_done"))) {
      nxt();
      return null;
    }
    g.set_flag("maniac_done");
    n = ($b.len(ALL_LOST) - $b.len(saved(g)));
    $K(g.tell, g, [reward(g, 9000, "The great lamp swings round on its flex, humming, and looks at the only person in the room who is still shouting.\n\n\"NOT like th—\" says Mortimer Vane.\n\nIt is, everyone agrees, a wonderful likeness. One finger up. Mouth open. He will never fidget again, or not until the police have borrowed the UN-FIXER and read him his rights.", 3), (() => g.tell((!n ? "Nobody is left in any window who ought not to be. Go home, and look at the MAP in the briefing room." : $fmt1("The shops still have %d of the missing. You could go round with the UN-FIXER. When you are ready, go home, and look at the MAP in the briefing room.", n)), nxt))], {title: "Hold That Pose!"});
    return null;
  };
  $M.maniac_down = maniac_down;
  SHOP_NAMES = $d(["dress", "Chez Monique", "surf", "Wipeout Surf & Swim", "slumber", "Whispers"]);
  $M.SHOP_NAMES = SHOP_NAMES;
  art = (g, name) => {
    let theme;
    if (((name === "decor") && $T(g.st) && $T(g.party))) {
      theme = g.flag("decor_theme");
      return A.decor_picture(g.party, ($T(theme) ? theme : "dress"));
    }
    if ((name === "sun_title")) {
      return null;
    }
    return squad.squad_art(g, name);
  };
  $M.art = art;
  wipe = (g) => {
    let theme, n, shop, view, c, price, home;
    if ($in(g.st.level, ["hq", "city"])) {
      squad.wipe(g);
      return null;
    }
    theme = $or($get(LEVELS, g.st.level).get("shop"), () => "dress");
    n = ($or(g.flag("decor"), () => 0) + 1);
    g.set_flag("decor", n);
    g.set_flag("decor_theme", theme);
    shop = $get(SHOP_NAMES, theme);
    view = $K(picture_view, null, ["decor"], {backdrop: "#241430"});
    for (const $70 of g.party) {
      c = $70;
      c.status = "stoned";
      $n.pop(c.extra, "stiff", null);
    }
    if ((n >= 3)) {
      $K(g.tell, g, [$fmt1("The lamp is warm, and then it is not anything.\n\nThe new window at %s is called FAREWELL TO THE SUNSHINE STATE. Dottie comes every day, and stands with her hand on the glass, and goes round all the banks.\n\nBut by the time she has the money there is a red sticker in the corner, and the sticker says SOLD.", shop), (() => g.push(GameOverMode()))], {title: "Store Decor", view: view});
      return null;
    }
    price = $min2(g.st.gold, (250 * n));
    home = () => {
      let c;
      g.st.gold = $sub(g.st.gold, price);
      for (const $72 of g.party) {
        c = $72;
        { const $73 = "ok", $74 = c.maxhp, $75 = c.maxsp;
          c.status = $73;
          c.hp = $74;
          c.sp = $75;
        }
      }
      g.change_level(...START);
      $K(g.tell, g, [$fmt("\"Six,\" says Dottie Farrow to the girl at the till, \"and I want them WRAPPED.\"\n\nIt takes all night, and four bottles of nail polish remover. It comes to %d dollars.\n\n%s", [price, ((n === 1) ? "\"You were very well lit,\" she says. \"Don't do it again. It isn't always going to be me that gets there FIRST.\"" : "\"That was the last of the roof money,\" she says. \"There was a man there from a mall in OMAHA, with a lorry. Girls, I can't do it a third time.\"")])], {view: squad.VIEW_HQ, title: "Bought and Paid For"});
      return null;
    };
    $K(g.tell, g, [$fmt1("The lamp is warm, and then it is not anything.\n\nYou are in the window of %s. You can see the street. You can see people stop, and tilt their heads, and say how REAL you look. A child waves. You would give anything to wave back.\n\nIt gets dark. It gets light. Somebody is tapping on the glass.", shop), home], {title: "Store Decor", view: view});
    return null;
  };
  $M.wipe = wipe;
  step = (g) => {
    let c, n;
    squad.step(g);
    if (($mod(g.st.steps, 40) === 0)) {
      for (const $78 of g.party) {
        c = $78;
        n = c.extra.get("stiff", 0);
        if (($T(n) && $T(c.alive))) {
          $set(c.extra, "stiff", (n - 1));
          g.say($fmt1("%s cracks her knuckles. The lacquer is flaking off.", c.name));
        }
      }
    }
    return null;
  };
  $M.step = step;
  sheet = (g, c) => {
    let out, n;
    out = squad.sheet(g, c);
    n = c.extra.get("stiff", 0);
    if (($T(n) || (c.status === "stoned"))) {
      $set(out, "info", (($79) => {
        const $r = [];
        let row;
        for (const $80 of $79) {
          row = $80;
          if (!(($get(row, 0) !== "Fame"))) continue;
          $r.push(row);
        }
        return $r;
      })($get(out, "info")));
      $n.insert($get(out, "info"), 5, ["Lacquer", ((c.status === "stoned") ? "set hard" : $fmt("%d coat%s", [n, ((n > 1) ? "s" : "")]))]);
    }
    return out;
  };
  $M.sheet = sheet;
  ending = (g) => {
    let home, left, pages, shops, names;
    home = saved(g);
    left = (($81) => {
      const $r = [];
      let w;
      for (const $82 of $81) {
        w = $82;
        if (!(!$in(w, home))) continue;
        $r.push(w);
      }
      return $r;
    })(ALL_LOST);
    pages = [$d(["art", "maniac_face", "title", "Window Dressing", "bg", "#5a3a80", "text", $fmt1("Sergeant Ruiz carries Mortimer Vane out to the van under one arm. They un-fix him at the station, from the neck up, so that he can see a lawyer.\n\nVera has kept all the invoices. They run to four boxes. \"One must,\" she tells the court, \"be DISCREET.\" Judge Whitlock %s.", ($in("judge", home) ? "has to be asked to stop smiling" : "would have enjoyed it"))])];
    if (!$T(left)) {
      $n.append(pages, $d(["art", "bea_face", "title", "Everybody Home", "bg", "#58b8d8", "text", "Ten women went into the windows of Port Valencia and ten came out. There is a party at the Blue Flamingo. Nobody sits down, and nobody stands still.\n\nBea Marlow writes it herself, all nine pages. The headline is one word, and it is the one she was in the middle of."]));
    } else {
      names = (($83) => {
        const $r = new $D();
        let L, sq;
        for (const $84 of $83) {
          L = $84;
          for (const $85 of $get(L, "legend").values()) {
            sq = $85;
            if (!($T(sq.get("who")))) continue;
            $r.set($get(sq, "who"), $get(sq, "name"));
          }
        }
        return $r;
      })(LEVELS.values());
      $n.append(pages, $d(["art", $fmt1("m_%s_face", (($get(left, 0) === "odette") ? "odette2" : $get(left, 0))), "title", "Not Quite Everybody", "bg", "#58688a", "text", $fmt("%s %s home. The Courier prints the names every morning on the front page: %s.\n\nIn a shop window, after closing, somebody who is not plaster watches the street, and waits.\n\n(It is not too late. The UN-FIXER still works, and so do you.)", [$b.len(home), (($b.len(home) === 1) ? "is" : "are"), $n.upper($n.join(", ", (($86) => {
        const $r = [];
        let w;
        for (const $87 of $86) {
          w = $87;
          $r.push($get(names, w));
        }
        return $r;
      })(left)))])]));
    }
    shops = ($in("judge", home) ? "Monique says she never KNEW. Judge Whitlock says she will be the judge of that." : "Monique says she never KNEW.");
    $n.append(pages, $d(["art", "plaster_a_face", "title", "The Shops", "bg", "#e8c8d8", "text", $fmt1("%s\n\nWipeout has a new surfer on the roof, with a very short string. Whispers lets Mister Snuggles keep the bed. All three have gone back to plaster, and people say the windows are not what they were, and are glad.", shops)]));
    if ($in("odette", home)) {
      $n.append(pages, $d(["art", "tailor_face", "title", "Halloran's", "bg", "#c8a078", "text", "Madame Odette takes the lease on Halloran's. The boards come down on a Saturday. In the big front window there is nothing at all but a comfortable chair, and a card that says: SIT. SLOUCH. SCRATCH."]));
    }
    if ($T(g.flag("decor"))) {
      $n.append(pages, $d(["art", "decor", "title", "Returned Goods", "bg", "#241430", "text", "Dottie has kept the photograph. She says it is the only one in which all six of them are looking at the camera.\n\nMarmalade still cannot walk past a shop window without pulling a face at it. Just to check."]));
    }
    $n.append(pages, $d(["art", "whole_squad", "title", "The Sunshine Squad", "bg", "#f0a838", "text", $fmt1("It has started to rain, and for once the roof does not leak%s.\n\nThe radio crackles. \"...anybody else getting reports of a singing SUBMARINE?\"\n\nYou may go on playing as long as you like. Thank you for reading issue #2!", ($T(g.flag("past:hilda")) ? ". Hilda looks at the ceiling with satisfaction" : ""))]));
    g.victory(pages);
    return null;
  };
  $M.ending = ending;
  HOOKS = $dict(squad.HOOKS, $d(["art", art, "begin", begin, "create", create, "briefing", briefing, "shop_door", shop_door, "guards", guards, "missing", missing, "plaster", plaster_hook, "shop_won", shop_won, "pier_gate", pier_gate, "vera_down", vera_down, "halloran_door", halloran_door, "plinths", plinths, "maniac_down", maniac_down, "wipe", wipe, "step", step, "sheet", sheet]));
  $M.HOOKS = HOOKS;
  HOOKS.update($d(["shop:courier", courier, "shop:odette", odette, "shop:radio", radio, "shop:diner", diner]));
}
