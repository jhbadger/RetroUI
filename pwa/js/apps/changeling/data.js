// Changeling's creatures and things.  Nothing here knows of the browser.
//
// A creature: d the depth it is first met at (none: only by changing shape), lv its level, hp, def how
// hard it is to hit, dmg [dice, sides], sp its speed (12 is a person's), fam its kin, eats what it can be
// won over with, on what its bite does, power what it can do from afar, and grow what it becomes.
const c = (name, d, lv, hp, def, dmg, sp, more = {}) => ({ name, d, lv, hp, def, dmg, sp, ...more });
export const MON = {
  human: c("human", 0, 1, 16, 0, [1, 2], 12, { hands: 1, text: "Yourself." }),
  rat: c("rat", 1, 0, 4, 1, [1, 3], 12, { eats: "meat", text: "Whiskers, and too many teeth." }),
  newt: c("newt", 1, 0, 3, 1, [1, 2], 8, { swim: 1, fam: "lizard", text: "Small, damp and harmless." }),
  bat: c("bat", 1, 1, 6, 4, [1, 3], 20, { fly: 1, flit: 1, power: "echo", text: "Never where it was a moment ago." }),
  magpie: c("magpie", 1, 1, 5, 4, [1, 2], 15, { fly: 1, on: "steal", text: "Fond of whatever shines." }),
  jackal: c("jackal", 1, 1, 6, 2, [1, 3], 13, { fam: "canine", eats: "meat", pack: 3, text: "Brave in company." }),
  goblin: c("goblin", 1, 1, 7, 2, [1, 5], 11, { hands: 1, fam: "goblin", text: "All elbows and spite." }),
  puffball: c("puffball", 2, 2, 11, 0, [1, 2], 3, { still: 1, on: "confuse", power: "spores", text: "Don't breathe in." }),
  snake: c("snake", 2, 2, 9, 4, [1, 3], 14, { on: "poison", swim: 1, eats: "meat", power: "spit", text: "Its bite is worse an hour later." }),
  kitten: c("kitten", 0, 0, 7, 3, [1, 4], 16, { fam: "feline", eats: "meat", grow: "cat", text: "Will be a panther, given time." }),
  puppy: c("puppy", 0, 0, 9, 2, [1, 4], 15, { fam: "canine", eats: "meat", grow: "dog", text: "Will be a warhound, given time." }),
  frog: c("frog", 0, 0, 4, 2, [1, 2], 12, { swim: 1, power: "hop", text: "Not a prince.  You asked." }),
  sheep: c("sheep", 0, 1, 10, 1, [1, 2], 10, { eats: "greens", power: "bleat", text: "Baa." }),
  imp: c("imp", 3, 3, 13, 6, [1, 5], 14, { hands: 1, fly: 1, regen: 1, power: "hop", text: "Here, then there, laughing." }),
  slime: c("slime", 3, 2, 16, 0, [1, 5], 7, { split: 1, swim: 1, text: "Cut it in two and you have two." }),
  cat: c("cat", 3, 4, 20, 5, [1, 7], 16, { fam: "feline", eats: "meat", grow: "panther", text: "Walks by itself, mostly." }),
  dog: c("dog", 3, 4, 24, 4, [1, 8], 15, { fam: "canine", eats: "meat", grow: "warhound", text: "A good dog, to somebody." }),
  pony: c("pony", 2, 3, 20, 3, [1, 6], 17, { fam: "horse", eats: "greens", grow: "warhorse", text: "Likes apples more than people." }),
  zombie: c("zombie", 3, 3, 22, 1, [1, 7], 7, { hands: 1, fam: "undead", cold: 1, text: "In no hurry." }),
  orc: c("orc", 3, 4, 20, 4, [1, 8], 11, { hands: 1, fam: "goblin", pack: 2, text: "A goblin's big cousin." }),
  wolf: c("wolf", 4, 5, 26, 4, [2, 4], 14, { fam: "canine", eats: "meat", pack: 3, power: "howl", text: "Where there is one there are three." }),
  skeleton: c("skeleton", 4, 4, 20, 5, [1, 9], 12, { hands: 1, fam: "undead", cold: 1, text: "It rattles when it runs." }),
  spider: c("spider", 5, 5, 24, 6, [1, 8], 14, { on: "poison", power: "web", text: "Eight eyes, all of them on you." }),
  bear: c("bear", 5, 6, 38, 4, [2, 6], 11, { eats: "meat", big: 1, text: "Hungry, and not particular." }),
  witch: c("witch", 4, 5, 22, 4, [1, 5], 12, { hands: 1, power: "hex", text: "Turns people into things for fun." }),
  ghost: c("ghost", 5, 6, 24, 8, [1, 7], 9, { fly: 1, phase: 1, fam: "undead", cold: 1, text: "Walls are only a habit." }),
  doppelganger: c("doppelganger", 4, 6, 30, 5, [1, 8], 13, { hands: 1, shifts: 1, text: "It has no face of its own, so it borrows." }),
  centaur: c("centaur", 6, 6, 32, 5, [1, 8], 17, { hands: 1, fam: "horse", power: "arrow", text: "A good shot at a gallop." }),
  ogre: c("ogre", 6, 7, 44, 4, [2, 7], 10, { hands: 1, big: 1, text: "Large, slow to anger, slower to stop." }),
  panther: c("panther", 6, 8, 42, 7, [2, 7], 17, { fam: "feline", eats: "meat", text: "You see it when it wants you to." }),
  warhound: c("warhound", 7, 8, 48, 6, [2, 7], 15, { fam: "canine", eats: "meat", text: "A great deal of dog." }),
  warhorse: c("warhorse", 7, 8, 50, 5, [2, 6], 18, { fam: "horse", eats: "greens", big: 1, text: "Kicks first." }),
  winterwolf: c("winter wolf", 7, 8, 44, 6, [2, 6], 14, { fam: "canine", eats: "meat", power: "frost", cold: 1, text: "Its breath hangs in the air, and then so do you." }),
  basilisk: c("basilisk", 6, 7, 38, 6, [1, 10], 8, { fam: "lizard", power: "gaze", swim: 1, text: "Don't look it in the eye." }),
  troll: c("troll", 7, 8, 52, 5, [2, 8], 12, { hands: 1, big: 1, regen: 2, text: "Heals while you watch." }),
  golem: c("golem", 7, 9, 70, 8, [2, 8], 6, { hands: 1, big: 1, cold: 1, fire: 1, text: "Somebody told it to guard something.  It forgot what." }),
  minotaur: c("minotaur", 8, 10, 62, 6, [3, 7], 14, { hands: 1, big: 1, text: "Knows every turning." }),
  salamander: c("salamander", 8, 9, 48, 7, [2, 6], 12, { fam: "lizard", on: "burn", fire: 1, power: "fire", text: "It sleeps in the embers." }),
  wyvern: c("wyvern", 8, 10, 52, 8, [2, 8], 17, { fly: 1, fam: "dragon", on: "poison", big: 1, text: "Two legs, two wings, and a sting." }),
  vampire: c("vampire", 8, 10, 54, 9, [2, 7], 14, { hands: 1, fly: 1, fam: "undead", on: "drain", regen: 1, text: "Charming, at a distance." }),
  whelp: c("dragon whelp", 7, 8, 40, 7, [2, 5], 14, { fly: 1, fam: "dragon", power: "fire", fire: 1, grow: "dragon", text: "Practising." }),
  dragon: c("dragon", 9, 13, 88, 10, [3, 8], 13, { fly: 1, fam: "dragon", power: "fire", fire: 1, big: 1, text: "Yes, that is a dragon." }),
  wyrm: c("Glass Wyrm", 0, 15, 130, 10, [3, 8], 13, { fly: 1, fam: "dragon", power: "frost", cold: 1, big: 1, boss: 1, text: "Coiled round the Glass Heart.  Magic slides off it." }),
};
for (const [k, m] of Object.entries(MON)) m.id = k;
/** what anyone may be turned into */
export const SHAPES = Object.keys(MON).filter((k) => k !== "human" && !MON[k].boss);

