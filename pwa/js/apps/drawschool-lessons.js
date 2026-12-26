// What the Drawing School teaches, in order.  A step has guides (light pencil, to build on) or
// the names of the picture's parts to ink; `say` tells what to do, and `why` is the bit to remember.
import { Picture, eye, face, headGuides, line, nose, oval, points, MOUTHS, SKIN } from "./drawschool-art.js";
import { HEADS, MOODS, aoi, bigEye, cat, hana, hand, locks, mannequin, momo, moods, pip, riceBall, rin, turnedGuides, yuki } from "./drawschool-girls.js";

const at = (cx, cy, scale) => new Picture(cx, cy, scale).at;
const guide = (name, pts) => ({ name, pts, width: 2.2 });
/** what the parts are called when talking about them */
const CALLED = { "eyes lid": "the upper eyelids", "eyes iris": "the irises", "eyes shine": "the highlights", "eyes fold": "the folds above the eyes", "eyes brow": "the eyebrows", crown: "the top of the hair", sides: "the locks beside the face", back: "the hair behind", tails: "the tails", tail: "the tail", outline: "the outline of the hand", strands: "the lines inside the locks", lid: "the upper eyelid", lower: "the lower lid", fold: "the fold", brow: "the eyebrow", shine: "the highlights", given: "the head" };
export const called = (name) => CALLED[name] || "the " + name;

/** the page of a warm-up: its lines are the lesson */
const drill = (steps) => () => {
  const pic = new Picture();
  steps.forEach((s, i) => pic.part("row " + (i + 1), [], s.map((p) => [p, 4])));
  return pic;
};
const LINES = [[180, 260, 340].map((y) => line(90, y - 90, 510, y - 90)), [150, 250, 350, 450].map((x) => line(x, 330, x, 480)), [0, 1, 2, 3].map((i) => line(90 + i * 110, 660, 190 + i * 110, 530))];
const CURVES = [[0, 1, 2].map((i) => `90 ${180 + i * 50}, 300 ${70 + i * 50}, 510 ${180 + i * 50}`), [0, 1, 2].map((i) => `90 ${330 + i * 50}, 300 ${430 + i * 50}, 510 ${330 + i * 50}`), [0, 1].map((i) => `90 ${610 + i * 50}, 190 ${570 + i * 50}, 300 ${610 + i * 50}, 410 ${650 + i * 50}, 510 ${610 + i * 50}`)];
const ROUNDS = [[oval(170, 170, 90, 90, -90, 270), oval(420, 170, 90, 90, -90, 270)], [oval(150, 420, 52, 88, -90, 270), oval(300, 420, 52, 88, -90, 270), oval(450, 420, 52, 88, -90, 270)], [oval(180, 620, 100, 42, -90, 270), oval(420, 620, 100, 42, -90, 270)]];

/** a head with nothing on it yet */
function bareHead() {
  const pic = new Picture(300, 320, 175);
  face(pic);
  pic.part("ears", [[SKIN, "-96 44, -112 36, -120 56, -110 88, -88 92 z"], [SKIN, "96 44, 112 36, 120 56, 110 88, 88 92 z"]], ["-96 46, -112 38, -119 58, -110 86, -90 90", "96 46, 112 38, 119 58, 110 86, 90 90"]);
  for (const s of [-1, 1]) eye(pic, s * 46, 64, s, { iris: "#6fb1c9", dark: "#2f5f82" });
  nose(pic);
  return MOUTHS.smile(pic, 0, 124);
}
const portrait = (g) => [guide("the ball of the head", g.ball), guide("the middle line", g.middle), guide("the eye line", g.eyes), guide("the jaw", g.jaw)];
const EYES = ["eyes lid", "eyes iris", "eyes shine", "eyes fold", "eyes brow"];
const colour = (say, palette) => ({ colour: true, palette, say });
const mood = (m, say, why) => ({ parts: [`${m} eyes`, `${m} nose`, `${m} mouth`], say, why });

