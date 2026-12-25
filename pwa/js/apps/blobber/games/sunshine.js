// Written by tools/port_blobber.py from the Python Blobber game sunshine: change that instead.
import { $K, $T, $b, $d, $dict, $fmt1, $get, $iadd, $n, $set } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let os, sys, blobber, rules, picture_view, ITEMS, R, squad, BabesCombat, CHROME, MUSIC, PARTY, WARDROBE, WORDS, create, disguised, reward, wipe, ID, TITLE, SUBTITLE, TITLE_ART, ICON, COMBAT, INTRO, WELCOME, GOLD, START, HELP, HQ, PLAIN, CITY, STORE, LAB1, LAB2, PALMS, GATOR, LAIR, LEVELS, objective, briefing, STAGES, courier, coat, labs_front, palms_front, mobsters, hilda_down, mama_down, gator_gate, jaws, vander_down, ending, HOOKS;
  $M.os = os;
  $M.sys = sys;
  $M.blobber = blobber;
  rules = $req("rules");
  $M.rules = rules;
  picture_view = $req("modes").picture_view;
  $M.picture_view = picture_view;
  ITEMS = $req("rules").ITEMS;
  $M.ITEMS = ITEMS;
  R = $req("sunshine_rules");
  $M.R = R;
  squad = $req("sunshine_squad");
  $M.squad = squad;
  BabesCombat = $req("sunshine_combat").BabesCombat;
  $M.BabesCombat = BabesCombat;
  CHROME = $req("sunshine_squad").CHROME;
  MUSIC = $req("sunshine_squad").MUSIC;
  PARTY = $req("sunshine_squad").PARTY;
  WARDROBE = $req("sunshine_squad").WARDROBE;
  WORDS = $req("sunshine_squad").WORDS;
  create = $req("sunshine_squad").create;
  disguised = $req("sunshine_squad").disguised;
  reward = $req("sunshine_squad").reward;
  wipe = $req("sunshine_squad").wipe;
  $M.CHROME = CHROME;
  $M.MUSIC = MUSIC;
  $M.PARTY = PARTY;
  $M.WARDROBE = WARDROBE;
  $M.WORDS = WORDS;
  $M.create = create;
  $M.disguised = disguised;
  $M.reward = reward;
  $M.wipe = wipe;
  ID = "sunshine";
  $M.ID = ID;
  TITLE = "The Sunshine Squad";
  $M.TITLE = TITLE;
  SUBTITLE = "In \"Old Age, New Tricks\"!";
  $M.SUBTITLE = SUBTITLE;
  TITLE_ART = "sun_title";
  $M.TITLE_ART = TITLE_ART;
  ICON = "sun_icon";
  $M.ICON = ICON;
  COMBAT = BabesCombat;
  $M.COMBAT = COMBAT;
  INTRO = ["PORT VALENCIA, FLORIDA, 1994. Population 211,000, not counting pelicans. Oranges, pensioners, pastel stucco, and more trouble with mad scientists than any city its size has a right to.\n\nThat is why there is a Sunshine Squad.", "There are six of you: COLUMBIA, who can lift a bus and would rather talk first; MARMALADE, who lands on her feet; FIFTY-FOOT FERN, usually five foot ten; KILOWATT, formerly of the power company; CALAMINE, who patches everyone up; and MIDNIGHT ROSE, a stage magician who found out some of it was real.", "You are at home, in the beach house with the leak in the roof, when the police radio crackles.\n\n\"...repeat, FARWELL DRUGS, corner of Paloma and Third. The front's gone. Witnesses say one woman did it. With her HANDS. Somebody get the girls in the tights.\""];
  $M.INTRO = INTRO;
  WELCOME = "The beach house. The front door is south-east of the hall; the costume room is north, and everyone has a dressing room in her sheet (press 1 to 6, then C).";
  $M.WELCOME = WELCOME;
  GOLD = 250;
  $M.GOLD = GOLD;
  START = ["hq", 6, 5, 1];
  $M.START = START;
  HELP = squad.HELP;
  $M.HELP = HELP;
  HQ = $d(["name", "The Beach House", "music", "hq", "theme", squad.HQ_THEME, "map", squad.HQ_MAP, "legend", $dict(squad.HQ_LEGEND, $d(["X", $d(["solid", true, "wall", "hq_door", "goto", ["city", 3, 4, 2], "ask", "Out into Port Valencia?"]), "k", $d(["sprite", "sun_desk", "title", "The Police Radio", "msg", "\"...and whoever keeps asking for the weather on this frequency, please stop.\"\n\nThe message about Farwell Drugs is pinned to the pad: Paloma and Third, south-west of here."]), "J", $d(["requires", "hilda_caught", "sprite", "hildacell_s", "block", true, "talk", $d(["id", "hilda", "name", "Iron Hilda", "art", "hildacell_face", "backdrop", "hq_cell", "mind", "It is very loud here and everybody is dead. The farm gate. Lotte laughing. If I do not think of it, it did not happen.", "greeting", "The big woman on the bunk does not look up. \"You hit hard,\" she tells Columbia. \"Good. I was tired.\" She will talk about her EMPLOYER, if asked, or the year.", "unknown", "She shrugs. The bunk creaks.", "bye", "\"The soup is good.\"", "topics", $d(["NAME", "\"Hilda Eisenmann. Iron Hilda was for the posters.\"", "JOB", "\"I was a soldier of the worst army there has ever been. Then I was frozen. Now I fetch SHOPPING.\"", "SHOPPING", "\"I have a list. It says Farwell. I go to Farwell! There are toothbrushes. Nobody says there are TWO.\"", "EMPLOYER", "\"A voice on the radio, the DOCTOR. He woke me. But the money, the car, the sandwiches: that is an old lady at a place called GOLDEN PALMS. Except she is not old.\"", "DOCTOR", "\"I never saw his face. He has an aeroplane. He took the satchel and he left me on the grass. I should not be surprised. It is always like this with doctors.\"", "GOLDEN", "\"Golden Palms, on Paloma, across from the laboratory. They play cards all night. They do not like costumes. In ordinary CLOTHES, nobody looks.\"", "CLOTHES", "\"A nice dress. A hat. No cape.\"", "YEAR", "\"They tell me 1994. Everyone I knew was wrong about everything, and they are all dead, and there are so many kinds of breakfast cereal.\"", "PHOTO", $d(["needs", "photo", "takes", "photo", "flag", "hilda_reformed", "refuse", "\"I have no photographs. I have a number.\"", "text", "She holds it by the edges for a long time.\n\n\"That is Lotte Adler. That is me. They told me what happened to her family was necessary, and I said yes, because I was a coward, and I have been strong ever since so nobody would see.\"\n\nShe looks up. \"She is ALIVE? Here? Then I will tell you everything I know. His CRANK. The alligator eats the crank.\""]), "CRANK", "\"The doctor hides under the alligator park. The big jaws open with a brass crank, and he is so clever he fed it to a real one. Old Snapper. In the south-east pool.\""])])]), "d", $d(["sprite", "dottie_s", "block", true, "talk", $d(["id", "dottie", "name", "Dottie Farrow", "art", "dottie_face", "backdrop", "hq_window", "mind", "They're good girls. Don't tell them the roof fund is empty.", "greeting", "Dottie ties her scarf. She was the SUNBEAM, from 1943 to 1951, and this is her house. \"Shoes, girls. I have just done that floor. Well? Have you been to FARWELL yet?\"", "bye", "\"Home by ten! Or noon.\"", "topics", $d(["NAME", "\"Dorothy Farrow, dear. You live in my house.\"", "JOB", "\"Retired. I do the cooking, the mending and the police liaison. Your COSTUMES are in the closet, north, the middle door.\"", "COSTUMES", "\"Anything nobody has on hangs in the one wardrobe, so share. Match your colours! Pick a theme! A villain who is laughing at you is not listening to you. That is STYLE. If it gets TORN, bring it to me.\"", "STYLE", "\"Two or three colours that go together. Three or four pieces on one theme. A mask. A bit of cape. It all goes into the WHIP.\"", "WHIP", "\"What we call a good telling-off. Personality, fame and frocks. I once made a whole U-boat crew cry. If they're made of tin, try TEAMWORK.\"", "TEAMWORK", "\"COMBINE your attacks, dears: two or three of you, the same foe, the same moment. Its armour only helps it once. It takes practice, and a wrist RADIO is worth its weight.\"", "RADIO", "\"Skip sells them, at the Radio Barn. It goes in the gizmo pocket.\"", "FARWELL", "\"The drugstore, Paloma and Third, south-west corner of town. Talk to everybody. Look under everything. It is always under something.\"", "TORN", "\"Bring it home. I can do two pieces a night. Odette does the lot at once, but Odette charges. A torn thing has no power in it, and half its armour.\"", "SUNBEAM", "\"I glowed. I still do, a bit, in the dark. There was a big German girl I fought three times in '44, HILDA. Strong as a tram. She never once looked as if she was enjoying it.\"", "HILDA", "\"Iron Hilda. She went missing when Berlin fell. If you ever met her I think I'd want you to be kind, after you had been careful.\""])])])]))]);
  $M.HQ = HQ;
  PLAIN = squad.PLAIN;
  $M.PLAIN = PLAIN;
  CITY = $d(["name", "Port Valencia", "outdoor", true, "music", "city", "theme", $d(["floor", "street", "wall", "stucco_a", "fog", "#f8d8c0", "light", 8.0, "sky_top", "#2878c8", "sky_horizon", "#f8d0b0"]), "rate", 0.02, "encounters", [[3, [["goon", 2, 4]]], [1, [["goon", 1, 2], ["gunsel", 1, 2]]], [1, [["bruiser", 1, 2]]]], "map", ["~~~~~~~~~~~~~~~~~~~~", "~p,,,p,,,,p,,,,p,,,~", "~,aaaa,,bbbb,,cccc,~", "~,aUaa,,bNbb,,cRcc,~", "~..................~", "~,,,p,,,,p,,,p,,,p,~", "~,bbbb,,cccc,,aaaa,~", "~,bTbb,,cDcc,,aHaa,~", "~..................~", "~..................G", "~,cccc,,aaaa,,bbbb,~", "~,cFcc,,aPaa,,bLbb,~", "~....v.............~", "~,p,h,,,p,h,,,p,h,p~", "~~~~~~~~~~~~~~~~~~~~"], "legend", $d(["~", $d(["solid", true, "wall", "seawall"]), ",", $d(["floor", "sidewalk"]), "a", $d(["solid", true, "wall", PLAIN]), "b", $d(["solid", true, "wall", PLAIN]), "c", $d(["solid", true, "wall", PLAIN]), "p", $d(["floor", "lawn", "sprite", "palmtree"]), "h", $d(["floor", "lawn", "sprite", "deckchair"]), "v", $d(["sprite", "squadcar", "title", "A Squad Car", "msg", "Two officers are sharing a doughnut. \"It's in there,\" one says, pointing at the hole where the front of Farwell Drugs used to be. \"She's long gone. Forensics says we're looking for either a woman or a tank.\""]), "U", $d(["solid", true, "wall", "front_house", "goto", ["hq", 11, 8, 3], "ask", "The beach house. Go in?"]), "T", $d(["solid", true, "wall", "front_boutique", "shop", "boutique", "name", "A Stitch in Time", "art", "tailor_face", "backdrop", "hq_closet", "greeting", "Madame Odette lowers her sunglasses. \"Darlings. Who DRESSED you? Try anything you like. The mirrors are kind and I am not.\"", "stock", squad.FASHIONS]), "R", $d(["solid", true, "wall", "front_radio", "shop", "boutique", "name", "Radio Barn", "art", "gadgetman_face", "backdrop", "store_shelf", "greeting", "Skip has solder in his eyebrows. \"Hey, it's YOU guys! Okay. Okay. So I've been working on some stuff in the back. Legally it's all ham radio.\"", "stock", squad.GADGETS]), "H", $d(["solid", true, "wall", "front_hosp", "shop", "temple", "name", "Mercy General", "art", "doctor_face", "backdrop", "lab_wall", "greeting", "Dr. Reyes does not look up from the chart. \"Let me guess. Through a wall. Again.\""]), "D", $d(["solid", true, "wall", "front_diner", "shop", "shop", "name", "The Blue Flamingo", "art", "waitress_face", "backdrop", "store_wall", "stock", ["cola", "smoothie", "bandage", "salts", "trauma", "sewkit"], "greeting", "\"Booth in the back, hon, the one with the reinforced seat,\" says Marge. \"I keep a first aid shelf now. Guess why.\""]), "N", $d(["solid", true, "wall", "front_news", "shop", "courier", "name", "The Valencia Courier", "art", "reporter_face", "backdrop", "palms_wall"]), "F", $d(["solid", true, "wall", "front_farwell", "goto", ["store", 6, 7, 0], "ask", "Farwell Drugs, or what is left of it. Step in over the glass?"]), "L", $d(["solid", true, "wall", "lab_locked", "hook", "labs_front", "name", "Farwell Labs"]), "P", $d(["solid", true, "wall", "front_palms", "hook", "palms_front", "name", "Golden Palms"]), "G", $d(["solid", true, "wall", "front_gate", "hook", "gator_gate", "name", "The Causeway"])])]);
  $M.CITY = CITY;
  STORE = $d(["name", "Farwell Drugs", "music", "lab", "theme", $d(["wall", "store_wall", "floor", "store_floor", "ceil", "store_ceil", "ambient", 6.0]), "map", ["##############", "#e...|....|g.#", "#..|.|.WW.|..#", "#.W|...|....m#", "#.a|.W.|.WW..#", "#..W...|.....#", "#.||....WW|..#", "#..c...p....##", "######X#######"], "legend", $d(["|", $d(["solid", true, "wall", "store_shelf"]), "W", $d(["solid", true, "wall", "store_wreck", "msg_bump", "Smashed. Somebody has written DOG SHAMPOO on their hand and then, apparently, hit the shelf with it."]), "X", $d(["solid", true, "wall", "store_wreck", "goto", ["city", 3, 12, 2], "ask", "Back out to the street?"]), "c", $d(["sprite", "cop_s", "block", true, "talk", $d(["id", "cop", "name", "Sergeant Ruiz", "art", "cop_face", "mind", "If one of them signs my cast, my daughter will finally think I am cool.", "greeting", "\"Glad you came. I got four WITNESSES who saw four different women and a crime with no point to it.\"", "bye", "\"Mind the glass.\"", "topics", $d(["NAME", "\"Ruiz. We met at the thing with the squid.\"", "JOB", "\"Police. I hold the tape, you go under it.\"", "WITNESSES", "\"Guy who draws comics, on the left. The MANAGER, over by the till, he's a mess. A sweet old lady by the laxatives. And the paramedic, who wants a word with your kind generally.\"", "MANAGER", "\"Mr. Pell. Go easy.\"", "COAT", "\"Coat? What coat? We haven't done the north-west corner yet, there's half a ceiling on it.\""])])]), "p", $d(["sprite", "paramedic_s", "block", true, "talk", $d(["id", "paramedic", "name", "A paramedic", "art", "paramedic_face", "mind", "I got into this to help people. I am so tired of sweeping them up.", "greeting", "\"Don't talk to my patient. Darleen's got a concussion and a broken WRIST, and whoever did it was one of YOURS.\"", "topics", $d(["NAME", "\"Does it matter?\"", "JOB", "\"Picking up what's left when you lot have had your fun.\"", "WRIST", "\"Crushed, one-handed, like a bread stick. Then thrown the length of the aisle. She'll mend. No ordinary woman did that.\"", "YOURS", "\"Capes. ... Look. You came, at least. She asked me to say it was a big blonde woman with a SHOPPING list.\"", "SHOPPING", "\"That's what she said. Kept waving it.\""])])]), "a", $d(["sprite", "artist_s", "block", true, "talk", $d(["id", "artist", "name", "Mark, an artist", "art", "artist_face", "mind", "Cape. Definitely a cape. No. BRAIDS.", "greeting", "\"I was going to the payphone. My car died. Best thing that ever happened to me.\" He turns his SKETCHPAD round.", "topics", $d(["NAME", "\"Mark. I draw comics. You should really let me draw you.\"", "JOB", "\"I told you, comics. It pays in pizza.\"", "SKETCHPAD", "It is very good: a huge blonde woman in scale mail, braids flying, getting into a Mercedes.\n\n\"She came out yelling in GERMAN and drove off. She'd had a big trench COAT on going in. Not coming out.\"", "GERMAN", "\"I think it was German. I got C's.\"", "COAT", "\"Long one. And a hat. She must have ditched them in there.\""])])]), "g", $d(["sprite", "granny_s", "block", true, "talk", $d(["id", "granny", "name", "Mrs. Adler", "art", "granny_face", "mind", "It was Hilde. After fifty-eight years, and she has not aged a day, and she did not know me.", "greeting", "A tiny old lady is reading the back of a packet. \"The other one leaves a chalky taste,\" she says. \"Did you want to ask about the BIG girl?\"", "unknown", "\"I only came in for a laxative, dear.\"", "bye", "\"Wear a cardigan.\"", "topics", $d(["NAME", "\"Charlotte Adler. LOTTE, when I was little.\"", "JOB", "\"I taught piano for forty years. I was very bad.\"", "BIG", "\"She kept patting her pockets and saying this had to be the place, it had to be. In German. Such old-fashioned German. From the FARM country, like mine.\"", "FARM", "\"We left in 1937. Those who could.\" She looks at the packet for a while.", "LOTTE", $d(["needs", "hilda_caught", "refuse", "\"Nobody has called me that since the farm.\"", "gives", "photo", "text", "\"Hilde? In your SPARE ROOM?\" She sits down on a box of cotton wool. Then she takes a photograph out of her handbag, as if it had been there every day for fifty-eight years. \"Give her this. Ask her about the PHOTO. Tell her... no. Just give her this.\""])])])]), "m", $d(["sprite", "manager_s", "block", true, "talk", $d(["id", "manager", "name", "Mr. Pell", "art", "manager_face", "mind", "Head office is going to say this is my fault.", "greeting", "\"I TOLD her! I told her we don't carry those! It was all CHEMICALS! I have toothbrushes! I have seasonal candy!\"", "topics", $d(["NAME", "\"Daniel Pell, assistant, no, manager. Since March.\"", "JOB", "\"I manage a drugstore. I used to.\"", "CHEMICALS", "\"Long names, a whole list of them. The sort of thing they have at the LABS, not here! Same company. People mix us up on the phone all the time.\"", "LABS", "\"FARWELL LABS. Same street, east end. She had it written on the LIST, if she'd only read to the bottom!\"", "LIST", "\"She snatched it back and stuffed it in her coat, and then she took the coat OFF, and then...\" He looks at the north-west corner and shuts his eyes."])])]), "e", $d(["sprite", "wreckage", "sprite_after", "wreckage", "fight", [["goon", 4]], "flag", "coat_fight", "run", false, "fight_msg", "Under the fallen shelves: the corner of a very large trench coat.\n\nAs you reach for it, four men in hats come in through the place where the window was. \"Afternoon, ladies,\" says the first. \"That's our associate's coat. We'll take it from here.\"", "hook", "coat"])])]);
  $M.STORE = STORE;
  LAB1 = $d(["name", "Farwell Labs, Night", "music", "lab", "theme", $d(["wall", "lab_wall", "door", "lab_door", "locked", "lab_locked", "floor", "lab_floor", "ceil", "lab_ceil", "ambient", 2.4, "variants", [["lab_window", 0.3]]]), "rate", 0.05, "encounters", [[3, [["drone", 1, 2]]], [3, [["labrat", 2, 4]]], [1, [["blob", 1, 1]]], [1, [["drone", 1, 1], ["labrat", 1, 3]]]], "map", ["################", "#s..#..q..#...l#", "#...+.....+....#", "#..l#.....#..b.#", "#####..##+######", "#...#..+......l#", "#.b.+..#.b..o..#", "#..l#..#.......#", "#####..#########", "#k..+..+.....g=D", "#.L.#n.#..b....#", "######X#########"], "legend", $d(["X", $d(["solid", true, "wall", "lab_door", "goto", ["city", 15, 12, 2], "ask", "Back out to Paloma Avenue?"]), "D", $d(["goto", ["lab2", 1, 10, 1], "floor", "lab_floor", "ask", "The Red Wing: AUTHORISED PERSONNEL ONLY. Go in?"]), "=", $d(["solid", true, "door", "locked", "key", "wingpass", "wall", "red_locked", "alarm", [["drone", 3]], "locked_msg", "EXPERIMENTAL WING. The lock wants a red pass."]), "b", $d(["sprite", "labbench"]), "n", $d(["sprite", "guard_s", "block", true, "talk", $d(["id", "guard", "name", "Mr. Cobb, night guard", "art", "guard_face", "mind", "The Red Wing hums. It never used to hum. I have not told anyone because of my pension.", "greeting", "\"Evening, ladies. Somebody took the SIDE DOOR off about ten minutes ago. Off. Like a jar. And the ROBOTS have gone funny.\"", "bye", "\"I'll be right here. In the cupboard.\"", "topics", $d(["NAME", "\"Lester Cobb. Thirty years here.\"", "JOB", "\"I watch. I've never had to do the next bit.\"", "SIDE", "\"Big lady. Said good evening, I'll give her that. She went through to the RED WING.\"", "ROBOTS", "\"Security. Company put 'em in last year. They're meant to know a badge from a burglar.\"", "RED", "\"Experimental. I don't go in there. The PASS is in the locker in the north-west room, only there's a geranium in with it now.\"", "PASS", "\"North-west room. Say hello to the geranium. Or don't.\"", "MR", "\"Mr. Farwell? Nice man. Never seen him at night. Never seen him in the daytime, now you ask.\""])])]), "s", $d(["sprite", "locker", "sprite_after", "locker_open", "fight", [["creeper", 2]], "flag", "geranium", "fight_msg", "Something has been watering the pot plants with the wrong bottle.", "item", "wingpass", "item_msg", "In the locker behind the flowerpots hangs a red pass: EXPERIMENTAL WING."]), "q", $d(["fight", [["guardbot", 1], ["drone", 2]], "fight_msg", "\"WELCOME TO FARWELL LABS,\" says a large robot. \"YOUR VISIT IS NOT IMPORTANT TO US.\""]), "o", $d(["fight", [["blob", 2]], "run", true, "fight_msg", "Two puddles on the floor stand up."]), "k", $d(["fight", [["labrat", 6]], "fight_msg", "The cages are open, and their tenants have been at the growth hormone."]), "g", $d(["fight", [["guardbot", 2]], "fight_msg", "Two robots stand at the red door. \"BADGE,\" they say, together, and do not wait."]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "4d20+30", "items", ["smoothie", "bandage"], "look", "A staff locker. Open it, in the public interest?"])]), "L", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "2d20", "items", ["kevlar", "visor"], "look", "SECURITY, says the locker. It is humming.", "trap", "blast"])])])]);
  $M.LAB1 = LAB1;
  LAB2 = $d(["name", "The Red Wing", "music", "lab", "theme", $d(["wall", "red_wall", "door", "red_door", "locked", "red_locked", "floor", "lab_floor", "ceil", "lab_ceil", "ambient", 2.4, "variants", [["red_vats", 0.35]]]), "rate", 0.05, "encounters", [[3, [["creeper", 1, 2]]], [2, [["guardbot", 1, 2]]], [2, [["blob", 1, 3]]], [1, [["drone", 2, 3]]]], "map", ["################", "#v.....#....l..#", "#..v...+...v...#", "#......#.....f.#", "###+##########+#", "#......+..c....#", "#.vv.b.#.......#", "#......###S#####", "###+####l..#...#", "#......#...#.H.#", "D......+.y.=...#", "#..b...#...#...#", "################"], "legend", $d(["D", $d(["goto", ["lab1", 13, 9, 3], "floor", "lab_floor", "ask", "Back to the main building?"]), "v", $d(["sprite", "tube", "once", true, "title", "A Tube", "msg", "A steel tube with a window. The frost has been wiped off from the inside."]), "b", $d(["sprite", "labbench"]), "=", $d(["solid", true, "door", "locked", "key", "", "wall", "red_locked", "alarm", [["guardbot", 2], ["drone", 2]], "locked_msg", "From the other side comes the sound of somebody reading labels aloud, slowly, in German."]), "f", $d(["sprite", "scientist_s", "block", true, "talk", $d(["id", "okafor", "name", "Dr. Okafor", "art", "scientist_face", "mind", "If they ask who signed for the equipment I am going to have to say it was me.", "greeting", "A woman in a lab coat is sitting under a bench with a sandwich. \"Is it over? Is it the PLANTS or the big lady? I only stayed late to finish the paper on EVERGREEN.\"", "bye", "\"Could somebody walk me to my car? No? All right.\"", "topics", $d(["NAME", "\"Adaeze Okafor. Biochemistry.\"", "JOB", "\"I test what I'm sent. I stopped asking by whom. That was a mistake, I think.\"", "PLANTS", "\"They like the light switched off. They like everything else less.\"", "EVERGREEN", "\"A capsule. Takes forty years off, and puts them back after a day with interest. People who take it can't stop. The maker is a man called VANDERGEIST, and he wants what is in that storeroom to make more.\"", "VANDERGEIST", "\"He lectured me once. Brilliant. Every slide was of himself. If you could get his FORMULA I could make something to undo it.\"", "FORMULA", $d(["needs", "formula", "takes", "formula", "gives", "antidote", "refuse", "\"For the ANTIDOTE I'd need his own notes. Wherever he keeps them.\"", "text", "She reads it standing up, and then sitting down. \"Oh, that's clever. Oh, that's HORRID. Give me ten minutes.\"\n\nIt takes twelve. \"Forty doses. They'll be as old as they ever were. But they'll be well.\""]), "ANTIDOTE", "\"Take it to whoever has been swallowing the stuff. Golden Palms, isn't it? I did wonder about the tennis.\""])])]), "y", $d(["fight", [["creeper", 3]], "fight_msg", "The conservatory has got in."]), "c", $d(["fight", [["guardbot", 2], ["blob", 2]], "fight_msg", "\"THIS AREA IS BEING CLEANED,\" says a robot, pushing two large green puddles."]), "H", $d(["sprite", "hilda_s", "sprite_after", "", "fight", [["hilda", 1], ["guardbot", 2]], "flag", "hilda_won", "run", false, "fight_msg", "She fills the storeroom: scale mail, yellow braids, a satchel full of bottles. She checks the last item off a list in pencil.\n\n\"Six of you,\" says IRON HILDA. \"In 1944 they sent one.\" Two robots roll in behind you. \"Good. Come, then.\"", "hook", "hilda_down"]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "6d20+40", "items", ["battery", "smoothie"], "look", "SAMPLES. DO NOT SHAKE."])])])]);
  $M.LAB2 = LAB2;
  PALMS = $d(["name", "Golden Palms", "music", "palms", "theme", $d(["wall", "palms_wall", "door", "palms_door", "locked", "palms_locked", "floor", "palms_floor", "ceil", "palms_ceil", "ambient", 4.0, "variants", [["palms_art", 0.25]]]), "rate", 0.0, "map", ["#################", "#...#r....t#.q..#", "#.L.+.t..y.=..M.#", "#...#......#....#", "##+####++#####=##", "#...............#", "#..u...t...h..g.#", "##+####+##+####+#", "#...##...#..##..#", "#.l.##.n.#.o##k.#", "#...##...#..##..#", "#######X#########"], "legend", $d(["X", $d(["solid", true, "wall", "palms_door", "goto", ["city", 9, 12, 2], "ask", "Out to Paloma Avenue?"]), "t", $d(["sprite", "cardtable", "title", "A Card Table", "once", true, "msg", "Canasta, abandoned in mid-hand. Whoever was winning had thirty thousand dollars and a lot of bobby pins on the table."]), "=", $d(["solid", true, "door", "locked", "key", "", "alarm", [["silk", 3]], "locked_msg", "MRS. BELLACOSA. PRIVATE. WIPE YOUR FEET."]), "n", $d(["sprite", "doorman_s", "block", true, "talk", $d(["id", "doorman", "name", "Enzo, the doorman", "art", "doorman_face", "mind", "My grandmother is twenty-five and she is dating my friend Paulie.", "greeting", "\"Welcome to Golden Palms, a Mature Living Community,\" says the doorman, as a young man on roller skates goes by. \"Visitors are asked not to REMARK on anything.\"", "topics", $d(["NAME", "\"Enzo. It says it on the jacket.\"", "JOB", "\"I open the door. I close the door. I seen NOTHING.\"", "REMARK", "\"You remarked.\"", "NOTHING", "\"Last year everybody here was eighty. Then Mrs. BELLACOSA got the CAPSULES. That's all the nothing I seen.\"", "BELLACOSA", "\"North-east suite. Her nephews sit outside. If you was dressed NICE, regular clothes, they might take you for somebody's niece.\"", "CAPSULES", "\"They ran out in the spring. It got ugly. You ever see a person get sixty years back in one weekend?\"", "NICE", "\"No masks. No capes. No... whatever that is.\""])])]), "o", $d(["sprite", "sal_s", "block", true, "talk", $d(["id", "sal", "name", "Uncle Sal", "art", "sal_face", "mind", "I was twenty-six for six months and I spent it playing cards. With the same people.", "greeting", "An old man in a loud shirt sits by himself with a game of patience. \"I quit the stuff,\" he says. \"Cold turkey. Everybody else here is a teenager. It's like living in a SODA FOUNTAIN with hitmen.\"", "topics", $d(["NAME", "\"Salvatore. Sal.\"", "JOB", "\"Retired. From what, you don't ask, and I don't get up.\"", "SODA", "\"They want more. They'd sell their own KIDS for more. So they went to this DOCTOR.\"", "DOCTOR", "\"Vandergeist. A creep. He says, I can make it, but I need this and that. Constanza hires muscle to get it. And he'll keep 'em on a string for ever. I seen that racket. I RAN that racket.\"", "KIDS", "\"CONSTANZA has the last six capsules. She won't part with 'em.\"", "CONSTANZA", "\"Mama Bellacosa. Watch the rolling pin. No, sorry, it's a tommy gun again now.\""])])]), "u", $d(["hook", "mobsters", "gang", [["youngster", 2], ["goon", 2]], "look", "Two lads in loud shirts look up from a pinball machine."]), "h", $d(["hook", "mobsters", "gang", [["moll", 2], ["youngster", 2]], "look", "Two glamorous women are doing each other's nails, beside a violin case."]), "y", $d(["hook", "mobsters", "gang", [["gunsel", 3], ["bruiser", 2]], "look", "The back room: smoke, a green lamp, and five men who stop talking."]), "g", $d(["hook", "mobsters", "gang", [["silk", 3]], "look", "Three very large nephews in silk suits are sitting outside a door."]), "M", $d(["sprite", "mama_s", "sprite_after", "", "fight", [["mama", 1], ["silk", 3]], "flag", "mama_won", "run", false, "fight_msg", "CONSTANZA BELLACOSA is eighty-one, and looks twenty-nine, and has not forgiven anybody for anything in either.\n\n\"You arrested my German,\" she says. \"You know what a good German COSTS?\" She picks up something from beside the knitting. \"Sit down. Eat something. You're not leaving.\"", "hook", "mama_down"]), "q", $d(["requires", "mama_won", "sprite", "mamaold_s", "block", true, "talk", $d(["id", "mama", "name", "Mama Bellacosa", "art", "mamaold_face", "mind", "I only wanted to dance at the wedding. My granddaughter's. I wanted my knees.", "greeting", "The last capsule has worn off. She is very small, in a very big chair, under police guard. \"So. You win. Look what you win.\" Her hands shake. \"That DOCTOR...\"", "bye", "\"Take a cannoli. I'm a criminal, not an animal.\"", "topics", $d(["NAME", "\"You broke my door down. You know my name.\"", "JOB", "\"Grandmother.\"", "DOCTOR", "\"Vandergeist. He takes the money, he takes the chemicals, he sends a postcard. GATOR KINGDOM! I take my kids there in 1962!\"", "GATOR", "\"East, over the causeway. It closed. He's underneath. He thinks I don't have people who can follow an aeroplane?\"", "ANTIDOTE", $d(["needs", "antidote", "takes", "antidote", "flag", "cured", "gold", 1000, "refuse", "\"There's no antidote. There's more, or there's this.\"", "text", "She looks at the flask, and at her hands. Then she bangs on the wall with the rolling pin. \"EVERYBODY! In here! You take your MEDICINE!\"\n\nThey queue up, forty of them, like children. Afterwards nobody is shaking.\n\n\"For your roof,\" she says, and pushes an envelope across. \"Don't argue with me.\""])])])]), "L", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "6d20+60", "items", ["evergreen", "evergreen", "gown"], "look", "A linen cupboard, with a padlock a child could open."])]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "6d20", "items", ["umbrella", "trauma"], "look", "Lost property."])]), "k", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "10d20+100", "items", ["luckycharm"], "look", "The petty cash. It is not petty.", "trap", "poison"])]), "r", $d(["sprite", "potplant", "once", true, "title", "A Pot Plant", "msg", "There is a microphone in it. It says FBI on the bottom. There is another microphone in the first microphone."])])]);
  $M.PALMS = PALMS;
  GATOR = $d(["name", "Gator Kingdom", "outdoor", true, "music", "gator", "theme", $d(["floor", "gk_floor", "wall", "gk_wall", "fog", "#a8b890", "light", 5.0, "sky_top", "#4a6a78", "sky_horizon", "#e8c890", "variants", [["gk_sign", 0.04]]]), "rate", 0.05, "encounters", [[3, [["gator", 1, 3]]], [2, [["gatorman", 1, 2]]], [2, [["mascot", 1, 2]]], [1, [["gator", 1, 2], ["gatorman", 1, 1]]]], "map", ["%%%%%%%%%%%%%%%%%%%%", "%...ww..%.....ww..c%", "%.%%.w..%.%%%..w.%.%", "%.%%.....s..%....%.%", "%.%%%%.%%%..%.%%%%.%", "X....r.%.a..%...n..%", "%%%%.%.%....w.%%%%.%", "%..%.%.%%%%.ww.%...%", "%.l%.%....%.w..%.s.%", "%.%%.%.%%.%...%%...%", "%....w..%....ww..%.%", "%.%%%w%.%%%%%.%%%%.%", "%...ww...m..J....zw%", "%%%%%%%%%%%%%%%%%%%%"], "legend", $d(["%", $d(["solid", true]), "X", $d(["solid", true, "wall", "gk_booth", "goto", ["city", 18, 9, 3], "ask", "Back over the causeway to town?"]), "w", $d(["floor", "gk_water"]), "s", $d(["sprite", "gatorstatue", "once", true, "title", "Gus Gator", "msg", "\"HI THERE, GATOR FANS!\" says the statue, as you step up. \"REMEMBER: KEEP YOUR ARMS INSIDE... INSIDE... INSIDE...\""]), "r", $d(["sprite", "ranger_s", "block", true, "talk", $d(["id", "ranger", "name", "Wilma Teague", "art", "ranger_face", "mind", "I hand-raised that gator. He had a bow on.", "greeting", "A lean old woman in a ranger's hat is counting alligators on a clipboard. \"Park's shut. Been shut since '87. Somebody ought to tell the ROBOTS. And the ones on two LEGS.\"", "bye", "\"Walk heavy. They like to know you're coming.\"", "topics", $d(["NAME", "\"Wilma Teague. I was the lady in the tank.\"", "JOB", "\"Feeding. Nobody pays me. Nobody told the gators.\"", "ROBOTS", "\"The old singing Guses. Somebody's been mending them. Not to sing.\"", "LEGS", "\"Gators that stand up. That's not evolution, that's MEDDLING.\"", "MEDDLING", "\"Little fella in a white coat. Goes in and out by the Tunnel of Gators, the big JAWS, south side. Lights under there at night.\"", "JAWS", "\"Opens with a brass crank. He used to leave it on a hook, till the day he dropped it, and SNAPPER ate it.\"", "SNAPPER", "\"Fourteen foot, and grumpy since the clock. He lies up in the east pool. I'd take it kindly if you only knocked him out.\""])])]), "a", $d(["fight", [["gatorman", 3]], "fight_msg", "Three alligators get up. All the way up."]), "n", $d(["fight", [["mascot", 3]], "fight_msg", "\"IT'S ALWAYS A GATOR DAY AT GATOR KINGDOM!\" sing three Guses, with the doors locked behind them."]), "m", $d(["fight", [["mascot", 2], ["henchman", 3]], "fight_msg", "Men in purple jumpsuits are unloading a truck marked FARWELL. \"Uh-oh,\" says one. \"It's the real ones.\""]), "z", $d(["sprite", "snapper", "sprite_after", "", "fight", [["snapper", 1], ["gator", 3]], "flag", "snapper_won", "fight_msg", "The log at the edge of the water opens one yellow eye. It is ticking.", "item", "gearkey", "item_msg", "Old Snapper sulks, hiccups, and gives up a BRASS CRANK, a wristwatch and most of a deckchair."]), "c", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "8d20+80", "items", ["jetpack", "trauma"], "look", "PROPERTY OF THE ROCKET-GATOR STUNT SHOW."])]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "6d20+60", "items", ["bracelets", "smoothie"], "look", "A prize cupboard. Every prize has been chewed but these."])]), "J", $d(["solid", true, "wall", "gk_jaws", "hook", "jaws", "name", "The Tunnel of Gators"])])]);
  $M.GATOR = GATOR;
  LAIR = $d(["name", "Dr. Vandergeist's Lair", "music", "lair", "theme", $d(["wall", "lair_wall", "door", "lair_door", "locked", "lair_locked", "floor", "lair_floor", "ceil", "lair_ceil", "ambient", 3.0, "variants", [["lair_console", 0.2], ["lair_tubes", 0.12]]]), "rate", 0.05, "encounters", [[3, [["henchman", 2, 5]]], [2, [["warbot", 1, 1]]], [1, [["henchman", 2, 3], ["mascot", 1, 1]]]], "map", ["##################", "#l..#....#....#V.#", "#...+....+.C..=..#", "#...#..b.#....#..#", "##+##....#....####", "#...######+#######", "#.A.+.........+..#", "#...#..v..v...#.L#", "##+###+####+##+###", "#...#...#...#....#", "#.h.#.f.#.w.#..k.#", "#...#...#...#....#", "##X###############"], "legend", $d(["X", $d(["solid", true, "wall", "lair_door", "goto", ["gator", 11, 12, 3], "ask", "Back up to Gator Kingdom?"]), "b", $d(["sprite", "labbench", "once", true, "title", "Blueprints", "msg", "Drawings of six robots. Measurements for six costumes. A note: \"Why does the orange one need a TAIL? Investigate. Make ENORMOUS.\""]), "v", $d(["sprite", "tube"]), "=", $d(["solid", true, "door", "locked", "key", "keycard", "wall", "lair_locked", "nopick", true, "locked_msg", "A steel door a foot thick. It wants a keycard, and nothing else will do. From behind it comes the sound of someone rehearsing a laugh."]), "h", $d(["fight", [["henchman", 5], ["warbot", 1]], "fight_msg", "\"Intruders!\" shouts a man in a purple jumpsuit, dropping his sandwich."]), "A", $d(["sprite", "dup_columbia_s", "sprite_after", "", "fight", [["dupcol", 1], ["dupmar", 1], ["dupkil", 1]], "flag", "dups_won", "run", false, "fight_msg", "Three women stand in the gloom. You know the boots. You know the cape. \"WE,\" says one, in Columbia's voice, with the batteries low, \"ARE THE SUNSHINE SQUAD.\"\n\n\"My chin,\" says Columbia, \"does NOT look like that.\"", "after", "The duplicates lie in pieces. \"They had the costumes right, at least,\" says Midnight Rose. \"No STYLE, though.\""]), "f", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "6d20+100", "items", ["formula", "holobelt"], "look", "A filing cabinet: EVERGREEN. On top, a framed photograph of Dr. Vandergeist shaking hands with Dr. Vandergeist."])]), "w", $d(["fight", [["warbot", 2]], "fight_msg", "The workshop. Two of the machines on the benches sit up."]), "k", $d(["fight", [["warbot", 1], ["henchman", 4]], "item", "keycard", "fight_msg", "The guardroom. Four men, one very large machine, and a birthday cake.", "item_msg", "On a hook by the cake: a KEYCARD."]), "C", $d(["sprite", "dup_marmalade_s", "sprite_after", "wreckage", "fight", [["colossal", 1], ["henchman", 4]], "flag", "colossal_won", "run", false, "fight_msg", "The hangar. Something is sitting in it with its knees drawn up, and it stands, and stands, and goes on standing.\n\n\"Oh, that is just RUDE,\" says Marmalade, forty feet below her own face.", "after", "It comes down like a department store. Somewhere in the wreck a speaker says \"MEOW\", and stops."]), "V", $d(["sprite", "vandergeist_s", "sprite_after", "", "fight", [["vander", 1], ["warbot", 2]], "flag", "vander_won", "run", false, "fight_msg", "DR. LUCIUS VANDERGEIST turns his chair round, and then has to turn it again, because it went too far.\n\n\"So! A bodybuilder, a cat, a shrub, a lightbulb, a nurse and a CONJUROR. All Florida will be young, ladies, and young people will pay ANYTHING!\" The wall opens. There is a suit of armour behind it the size of a truck. \"I do hope you dressed for this.\"", "hook", "vander_down"]), "l", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "10d20+100", "items", ["blaster", "trauma", "evergreen"], "look", "ARMOURY.", "trap", "blast"])]), "L", $d(["sprite", "locker", "sprite_open", "locker_open", "chest", $d(["gold", "6d20+60", "items", ["powersuit", "smoothie"], "look", "PROTOTYPES: DO NOT PUT ON."])])])]);
  $M.LAIR = LAIR;
  LEVELS = $d(["hq", HQ, "city", CITY, "store", STORE, "lab1", LAB1, "lab2", LAB2, "palms", PALMS, "gator", GATOR, "lair", LAIR]);
  $M.LEVELS = LEVELS;
  objective = (g) => {
    let out;
    if ($T(g.st.won)) {
      return "Port Valencia is safe. Enjoy the beach.";
    }
    if ($T(g.flag("vander_won"))) {
      return "Dr. Vandergeist is in custody!";
    }
    if ($T(g.flag("mama_won"))) {
      out = "DR. VANDERGEIST has the chemicals. He is hiding under GATOR KINGDOM, over the causeway at the east end of town.";
      if (!($T(g.has_item("gearkey")))) {
        out = $iadd(out, " The big jaws open with a brass crank. Someone out there must know where it went.");
      }
      return out;
    }
    if ($T(g.flag("hilda_won"))) {
      if (!($T(g.flag("know_palms")))) {
        return "IRON HILDA is in the spare room, south-west of the hall. Ask her who sent her: ask about her EMPLOYER.";
      }
      return "The people paying for all this live at GOLDEN PALMS, on Paloma Avenue. They do not care for costumes: go in ordinary clothes and you may get a long way in.";
    }
    if ($T(g.flag("found_list"))) {
      return "The list says FARWELL LABS, at the east end of Paloma Avenue. Whoever she is, she will be there tonight.";
    }
    return "Somebody smashed up FARWELL DRUGS, on the south-west corner of town, and left with nothing. Find out who, and what she wanted.";
  };
  $M.objective = objective;
  briefing = (g, sq, nxt) => {
    if (($T(g.flag("vander_won")) && !$T(g.st.won))) {
      ending(g);
      return null;
    }
    $K(g.tell, g, [objective(g), nxt], {title: "The Situation", view: $K(picture_view, null, ["dottie_face"], {texture: "hq_map"})});
    return null;
  };
  $M.briefing = briefing;
  STAGES = ["found_list", "hilda_won", "mama_won", "snapper_won", "colossal_won"];
  $M.STAGES = STAGES;
  courier = (g, sq) => {
    squad.interview(g, sq, STAGES, "Bea Marlow has a camera, a hat and a deadline. \"Tell me something I can print.\" ", "She has her pencil out.", "\"Come back when you've DONE something, dolls.\"");
    return true;
  };
  $M.courier = courier;
  coat = (g, sq, nxt) => {
    let text;
    if ($T(g.flag("found_list"))) {
      nxt();
      return null;
    }
    g.set_flag("found_list");
    g.give_party("list");
    text = reward(g, 1800, "In the coat pocket: a SHOPPING LIST.\n\n\"These are the ingredients that you are to get.\" Six chemicals with names as long as your arm, and at the very bottom, underlined: FARWELL LABS, PALOMA & EDGEWATER.\n\nLabs. Not drugs. She went to the wrong SHOP.", 1);
    $K(g.tell, g, [text, nxt], {title: "A Clue!"});
    return null;
  };
  $M.coat = coat;
  labs_front = (g, sq, nxt) => {
    if (!($T(g.flag("found_list")))) {
      g.sound.play("bump");
      g.tell("FARWELL LABS. CLOSED. A division of Farwell Drugs.\n\nYou have no reason to break in. Yet.", nxt);
      return null;
    }
    g.yesno("Farwell Labs, eleven at night. The side door has been taken off its hinges and leant politely against the wall. Go in?", (() => g.change_level("lab1", 6, 10, 0)), nxt);
    return null;
  };
  $M.labs_front = labs_front;
  palms_front = (g, sq, nxt) => {
    let text;
    if (!($T(g.flag("hilda_won")))) {
      g.sound.play("bump");
      g.tell("GOLDEN PALMS, A MATURE LIVING COMMUNITY. Through the hedge, somebody does a handstand.", nxt);
      return null;
    }
    g.set_flag("know_palms");
    text = "Golden Palms. Awnings, ferns, and a man in a red jacket.\n\n";
    text = $iadd(text, ($T(disguised(g)) ? "In ordinary clothes you could be anybody's nieces." : "You are not, it has to be said, dressed for a quiet visit. (In ordinary clothes, with no masks, capes or gadgets, you would not be noticed.)"));
    g.yesno((text + "\n\nGo in?"), (() => g.change_level("palms", 7, 10, 0)), nxt);
    return null;
  };
  $M.palms_front = palms_front;
  mobsters = (g, sq, nxt) => {
    squad.slip_by(g, sq, nxt, disguised(g), "In Disguise", "Walk on by", "\"Visiting?\" says one. \"My grandmother,\" says Midnight Rose, truthfully, though not of where. They go back to what they were doing.", "\"Hey,\" says one. \"It's the freaks in the TIGHTS.\"");
    return null;
  };
  $M.mobsters = mobsters;
  hilda_down = (g, sq, nxt) => {
    let text;
    if ($T(g.flag("hilda_caught"))) {
      nxt();
      return null;
    }
    g.set_flag("hilda_caught");
    text = reward(g, 2400, "Iron Hilda sits down, quite slowly, among the bottles. \"Enough,\" she says.\n\nThen the skylight goes, and a steel claw comes down on a cable, takes the SATCHEL off her shoulder, and goes up again into the belly of something black and silent.\n\n\"MUCH obliged, ladies!\" says a loudspeaker. \"DO give my regards to the nineteen-forties!\"", 1);
    $K(g.tell, g, [text, (() => g.tell("She watches it go. \"That was my employer,\" says Hilda. \"I think I am dismissed.\"\n\nThe police do not have a cell that would hold her. Dottie says the spare room is made up.\n\n(She will be at the beach house.)", nxt))], {title: "The Claw!"});
    return null;
  };
  $M.hilda_down = hilda_down;
  mama_down = (g, sq, nxt) => {
    let text;
    if ($T(g.flag("know_gator"))) {
      nxt();
      return null;
    }
    g.set_flag("know_gator");
    g.give_party("ticket");
    text = reward(g, 2400, "Mama Bellacosa puts down the tommy gun. Her hand has begun to shake. The hair goes first, grey and then white, like a tide coming in.\n\n\"That was the last one,\" she says. \"He said there'd be more. He has the chemicals, and he don't pick up the PHONE.\"\n\nShe throws something at you. It is a season ticket to GATOR KINGDOM. \"So go and ask him in person.\"", 1);
    $K(g.tell, g, [text, nxt], {title: "The Last Capsule"});
    return null;
  };
  $M.mama_down = mama_down;
  gator_gate = (g, sq, nxt) => {
    if (!($T(g.flag("know_gator")))) {
      g.sound.play("bump");
      g.tell("The causeway, and a chain-link gate. GATOR KINGDOM: CLOSED FOR THE SEASON. Somebody has painted out \"SEASON\" and written \"GOOD\".", nxt);
      return null;
    }
    g.yesno("Over the causeway to Gator Kingdom?", (() => g.change_level("gator", 1, 5, 1)), nxt);
    return null;
  };
  $M.gator_gate = gator_gate;
  jaws = (g, sq, nxt) => {
    let go;
    if (($T(g.flag("jaws_open")) || $T(g.has_item("gearkey")))) {
      go = () => {
        g.set_flag("jaws_open");
        g.change_level("lair", 2, 11, 0);
        return null;
      };
      g.yesno("The crank fits. The great fibreglass jaws grind open on a steel stair, going down. Go in?", go, nxt);
      return null;
    }
    g.sound.play("bump");
    g.tell("THE TUNNEL OF GATORS. The jaws are shut, and made of something a good deal harder than fibreglass. Between two teeth is a square socket, for a CRANK.", nxt);
    return null;
  };
  $M.jaws = jaws;
  vander_down = (g, sq, nxt) => {
    if ($T(g.flag("vander_done"))) {
      nxt();
      return null;
    }
    g.set_flag("vander_done");
    $K(g.tell, g, [reward(g, 3000, "The armour folds up like a deckchair. Dr. Vandergeist climbs out of the top of it with his hands up and his monocle in the wrong eye.\n\n\"This,\" he says, \"was a PILOT SCHEME.\"\n\nOn the bench behind him is Hilda's satchel. Sergeant Ruiz is on his way. Go home, and look at the MAP in the briefing room.", 2), nxt], {title: "Curtains!"});
    return null;
  };
  $M.vander_down = vander_down;
  ending = (g) => {
    let pages, took, best;
    pages = [$d(["art", "cop_face", "title", "Old Age, New Tricks", "bg", "#58b8d8", "text", "Sergeant Ruiz takes Dr. Vandergeist away in two cars: one for him, and one for the monologue.\n\nFarwell Drugs reopens on Saturday. Darleen signs autographs with her other hand."])];
    if ($T(g.flag("cured"))) {
      $n.append(pages, $d(["art", "mamaold_face", "title", "Golden Palms", "bg", "#e0c088", "text", "Forty pensioners are exactly as old as they ought to be. Mama Bellacosa pleads guilty to everything, loudly, and is let out for an afternoon to dance at her granddaughter's wedding. She sits down for the fast ones."]));
    } else {
      $n.append(pages, $d(["art", "mamaold_face", "title", "Golden Palms", "bg", "#e0c088", "text", "At Golden Palms the lights stay on all night. The capsules are gone, and the wanting is not. Dr. Okafor says that if she had the FORMULA she might have done something.\n\n(There may be time yet: the story is over, but the town is still there.)"]));
    }
    if ($T(g.flag("hilda_reformed"))) {
      $n.append(pages, $d(["art", "hildacell_face", "title", "Hilda", "bg", "#9ad0c8", "text", "On Tuesdays and Fridays a very large woman in an orange jumpsuit, on parole, carries Mrs. Adler's shopping. They go slowly. They have fifty-eight years to get through, and not all of it can be forgiven, and they have agreed to start with the farm."]));
    } else {
      $n.append(pages, $d(["art", "hildacell_face", "title", "Hilda", "bg", "#9ad0c8", "text", "Hilda stays in the spare room until the army can find the paperwork. She mends the roof. Nobody asked her to. Some evenings an old lady stands at the gate of the beach house for a while, and goes home."]));
    }
    took = (($6) => {
      const $r = [];
      let c;
      for (const $7 of $6) {
        c = $7;
        if (!((c.extra.get("evergreen", 0) >= 2))) continue;
        $r.push(c.name);
      }
      return $r;
    })(g.party);
    if ($T(took)) {
      $n.append(pages, $d(["art", "doctor_face", "title", "A Word of Advice", "bg", "#d0dce0", "text", $fmt1("\"One capsule I can overlook,\" says Dr. Reyes. \"%s, you and I are going to have a talk, and some soup, and a very dull fortnight.\"", $n.join(" and ", took))]));
    }
    best = $b.max(g.party, ((c) => $get(R.style(c), 0)), null);
    $n.append(pages, $d(["art", "whole_squad", "title", "The Sunshine Squad", "bg", "#f0a838", "text", $fmt1("The Courier prints the picture over four columns. Madame Odette cuts it out and writes on it, in red, \"%s: YES.\"\n\nThe roof still leaks. The radio crackles.\n\nYou may go on playing as long as you like. Thank you for reading issue #1!", best.name)]));
    g.victory(pages);
    return null;
  };
  $M.ending = ending;
  HOOKS = $dict(squad.HOOKS, $d(["briefing", briefing, "coat", coat, "labs_front", labs_front, "palms_front", palms_front, "gator_gate", gator_gate, "jaws", jaws, "mobsters", mobsters, "hilda_down", hilda_down, "mama_down", mama_down, "vander_down", vander_down]));
  $M.HOOKS = HOOKS;
  $set(HOOKS, "shop:courier", courier);
}