// What creatures can do from afar, and you in their shape: aim says it needs a target
export const POWERS = {
  fire: { name: "Breathe Fire", aim: 1, dmg: [3, 6], cool: 12, el: "fire" },
  frost: { name: "Breathe Frost", aim: 1, dmg: [3, 5], cool: 12, el: "frost" },
  spit: { name: "Spit Venom", aim: 1, dmg: [1, 4], cool: 8 },
  arrow: { name: "Shoot", aim: 1, dmg: [1, 8], cool: 2 },
  web: { name: "Spin a Web", aim: 1, cool: 10 },
  gaze: { name: "Stare", aim: 1, cool: 14 },
  hex: { name: "Hex", aim: 1, cool: 25 },
  howl: { name: "Howl", cool: 40 },
  spores: { name: "Puff Spores", cool: 10 },
  hop: { name: "Leap", aim: 1, cool: 6 },
  echo: { name: "Listen for Echoes", cool: 20 },
  bleat: { name: "Bleat", cool: 1 },
};

// Things.  f: how common; d: how deep, at least
const i = (cls, name, f, more = {}) => ({ cls, name, f, d: 1, ...more });
export const ITEMS = {
  dagger: i("weapon", "dagger", 8, { dmg: [1, 4], hit: 1, throw: [1, 6] }),
  dart: i("weapon", "dart", 10, { dmg: [1, 2], throw: [1, 5], many: 8 }),
  mace: i("weapon", "mace", 6, { dmg: [1, 7] }),
  spear: i("weapon", "spear", 6, { dmg: [1, 7], throw: [1, 9] }),
  sword: i("weapon", "sword", 6, { dmg: [1, 9], d: 2 }),
  axe: i("weapon", "battle-axe", 4, { dmg: [2, 6], hit: -1, d: 4 }),
  greatsword: i("weapon", "greatsword", 3, { dmg: [2, 8], d: 6 }),
  leather: i("armour", "leather armour", 8, { def: 2 }),
  scale: i("armour", "scale mail", 6, { def: 4, d: 3 }),
  plate: i("armour", "plate armour", 4, { def: 6, d: 5 }),
  buckler: i("shield", "buckler", 6, { def: 1 }),
  shield: i("shield", "tower shield", 4, { def: 2, d: 4 }),

  healing: i("potion", "healing", 24), vigour: i("potion", "great healing", 9, { d: 4 }), might: i("potion", "might", 5), insight: i("potion", "experience", 4),
  speed: i("potion", "speed", 8), polymorph: i("potion", "polymorph", 14), unseen: i("potion", "invisibility", 7), floating: i("potion", "floating", 7),
  sight: i("potion", "second sight", 8), confusion: i("potion", "confusion", 7), slumber: i("potion", "sleep", 7), blindness: i("potion", "blindness", 6), venom: i("potion", "poison", 7),

  identify: i("scroll", "identify", 22), sharpen: i("scroll", "enchant weapon", 13), harden: i("scroll", "enchant armour", 13), uncurse: i("scroll", "remove curse", 8),
  blink: i("scroll", "teleportation", 11), map: i("scroll", "magic mapping", 11), taming: i("scroll", "taming", 13), scare: i("scroll", "scare monsters", 8),
  flames: i("scroll", "fire", 7), summon: i("scroll", "create monsters", 6), masquerade: i("scroll", "masquerade", 8),

  striking: i("wand", "magic missile", 12, { zap: [6, 5] }), wfire: i("wand", "fire", 6, { zap: [4, 4], d: 3 }), wfrost: i("wand", "frost", 6, { zap: [4, 4], d: 3 }), lightning: i("wand", "lightning", 5, { zap: [4, 4], d: 4 }),
  wsleep: i("wand", "sleep", 8, { zap: [4, 4] }), wslow: i("wand", "slowness", 6, { zap: [5, 5] }), whaste: i("wand", "haste", 5, { zap: [4, 4] }), wpoly: i("wand", "polymorph", 13, { zap: [4, 4] }),
  wteleport: i("wand", "sending away", 7, { zap: [4, 4] }), digging: i("wand", "digging", 7, { zap: [4, 5] }), charming: i("wand", "charming", 9, { zap: [3, 3] }), mending: i("wand", "mending", 6, { zap: [4, 5] }),

  protection: i("ring", "protection", 8), brawn: i("ring", "strength", 6), renewal: i("ring", "regeneration", 5), fullness: i("ring", "fullness", 5),
  selfhood: i("ring", "shape control", 7), kinship: i("ring", "kinship", 6), warning: i("ring", "warning", 6),

  ration: i("food", "ration", 12, { eat: 800 }), meat: i("food", "piece of meat", 14, { eat: 350, treat: "meat" }), apple: i("food", "apple", 14, { eat: 150, treat: "greens" }),
  gold: i("gold", "gold", 0), heart: i("heart", "Glass Heart", 0),
};
for (const [k, it] of Object.entries(ITEMS)) it.id = k;
export const CHANCES = { potion: 26, scroll: 26, wand: 11, weapon: 10, armour: 6, shield: 3, ring: 6, food: 12 }; // by kind of thing