export const CHAPTERS = [
  ["Warm-ups", [
    { id: "lines", title: "Straight Lines", make: drill(LINES), steps: [
      { parts: ["row 1"], say: "Draw each line in one go, from left to right.  Don't creep along it: look at where the line ends, not at the tip of your pen.", why: "Move your whole arm from the shoulder for long lines, and only your wrist for short ones." },
      { parts: ["row 2"], say: "Now downwards.  Take a breath, and pull the line towards you.", why: "A confident line that is a little off looks better than a shaky one in the right place." },
      { parts: ["row 3"], say: "And slanting.  Make a pass above the page first without touching it, then draw.", why: "Undo is free: do each line three times, and keep the best." }] },
    { id: "curves", title: "Curves", make: drill(CURVES), steps: [
      { parts: ["row 1"], say: "Hills: one even bend in each, highest in the middle.", why: "These are eyelids, eyebrows and the tops of heads." },
      { parts: ["row 2"], say: "And valleys.  Keep the same distance between the curves.", why: "These are smiles, chins and the hems of skirts." },
      { parts: ["row 3"], say: "A long S, first a hill, then a valley, with no corner in between.", why: "All flowing hair is made of S curves." }] },
    { id: "rounds", title: "Circles and Ovals", make: drill(ROUNDS), steps: [
      { parts: ["row 1"], say: "Two circles.  Go round in the air a few times, then let the pen down without stopping.", why: "Every head you draw will begin with this." },
      { parts: ["row 2"], say: "Tall ovals, all the same size.", why: "Anime eyes are tall ovals, and two of them have to match." },
      { parts: ["row 3"], say: "Lying ovals.  The ends should be as round as the sides, not pointed.", why: "A circle seen from the side is an oval: collars, cuffs and hems are these." }] }]],
  ["First Drawings", [
    { id: "riceball", title: "A Rice Ball", make: riceBall, steps: [
      { guides: () => [guide("the big triangle", at(300, 350, 100)("0 -190 | 200 172 | -200 172 | 0 -190"))], say: "Begin with a light pencil triangle.  It is only there to build on, so draw it faintly and fast.", why: "Big shapes first, small ones later: that is most of drawing." },
      { parts: ["body", "seaweed"], say: "With the pen, draw the rice ball inside it.  Round the corners well.  Then the seaweed, as a square standing on the bottom edge." },
      { parts: ["eyes", "mouth", "cheeks"], say: "Give it a face: two ovals to fill in, a mouth like a small w, and rosy cheeks.", why: "Eyes low and far apart make anything look cute.  Try moving them up, and see how it grows older." },
      colour("Put colour under your lines with the brush.  Choose a big one for the rice.", ["#fffdf6", "#2f4a40", "#ffc4bc"])] },
    { id: "cat", title: "A Cat", make: cat, steps: [
      { guides: () => { const p = at(300, 300, 100); return [guide("the head", p(oval(0, 0, 146, 112, -90, 270))), guide("the body", p(oval(0, 200, 104, 98, -90, 270))), guide("the middle line", p(line(0, -118, 0, 118))), guide("the eye line", p(line(-148, 16, 148, 16)))]; }, say: "In pencil: a wide oval for the head, a round one below it for the body.  Then a line down the middle of the face, and one across for the eyes.", why: "The cross on the face says which way it is looking.  You will use it on every head from now on." },
      { parts: ["head", "ears"], say: "Ink the head, a little squarer than the oval, and the ears: triangles with sides that bulge." },
      { parts: ["eyes", "shine", "muzzle", "whiskers", "stripes"], say: "The eyes sit on the eye line, as far from the middle on both sides.  Leave a white spot in each.  Then nose, mouth, whiskers and stripes.", why: "The white spot is the light.  Without it, eyes look asleep." },
      { parts: ["body", "paws", "tail"], say: "Last, the body, two paws in front of it, and the tail as one long S." },
      colour("Colour the cat, the light parts last.", ["#f3b56b", "#d98d43", "#fff3df", "#f9c9bd", "#e8788a"])] }]],
  ["The Face", [
    { id: "head", title: "The Head", make: bareHead, steps: [
      { guides: () => portrait(headGuides(at(300, 320, 175))).slice(0, 1), say: "A circle, in pencil.  This is the skull, not the whole head: there will be a jaw below it." },
      { guides: () => portrait(headGuides(at(300, 320, 175))).slice(1), say: "Draw a line down the middle, and one across it, low down on the circle, four fifths of the way: the eyes go there.  Then hang the jaw under the circle, coming to a soft point.", why: "Eyes too high are the commonest mistake.  From the top of the hair to the chin, they are two thirds of the way down." },
      { parts: ["face", "ears"], say: "Ink the face: straight down past the eyes, round the cheeks, in to a small chin.  The ears go from the eye line to the nose.", why: "Turn on Mirror in the View menu.  A crooked face shows at once when it is flipped." },
      { parts: EYES, say: "The eyes, on their line, with room for one more eye between them.  Upper lids first: they are the thickest lines of the whole face." },
      { parts: ["nose", "mouth"], say: "The nose is hardly more than a dot, half way between eyes and chin.  The mouth is a short curve, half way from there to the chin.", why: "In anime, the less there is of the nose, the softer the face." },
      colour("Skin, eyes and a little blush.", ["#ffe6d6", "#f7c9b4", "#ffc4bc", "#6fb1c9", "#2f5f82", "#ffffff"])] },
    { id: "eye", title: "An Anime Eye", make: bigEye, steps: [
      { guides: () => [guide("the tall oval", oval(290, 376, 112, 166, -90, 270)), guide("the frame", points("100 380 | 180 200 | 400 200 | 490 350"))], say: "In pencil: a tall oval, and an arch over it made of three straight lines.", why: "Building a curve out of straight pieces helps you get its corners in the right place." },
      { parts: ["lid", "lashes"], say: "Ink the upper lid over the arch.  Go over it until it is thick, most of all towards the outside, and end it with two lashes." },
      { parts: ["iris", "pupil"], say: "Now the iris.  The lid covers the top of it, so its sides start at the lid.  Fill in a tall pupil in the middle.", why: "If the whole circle shows, she looks shocked.  Tuck the top under the lid." },
      { parts: ["shine", "lower", "fold", "brow"], say: "A big highlight up on one side, a small one opposite.  A short line for the lower lid, not joined to the upper one, then the fold and the brow.", why: "Highlights are on the same side in both eyes, because the light is." },
      colour("Dark at the top of the iris, light at the bottom, and lightest in a pool at the very bottom.", ["#6fb1c9", "#2f5f82", "#a9e0e4", "#ffffff", "#ffe6d6"])] },
    { id: "moods", title: "Four Moods", make: moods, given: MOODS.flatMap(([m]) => [`${m} face`, `${m} fringe`, `${m} crown`]), steps: [
      mood("happy", "The heads are drawn for you: you give them their feelings.  Happy: eyes shut into two hills, brows high and relaxed, and an open mouth.", "Smiling pushes the cheeks up, and the cheeks push the eyes shut."),
      mood("surprised", "Surprised: brows up, eyes tall and wide open, and a very small round mouth."),
      mood("cross", "Cross: the brows come down in the middle, close to the eyes, and the mouth turns down.", "Nearly all of an expression is in the brows.  Try the same mouth with different ones."),
      mood("sad", "Sad: the same mouth, but now the inner ends of the brows go up.")] },
    { id: "locks", title: "Locks of Hair", make: locks, steps: [
      { parts: ["locks"], say: "Hair is drawn as locks, not as hairs.  Each is two S curves that part, swell, and meet in a point.  Draw the left side, then the right.", why: "Flick the pen off the page at the point, and the line gets thin by itself." },
      { parts: ["strands"], say: "One line inside each lock, following the bend, is enough.  Let it float: it touches nothing at either end.", why: "Two or three such lines say hair.  Twenty say straw." },
      colour("A base colour first, then a darker one along one side.", ["#b9785a", "#8f5540", "#d79a7c"])] }]],
  ["Anime Girls", [
    { id: "hana", title: "Hana, with a Bob", make: hana, steps: [
      { guides: () => portrait(headGuides(at(300, 270, 142))), say: "Now everything together.  Pencil the head as before: circle, middle line, eye line, jaw." },
      { parts: ["face", "nose", "mouth"], say: "Ink the part of the face that will show: from cheek to cheek, round the chin.  Add nose and mouth." },
      { parts: EYES, say: "The eyes, a pair.  Draw both upper lids, then both irises, and so on: they will match better than if you finish one first." },
      { parts: ["crown", "fringe"], say: "Hair stands off the head: go round the top with a little air above the circle.  Then the fringe, lock by lock, of different widths.", why: "A fringe of equal teeth looks like a comb.  Make some wide and some narrow." },
      { parts: ["sides", "back"], say: "The bob: down beside the cheeks, bulging out, then in to a point under the jaw.  Join the back behind her neck." },
      { parts: ["neck", "collar", "jumper"], say: "A slim neck, about as wide as one eye.  Shoulders slope away from it.", why: "Broad shoulders and a thick neck look strong; narrow ones look gentle." },
      colour("Colour her.  A band of light across the hair, zigzag at its lower edge, makes it shine.", ["#a5684c", "#7e4937", "#c98a69", "#ffe6d6", "#f7c9b4", "#7da35a", "#40603a", "#f2c14e", "#e3a72f"])] },
    { id: "rin", title: "Rin, with Twin Tails", make: rin, steps: [
      { guides: () => { const p = at(300, 262, 122), t = "-104 -56, -190 -60, -190 90, -190 240"; return [...portrait(headGuides(p)), guide("the flow of the tails", p(t)), guide("the flow of the tails", p(points(t).map(([x, y]) => [-x, y])))]; }, say: "The head in pencil, and one long line for each tail, to say how it falls.", why: "Find the flow with a single line first, then put the hair round it." },
      { parts: ["face", "nose", "mouth"], say: "The face, with a big open smile: wide and flat at the top, round at the bottom." },
      { parts: EYES, say: "One eye open, and one wink: a thick hill with lashes at the outer end.  The brow over the wink bends too." },
      { parts: ["crown", "fringe", "sides"], say: "The top of the hair, the fringe, and two short locks in front of the ears." },
      { parts: ["ribbons", "tails"], say: "The ribbons where the tails begin, then the tails.  They spring up and out before they fall, and end in points of different lengths.", why: "Keep the two alike but not identical.  Hair is never a perfect mirror." },
      { parts: ["neck", "collar", "bow", "shirt"], say: "Neck and collar, a bow, and the shoulders." },
      colour("Colour her.  Put the darker pink on the inside of the tails.", ["#f29ab2", "#cf6a8c", "#ffd0dc", "#ffe6d6", "#e2525f", "#4a6ab0", "#c65b8a", "#ffffff"])] },
    { id: "yuki", title: "Yuki, Turned a Little", make: yuki, steps: [
      { guides: () => portrait(turnedGuides(at(272, 268, 138))), say: "Three-quarter view: she looks to the left.  The circle is the same, but the middle line moves to that side and bends round like a line on a ball.", why: "Hold a cup and turn it: see how a line down its middle moves to the edge, and curves." },
      { parts: ["face", "nose", "mouth"], say: "The far side of the face goes in at the eye, out at the cheek, and down to the chin.  The nose is close to that edge now, and the mouth is short on the far side." },
      { parts: EYES, say: "The far eye is the same height but narrower.  Both still sit on the eye line." },
      { parts: ["crown", "fringe", "ear"], say: "There is more of the back of the head on the right than you expect: go well outside the circle.  The ear is behind the jaw.", why: "Too little back of the head is the commonest mistake in this view." },
      { parts: ["ribbon", "tail", "back"], say: "The ribbon, high up at the back, and the ponytail in one big S." },
      { parts: ["neck", "scarf", "coat"], say: "The neck leans forward a little.  The scarf is a flat ring round it, with one end hanging down." },
      colour("Winter colours.  Shade under the chin.", ["#5a6fae", "#3c4c86", "#8d9fd6", "#ffe6d6", "#f7c9b4", "#d9574f", "#f7f1e3", "#4aa3b5"])] },
    { id: "momo", title: "Momo, in a Cat Hood", make: momo, steps: [
      { guides: () => { const p = at(300, 282, 134); return [...portrait(headGuides(p)), guide("the hood", p(oval(0, 40, 146, 180, -90, 270)))]; }, say: "The head in pencil, and a big egg round it for the hood." },
      { parts: ["face", "nose", "mouth"], say: "Face and nose, and a mouth you know from the cat." },
      { parts: EYES, say: "Both eyes." },
      { parts: ["fringe", "sides"], say: "Only the fringe and the side locks show, so this is less hair than usual." },
      { parts: ["hood", "ears"], say: "Two rings: the outside of the hood, and the opening.  The space between them is how thick the cloth is.  Then the ears, from the cat lesson.", why: "Cloth has thickness.  Two lines instead of one make it look soft." },
      { parts: ["neck", "jacket", "strings"], say: "Shoulders, the zip, and the strings hanging straight down." },
      colour("Colour her: the inside of the hood is the darkest part of the cloth.", ["#b9a4dc", "#8e78b8", "#f6c7d6", "#4b3a52", "#7d6688", "#ffe6d6", "#e0a23c", "#93561c"])] }]],
  ["Whole Figures", [
    { id: "pip", title: "Pip, a Chibi", make: pip, steps: [
      { guides: () => { const p = at(300, 212, 122); return [...portrait(headGuides(p)), guide("the body", p("-40 150 | -88 296 | 88 296 | 40 150"))]; }, say: "A chibi is mostly head: the body is no taller than the head is.  Pencil the head, and a small bell for the coat.", why: "Fewer heads tall means younger and sillier.  Chibis are two or three." },
      { parts: ["face", "nose", "mouth", ...EYES], say: "The face.  The eyes are bigger still, and everything else stays small." },
      { parts: ["crown", "fringe", "sides", "buns"], say: "The hair, and two buns.  They are circles, partly behind the head." },
      { parts: ["coat", "buttons", "sleeves", "hands"], say: "The coat, with short wide sleeves, and just the round ends of her hands." },
      { parts: ["legs", "boots"], say: "Stubby legs and big boots.  No knees or ankles." },
      colour("Bright, flat colours suit a chibi.", ["#e8a04c", "#ffd08a", "#5cb7a6", "#e2525f", "#ffe08a", "#ffe6d6", "#5a86d8"])] },
    { id: "hand", title: "A Hand", make: hand, steps: [
      { guides: () => [guide("the palm", points("212 366 | 368 372 | 362 560 | 246 560 | 212 366")), guide("the mitten", points("206 366, 156 250, 236 168, 310 128, 388 170, 366 372")), guide("the thumb", points("366 560, 440 460, 490 350, 440 360, 366 430"))], say: "Hands frighten everybody.  Pencil a mitten: a square palm, one big shape for all four fingers, and the thumb.", why: "The fingers are as long as the palm.  The middle one is in the centre of the mitten." },
      { parts: ["outline"], say: "Cut the mitten into fingers.  Their tips lie on a curve, and so do the gaps between them.", why: "Your own hand is the best teacher.  Hold it up beside the page." },
      { parts: ["creases", "cuff"], say: "Two creases, one round the root of the thumb.  Then a cuff." },
      colour("Colour it, with a little pink at the finger tips.", ["#ffe6d6", "#f7c9b4", "#ff9fb0"])] },
    { id: "body", title: "How a Body Fits Together", make: mannequin, steps: [
      { guides: () => HEADS.map((y) => guide("the marks", line(90, y, 170, y))), say: "Make seven marks, one head apart: the spaces between them are six heads.  (The last may be a little short.)  An anime girl who is grown up or nearly so is about six heads tall.", why: "Mark the height before anything else, and the feet will fit on the page." },
      { parts: ["head", "spine"], say: "The head fills the first space.  Hang the line of the spine from it, straight for now." },
      { parts: ["chest", "hips"], say: "The ribs are an egg, with the shoulders across the top.  The hips are a bowl.  There is a gap between: that is where she bends.", why: "To pose a figure, tilt the egg one way and the bowl the other." },
      { parts: ["legs", "feet"], say: "The legs are half of her height.  Knees half way down them." },
      { parts: ["arms", "hands"], say: "Elbows come to the waist, and hands to the middle of the thigh.  One arm is bent, to wave.", why: "Draw this figure small, ten times, in ten poses.  That is how animators warm up." }] },
    { id: "aoi", title: "Aoi, Waving", make: aoi, steps: [
      { guides: () => mannequin().lines().map((l) => guide("the figure", l.pts)), say: "Pencil the figure from the last lesson.  Now you will dress it.", why: "Clothes hang from the body: from the shoulders, the waist and the elbows." },
      { parts: ["face", "mouth", ...EYES], say: "A small head needs fewer lines.  Go for the lids, irises and mouth, leave the nose out altogether, and don't worry about the rest.  Zoom in from the View menu if you like." },
      { parts: ["crown", "fringe", "sides", "back"], say: "Long, straight hair, falling behind the shoulders." },
      { parts: ["neck", "collar", "jumper", "left sleeve", "right sleeve"], say: "The jumper is wider than she is.  Follow the arms of the figure, and leave some air on both sides." },
      { parts: ["skirt", "left hand", "right hand"], say: "The skirt starts at the waist and opens out.  Its hem is a curve, and the pleats run to it from the top.  Then the hands, as mittens.", why: "The hem curves because it goes round her: it is one of those lying ovals." },
      { parts: ["legs", "socks", "shoes"], say: "Legs: a little wider at the calf, narrow at the ankle.  Socks and shoes." },
      colour("Colour her, and you have drawn a whole anime girl.", ["#3f5a78", "#2b3f58", "#6f8fb0", "#ffe6d6", "#f6d7a8", "#51609a", "#7a4a3a", "#5b9bd5", "#ffffff"])] }]],
];
export const LESSONS = CHAPTERS.flatMap(([chapter, all]) => all.map((l) => ({ ...l, chapter })));

