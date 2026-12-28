// How stylish an outfit is, and who would like her dressed for what: the rules
// of The Fitting Room (fitting-room/paperdoll/style.py and occasions.py).
//
// Each piece is worth its quality.  The style most of them share is the look:
// a point for every two that have it, and one off for each that hasn't.  Some
// pieces are better together.
import { TIED } from "./doll-figure.js";
import { CLOTHES, DRESSES, HEEL, NIGHTWEAR, UNDER, printInks } from "./doll-wardrobe.js";

const THEMES = ["cute", "cool", "elegant", "sporty", "casual", "bold", "boyish", "cosplay"];
// Better together: what it's called, the pieces, and what that's worth
export const SETS = [["yellow plaid", "o_plaid s_plaid_mini", 1], ["hearts", "t_croptee s_skater_heart e_hearts", 2], ["bows", "t_cami s_bow h_bow j_bow", 3], ["black and pearls", "d_black j_pearlstrand j_pearls x_pumps", 3],
  ["all red", "d_red x_stiletto e_ruby k_boldlip", 3], ["team kit", "t_tank s_track x_runners h_sweatband", 3], ["double denim", "o_denim s_micro_denim x_hightops", 2], ["striped pyjamas", "z_stripe z_stripe_legs", 1], ["tartan pyjamas", "z_tartan z_tartan_legs", 1],
  ["satin pyjamas", "z_shortie z_shortie_legs", 1], ["moon and stars", "z_moon z_moon_legs", 1], ["wedding", "d_wedding h_veil g_bouquet", 3], ["airline", "o_airline s_airline h_airline g_airline", 3], ["burgundy and grid", "t_scoop s_grid", 1], ["puddles", "x_rainboot g_umbrella", 1],
  ["beach", "w_polka h_straw v_hearts", 2], ["Alice", "d_alice h_headband l_white", 2], ["Santa", "t_santa s_santa h_santa", 3], ["Rudolph", "d_reindeer h_antlers v_rudolph", 3], ["Christmas tree", "d_tree h_treestar", 3], ["Hitomi", "t_hitomi s_hitomi i_hitomi h_hitomi", 3],
  ["Juliet", "t_knights s_knights m_red g_chainsaw", 3], ["Rosalind", "t_lacy s_tiers l_striped m_purple", 3]].map(([name, list, worth]) => ({ name, list: list.split(" "), worth }));

const cut = (look, slot) => CLOTHES[look.wear[slot]]?.cut;
const TROUSERS = new Set(["jeans", "slacks", "track", "long", "pjlegs", "cargo"]), LONG = new Set(["gown", "yukata", "nightgown", "onesie", "wedding"]);
// Can nobody see it, so that it doesn't count?  (What's under a coat counts:
// it comes off indoors.)
const hidden = (slot, wear) => UNDER.includes(slot) || (slot === "legs" || slot === "warmers" ? TROUSERS.has(CLOTHES[wear.bottom]?.cut) || LONG.has(CLOTHES[wear.top]?.cut) : slot === "swim" && !!wear.top);
export const shown = (wear) => Object.entries(wear).filter(([s, p]) => p && !hidden(s, wear)).map(([, p]) => p);
export const dressed = (wear) => !!(wear.swim || DRESSES.has(wear.top) || (wear.top && wear.bottom));

export function score(wear) {
  const ps = shown(wear), n = {};
  for (const p of ps) for (const t of CLOTHES[p].tags) n[t] = (n[t] || 0) + 1;
  let theme = null, share = 0, odd = [];
  for (const t of THEMES) {
    if (t === "boyish" || !n[t] || n[t] < share) continue;
    const not = ps.filter((p) => !CLOTHES[p].tags.includes(t));
    if (n[t] > share || not.length < odd.length) [theme, share, odd] = [t, n[t], not]; // (a tie: the one that clashes least)
  }
  const worn = new Set(Object.values(wear)), lines = [["the pieces", ps.reduce((a, p) => a + CLOTHES[p].quality, 0)], [`${share} share a look`, share >> 1], [`${odd.length} ${odd.length === 1 ? "doesn't" : "don't"} go with it`, -odd.length],
    ["boyish", n.boyish >= 2 ? -1 : 0], ["cute and boyish", n.cute && n.boyish ? -1 : 0], ...SETS.filter((s) => s.list.every((p) => worn.has(p))).map((s) => [`the ${s.name} set`, s.worth])].filter((l) => l[1]);
  return { total: lines.reduce((a, l) => a + l[1], 0), theme, share, odd, lines };
}
export const price = (wear) => Object.values(wear).reduce((a, p) => a + (CLOTHES[p]?.price || 0), 0);