/** what the unknown ones look like: [word, colour] */
export const LOOKS = {
  potion: [["ruby", "#d03048"], ["amber", "#e8a030"], ["emerald", "#30a858"], ["sapphire", "#3868d8"], ["violet", "#9048c8"], ["milky", "#e8e4d8"], ["inky", "#383050"], ["pink", "#f088b0"], ["golden", "#f0d040"], ["turquoise", "#30c0c0"], ["murky", "#807048"], ["smoky", "#9098a0"], ["rusty", "#b05828"], ["lime", "#a0e040"]],
  wand: [["oak", "#a87840"], ["silver", "#d0d8e0"], ["brass", "#d8b048"], ["bone", "#ece4c8"], ["ebony", "#403848"], ["copper", "#d07840"], ["glass", "#a0e0e8"], ["iron", "#808890"], ["willow", "#a8b868"], ["jade", "#48b080"], ["coral", "#f08878"], ["ivory", "#f8f0dc"], ["crooked", "#785038"]],
  ring: [["opal", "#e0e8f8"], ["garnet", "#b02840"], ["moonstone", "#a8c0f0"], ["topaz", "#f0b838"], ["onyx", "#403848"], ["jasper", "#c06038"], ["pearl", "#f8f0e8"], ["agate", "#60a878"]],
};
export const SYLLABLES = "zel gro mip nath ur vex oom shi bar quo fen dul ari tok wyn sca lem hob ix pra yth eck mor".split(" ");
export const PETNAMES = "Biscuit Pickle Bramble Smudge Thistle Moss Widget Nettle Bandit Clover Fig Hazel Domino Truffle Juniper Rumpus Tansy Bobbin Gherkin Pepper Marzipan Sorrel Button Crumpet".split(" ");