/** the lines a step asks for: [{name, pts, width, filled}] */
export function wanted(lesson, step, picture) {
  const s = lesson.steps[step];
  if (!s || s.colour) return [];
  return [...(s.guides?.() || []), ...(s.parts || []).flatMap((n) => picture.lines(n).map((l) => ({ ...l, name: called(n.replace(/^(happy|surprised|cross|sad) /, "")) })))];
}

// For the blank page: guides to begin on, and something to draw.
export const BASES = [["none", "No Guides", () => []], ["front", "A Head from the Front", () => portrait(headGuides(at(300, 280, 150)))], ["turned", "A Head Turned a Little", () => portrait(turnedGuides(at(290, 280, 150)))],
  ["figure", "A Whole Figure", () => mannequin().lines().map((l) => guide("", l.pts))], ["chibi", "A Chibi", () => { const p = at(300, 212, 122); return [...portrait(headGuides(p)), guide("", p("-40 150 | -88 296 | 88 296 | 40 150"))]; }]];
const WISHES = [["twin tails", "a short bob", "a long braid over one shoulder", "messy short hair", "a high ponytail", "very long straight hair", "two buns", "curly hair to her shoulders"],
  ["laughing", "half asleep", "proud of herself", "trying not to laugh", "very surprised", "daydreaming", "determined", "shy", "cross about something silly"],
  ["a raincoat", "a jumper that is too big for her", "a hood with rabbit ears", "a witch's hat", "a winter coat and scarf", "a kimono with a pattern of fans", "dungarees", "a baker's apron", "a space suit"],
  ["holding an umbrella", "with a cat on her head", "eating a rice ball", "reading a huge book", "blowing soap bubbles", "with headphones on", "carrying a pile of parcels", "watering a plant", "waving at somebody"]];
const any = (list) => list[Math.floor(Math.random() * list.length)];
export const idea = () => `Draw a girl with ${any(WISHES[0])}, ${any(WISHES[1])}, in ${any(WISHES[2])}, ${any(WISHES[3])}.`;