// --------------------------------------------------------------------------
// What somebody might wish for: tests of a look
// --------------------------------------------------------------------------
const SHOULDERS = new Set(["tank", "croptank", "offshoulder", "camitop", "sundress", "lbd", "magical", "treedress", "santatop", "cheertop", "lacytee"]), MIDDLE = new Set(["cheertop", "croptank", "crophoodie", "croptee"]);
const COATS = ["trench", "woolcoat"], BOOTS = ["ankleboot", "kneeboot", "fluffy", "rainboot"], HATS = ["strawhat", "floppyhat", "buckethat", "cap", "pillbox"], HUES = { blue: [0.5, 0.7], pink: [0.86, 0.98], yellow: [0.1, 0.19] };
const LEGGED = new Set(["jeans", "slacks", "track", "shorts", "cargo"]);
const has = (slot, ...cuts) => (look) => !!look.wear[slot] && (!cuts.length || cuts.includes(cut(look, slot)));
const piece = (...ps) => (look) => Object.values(look.wear).some((p) => ps.includes(p));
const lacks = (...slots) => (look) => !slots.some((s) => look.wear[s]);
const is = (tag) => (look) => score(look.wear).theme === tag;
const both = (f, g) => (look) => f(look) && g(look);
const skirted = (look) => dressed(look.wear) && !look.wear.swim && !NIGHTWEAR.has(look.wear.bottom || look.wear.top) && !LEGGED.has(cut(look, "bottom"));
const trousers = (look) => LEGGED.has(cut(look, "bottom"));
const heel = (look) => (look.wear.shoes ? HEEL[cut(look, "shoes")][0] : 0);
const shodFlat = (look) => !!look.wear.shoes && heel(look) <= 2;
const heels = (look) => heel(look) >= 6;
const covered = (look) => !!look.wear.top && (!SHOULDERS.has(cut(look, "top")) || !!look.wear.outer); // (a jacket will do)
const noMiddle = (look) => !!look.wear.top && !MIDDLE.has(cut(look, "top"));
const warmLegs = (look) => (!!look.wear.legs && look.wear.legs !== "l_sheer") || TROUSERS.has(cut(look, "bottom"));
const tied = (look) => TIED.includes(look.hairdo);
const hsv = (c) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), v = Math.max(r, g, b), d = v - Math.min(r, g, b);
  const h = !d ? 0 : v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, v ? d / v : 0, v];
};
const dyes = (look, p) => look.dyed[p] || CLOTHES[p].colours;
const coloured = (name) => (look) => shown(look.wear).some((p) => CLOTHES[p].slot !== "face" && [...dyes(look, p), ...printInks(look, p)].some((c) => {
  const [hue, s, v] = hsv(c), [lo, hi] = HUES[name];
  return hue >= lo && hue <= hi && s > 0.18 && v > 0.35;
}));
const notWhite = (look) => {
  if (!look.wear.top) return false;
  const [, s, v] = hsv(dyes(look, look.wear.top)[0]);
  return !(s < 0.16 && v > 0.85);
};
const nightwear = (look) => NIGHTWEAR.has(look.wear.top) && (!look.wear.bottom || NIGHTWEAR.has(look.wear.bottom));
const aSet = (look) => SETS.some((s) => s.list.every((p) => Object.values(look.wear).includes(p)));