export const CALLINGS = {
  shaper: { name: "Shapeshifter", text: "Turns others into something else, and now and then turns into something too.", kit: [["dagger"], ["leather"], ["wpoly"], ["polymorph", 2], ["ration"], ["healing"]], hp: 15, str: 10, look: "#7a48b8" },
  tamer: { name: "Beast-Tamer", text: "Has a way with animals.  They fight; the tamer cheers.", kit: [["spear"], ["leather"], ["charming"], ["taming", 2], ["meat", 4], ["apple", 3], ["ration"]], hp: 16, str: 11, look: "#4a8c40" },
  fighter: { name: "Fighter", text: "A sword, a shield, and no clever ideas.", kit: [["sword"], ["leather"], ["buckler"], ["dart", 8], ["ration"], ["healing", 2]], hp: 22, str: 13, look: "#b04038" },
  mage: { name: "Mage", text: "A wand for most occasions, and a stick for the rest.", kit: [["dagger"], ["striking"], ["wsleep"], ["identify", 2], ["blink"], ["ration"], ["healing", 2]], hp: 16, str: 9, look: "#3868b8" },
};
export const TRAPS = {
  dart: "dart trap", gas: "gas trap", portal: "teleport trap", hole: "trapdoor", mirror: "mirror pool", snare: "snare", bell: "alarm bell",
};
export const DEPTHS = 10; // the Glass Heart is on the last
export const PLACES = ["Cellars", "Caverns", "Crypts", "Embers"];
/** 0 to 3: which part of the dungeon a level is in */
export const placeOf = (depth) => (depth <= 3 ? 0 : depth <= 5 ? 1 : depth <= 7 ? 2 : 3);