// Where; who is asking and what they say; four wishes; the Style for the fifth
// star; and what they say to five stars, to three or four, and to fewer.
export const OCCASIONS = [
  { name: "A swim before lunch", place: "Beach", who: "Natsuki", style: 4,
    ask: "Sea's flat, sun's out. Swimsuit. Something on your head, or you'll burn, and something you can kick off your feet. And leave the necklaces at home: I'm not diving for one again.",
    wishes: [["a swimsuit", both(has("swim"), lacks("top", "bottom", "outer"))],
      ["a hat", has("hair", ...HATS)],
      ["shoes to kick off", has("shoes", "sandal", "flipflop", "mule")],
      ["no jewellery", lacks("pendant", "jewel", "wrist")]],
    said: ["Perfect. Last one in buys lunch. Go!",
      "That'll do. You can swim in most of it.",
      "Are you coming in, or are you here to watch?"] },
  { name: "Photographs at sunset", place: "Beach", who: "Aya", style: 11,
    ask: "Golden light, babe, and forty minutes of it. I want BOLD. I want a skirt the wind can play with, and dark glasses, and something on your ears that catches the sun.",
    wishes: [["a bold look", is("bold")],
      ["a skirt or a dress", skirted],
      ["dark glasses", has("specs", "shades", "hearts_", "cateye")],
      ["earrings", has("ears")]],
    said: ["Don't move. DON'T MOVE. That's the one. That's the cover.",
      "Nice. Chin up. I can work with it, and crop the rest.",
      "The sea looks good. Let's get one of just the sea."] },
  { name: "Yui's poetry reading", place: "Café", who: "Yui", style: 9,
    ask: "It's only six people and a microphone. Could you wear something cute, so there's one friendly thing to look at? A skirt or a dress. Pink, if you have it, it's a poem about blossom. And quiet shoes: the floor's very loud.",
    wishes: [["a cute look", is("cute")],
      ["a skirt or a dress", skirted],
      ["something pink", coloured("pink")],
      ["quiet shoes", shodFlat]],
    said: ["I read the whole thing to your dress. I didn't stop once!",
      "You came! You look lovely. I only lost my place twice.",
      "Oh! You're... here. That's the main thing. Thank you."] },
  { name: "First shift at the café", place: "Café", who: "Momo", style: 6,
    ask: "Nothing fancy! It's hot milk and running about. Flat shoes, hair tied up out of the cakes, shoulders covered, and nothing long round your neck. The steamer's eaten two scarves.",
    wishes: [["flat shoes", shodFlat],
      ["hair tied up", tied],
      ["shoulders covered", covered],
      ["a bare neck", lacks("scarf", "pendant", "jewel")]],
    said: ["Oh, you're a natural. You look as if you've always been here!",
      "Good! Very good! I've got an apron for the rest of it.",
      "Um. Maybe you could do the till today. Behind the till."] },
  { name: "Mika's pyjama party", place: "Bedroom", who: "Mika", style: 6,
    ask: "Pyjamas! Proper ones, or a nightie, I don't mind. Slippers, the floor's freezing. No make-up, we're doing face masks. And put something silly in your hair, I'm wearing antlers.",
    wishes: [["nightwear", nightwear],
      ["slippers", has("shoes", "bunnyslipper", "mule")],
      ["no make-up", lacks("face")],
      ["something in her hair", has("hair")]],
    said: ["You win. You win the pyjama party. I didn't say it was a contest. It was a contest.",
      "Aww! Get under the blanket, the film's starting.",
      "Did you come straight from WORK? Borrow my bear one."] },
  { name: "A call with the bank", place: "Bedroom", who: "Ms. Kanzaki", style: 5,
    ask: "They will see you from the waist up. So: a good blouse, and pearls. From the waist down I don't care. Be comfortable. Pyjamas. Slippers. I have done this for thirty years.",
    wishes: [["a blouse or a silk shirt", has("top", "blouse", "silk")],
      ["pearls", piece("j_pearlstrand", "j_pearls")],
      ["pyjama bottoms", has("bottom", "pjlegs", "pjshorts")],
      ["slippers", has("shoes", "bunnyslipper", "mule")]],
    said: ["They lent me double. Don't stand up.",
      "Acceptable. Keep the camera where it is.",
      "I told them the line was bad. It seemed kindest."] },
  { name: "Cousin Haruka's wedding", place: "Church", who: "Mum", style: 10,
    ask: "Not white, dear, it's her day. Something elegant, with your shoulders covered, it's a church. And a hat or something pretty in your hair: your aunt's going to wear the big one.",
    wishes: [["not white", notWhite],
      ["an elegant look", is("elegant")],
      ["shoulders covered", covered],
      ["a hat, or something in her hair", has("hair")]],
    said: ["Oh, you look beautiful. Haruka asked who you were. I said: mine.",
      "Very nice, dear. Sit on the end, you'll be in the pictures.",
      "Well. We'll sit behind a pillar, shall we? I like a pillar."] },
  { name: "Her own wedding", place: "Church", who: "the old lady with the dog", style: 14,
    ask: "The dress, the veil, and flowers to hold: that's the easy part. But you need something blue, dear. It's bad luck without. Nobody said where. My garter was dyed in the sink that morning.",
    wishes: [["a wedding dress", has("top", "wedding")],
      ["a veil", has("hair", "veil")],
      ["flowers", has("bag", "bouquet")],
      ["something blue", coloured("blue")]],
    said: ["There. Now I'm crying, and the dog's crying. Off you go, dear.",
      "Lovely. But I'd feel happier if you'd done all of it.",
      "It's very modern, dear. I'm sure it's very modern."] },
  { name: "A job at the bookshop", place: "Street by day", who: "the bookseller", style: 10,
    ask: "The interview's at ten. We're not a smart shop, but my mother will be there, and she is. Elegant, please. No bare middles. Bring a bag, there's a lot of paperwork. And she trusts people in glasses.",
    wishes: [["an elegant look", is("elegant")],
      ["no bare middle", noMiddle],
      ["a bag", has("bag", "tote", "cross", "backpack", "clutch", "flightbag")],
      ["glasses", has("specs", "round", "square", "cateye")]],
    said: ["Mother said 'Hm.' She's never said 'Hm' to anyone. Start Monday.",
      "She liked the shoes. Could you start on Saturdays?",
      "We'll... write to you. It's a nice long letter we do."] },
  { name: "The fun run", place: "Street by day", who: "Natsuki", style: 8,
    ask: "Five K, for the cats' home. Something sporty that you can actually run in: trainers, shorts or trousers, hair out of your face. No bag. I've seen people run with a bag. It's awful.",
    wishes: [["a sporty look", is("sporty")],
      ["trainers", has("shoes", "sneakers", "hightops")],
      ["shorts or trousers, and hair tied back", both(trousers, tied)],
      ["no bag", lacks("bag")]],
    said: ["Look at you! I'm scared! I'm not scared. Stretch. I'm scared.",
      "You'll get round. Stay left, and don't talk to the mascot.",
      "The cats will know you tried. Want to hold the water?"] },
  { name: "Dinner by the river", place: "Street at night", who: "Ren", style: 13,
    ask: "It's the place with the tablecloths. I've been told I'm wearing a tie. I'd never say what you should wear. But a dress, and heels, and that lipstick, and I'd forget how to order. Bring a small bag, they've tiny tables.",
    wishes: [["a dress", both(lacks("bottom", "swim"), skirted)],
      ["heels", heels],
      ["lipstick", piece("k_boldlip", "k_glam")],
      ["a small bag", has("bag", "clutch", "cross")]],
    said: ["I had a line. I've had it since Tuesday. It's gone. Hello.",
      "You look wonderful. I'll have the... whatever you're having.",
      "You look comfortable! That's good. The soup's good here, too."] },
  { name: "The costume parade", place: "Street at night", who: "Kenji", style: 12,
    ask: "Costumes only! It has to be COSPLAY, not just colourful, they check at the rope. A whole matching set gets you a torch. And wear something on your head, it's how the judges count us.",
    wishes: [["a cosplay look", is("cosplay")],
      ["a whole set", aSet],
      ["something on her head", has("hair")],
      ["shoes", has("shoes")]],
    said: ["They gave you TWO torches! I've been coming for six YEARS!",
      "That's so good. Stand by me. No, in front. You raise the average.",
      "It's, um. 'Civilian number four'? No, it's great! Great detail!"] },
  { name: "No umbrella", place: "Street in the rain", who: "Goro", style: 10,
    ask: "It's coming down in ropes out there, and I sold the last umbrella to a man with two. Coat, done up. Boots. Something on your head with a brim. And don't wear white under it. Trust me. I sell white.",
    wishes: [["a coat", has("outer", ...COATS)],
      ["boots", has("shoes", ...BOOTS)],
      ["a hat with a brim", has("hair", "strawhat", "floppyhat", "buckethat", "cap")],
      ["nothing white under it", notWhite]],
    said: ["Dry as a biscuit! Walk up and down outside. You're an advert.",
      "You'll do, if you run. Mind the one by the bakery, it's deep.",
      "I've a bin bag. It's a GOOD bin bag. I can cut you a neck."] },
  { name: "Snow before breakfast", place: "Street in the snow", who: "Mika", style: 10,
    ask: "It SNOWED! Get up! Big coat, scarf, boots, and cover your LEGS, I mean it, you were in bed for a week last time. I've got a carrot and two buttons. We need to get there before the dog does.",
    wishes: [["a warm coat", has("outer", "woolcoat")],
      ["a scarf", has("scarf", "knitscarf", "plaidscarf")],
      ["boots", has("shoes", ...BOOTS)],
      ["warm legs", warmLegs]],
    said: ["You look like the top of a cake! Come on, come ON!",
      "Okay, that's nearly sensible. Hop up and down when it hurts.",
      "You'll freeze! You'll freeze, and I'll have to tell Mum!"] },
];

// How she's done: which wishes are met (the last is her Style), and what they say.
export function mark(o, look) {
  const fit = dressed(look.wear), met = o.wishes.map(([, test]) => fit && test(look));
  const out = o.place !== "Bedroom" && ["top", "bottom", "outer"].some((s) => NIGHTWEAR.has(look.wear[s])); // (pyjamas aren't stylish anywhere but in bed)
  met.push(fit && !out && score(look.wear).total >= o.style);
  const stars = met.filter(Boolean).length;
  return { stars, met, said: o.said[stars === 5 ? 0 : stars >= 3 ? 1 : 2] };
}
