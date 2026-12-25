// Written by tools/port_blobber.py from the Python Blobber's songbell_rules.py: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $class, $d, $del, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $mul, $n, $or, $put, $set, $setattr, $slice, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let random, rules, font, songbell_doll, Character, ITEMS, MONSTERS, roll, Menu, TextInput, INK, INK_DIM, INK_HI, INK_TITLE, TX, TY, TW, TH, CombatMode, a_, cap, called, w, STEPS, WORST, step, dname, roll_die, DIFFICULTY, hardness, Result, test, TRAIT_OF, KIND_TALENT, VIRTUES, TALENTS, talent_name, MARKS, _mark, _tid, _emblem, QUIRKS, quirk_name, wearing, carrying, quirk_effect, give_token, Dice, tags_here, warded, hush_steps, pony_dice, mark_used, best_pony, pool, pay, and_list, roll_with_friends, show, new_character, start_hp, stamina, no_points, save, level_up, armour, APPROACH, Encounter, tags_here_or, obstacle, search, talents_menu, rested, wipe, talk_gate, roster_tokens, roster_quirk, sheet, create, make_pony, grow, freshen, SAVE_DIR, old_saves, bring, begin, HOOKS;
  random = $req("random");
  $M.random = random;
  rules = $req("rules");
  font = $req("font");
  $M.rules = rules;
  $M.font = font;
  songbell_doll = $req("songbell_doll");
  $M.songbell_doll = songbell_doll;
  Character = $req("rules").Character;
  ITEMS = $req("rules").ITEMS;
  MONSTERS = $req("rules").MONSTERS;
  roll = $req("rules").roll;
  $M.Character = Character;
  $M.ITEMS = ITEMS;
  $M.MONSTERS = MONSTERS;
  $M.roll = roll;
  Menu = $req("game").Menu;
  TextInput = $req("game").TextInput;
  INK = $req("game").INK;
  INK_DIM = $req("game").INK_DIM;
  INK_HI = $req("game").INK_HI;
  INK_TITLE = $req("game").INK_TITLE;
  TX = $req("game").TX;
  TY = $req("game").TY;
  TW = $req("game").TW;
  TH = $req("game").TH;
  $M.Menu = Menu;
  $M.TextInput = TextInput;
  $M.INK = INK;
  $M.INK_DIM = INK_DIM;
  $M.INK_HI = INK_HI;
  $M.INK_TITLE = INK_TITLE;
  $M.TX = TX;
  $M.TY = TY;
  $M.TW = TW;
  $M.TH = TH;
  CombatMode = $req("combat").CombatMode;
  a_ = $req("combat").a_;
  cap = $req("combat").cap;
  $M.CombatMode = CombatMode;
  $M.a_ = a_;
  $M.cap = cap;
  called = (m) => {
    return ($T(m.get("unique")) ? $get(m, "name") : a_($n.lower($get(m, "name"))));
  };
  $M.called = called;
  w = $req("words").w;
  $M.w = w;
  STEPS = [4, 6, 8, 10, 12, 20];
  $M.STEPS = STEPS;
  WORST = 3;
  $M.WORST = WORST;
  step = (die, n = 1) => {
    let j, i;
    if ((die === WORST)) {
      i = -1;
    } else {
      i = $b.max((($1) => {
        const $r = [];
        let i, s;
        for (const $2 of $1) {
          const $3 = $u($2);
          i = $3[0];
          s = $3[1];
          if (!($le(s, $max2(4, die)))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(STEPS)));
    }
    j = $add(i, n);
    if ((j < 0)) {
      return WORST;
    }
    return $get(STEPS, $min2(j, ($b.len(STEPS) - 1)));
  };
  $M.step = step;
  dname = (die) => {
    return ((die === WORST) ? "d4-" : $fmt1("d%d", die));
  };
  $M.dname = dname;
  roll_die = (rng, die) => {
    if ((die === WORST)) {
      return $min2(rng.randint(1, 4), rng.randint(1, 4));
    }
    return rng.randint(1, die);
  };
  $M.roll_die = roll_die;
  DIFFICULTY = $d([2, "very easy", 3, "easy", 4, "quite easy", 5, "quite hard", 6, "hard", 7, "very hard", 8, "extremely hard", 9, "unbelievably hard", 10, "indescribably hard", 11, "almost impossible", 12, "you gotta be kidding!"]);
  $M.DIFFICULTY = DIFFICULTY;
  hardness = (d) => {
    if ((d == null)) {
      return "-";
    }
    return DIFFICULTY.get($max2(2, d), "has anypony done this?");
  };
  $M.hardness = hardness;
  Result = $class("Result", null, {
    __init__: $f(function (dice, rolls, best, diff, exploded = false, how = "") {
      const self = this;
      { const $4 = dice, $5 = rolls, $6 = best, $7 = diff;
        self.dice = $4;
        self.rolls = $5;
        self.best = $6;
        self.diff = $7;
      }
      self.exploded = exploded;
      self.how = how;
      self.ok = ($ge(best, diff) && (best > 1));
      self.badluck = (best <= 1);
      self.amazing = $and(self.ok, () => $ge(best, $mul(2, diff)));
      return null;
    }, ["dice", "rolls", "best", "diff", "exploded", "how"]),
    text: $f(function () {
      const self = this;
      let parts, out;
      if ((self.how === "pass")) {
        return "Friendship carries it through!";
      }
      parts = $n.join(", ", (($8) => {
        const $r = [];
        let d, r;
        for (const $9 of $8) {
          const $10 = $u($9);
          d = $10[0];
          r = $10[1];
          $r.push($fmt("%s %d", [dname(d), r]));
        }
        return $r;
      })($b.zip(self.dice, self.rolls)));
      if ($T(self.exploded)) {
        parts = ("the Exploding Hoof: " + parts);
      }
      out = $fmt("Rolls %s. Needs %d (%s): ", [parts, $attr(self, "diff"), hardness($attr(self, "diff"))]);
      if ($T(self.amazing)) {
        return (out + "an amazing success!");
      }
      if ($T(self.ok)) {
        return (out + "success!");
      }
      if ($T(self.badluck)) {
        return (out + "bad luck!");
      }
      return (out + "not enough.");
    }, []),
  });
  Result.$made.$class = Result;
  Result.$called = "Result";
  $M.Result = Result;
  test = (rng, dice, diff) => {
    let top, rolls, die, seq, r;
    dice = $or($b.list(dice), () => [4]);
    top = $b.max(dice, ((d) => ((d === WORST) ? 4 : d)), null);
    if ($gt(diff, ((top === WORST) ? 4 : top))) {
      die = top;
      { const $11 = [], $12 = [];
        seq = $11;
        rolls = $12;
      }
      while (true) {
        r = roll_die(rng, die);
        $n.append(seq, die);
        $n.append(rolls, r);
        if (((die === WORST) || $lt(r, die) || (die === 20))) {
          break;
        }
        die = step(die);
      }
      return $K(Result, null, [seq, rolls, $b.max(rolls), diff], {exploded: true});
    }
    rolls = (($13) => {
      const $r = [];
      let d;
      for (const $14 of $13) {
        d = $14;
        $r.push(roll_die(rng, d));
      }
      return $r;
    })(dice);
    return Result(dice, rolls, $b.max(rolls), diff);
  };
  $M.test = test;
  rules.STATS = ["st", "iq", "lk"];
  rules.STAT_NAMES.update($d(["st", "Body", "iq", "Mind", "lk", "Charm"]));
  rules.STAT_ABBR.update($d(["st", "BOD", "iq", "MND", "lk", "CHM"]));
  TRAIT_OF = $d(["body", "st", "mind", "iq", "charm", "lk", "scuffle", "st", "sneak", "st", "search", "iq"]);
  $M.TRAIT_OF = TRAIT_OF;
  $n.clear(rules.RACES);
  rules.RACES.update($d(["Earth Pony", $d(["text", "Strong and steady, and close to the land. Stout Heart: Body one step better, and once between rests a Body test gets an extra die."]), "Unicorn", $d(["text", "Clever and magical. Telekinesis lifts and moves things, lights the dark with the horn, and flings things in a scuffle."]), "Pegasus", $d(["text", "Quick and brave, with wings. Fly gets over what others must climb, and away from what others must face."])]));
  KIND_TALENT = $d(["Earth Pony", "stout", "Unicorn", "telekinesis", "Pegasus", "fly"]);
  $M.KIND_TALENT = KIND_TALENT;
  VIRTUES = $d(["Kindness", "gentle with every creature, however scary", "Honesty", "always tells the truth, even the hard parts", "Generosity", "shares whatever there is to share", "Loyalty", "never leaves a friend behind", "Laughter", "finds the funny side of anything", "Magic", "brings the other five together"]);
  $M.VIRTUES = VIRTUES;
  TALENTS = $d(["stout", $d(["name", "Stout Heart", "race", "Earth Pony", "adds", ["body", "scuffle"], "once", true, "text", "Once between rests, an extra die for a Body test or a scuffle."]), "telekinesis", $d(["name", "Telekinesis", "race", "Unicorn", "adds", [], "text", "Moves things with magic, lights the horn in the dark, and flings things in a scuffle."]), "fly", $d(["name", "Fly", "race", "Pegasus", "adds", ["sneak"], "text", "Flies over gaps and walls, and away from trouble."]), "healing", $d(["name", "Healing Touch", "adds", [], "once", true, "text", "Once between rests, gives a pony back as much stamina as the die rolls."]), "animals", $d(["name", "Speak with Animals", "adds", ["animal"], "text", "Talks with beasts, birds and creepy-crawlies: an extra die to befriend them."]), "flair:music", $d(["name", "Music", "adds", ["charm"], "text", "Creative flair: an extra die for Charm."]), "flair:baking", $d(["name", "Baking", "adds", ["charm"], "text", "Creative flair: an extra die for Charm."]), "flair:comedy", $d(["name", "Comedy", "adds", ["charm"], "text", "Creative flair: an extra die for Charm."]), "flair:fashion", $d(["name", "Fashion", "adds", ["charm"], "text", "Creative flair: an extra die for Charm."]), "knowledge:nature", $d(["name", "Nature Lore", "adds", ["mind"], "text", "Keen knowledge: an extra die for Mind."]), "knowledge:history", $d(["name", "History", "adds", ["mind"], "text", "Keen knowledge: an extra die for Mind."]), "knowledge:magic", $d(["name", "Magic Lore", "adds", ["mind"], "text", "Keen knowledge: an extra die for Mind."]), "skill:bucking", $d(["name", "Bucking", "adds", ["scuffle", "heavy"], "text", "Special skill: an extra die to scuffle and to shift heavy things."]), "skill:sneaking", $d(["name", "Sneaking", "adds", ["sneak"], "text", "Special skill: an extra die to slip away unseen."]), "skill:climbing", $d(["name", "Climbing", "adds", ["climb"], "text", "Special skill: an extra die to climb."]), "sense", $d(["name", "Pony Sense", "adds", ["search", "sneak"], "text", "A twitchy tail: an extra die to find hidden ways and to slip off before trouble starts."]), "alltrades", $d(["name", "Pony of All Trades", "race", "Earth Pony", "adds", ["body", "mind", "charm", "scuffle", "sneak"], "once", true, "text", "Once between rests, an extra die for any test."]), "clouds", $d(["name", "Cloud Wrangling", "race", "Pegasus", "adds", [], "text", "Moves clouds, fog and snow, and makes rain."]), "forcefield", $d(["name", "Forcefield", "race", "Unicorn", "adds", [], "text", "A shield of magic: the party loses less stamina in a scuffle."]), "stunray", $d(["name", "Stun Ray", "race", "Unicorn", "adds", [], "text", "A ray from the horn that wears a creature out, from any rank. A 1 backfires."]), "stare", $d(["name", "The Stare", "adds", [], "text", "A look that freezes a creature, or, amazingly, calms it for good."]), "teleport", $d(["name", "Teleport", "race", "Unicorn", "adds", [], "text", "Pops from place to place, even home."]), "locate", $d(["name", "Locate", "race", "Unicorn", "adds", [], "text", "Finds the way: maps the land about."])]);
  $M.TALENTS = TALENTS;
  talent_name = (tid) => {
    return TALENTS.get(tid, $d([])).get("name", tid);
  };
  $M.talent_name = talent_name;
  MARKS = $d(["Healer", ["healing", "a leaf cupped round a heart"], "Musician", ["flair:music", "three bright notes"], "Baker", ["flair:baking", "a cherry pie"], "Clown", ["flair:comedy", "a bouncing ball and a grin"], "Designer", ["flair:fashion", "a needle and a ribbon"], "Naturalist", ["knowledge:nature", "an acorn and a magnifying glass"], "Scholar", ["knowledge:history", "an open book and a candle"], "Spellsmith", ["knowledge:magic", "a star in a circle of runes"], "Animal Friend", ["animals", "a bird on a paw print"], "Bucker", ["skill:bucking", "a horseshoe and a burst"], "Shadow", ["skill:sneaking", "a crescent moon and a footprint"], "Climber", ["skill:climbing", "a mountain and a rope"], "Seer", ["sense", "a twitching tail and a spark"], "Handypony", ["alltrades", "a hammer, a spoon and a paintbrush"], "Steadfast", ["stout", "an oak tree in a storm"], "Weatherpony", ["clouds", "a cloud with a sunbeam"], "Flier", ["fly", "a pair of swift wings"], "Warder", ["forcefield", "a glowing shield"], "Sparker", ["stunray", "a lightning bolt"], "Starer", ["stare", "one wide, unblinking eye"], "Blinker", ["teleport", "a ring of little stars"], "Finder", ["locate", "a compass rose"], "Mover", ["telekinesis", "a floating feather"]]);
  $M.MARKS = MARKS;
  $n.clear(rules.CLASSES);
  for (const $15 of MARKS.items()) {
    const $16 = $u($15);
    _mark = $16[0];
    const $17 = $u($16[1]);
    _tid = $17[0];
    _emblem = $17[1];
    $set(rules.CLASSES, _mark, $d(["abbr", $n.upper($slice(_mark, null, 2)), "hd", 6, "atk", 1, "magic", null, "every", 0, "gear", new $S(["all"]), "talent", _tid, "emblem", _emblem, "text", $get($get(TALENTS, _tid), "text")]));
  }
  QUIRKS = $d(["dark", ["Afraid of the Dark", "Every test is one step worse in the dark."], "bugs", ["Scared of Creepy-Crawlies", "Won't lead or scuffle against bugs and spiders, and defends badly against them."], "heights", ["Afraid of Heights", "Won't try anything high up: cliffs, ledges, bridges."], "shy", ["Super-Shy", "Leading a Charm test, two steps worse."], "blunt", ["Blunt", "Won't lead a trick (no fibbing!), and proud creatures take offence: Charm a step worse with them."], "fuse", ["Short Fuse", "Scuffles a step better, but after a scuffle starts, Charm is a step worse."], "silly", ["Too Silly", "Grumpy creatures find you annoying (Charm a step worse), playful ones love you (a step better)."], "shiny", ["Oooh, Shiny!", "Near anything that sparkles, Mind and sneaking are a step worse."], "glasses", ["Needs Glasses", "Searching, and scuffling quick creatures, a step worse, unless wearing spectacles."], "allergy", ["Allergic to Flowers", "Achoo! Slipping away among flowers is harder for the whole party, unless they carry ponybalm."], "proud", ["Overconfident", "Fails hard: leading a test that goes wrong costs a stamina more."], "forgetful", ["Forgetful", "Forgets the plan: the first Mind test leading in each encounter is a step worse."]]);
  $M.QUIRKS = QUIRKS;
  quirk_name = (q) => {
    return $get(QUIRKS.get(q, [q, ""]), 0);
  };
  $M.quirk_name = quirk_name;
  wearing = (c, iid) => {
    return $in(iid, c.equip.values());
  };
  $M.wearing = wearing;
  carrying = (g, iid) => {
    return $T(g.has_item(iid));
  };
  $M.carrying = carrying;
  quirk_effect = (g, c, kind, tags, lead, state) => {
    let q, n;
    q = $getattr(c, "quirk", null);
    n = c.name;
    if (((q === "dark") && $in("dark", tags))) {
      return [-1, false, $fmt1("%s trembles in the dark.", n), true];
    }
    if (((q === "bugs") && $in("bug", tags) && (kind === "charm" || kind === "mind" || kind === "body" || kind === "scuffle" || kind === "sneak"))) {
      if ($T(lead)) {
        return [0, true, $fmt1("%s squeaks and hides behind a friend. Bugs!", n), true];
      }
      return [-1, false, $fmt1("%s squirms at the creepy-crawlies.", n), true];
    }
    if (((q === "heights") && $in("high", tags))) {
      return [0, true, $fmt1("%s won't look down, let alone go near the edge.", n), true];
    }
    if (((q === "shy") && (kind === "charm") && $T(lead))) {
      return [-2, false, $fmt1("%s goes pink and can barely whisper.", n), true];
    }
    if ((q === "blunt")) {
      if (((kind === "mind") && $T(lead) && $in("trick", tags))) {
        return [0, true, $fmt1("%s won't tell a fib, not even to them.", n), true];
      }
      if (((kind === "charm") && $in("proud", tags))) {
        return [-1, false, $fmt1("%s says exactly what they think. Oops.", n), true];
      }
    }
    if ((q === "fuse")) {
      if ((kind === "scuffle")) {
        return [1, false, "", false];
      }
      if (((kind === "charm") && $T(state.get("scuffled")))) {
        return [-1, false, $fmt1("%s is still cross from the scuffle.", n), true];
      }
    }
    if (((q === "silly") && (kind === "charm"))) {
      if ($in("grumpy", tags)) {
        return [-1, false, $fmt1("%s's jokes go down badly.", n), true];
      }
      if ($in("playful", tags)) {
        return [1, false, $fmt1("%s has them giggling.", n), false];
      }
    }
    if (((q === "shiny") && $in("shiny", tags) && (kind === "mind" || kind === "sneak"))) {
      return [-1, false, $fmt1("%s can't stop looking at the sparkles.", n), true];
    }
    if (((q === "glasses") && !($T(wearing(c, "spectacles"))))) {
      if (((kind === "search") || ((kind === "scuffle") && $in("quick", tags)))) {
        return [-1, false, $fmt1("%s squints. Everything is a blur.", n), true];
      }
    }
    if (((q === "forgetful") && (kind === "mind") && $T(lead) && !($T(state.get(("forgot:" + n)))))) {
      $set(state, ("forgot:" + n), true);
      return [-1, false, $fmt1("%s forgets the middle of the plan.", n), true];
    }
    return [0, false, "", false];
  };
  $M.quirk_effect = quirk_effect;
  give_token = (g, c, why, state = null) => {
    if ((state != null)) {
      if ($T(state.get(("token:" + c.name)))) {
        return why;
      }
      $set(state, ("token:" + c.name), true);
    }
    c.tokens = ($getattr(c, "tokens", 0) + 1);
    g.sound.play("coin");
    return $fmt("%s (%s earns a friendship token.)", [why, c.name]);
  };
  $M.give_token = give_token;
  Dice = $class("Dice", null, {
    __init__: $f(function (c, dice, labels, once, used, steps, blocked, note, token) {
      const self = this;
      { const $18 = c, $19 = dice, $20 = labels;
        self.c = $18;
        self.dice = $19;
        self.labels = $20;
      }
      { const $21 = once, $22 = used;
        self.once = $21;
        self.used = $22;
      }
      { const $23 = steps, $24 = blocked, $25 = note, $26 = token;
        self.steps = $23;
        self.blocked = $24;
        self.note = $25;
        self.token = $26;
      }
      return null;
    }, ["c", "dice", "labels", "once", "used", "steps", "blocked", "note", "token"]),
    describe: function () {
      const self = this;
      if ($T(self.blocked)) {
        return "won't";
      }
      return $n.join("+", (($27) => {
        const $r = [];
        let d;
        for (const $28 of $27) {
          d = $28;
          $r.push(dname(d));
        }
        return $r;
      })(self.dice));
    },
    best: function () {
      const self = this;
      if ($T(self.blocked)) {
        return 0;
      }
      return $b.max((($29) => {
        const $r = [];
        let d;
        for (const $30 of $29) {
          d = $30;
          $r.push(((d === WORST) ? 4 : d));
        }
        return $r;
      })(self.dice));
    },
  });
  Dice.$made.$class = Dice;
  Dice.$called = "Dice";
  $M.Dice = Dice;
  tags_here = (g) => {
    let L, out, sq;
    L = g.level;
    out = new $S(L.spec.get("tags", []));
    sq = L.sq(g.st.x, g.st.y);
    if (($T(sq.get("dark")) || (!$T(L.outdoor) && (g.st.light_turns <= 0) && (L.theme.get("ambient", 1.25) < 2.0)))) {
      out.add("dark");
    }
    out = $bits("|=", out, new $S(sq.get("tags", [])));
    return out;
  };
  $M.tags_here = tags_here;
  warded = (g) => {
    return (($31) => {
      let c, iid;
      for (const $32 of $31) {
        c = $32;
        for (const $33 of $add($b.list(c.pack), $b.list(c.equip.values()))) {
          iid = $33;
          if (!$T(iid)) continue;
          if ((ITEMS.get(iid, $d([])).get("ward") === "hush")) return true;
        }
      }
      return false;
    })(g.party);
  };
  $M.warded = warded;
  hush_steps = (g, tags) => {
    let n;
    n = ($in("deephush", tags) ? 2 : ($in("hush", tags) ? 1 : 0));
    if ((n && $T(warded(g)))) {
      n = (n - 1);
    }
    return n;
  };
  $M.hush_steps = hush_steps;
  pony_dice = $f((g, c, kind, tags = [], lead = true, state = null, upgrade = 0) => {
    let talents, spent, dice, labels, once, used, tid, die, it, st, steps, blocked, note, token, hush, t, adds, helps, up, grey;
    tags = $bits("|", new $S(tags), tags_here(g));
    talents = $getattr(c, "talents", $d([]));
    spent = $getattr(c, "spent", []);
    { const $34 = [], $35 = [], $36 = [], $37 = [];
      dice = $34;
      labels = $35;
      once = $36;
      used = $37;
    }
    if ($in(kind, TALENTS)) {
      $n.append(dice, $or(talents.get(kind, 0), () => 4));
      $n.append(labels, talent_name(kind));
      $n.append(used, kind);
    } else {
      $n.append(dice, $getattr(c, $get(TRAIT_OF, kind)));
      $n.append(labels, $get(rules.STAT_NAMES, $get(TRAIT_OF, kind)));
    }
    for (const $38 of talents.items()) {
      const $39 = $u($38);
      tid = $39[0];
      die = $39[1];
      if (($eq(tid, kind) || !$T(die))) {
        continue;
      }
      t = TALENTS.get(tid, $d([]));
      adds = new $S(t.get("adds", []));
      helps = ($in(kind, adds) || $and($bits("&", adds, tags), () => (kind === "body" || kind === "charm" || kind === "mind" || kind === "scuffle" || kind === "sneak")));
      if ((tid === "animals")) {
        helps = ((kind === "charm") && $in("animal", tags));
      }
      if ((tid === "skill:bucking")) {
        helps = ((kind === "scuffle") || ((kind === "body") && $in("heavy", tags)));
      }
      if ((tid === "skill:climbing")) {
        helps = ($in("climb", tags) && (kind === "body" || kind === "fly"));
      }
      if (!$T(helps)) {
        continue;
      }
      if ($T(t.get("once"))) {
        if ($in(tid, spent)) {
          continue;
        }
        $n.append(once, tid);
      }
      die = $get(talents, tid);
      for (const $40 of c.equip.values()) {
        it = $40;
        if (($T(it) && $eq(ITEMS.get(it, $d([])).get("upgrade"), tid))) {
          die = step(die);
        }
      }
      $n.append(dice, die);
      $n.append(labels, $get(t, "name"));
      $n.append(used, tid);
    }
    for (const $41 of c.equip.values()) {
      it = $41;
      up = ($T(it) ? ITEMS.get(it, $d([])).get("upgrade") : null);
      if (($T(up) && $in(up, TALENTS) && $eq(up, kind))) {
        $set(dice, 0, step($get(dice, 0)));
      }
    }
    st = ((state != null) ? state : $d([]));
    {
      const $42 = quirk_effect(g, c, kind, tags, lead, st);
      const $43 = $u($42);
      steps = $43[0];
      blocked = $43[1];
      note = $43[2];
      token = $43[3];
    }
    hush = hush_steps(g, tags);
    if ($T(hush)) {
      steps = $sub(steps, hush);
      grey = $fmt("The Hush dulls %s%s.", [c.name, ((hush > 1) ? " badly" : "")]);
      note = $add(grey, ($T(note) ? (" " + note) : ""));
    }
    steps = $iadd(steps, upgrade);
    if ($T(steps)) {
      dice = (($44) => {
        const $r = [];
        let d;
        for (const $45 of $44) {
          d = $45;
          $r.push(step(d, steps));
        }
        return $r;
      })(dice);
    }
    return Dice(c, dice, labels, once, used, steps, blocked, note, token);
  }, ["g", "c", "kind", "tags", "lead", "state", "upgrade"]);
  $M.pony_dice = pony_dice;
  mark_used = (c, dice, kind) => {
    let used, trait, tl, tid;
    used = $getattr(c, "used", null);
    if (!((used instanceof $D))) {
      {
        const $46 = $d([]);
        used = $46;
        c.used = $46;
      }
    }
    trait = TRAIT_OF.get(kind);
    if ($T(trait)) {
      $set(used, trait, (used.get(trait, 0) + 1));
    }
    tl = used.setdefault("talents", []);
    for (const $47 of dice.used) {
      tid = $47;
      if (!$in(tid, tl)) {
        $n.append(tl, tid);
      }
    }
    for (const $48 of dice.once) {
      tid = $48;
      c.spent = $add($getattr(c, "spent", []), [tid]);
    }
    return null;
  };
  $M.mark_used = mark_used;
  best_pony = $f((g, kind, tags = [], state = null, who = null) => {
    let best, i, c, d, score;
    best = null;
    { let $49n = 0; for (const $49 of g.party) {
      i = $49n++;
      c = $49;
      if ((!($T($attr(c, "able"))) || ($T(who) && !($T(who(c)))))) {
        continue;
      }
      d = pony_dice(g, c, kind, tags, true, $dict(($T(state) ? state : $d([]))));
      score = [($T(d.blocked) ? 0 : 1), (d.best() + (0.5 * $b.len(d.dice))), -i];
      if (((best == null) || $gt(score, $get(best, 0)))) {
        best = [score, i, d];
      }
    } }
    return ($T(best) ? [$get(best, 1), $get(best, 2)] : [null, null]);
  }, ["g", "kind", "tags", "state", "who"]);
  $M.best_pony = best_pony;
  pool = (g) => {
    return $b.sum((($50) => {
      const $r = [];
      let c;
      for (const $51 of $50) {
        c = $51;
        $r.push($getattr(c, "tokens", 0));
      }
      return $r;
    })(g.party));
  };
  $M.pool = pool;
  pay = (g, n, first) => {
    let who, order, c;
    who = [];
    order = $add([first], $b.sorted((($52) => {
      const $r = [];
      let c;
      for (const $53 of $52) {
        c = $53;
        if (!((c !== first))) continue;
        $r.push(c);
      }
      return $r;
    })(g.party), ((c) => -$getattr(c, "tokens", 0)), null));
    while ((n > 0)) {
      for (const $54 of order) {
        c = $54;
        if (($T(n) && ($getattr(c, "tokens", 0) > 0))) {
          c.tokens = (c.tokens - 1);
          n = (n - 1);
          if (!$in(c.name, who)) {
            $n.append(who, c.name);
          }
        }
      }
      if (!((($55) => {
        let c;
        for (const $56 of $55) {
          c = $56;
          if ($T($getattr(c, "tokens", 0))) return true;
        }
        return false;
      })(order))) {
        break;
      }
    }
    return who;
  };
  $M.pay = pay;
  and_list = (names) => {
    if (($b.len(names) <= 1)) {
      return $n.join("", names);
    }
    return $add(($n.join(", ", $slice(names, null, -1)) + " and "), $get(names, -1));
  };
  $M.and_list = and_list;
  roll_with_friends = (g, c, dice, diff, done, title, text = "", view = null, place = null) => {
    let r;
    r = test(g.rng, dice.dice, diff);
    show(g, c, dice, diff, r, done, title, text, view, place);
    return null;
  };
  $M.roll_with_friends = roll_with_friends;
  show = (g, c, dice, diff, r, done, title, text, view, place) => {
    let lines, have, pick;
    r.line = $fmt("%s: %s", [c.name, r.text()]);
    r.intro = text;
    lines = $add(($T(text) ? [text] : []), [$attr(r, "line")]);
    if ($T(r.ok)) {
      done(r);
      return null;
    }
    have = pool(g);
    $n.append(lines, $fmt("The party has %d friendship token%s.", [have, ((have === 1) ? "" : "s")]));
    pick = (v) => {
      let names, msg, nr;
      if ((v === 0)) {
        done(r);
        return null;
      }
      names = pay(g, v, c);
      g.sound.play("magic");
      g.flash("#ffb0e0", 0.25);
      msg = $fmt("%s share%s their friendship.", [and_list(names), (($b.len(names) > 1) ? "" : "s")]);
      g.say(msg);
      if ((v === 1)) {
        nr = test(g.rng, dice.dice, diff);
      } else if ((v === 2)) {
        nr = test(g.rng, [20], diff);
      } else {
        nr = $K(Result, null, [[20], [diff], $max2(2, diff), diff], {how: "pass"});
        nr.amazing = false;
      }
      show(g, c, dice, diff, nr, done, title, msg, view, place);
      return null;
    };
    $K(g.ask, g, [title, [["Roll again\t1 token", 1, (have >= 1)], ["Roll a d20 instead\t2 tokens", 2, (have >= 2)], ["Pass anyway\t3 tokens", 3, (have >= 3)], ["Accept it", 0]], pick, $n.join("\n", lines)], {on_cancel: (() => done(r)), view: view, place: place});
    return null;
  };
  $M.show = show;
  new_character = (c, rng) => {
    let mark, kt;
    { const $58 = 6, $59 = 4, $60 = 6;
      c.st = $58;
      c.iq = $59;
      c.lk = $60;
    }
    {
      const $61 = 0;
      c.dx = $61;
      c.cn = $61;
    }
    c.talents = $d([]);
    mark = rules.CLASSES.get(c.cls, $d([])).get("talent");
    if ($T(mark)) {
      $set(c.talents, mark, 6);
    }
    kt = KIND_TALENT.get(c.race);
    if ($T(kt)) {
      $set(c.talents, kt, ($in(kt, c.talents) ? step($get(c.talents, kt)) : 6));
    }
    if ((c.race === "Earth Pony")) {
      c.st = step(c.st);
    }
    c.quirk = $or($shell.vars(c).get("quirk"), () => rng.choice($b.sorted(QUIRKS, null, null)));
    c.virtue = $or($shell.vars(c).get("virtue"), () => rng.choice($b.sorted(VIRTUES, null, null)));
    c.tokens = 2;
    { const $62 = $d([]), $63 = [];
      c.used = $62;
      c.spent = $63;
    }
    c.emblem = rules.CLASSES.get(c.cls, $d([])).get("emblem", "");
    return null;
  };
  $M.new_character = new_character;
  start_hp = (c, rng) => {
    return stamina(c);
  };
  $M.start_hp = start_hp;
  stamina = (c) => {
    return $add(((c.st === WORST) ? 4 : c.st), ((c.iq === WORST) ? 4 : c.iq));
  };
  $M.stamina = stamina;
  no_points = (c, level) => {
    return 0;
  };
  $M.no_points = no_points;
  save = $f((c, kind, rng) => {
    let die;
    die = ((kind === "paralyze") ? c.iq : c.st);
    return (roll_die(rng, die) >= 4);
  }, ["c", "kind", "rng"]);
  $M.save = save;
  level_up = (c, rng) => {
    let notes, used, traits, rank, order, t, talents, practised, tid, mark, idle, old, others, new$;
    notes = [];
    used = $or($getattr(c, "used", $d([])), () => $d([]));
    traits = ["st", "iq", "lk"];
    rank = (t) => {
      return $n.index(STEPS, $max2(4, $getattr(c, t)));
    };
    order = $b.sorted(traits, ((t) => [-(used.get(t, 0)), rank(t)]), null);
    for (const $64 of order) {
      t = $64;
      others = $b.sorted((($65) => {
        const $r = [];
        let o;
        for (const $66 of $65) {
          o = $66;
          if (!(!$eq(o, t))) continue;
          $r.push(rank(o));
        }
        return $r;
      })(traits), null, null);
      if ((($getattr(c, t) < 20) && ((rank(t) + 1) <= ($get(others, -1) + 2)))) {
        old = $getattr(c, t);
        $setattr(c, t, step(old));
        $n.append(notes, $fmt("%s %s to %s", [$get(rules.STAT_NAMES, t), dname(old), dname($getattr(c, t))]));
        break;
      }
    }
    talents = c.talents;
    practised = (($67) => {
      const $r = [];
      let t;
      for (const $68 of $67) {
        t = $68;
        if (!$in(t, talents)) continue;
        $r.push(t);
      }
      return $r;
    })(used.get("talents", []));
    for (const $69 of practised) {
      tid = $69;
      if (($get(talents, tid) < 20)) {
        $set(talents, tid, step($get(talents, tid)));
        $n.append(notes, $fmt("%s to %s", [talent_name(tid), dname($get(talents, tid))]));
      }
    }
    mark = rules.CLASSES.get(c.cls, $d([])).get("talent");
    idle = (($70) => {
      const $r = [];
      let t;
      for (const $71 of $70) {
        t = $71;
        if (!((!$in(t, practised) && ($get(talents, t) < 20)))) continue;
        $r.push(t);
      }
      return $r;
    })(talents);
    if ($in(mark, idle)) {
      $n.remove(idle, mark);
      $n.insert(idle, 0, mark);
    }
    if (($T(idle) && (rng.random() < 0.6))) {
      tid = $get(idle, 0);
      $set(talents, tid, step($get(talents, tid)));
      $n.append(notes, $fmt("practises %s: %s", [talent_name(tid), dname($get(talents, tid))]));
    } else {
      new$ = (($72) => {
        const $r = [];
        let t, d;
        for (const $73 of $72) {
          const $74 = $u($73);
          t = $74[0];
          d = $74[1];
          if (!((!$in(t, talents) && $eq(d.get("race", c.race), c.race)))) continue;
          $r.push(t);
        }
        return $r;
      })(TALENTS.items());
      if ($T(new$)) {
        tid = rng.choice($b.sorted(new$, null, null));
        $set(talents, tid, 4);
        $n.append(notes, $fmt1("learns %s (d4)", talent_name(tid)));
      }
    }
    old = c.maxhp;
    c.maxhp = $max2(c.maxhp, stamina(c));
    c.hp = c.maxhp;
    if ($gt(c.maxhp, old)) {
      $n.append(notes, $fmt1("stamina %d", c.maxhp));
    }
    c.tokens = ($getattr(c, "tokens", 0) + 2);
    $n.append(notes, "2 friendship tokens");
    c.used = $d([]);
    return notes;
  };
  $M.level_up = level_up;
  rules.HOOKS.update($d(["new_character", new_character, "start_hp", start_hp, "level_up", level_up, "sp", no_points, "save", save]));
  $set(rules.SLOT_OF, "tool", "weapon");
  rules.BASE_AC = 0;
  armour = (c) => {
    return $b.sum((($75) => {
      const $r = [];
      let i;
      for (const $76 of $75) {
        i = $76;
        if (!$T(i)) continue;
        $r.push(ITEMS.get(i, $d([])).get("guard", 0));
      }
      return $r;
    })(c.equip.values()));
  };
  $M.armour = armour;
  APPROACH = $d(["charm", ["Make friends", "friend", "Charm"], "mind", ["Outwit them", "trick", "Mind"], "sneak", ["Slip away", "escape", "Body"]]);
  $M.APPROACH = APPROACH;
  Encounter = $class("Encounter", CombatMode, {
    place: "An encounter",
    __init__: $f(function (g, groups, on_win = null, can_run = true, fled_back = false) {
      const self = this;
      let grp;
      $super(Encounter, "__init__").call(self, g, groups, on_win, can_run, fled_back);
      self.g = g;
      for (const $77 of self.groups) {
        grp = $77;
        grp.label = (($grp) => ((grp = $grp) => self.label(grp)))(grp);
      }
      self.state = $d([]);
      self.cross = 0;
      self.peace = null;
      self.calmed = [];
      self.helped = [];
      return null;
    }, ["g", "groups", "on_win", "can_run", "fled_back"]),
    draw: function (g, s) {
      const self = this;
      let y, lines, text, n, show, i, line;
      self.draw_view(g, s);
      y = TY;
      $K(s.text, s, [(TX + Math.floor(TW / 2)), y, self.place, INK_TITLE], {align: "center"});
      y = (y + (font.LINE + 4));
      lines = [];
      for (const $79 of self.shown) {
        text = $79;
        $n.extend(lines, font.wrap(text, TW));
      }
      n = (Math.floor($sub($add(TY, TH), y) / font.LINE) - 1);
      show = $slice(lines, -n);
      { let $80n = 0; for (const $80 of show) {
        i = $80n++;
        line = $80;
        s.text(TX, y, line, ((i >= ($b.len(show) - 6)) ? INK : INK_DIM));
        y = $iadd(y, font.LINE);
      } }
      if ($in($attr(self, "phase"), ["won", "lost", "fled", "next"])) {
        $K(s.text, s, [(TX + Math.floor(TW / 2)), ($add(TY, TH) - 10), "(press a key)", INK_DIM], {align: "center"});
      }
      return null;
    },
    names: function () {
      const self = this;
      let out, grp, m, n;
      out = [];
      for (const $82 of self.groups) {
        grp = $82;
        { const $83 = grp.m, $84 = $b.len(grp.foes);
          m = $83;
          n = $84;
        }
        if ($T(m.get("unique"))) {
          $n.append(out, $get(m, "name"));
        } else if ((n === 1)) {
          $n.append(out, a_($n.lower($get(m, "name"))));
        } else {
          $n.append(out, $fmt("%d %s", [n, $n.lower($get(m, "plural"))]));
        }
      }
      return and_list(out);
    },
    label: function (grp) {
      const self = this;
      let m, n, name;
      { const $85 = grp.m, $86 = $b.len(grp.alive);
        m = $85;
        n = $86;
      }
      name = ($T(m.get("unique")) ? $get(m, "name") : ((n === 1) ? a_($n.lower($get(m, "name"))) : $fmt("%d %s", [n, $n.lower($get(m, "plural"))])));
      return $add($add($n.upper($get(name, 0)), $slice(name, 1)), ((grp.dist > 10) ? ", further off" : ""));
    },
    groups_text: function () {
      const self = this;
      let out, gi, grp, m, n, name;
      out = [];
      for (const $87 of self.live_groups()) {
        const $88 = $u($87);
        gi = $88[0];
        grp = $88[1];
        { const $89 = grp.m, $90 = $b.len(grp.alive);
          m = $89;
          n = $90;
        }
        name = ($T(m.get("unique")) ? $get(m, "name") : ((n === 1) ? a_($n.lower($get(m, "name"))) : $fmt("%d %s", [n, $n.lower($get(m, "plural"))])));
        $n.append(out, $add($add($n.upper($get(name, 0)), $slice(name, 1)), ((grp.dist > 10) ? ", further off" : "")));
      }
      return $n.join("\n", out);
    },
    lead: function () {
      const self = this;
      let live;
      live = self.live_groups();
      return ($T(live) ? $get($get(live, 0), 1).m : $get(self.groups, 0).m);
    },
    tags: function () {
      const self = this;
      let out, gi, grp;
      out = new $S();
      for (const $91 of self.live_groups()) {
        const $92 = $u($91);
        gi = $92[0];
        grp = $92[1];
        out = $bits("|=", out, new $S(grp.m.get("tags", [])));
      }
      return out;
    },
    begin: function (g) {
      const self = this;
      let names, meet;
      names = self.names();
      g.say($fmt1("You meet %s.", names), INK_HI);
      meet = self.lead().get("meet");
      if ($T(meet)) {
        $n.append(self.shown, meet);
      }
      self.round_menu(g);
      return null;
    },
    diff: function (kind) {
      const self = this;
      let key, vals, gi, grp, d;
      key = $get($get(APPROACH, kind), 1);
      vals = [];
      for (const $93 of self.live_groups()) {
        const $94 = $u($93);
        gi = $94[0];
        grp = $94[1];
        d = grp.m.get(key);
        if ((d == null)) {
          return null;
        }
        $n.append(vals, (d + Math.floor(($b.len(grp.alive) - 1) / 2)));
      }
      if (!$T(vals)) {
        return null;
      }
      d = $add($b.max(vals), ((kind !== "sneak") ? self.cross : 0));
      if (((kind === "sneak") && $in("flowers", tags_here_or(self)) && (($95) => {
        let c;
        for (const $96 of $95) {
          c = $96;
          if ((($getattr(c, "quirk", "") === "allergy") && $T($attr(c, "able")))) return true;
        }
        return false;
      })(self.g.party) && !($T(carrying(self.g, "ponybalm"))))) {
        d = (d + 2);
      }
      return d;
    },
    gifts: function (g) {
      const self = this;
      let likes, gi, grp, out, i, c, j, iid;
      likes = new $S();
      for (const $97 of self.live_groups()) {
        const $98 = $u($97);
        gi = $98[0];
        grp = $98[1];
        likes = $bits("|=", likes, new $S(grp.m.get("likes", [])));
      }
      out = [];
      { let $99n = 0; for (const $99 of g.party) {
        i = $99n++;
        c = $99;
        { let $100n = 0; for (const $100 of c.pack) {
          j = $100n++;
          iid = $100;
          if (($in(iid, likes) && (($101) => {
            let o;
            for (const $102 of $101) {
              o = $102;
              if (!(!$eq(iid, $get(o, 2)))) return false;
            }
            return true;
          })(out))) {
            $n.append(out, [i, j, iid]);
          }
        } }
      } }
      return out;
    },
    round_menu: function (g) {
      const self = this;
      let opts, kind, m, text, mood, label, d, ok;
      self.g = g;
      self.phase = "menu";
      self.orders = $d([]);
      opts = [];
      for (const $103 of ["charm", "mind", "sneak"]) {
        kind = $103;
        label = $get($get(APPROACH, kind), 0);
        d = self.diff(kind);
        ok = ((d != null) && ((kind !== "sneak") || self.can_run));
        $n.append(opts, [$fmt("%s\t%s", [label, ($T(ok) ? hardness(d) : "-")]), kind, ok]);
      }
      if ($T(self.gifts(g))) {
        $n.append(opts, ["Offer a gift", "gift"]);
      }
      $n.append(opts, ["Scuffle!", "scuffle"]);
      m = self.lead();
      text = self.groups_text();
      mood = m.get("mood");
      if ($T(mood)) {
        text = $iadd(text, ("\n" + mood));
      }
      if ($T(self.cross)) {
        text = $iadd(text, "\nThey are cross with you now.");
      }
      g.push($K(Menu, null, ["What will you do?", opts, ((v) => self.chose(g, v))], {text: text, view: $attr(self, "draw_view"), place: self.place}));
      return null;
    },
    chose: function (g, v) {
      const self = this;
      if ((v === "scuffle")) {
        if (!($T(self.state.get("scuffled")))) {
          $set(self.state, "scuffled", true);
          self.cross = Math.min(2, (self.cross + 1));
          $n.append(self.shown, "It comes to a scuffle!");
        }
        self.order(g, 0);
      } else if ((v === "gift")) {
        self.choose_gift(g);
      } else {
        self.choose_leader(g, v);
      }
      return null;
    },
    choose_leader: function (g, kind) {
      const self = this;
      let tags, best, _, opts, i, c, sel, label, key, trait, d;
      tags = $bits("|", self.tags(), ((kind === "mind") ? new $S(["trick"]) : new $S()));
      {
        const $104 = best_pony(g, kind, tags, self.state);
        const $105 = $u($104);
        best = $105[0];
        _ = $105[1];
      }
      opts = [];
      { let $106n = 0; for (const $106 of g.party) {
        i = $106n++;
        c = $106;
        if ($T($attr(c, "able"))) {
          d = pony_dice(g, c, kind, tags, true, $dict(self.state));
          $n.append(opts, [$fmt("%s\t%s", [c.name, d.describe()]), i]);
        }
      } }
      sel = ($in(best, (($107) => {
        const $r = [];
        let o;
        for (const $108 of $107) {
          o = $108;
          $r.push($get(o, 1));
        }
        return $r;
      })(opts)) ? $n.index((($109) => {
        const $r = [];
        let o;
        for (const $110 of $109) {
          o = $110;
          $r.push($get(o, 1));
        }
        return $r;
      })(opts), best) : 0);
      {
        const $111 = $get(APPROACH, kind);
        const $112 = $u($111);
        label = $112[0];
        key = $112[1];
        trait = $112[2];
      }
      g.push($K(Menu, null, ["Who leads?", opts, ((i) => self.attempt(g, kind, i, tags))], {text: $fmt("%s: a %s test, %s.", [label, trait, hardness(self.diff(kind))]), on_cancel: (() => self.round_menu(g)), view: $attr(self, "draw_view"), place: self.place, sel: sel}));
      return null;
    },
    attempt: function (g, kind, i, tags) {
      const self = this;
      let c, dice, intro, d, heart, label, text;
      c = $get(g.party, i);
      dice = pony_dice(g, c, kind, tags, true, self.state);
      if ($T(dice.blocked)) {
        text = dice.note;
        if ($T(dice.token)) {
          text = give_token(g, c, dice.note, self.state);
        }
        g.say(text);
        $K(g.tell, g, [text, (() => self.choose_leader(g, kind))], {view: $attr(self, "draw_view"), place: self.place});
        return null;
      }
      intro = "";
      if ($T(dice.note)) {
        intro = ($T(dice.token) ? give_token(g, c, dice.note, self.state) : dice.note);
      }
      d = self.diff(kind);
      heart = self.lead().get("heart");
      if (($T(heart) && $eq($getattr(c, "virtue", ""), heart) && (kind === "charm"))) {
        d = (d - 1);
        intro = $add(($T(intro) ? (intro + "\n") : ""), $fmt("%s's %s wins them over a little.", [c.name, $n.lower(heart)]));
      }
      mark_used(c, dice, kind);
      label = $get($get(APPROACH, kind), 0);
      roll_with_friends(g, c, dice, d, ((r) => self.outcome(g, kind, c, r)), label, intro, $attr(self, "draw_view"), self.place);
      return null;
    },
    outcome: function (g, kind, c, r) {
      const self = this;
      if ($T(r.ok)) {
        self.resolve(g, kind, c, r);
      } else {
        self.failed(g, kind, c, r);
      }
      return null;
    },
    choose_gift: function (g) {
      const self = this;
      let gifts, give;
      gifts = self.gifts(g);
      give = (k) => {
        let i, j, iid, c, text;
        {
          const $114 = $get(gifts, k);
          const $115 = $u($114);
          i = $115[0];
          j = $115[1];
          iid = $115[2];
        }
        c = $get(g.party, i);
        if ($in(iid, c.pack)) {
          $n.remove(c.pack, iid);
        }
        text = $fmt("%s offers the %s.", [c.name, $get($get(ITEMS, iid), "name")]);
        if (($getattr(c, "virtue", "") === "Generosity")) {
          text = give_token(g, c, $add(text, $fmt1(" It's what %s does best.", c.name)));
        }
        g.say(text);
        $n.append(self.shown, text);
        self.resolve(g, "gift", c, null);
        return null;
      };
      g.push($K(Menu, null, ["Offer which gift?", (($116) => {
        const $r = [];
        let k, i, j, iid;
        for (const $117 of $116) {
          const $118 = $u($117);
          k = $118[0];
          const $119 = $u($118[1]);
          i = $119[0];
          j = $119[1];
          iid = $119[2];
          $r.push([$fmt("%s\t%s", [$get($get(ITEMS, iid), "name"), $get(g.party, i).name]), k]);
        }
        return $r;
      })($b.enumerate(gifts)), give], {text: "They look at your saddlebags with interest.", on_cancel: (() => self.round_menu(g)), view: $attr(self, "draw_view"), place: self.place}));
      return null;
    },
    resolve: function (g, kind, c, r) {
      const self = this;
      let m, names, text;
      m = self.lead();
      names = self.names();
      if ((r != null)) {
        $n.extend(self.shown, $add(($T(r.intro) ? [r.intro] : []), [$attr(r, "line")]));
      }
      if ((kind === "sneak")) {
        $n.append(self.shown, m.get("escaped", "You slip away before they can stop you."));
        self.help_up(g);
        g.sound.play("step");
        self.phase = "fled";
        return null;
      }
      if ((kind === "mind")) {
        text = m.get("tricked", $fmt1("The %s are fooled, and wander off scratching their heads.", $get(m, "plural")));
      } else {
        text = m.get("befriend", $fmt1("The %s decide you are friends after all.", $get(m, "plural")));
      }
      $n.append(self.shown, text);
      self.peace = kind;
      if (($T(r) && $T(r.amazing))) {
        $n.append(self.shown, give_token(g, c, "An amazing success!"));
      }
      $K(self.finish, self, [g], {peaceful: true, amazing: ($T(($T(r) ? r.amazing : r)) || (kind === "gift"))});
      g.say($fmt("%s: peace with %s.", [c.name, names]));
      return null;
    },
    failed: function (g, kind, c, r) {
      const self = this;
      let m, i, lines, temper, line, dmg, react;
      m = self.lead();
      i = $n.index(g.party, c);
      lines = [];
      $n.append(self.shown, $attr(r, "line"));
      if ($T(r.badluck)) {
        self.cross = Math.min(2, (self.cross + 1));
        $n.append(lines, m.get("badluck", "Bad luck! It all goes horribly wrong."));
      }
      temper = m.get("temper", "cross");
      if ((temper === "shy")) {
        $n.append(lines, m.get("shy", $fmt1("The %s back away, unsure.", $get(m, "plural"))));
      } else {
        dmg = (roll(m.get("grump", "1d4"), g.rng) + ($T(r.badluck) ? 1 : 0));
        dmg = Math.max(1, ((dmg - armour(c)) - self.ward));
        if (($getattr(c, "quirk", "") === "proud")) {
          dmg = (dmg + 1);
          $n.append(lines, give_token(g, c, $fmt1("%s overreaches.", c.name), self.state));
        }
        react = m.get("react", $fmt1("The %s are not pleased with %%s.", $n.lower($get(m, "plural"))));
        $n.append(lines, $add(($in("%s", react) ? $mod(react, c.name) : react), $fmt(" %s loses %d stamina.", [c.name, dmg])));
        c.hp = (c.hp - dmg);
        g.hurt_flash(i);
        g.sound.play("hurt");
        if ((c.hp <= 0)) {
          c.hp = 0;
          c.status = "dead";
          $n.append(lines, $fmt1("%s is worn out, and faints!", c.name));
        }
      }
      for (const $121 of lines) {
        line = $121;
        g.say(line);
      }
      $n.extend(self.shown, lines);
      if (!((($122) => {
        let p;
        for (const $123 of $122) {
          p = $123;
          if ($T($attr(p, "able"))) return true;
        }
        return false;
      })(g.party))) {
        $n.append(self.shown, "Everypony is worn out...");
        self.phase = "lost";
        return null;
      }
      $K(g.tell, g, [$n.join("\n", lines), (() => self.round_menu(g))], {view: $attr(self, "draw_view"), place: self.place});
      return null;
    },
    help_up: function (g) {
      const self = this;
      let fainted, helpers, c, h;
      fainted = (($125) => {
        const $r = [];
        let c;
        for (const $126 of $125) {
          c = $126;
          if (!((c.status === "dead"))) continue;
          $r.push(c);
        }
        return $r;
      })(g.party);
      helpers = (($127) => {
        const $r = [];
        let c;
        for (const $128 of $127) {
          c = $128;
          if (!($T($attr(c, "able")))) continue;
          $r.push(c);
        }
        return $r;
      })(g.party);
      for (const $129 of fainted) {
        c = $129;
        if ($T(helpers)) {
          c.status = "ok";
          c.hp = $max2(1, c.hp);
          h = g.rng.choice(helpers);
          $n.append(self.shown, $fmt("%s helps %s back up.", [h.name, c.name]));
        }
      }
      return null;
    },
    finish: $f(function (g, peaceful, amazing = false) {
      const self = this;
      let xp, gi, grp, alive, share, before, c, f, gift, full, who;
      g.roster_override = null;
      xp = 0;
      { let $130n = 0; for (const $130 of self.groups) {
        gi = $130n++;
        grp = $130;
        for (const $131 of grp.foes) {
          f = $131;
          full = ($T(peaceful) ? (f.hp > 0) : peaceful);
          xp = (xp + ($T(full) ? $get(grp.m, "xp") : Math.floor($get(grp.m, "xp") / 2)));
        }
      } }
      xp = (xp + $b.sum((($132) => {
        const $r = [];
        let k;
        for (const $133 of $132) {
          k = $133;
          $r.push(Math.floor($get($get(MONSTERS, k), "xp") / 2));
        }
        return $r;
      })(self.calmed)));
      alive = (($134) => {
        const $r = [];
        let c;
        for (const $135 of $134) {
          c = $135;
          if (!$T(c.alive)) continue;
          $r.push(c);
        }
        return $r;
      })(g.party);
      share = Math.floor(xp / Math.max(1, $b.len(alive)));
      before = (($136) => {
        const $r = new $D();
        let c;
        for (const $137 of $136) {
          c = $137;
          $r.set($b.id(c), c.can_level());
        }
        return $r;
      })(alive);
      for (const $138 of alive) {
        c = $138;
        c.xp = (c.xp + share);
      }
      self.help_up(g);
      alive = (($139) => {
        const $r = [];
        let c;
        for (const $140 of $139) {
          c = $140;
          if (!$T(c.alive)) continue;
          $r.push(c);
        }
        return $r;
      })(g.party);
      if ($T(peaceful)) {
        gift = self.lead().get("gift");
        if (($T(gift) && ($T(amazing) || (g.rng.random() < 0.35)))) {
          who = g.give_party(gift);
          if ($T(who)) {
            $n.append(self.shown, $add(self.lead().get("gift_msg", $fmt1("They give you %s.", a_($get($get(ITEMS, gift), "name")))), $fmt1(" %s takes it.", who.name)));
          }
        }
      }
      if (($T(peaceful) && $in(self.peace, ["charm", "gift"]))) {
        for (const $141 of self.groups) {
          grp = $141;
          if ($T(grp.m.get("unique"))) {
            g.set_flag(("peace:" + grp.kind));
          }
        }
      }
      $n.append(self.shown, $fmt1("Each of you gains %d experience.", share));
      for (const $142 of alive) {
        c = $142;
        if (($T(c.can_level()) && !($T(before.get($b.id(c)))))) {
          $n.append(self.shown, w("can_train", c.name));
        }
      }
      g.say($fmt1("%d experience each.", share));
      g.sound.play("coin");
      self.phase = "won";
      return null;
    }, ["g", "peaceful", "amazing"]),
    reach: function (g, c, i) {
      const self = this;
      let front;
      front = ((i < 3) || $in("fly", $getattr(c, "talents", $d([]))));
      return (($143) => {
        const $r = [];
        let gi, grp;
        for (const $144 of $143) {
          const $145 = $u($144);
          gi = $145[0];
          grp = $145[1];
          if (!(((grp.dist <= 10) && $T(front)))) continue;
          $r.push([gi, grp]);
        }
        return $r;
      })(self.live_groups());
    },
    order: function (g, i) {
      const self = this;
      let c, t, reach, live, spent, opts, usable, back, then, pick;
      i = self.next_able(g, i);
      if ((i == null)) {
        self.start_play(g, self.simulate(g), null);
        return null;
      }
      c = $get(g.party, i);
      t = $getattr(c, "talents", $d([]));
      reach = self.reach(g, c, i);
      live = self.live_groups();
      spent = $getattr(c, "spent", []);
      opts = [["Scuffle", "scuffle", $T(reach)]];
      if ($T(t.get("stunray"))) {
        $n.append(opts, [$fmt1("Stun Ray\t%s", dname($get(t, "stunray"))), "stun", $T(live)]);
      }
      if ($T(t.get("telekinesis"))) {
        $n.append(opts, [$fmt1("Fling things\t%s", dname($get(t, "telekinesis"))), "fling", $T(live)]);
      }
      if ($T(t.get("stare"))) {
        $n.append(opts, [$fmt1("The Stare\t%s", dname($get(t, "stare"))), "stare", $T(live)]);
      }
      if ($T(t.get("forcefield"))) {
        $n.append(opts, [$fmt1("Forcefield\t%s", dname($get(t, "forcefield"))), "field"]);
      }
      if ($T(t.get("healing"))) {
        $n.append(opts, [$fmt1("Healing Touch\t%s", dname($get(t, "healing"))), "heal", !$in("healing", spent)]);
      }
      $n.append(opts, ["Make peace\tCharm", "peace"]);
      usable = (($146) => {
        const $r = [];
        let j, iid;
        for (const $147 of $146) {
          const $148 = $u($147);
          j = $148[0];
          iid = $148[1];
          if (!((ITEMS.get(iid, $d([])).get("use") === "heal"))) continue;
          $r.push(j);
        }
        return $r;
      })($b.enumerate(c.pack));
      if ($T(usable)) {
        $n.append(opts, ["Have a snack", "use"]);
      }
      $n.append(opts, ["Brace", "brace"]);
      back = () => {
        let j;
        j = self.next_able(g, (i - 1), -1);
        if ((j == null)) {
          self.round_menu(g);
        } else {
          $n.pop(self.orders, j, null);
          self.order(g, j);
        }
        return null;
      };
      then = (order) => {
        $set(self.orders, i, order);
        self.order(g, (i + 1));
        return null;
      };
      pick = (v) => {
        let groups;
        groups = ((v === "scuffle") ? reach : live);
        if ((v === "scuffle" || v === "stun" || v === "fling" || v === "stare")) {
          if (($b.len(groups) === 1)) {
            then([v, $get($get(groups, 0), 0)]);
          } else {
            self.choose_group(g, i, groups, ((gi) => then([v, gi])));
          }
        } else if ((v === "heal")) {
          self.choose_ally(g, i, ((j) => then(["heal", j])));
        } else if ((v === "use")) {
          g.push($K(Menu, null, [$fmt1("%s eats", c.name), (($149) => {
            const $r = [];
            let j;
            for (const $150 of $149) {
              j = $150;
              $r.push([$get($get(ITEMS, $get(c.pack, j)), "name"), $get(c.pack, j)]);
            }
            return $r;
          })(usable), ((iid) => then(["use", iid]))], {on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
        } else {
          then([v]);
        }
        return null;
      };
      g.push($K(Menu, null, [$fmt1("%s's turn", c.name), opts, pick], {text: self.groups_text(), on_cancel: back, view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    simulate: $f(function (g, party_acts = true) {
      const self = this;
      let rng, beats, tags, gi, grp, i, c, f, _;
      rng = g.rng;
      beats = [];
      self.pre_round = (($151) => {
        const $r = new $D();
        let i, c;
        for (const $152 of $151) {
          const $153 = $u($152);
          i = $153[0];
          c = $153[1];
          $r.set(i, [c.hp, c.status, c.sp]);
        }
        return $r;
      })($b.enumerate(g.party));
      self.engaged = new $S();
      self.braced = (($154) => {
        const $r = new $S();
        let i, o;
        for (const $155 of $154) {
          const $156 = $u($155);
          i = $156[0];
          o = $156[1];
          if (!(($get(o, 0) === "brace"))) continue;
          $r.add(i);
        }
        return $r;
      })(self.orders.items());
      tags = self.tags();
      if ($T(party_acts)) {
        { let $157n = 0; for (const $157 of g.party) {
          i = $157n++;
          c = $157;
          if (($T($attr(c, "able")) && $in(i, self.orders))) {
            self.pony_act(g, i, $get(self.orders, i), tags, beats);
          }
          if (($T(self.peace) || !((($158) => {
            let grp;
            for (const $159 of $158) {
              grp = $159;
              if ($T(grp.alive)) return true;
            }
            return false;
          })(self.groups)))) {
            return beats;
          }
        } }
      }
      { let $160n = 0; for (const $160 of self.groups) {
        gi = $160n++;
        grp = $160;
        for (const $161 of grp.alive) {
          f = $161;
          for (let $162 = 0, $162e = grp.m.get("acts", 1); $162 < $162e; $162 += 1) {
            _ = $162;
            if (((f.hp > 0) && (($163) => {
              let c;
              for (const $164 of $163) {
                c = $164;
                if ($T($attr(c, "able"))) return true;
              }
              return false;
            })(g.party))) {
              self.foe_act(g, gi, f, beats, tags);
            }
          }
        }
      } }
      for (const $165 of self.groups) {
        grp = $165;
        for (const $166 of grp.alive) {
          f = $166;
          if ($T(f.asleep)) {
            f.asleep = (f.asleep - 1);
          }
        }
        if (($T(grp.alive) && (grp.dist > 10) && !($T(grp.m.get("range"))))) {
          grp.dist = (grp.dist - 10);
        }
      }
      return beats;
    }, ["g", "party_acts"]),
    target: $f(function (g, gi) {
      const self = this;
      let grp, f, live;
      grp = ((gi != null) ? $get(self.groups, gi) : null);
      if (((grp == null) || !$T(grp.alive))) {
        live = self.live_groups();
        if (!$T(live)) {
          return [null, null, null];
        }
        {
          const $167 = $get(live, 0);
          const $168 = $u($167);
          gi = $168[0];
          grp = $168[1];
        }
      }
      f = g.rng.choice(grp.alive);
      return [gi, grp, f];
    }, ["g", "gi"]),
    scuffle_dice: function (g, c, tags, braced = false) {
      const self = this;
      let d;
      d = $K(pony_dice, null, [g, c, "scuffle", tags, false, self.state], {upgrade: ($T(braced) ? 2 : 0)});
      return d;
    },
    pony_act: function (g, i, o, tags, beats) {
      const self = this;
      let c, rng, kind, d, gi, grp, f, pr, fr, text, tid, m, what, name, verb, colour, loss, r, j, t, n, iid, tags_p, diff;
      c = $get(g.party, i);
      rng = g.rng;
      kind = $get(o, 0);
      if ((kind === "brace")) {
        $n.append(beats, [$fmt1("%s braces, ready for anything.", c.name), null]);
      } else if ((kind === "scuffle")) {
        d = self.scuffle_dice(g, c, tags);
        if ((($getattr(c, "quirk", "") === "bugs") && $in("bug", tags))) {
          text = give_token(g, c, $fmt1("%s squeaks and hides from the creepy-crawlies.", c.name), self.state);
          $n.append(beats, [text, ["snap", i, c.hp, c.status, c.sp]]);
          return null;
        }
        mark_used(c, d, "scuffle");
        {
          const $169 = self.target(g, $get(o, 1));
          const $170 = $u($169);
          gi = $170[0];
          grp = $170[1];
          f = $170[2];
        }
        if ((f == null)) {
          return null;
        }
        self.engaged.add($b.id(f));
        pr = $attr(test(rng, d.dice, 1), "best");
        fr = roll_die(rng, grp.m.get("body", 6));
        self.challenge(g, i, gi, grp, f, pr, fr, beats, true);
      } else if ((kind === "stun" || kind === "fling" || kind === "stare")) {
        tid = $get($d(["stun", "stunray", "fling", "telekinesis", "stare", "stare"]), kind);
        d = pony_dice(g, c, tid, tags, false, self.state);
        mark_used(c, d, null);
        {
          const $171 = self.target(g, $get(o, 1));
          const $172 = $u($171);
          gi = $172[0];
          grp = $172[1];
          f = $172[2];
        }
        if ((f == null)) {
          return null;
        }
        pr = $attr(test(rng, d.dice, 1), "best");
        m = grp.m;
        what = ((kind === "stare") ? m.get("mind", 6) : m.get("body", 6));
        fr = roll_die(rng, what);
        name = called(m);
        if ((kind === "stare")) {
          if ($gt(pr, fr)) {
            if (($ge(pr, $mul(2, fr)) && !($T(m.get("unique"))))) {
              f.hp = 0;
              $n.append(self.calmed, grp.kind);
              $n.append(beats, [$fmt("%s stares at %s (%d to %d). It calms right down, and wanders off quite happily.", [c.name, name, pr, fr]), ["spell", "#c0a0ff"]]);
              if (!$T(grp.alive)) {
                $n.append(beats, ["", ["gone", gi]]);
              }
            } else {
              f.asleep = 2;
              $n.append(beats, [$fmt("%s stares at %s (%d to %d), and it freezes.", [c.name, name, pr, fr]), ["spell", "#c0a0ff"]]);
            }
          } else {
            $n.append(beats, [$fmt("%s stares at %s (%d to %d), but it stares right back.", [c.name, name, pr, fr]), ["miss"]]);
          }
          return null;
        }
        verb = ((kind === "stun") ? "zaps" : "flings pinecones at");
        colour = ((kind === "stun") ? "#ffe060" : "#c0a0ff");
        if (((kind === "stun") && (pr === 1))) {
          loss = Math.max(1, (fr - 1));
          self.hurt(g, i, loss, beats, $fmt("%s's Stun Ray backfires! %s loses %d stamina.", [c.name, c.name, loss]));
        } else if ($gt(pr, fr)) {
          loss = $sub(pr, fr);
          f.hp = $sub(f.hp, loss);
          f.asleep = 0;
          $n.append(beats, [$fmt("%s %s %s (%d to %d): it loses %d stamina.", [c.name, verb, name, pr, fr, loss]), ["spell", colour]]);
          $n.append(beats, ["", ["foe", gi]]);
          if ((f.hp <= 0)) {
            self.kill(grp, gi, f, beats);
          }
        } else {
          $n.append(beats, [$fmt("%s %s %s (%d to %d), and misses.", [c.name, verb, name, pr, fr]), ["miss"]]);
        }
      } else if ((kind === "field")) {
        d = pony_dice(g, c, "forcefield", tags, false, self.state);
        mark_used(c, d, null);
        r = test(rng, d.dice, 5);
        if ($T(r.ok)) {
          self.ward = $max2(self.ward, ($T(r.amazing) ? 2 : 1));
          $n.append(beats, [$fmt("%s raises a shimmering forcefield round the party (%d).", [c.name, $attr(r, "best")]), ["spell", "#90b0ff"]]);
        } else {
          $n.append(beats, [$fmt("%s's forcefield flickers and fails (%d).", [c.name, $attr(r, "best")]), ["miss"]]);
        }
      } else if ((kind === "heal")) {
        if ($in("healing", $getattr(c, "spent", []))) {
          $n.append(beats, [$fmt1("%s has no healing left until a rest.", c.name), null]);
          return null;
        }
        d = pony_dice(g, c, "healing", tags, false, self.state);
        mark_used(c, d, null);
        c.spent = $add($getattr(c, "spent", []), ["healing"]);
        j = $get(o, 1);
        t = $get(g.party, j);
        n = $attr(test(rng, d.dice, 1), "best");
        if ((t.status === "dead")) {
          t.status = "ok";
        }
        t.hp = $min2(t.maxhp, $add(t.hp, n));
        $n.append(beats, [$fmt("%s lays a gentle hoof on %s: %d stamina back.", [c.name, t.name, n]), ["spell", "#70ff90", "heal"]]);
        $n.append(beats, ["", ["snap", j, t.hp, t.status, t.sp]]);
      } else if ((kind === "use")) {
        iid = $get(o, 1);
        if (!$in(iid, c.pack)) {
          $n.append(beats, [$fmt1("%s can't find it.", c.name), null]);
          return null;
        }
        $n.remove(c.pack, iid);
        n = roll($get(ITEMS, iid).get("amount", "1d4"), rng);
        c.hp = $min2(c.maxhp, $add(c.hp, n));
        $n.append(beats, [$fmt("%s munches %s: %d stamina back.", [c.name, a_($n.lower($get($get(ITEMS, iid), "name"))), n]), ["snap", i, c.hp, c.status, c.sp]]);
      } else if ((kind === "peace")) {
        tags_p = tags;
        d = pony_dice(g, c, "charm", tags_p, true, self.state);
        if ($T(d.blocked)) {
          $n.append(beats, [give_token(g, c, d.note, self.state), null]);
          return null;
        }
        if ($T(d.note)) {
          $n.append(beats, [($T(d.token) ? give_token(g, c, d.note, self.state) : d.note), null]);
        }
        mark_used(c, d, "charm");
        diff = self.diff("charm");
        if ((diff == null)) {
          $n.append(beats, [$fmt1("%s calls for peace, but they won't listen.", c.name), ["miss"]]);
          return null;
        }
        diff = (diff + 1);
        r = test(rng, d.dice, diff);
        if ($T(r.ok)) {
          self.peace = "charm";
          self.peacemaker = c;
          $n.append(beats, [$fmt("%s calls for everypony to stop (%s), and they do.", [c.name, $attr(r, "best")]), ["spell", "#ffb0e0", "magic"]]);
        } else {
          $n.append(beats, [$fmt("%s calls for peace (%d, needs %d), but nopony listens.", [c.name, $attr(r, "best"), diff]), ["miss"]]);
        }
      }
      return null;
    },
    challenge: function (g, i, gi, grp, f, pr, fr, beats, attacking) {
      const self = this;
      let c, name, loss;
      c = $get(g.party, i);
      name = called(grp.m);
      if ($gt(pr, fr)) {
        if (($T(attacking) || !$in(i, self.braced))) {
          f.hp = $sub(f.hp, pr);
          f.asleep = 0;
          $n.append(beats, [$fmt("%s and %s scuffle, %d to %d: %s loses %d.", [c.name, name, pr, fr, name, pr]), ["foe", gi]]);
          if ((f.hp <= 0)) {
            self.kill(grp, gi, f, beats);
          }
        } else {
          $n.append(beats, [$fmt("%s holds off %s, %d to %d.", [c.name, name, pr, fr]), ["miss"]]);
        }
      } else if ($gt(fr, pr)) {
        loss = $max2(1, $sub($sub(fr, armour(c)), self.ward));
        self.hurt(g, i, loss, beats, $fmt("%s and %s scuffle, %d to %d: %s loses %d.", [cap(name), c.name, fr, pr, c.name, loss]));
      } else {
        $n.append(beats, [$fmt("%s and %s circle each other, evenly matched.", [c.name, name]), ["miss"]]);
      }
      return null;
    },
    foe_act: function (g, gi, f, beats, tags) {
      const self = this;
      let grp, m, able, front, targets, i, c, d, pr, fr, loss;
      grp = $get(self.groups, gi);
      m = grp.m;
      if (((f.hp <= 0) || $T(f.asleep) || $in($b.id(f), self.engaged))) {
        return null;
      }
      if (((grp.dist > 10) && !($T(m.get("range"))))) {
        return null;
      }
      able = (($173) => {
        const $r = [];
        let i, c;
        for (const $174 of $173) {
          const $175 = $u($174);
          i = $175[0];
          c = $175[1];
          if (!($T($attr(c, "able")))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(g.party));
      front = (($176) => {
        const $r = [];
        let i;
        for (const $177 of $176) {
          i = $177;
          if (!((i < 3))) continue;
          $r.push(i);
        }
        return $r;
      })(able);
      targets = (($T(m.get("range")) && (grp.dist > 10)) ? able : ($T(front) ? front : able));
      if (!$T(targets)) {
        return null;
      }
      i = g.rng.choice(targets);
      c = $get(g.party, i);
      d = self.scuffle_dice(g, c, tags, $in(i, self.braced));
      pr = $attr(test(g.rng, d.dice, 1), "best");
      fr = roll_die(g.rng, m.get("body", 6));
      if (($T(m.get("range")) && (grp.dist > 10))) {
        if ($gt(fr, pr)) {
          loss = Math.max(1, ((Math.floor(fr / 2) - armour(c)) - self.ward));
          self.hurt(g, i, loss, beats, $fmt("%s %s %s, %d to %d: %s loses %d.", [cap(called(m)), m.get("shoots", "pelts"), c.name, fr, pr, c.name, loss]));
        } else {
          $n.append(beats, [$fmt("%s %s %s, and misses.", [cap(called(m)), m.get("shoots", "pelts"), c.name]), ["miss"]]);
        }
        return null;
      }
      self.challenge(g, i, gi, grp, f, pr, fr, beats, false);
      return null;
    },
    kill: function (grp, gi, f, beats) {
      const self = this;
      $n.append(self.kills, grp.kind);
      $n.append(beats, [grp.m.get("flee", $fmt1("%s has had enough, and runs off!", cap(called(grp.m)))), null]);
      if (!$T(grp.alive)) {
        $n.append(beats, ["", ["gone", gi]]);
      }
      return null;
    },
    hurt: function (g, i, dmg, beats, text) {
      const self = this;
      let c;
      c = $get(g.party, i);
      c.hp = $sub(c.hp, dmg);
      if ((c.hp <= 0)) {
        c.hp = 0;
        c.status = "dead";
        $n.append(beats, [text, ["hurt", i, 0, "dead", c.sp]]);
        $n.append(beats, [$fmt1("%s is worn out, and faints!", c.name), ["sound", "die"]]);
        return true;
      }
      $n.append(beats, [text, ["hurt", i, c.hp, c.status, c.sp]]);
      return false;
    },
    end_round: function (g) {
      const self = this;
      let m;
      g.roster_override = null;
      if ($T(self.peace)) {
        m = self.lead();
        $n.append(self.shown, m.get("befriend", $fmt1("The %s decide you are friends after all.", $get(m, "plural"))));
        $K(self.finish, self, [g], {peaceful: true});
        return null;
      }
      if (!((($179) => {
        let grp;
        for (const $180 of $179) {
          grp = $180;
          if ($T(grp.alive)) return true;
        }
        return false;
      })(self.groups))) {
        self.win(g);
        return null;
      }
      if (!((($181) => {
        let c;
        for (const $182 of $181) {
          c = $182;
          if ($T($attr(c, "able"))) return true;
        }
        return false;
      })(g.party))) {
        $n.append(self.shown, "Everypony is worn out...");
        self.phase = "lost";
        g.sound.play("die");
        return null;
      }
      self.phase = "next";
      $n.append(self.shown, "");
      return null;
    },
    win: function (g) {
      const self = this;
      $n.append(self.shown, $get(self.groups, 0).m.get("beaten", "The last of them runs off."));
      $K(self.finish, self, [g], {peaceful: false});
      return null;
    },
    key: function (g, k) {
      const self = this;
      if ((($attr(self, "phase") === "menu") && (g.mode === self))) {
        self.round_menu(g);
        return null;
      }
      $super(Encounter, "key").call(self, g, k);
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      self.key(g, "enter");
      return null;
    },
  });
  Encounter.$made.$class = Encounter;
  Encounter.$called = "Encounter";
  $M.Encounter = Encounter;
  tags_here_or = (enc) => {
    return $bits("|", tags_here(enc.g), enc.tags());
  };
  $M.tags_here_or = tags_here_or;
  obstacle = (g, x, y, sq, d) => {
    let ob, flag, state, tags, who_can, way_diff, show_menu, chose, attempt;
    ob = sq.get("obstacle");
    if (!$T(ob)) {
      return false;
    }
    flag = g.sqkey(x, y, ":open");
    if ($T(g.flag(flag))) {
      g.pass_through(x, y, d);
      return true;
    }
    state = $d([]);
    tags = new $S(ob.get("tags", []));
    who_can = (how) => {
      return (($184) => {
        const $r = [];
        let c;
        for (const $185 of $184) {
          c = $185;
          if (!(($T($attr(c, "able")) && ($in(how, TRAIT_OF) || $T($getattr(c, "talents", $d([])).get(how)))))) continue;
          $r.push(c);
        }
        return $r;
      })(g.party);
    };
    way_diff = (way) => {
      let diff;
      diff = $get(way, "diff");
      if ($T(way.get("help"))) {
        diff = (diff - Math.min(3, ($b.len(who_can($get(way, "how"))) - 1)));
      }
      return $max2(2, diff);
    };
    show_menu = () => {
      let opts, k, way, how, ok, note;
      opts = [];
      { let $186n = 0; for (const $186 of $get(ob, "ways")) {
        k = $186n++;
        way = $186;
        how = $get(way, "how");
        ok = ($T(who_can(how)) && (!($T(way.get("needs"))) || carrying(g, $get(way, "needs"))));
        note = ($T(ok) ? hardness(way_diff(way)) : (($T(way.get("needs")) && $T(who_can(how))) ? ("needs " + $n.lower($get($get(ITEMS, $get(way, "needs")), "name"))) : "nopony can"));
        $n.append(opts, [$fmt("%s\t%s", [$get(way, "label"), note]), k, ok]);
      } }
      $n.append(opts, ["Leave it for now", -1]);
      $K(g.ask, g, [ob.get("title", "In the way"), opts, chose, $get(ob, "text")], {on_cancel: (() => null)});
      return null;
    };
    chose = (k) => {
      let way, how, wtags, kind, best, _, opts, i, c, ids, dd;
      if ((k < 0)) {
        return null;
      }
      way = $get($get(ob, "ways"), k);
      how = $get(way, "how");
      wtags = $bits("|", tags, new $S(way.get("tags", [])));
      kind = ($in(how, TRAIT_OF) ? how : how);
      {
        const $188 = $K(best_pony, null, [g, kind, wtags, state], {who: ((c) => $in(c, who_can(how)))});
        const $189 = $u($188);
        best = $189[0];
        _ = $189[1];
      }
      opts = [];
      { let $190n = 0; for (const $190 of g.party) {
        i = $190n++;
        c = $190;
        if ($in(c, who_can(how))) {
          dd = pony_dice(g, c, kind, wtags, true, $dict(state));
          $n.append(opts, [$fmt("%s\t%s", [c.name, dd.describe()]), i]);
        }
      } }
      ids = (($191) => {
        const $r = [];
        let o;
        for (const $192 of $191) {
          o = $192;
          $r.push($get(o, 1));
        }
        return $r;
      })(opts);
      $K(g.ask, g, ["Who tries?", opts, ((i) => attempt(k, i)), $fmt("%s: %s.", [$get(way, "label"), hardness(way_diff(way))])], {on_cancel: show_menu, sel: ($in(best, ids) ? $n.index(ids, best) : 0)});
      return null;
    };
    attempt = (k, i) => {
      let way, how, c, wtags, dice, intro, done, text;
      way = $get($get(ob, "ways"), k);
      how = $get(way, "how");
      c = $get(g.party, i);
      wtags = $bits("|", tags, new $S(way.get("tags", [])));
      dice = pony_dice(g, c, how, wtags, true, state);
      if ($T(dice.blocked)) {
        text = ($T(dice.token) ? give_token(g, c, dice.note, state) : dice.note);
        g.say(text);
        g.tell(text, show_menu);
        return null;
      }
      intro = "";
      if ($T(dice.note)) {
        intro = ($T(dice.token) ? give_token(g, c, dice.note, state) : dice.note);
      }
      mark_used(c, dice, ($in(how, TRAIT_OF) ? how : null));
      done = (r) => {
        let text, hurt, n;
        if ($T(r.ok)) {
          g.set_flag(flag);
          if ($T(ob.get("flag"))) {
            g.set_flag($get(ob, "flag"));
          }
          g.sound.play((!$in(how, TRAIT_OF) ? "magic" : "door"));
          text = $add(($attr(r, "line") + "\n\n"), $or(way.get("win"), () => ob.get("done", "The way is open.")));
          if ($T(r.amazing)) {
            text = $iadd(text, ("\n\n" + give_token(g, c, "An amazing success!")));
          }
          g.say(text);
          g.tell(text, (() => g.pass_through(x, y, d)));
        } else {
          text = way.get("fail", "It doesn't work.");
          hurt = way.get("hurt");
          if ($T(hurt)) {
            n = Math.max(1, (roll(hurt, g.rng) + ($T(r.badluck) ? 1 : 0)));
            c.hp = Math.max(0, (c.hp - n));
            g.hurt_flash($n.index(g.party, c));
            g.sound.play("hurt");
            text = $iadd(text, $fmt(" %s loses %d stamina.", [c.name, n]));
            if ((c.hp <= 0)) {
              c.hp = 0;
              c.status = "dead";
              text = $iadd(text, $fmt1(" %s faints!", c.name));
            }
          } else if ($T(r.badluck)) {
            text = $iadd(text, " Bad luck, too.");
          }
          g.say(text);
          if ($T(g.check_wipe())) {
            return null;
          }
          g.tell(text);
        }
        return null;
      };
      roll_with_friends(g, c, dice, way_diff(way), done, $get(way, "label"), intro);
      return null;
    };
    show_menu();
    return true;
  };
  $M.obstacle = obstacle;
  search = (g) => {
    let L, secrets, rel, i, dice, c, found, x, y, sq;
    L = g.level;
    secrets = [];
    for (const $194 of [0, 1, 3]) {
      rel = $194;
      {
        const $195 = g.ahead(1, rel);
        const $196 = $u($195);
        x = $196[0];
        y = $196[1];
      }
      sq = L.sq(x, y);
      if (($T(sq.get("secret")) && !($T(g.flag(g.sqkey(x, y, ":found")))))) {
        $n.append(secrets, [x, y, sq]);
      }
    }
    {
      const $197 = best_pony(g, "search");
      const $198 = $u($197);
      i = $198[0];
      dice = $198[1];
    }
    if ((i == null)) {
      return null;
    }
    c = $get(g.party, i);
    dice = pony_dice(g, c, "search", [], true, $d([]));
    if ($T(dice.note)) {
      g.say(dice.note);
    }
    found = false;
    for (const $199 of secrets) {
      const $200 = $u($199);
      x = $200[0];
      y = $200[1];
      sq = $200[2];
      mark_used(c, dice, "search");
      if ($T(test(g.rng, dice.dice, sq.get("find", 4)).ok)) {
        g.set_flag(g.sqkey(x, y, ":found"));
        found = true;
      }
    }
    if ($T(found)) {
      g.sound.play("magic");
      g.say($fmt1("%s finds a hidden way!", c.name), INK_HI);
    } else {
      g.say($fmt1("%s searches about and finds nothing.", c.name));
    }
    return null;
  };
  $M.search = search;
  talents_menu = (g) => {
    let opts, out, i, c, pick, t, spent;
    opts = [];
    out = g.level.outdoor;
    { let $201n = 0; for (const $201 of g.party) {
      i = $201n++;
      c = $201;
      if (!($T($attr(c, "able")))) {
        continue;
      }
      t = $getattr(c, "talents", $d([]));
      spent = $getattr(c, "spent", []);
      if ($T(t.get("telekinesis"))) {
        $n.append(opts, [$fmt1("%s: horn light", c.name), [i, "light"], !$T(out)]);
      }
      if ($T(t.get("healing"))) {
        $n.append(opts, [$fmt1("%s: Healing Touch", c.name), [i, "heal"], !$in("healing", spent)]);
      }
      if ($T(t.get("locate"))) {
        $n.append(opts, [$fmt1("%s: Locate", c.name), [i, "locate"], !$in("locate", spent)]);
      }
      if ($T(t.get("teleport"))) {
        $n.append(opts, [$fmt1("%s: Teleport home", c.name), [i, "teleport"], !$in("teleport", spent)]);
      }
      if ($T(t.get("sense"))) {
        $n.append(opts, [$fmt1("%s: Pony Sense", c.name), [i, "sense"], !$in("sense", spent)]);
      }
    } }
    if (!$T(opts)) {
      g.say(w("none_cast"));
      return null;
    }
    pick = (v) => {
      let i, what, c, t, die, heal, seen, L, r, y, x, dice, done;
      {
        const $202 = v;
        const $203 = $u($202);
        i = $203[0];
        what = $203[1];
      }
      c = $get(g.party, i);
      t = c.talents;
      if ((what === "light")) {
        die = $get(t, "telekinesis");
        g.st.light_r = (2.5 + (die / 4.0));
        g.st.light_turns = (150 + $mul(15, die));
        g.sound.play("spell");
        g.flash("#fff0b0", 0.3);
        g.say($fmt1("%s's horn glows, and lights the way.", c.name));
        g.mark_seen();
      } else if ((what === "heal")) {
        heal = (j) => {
          let o, dice, n;
          o = $get(g.party, j);
          dice = pony_dice(g, c, "healing", [], true, $d([]));
          mark_used(c, dice, null);
          n = $attr(test(g.rng, dice.dice, 1), "best");
          c.spent = $add($getattr(c, "spent", []), ["healing"]);
          if ((o.status === "dead")) {
            o.status = "ok";
          }
          o.hp = $min2(o.maxhp, $add(o.hp, n));
          g.sound.play("heal");
          g.flash("#70ff90", 0.3);
          g.say($fmt("%s lays a gentle hoof on %s: %d stamina back.", [c.name, o.name, n]));
          return null;
        };
        $K(g.ask, g, ["Heal whom?", (($205) => {
          const $r = [];
          let j, o;
          for (const $206 of $205) {
            const $207 = $u($206);
            j = $207[0];
            o = $207[1];
            $r.push([o.name, j, $or(o.alive, () => (o.status === "dead"))]);
          }
          return $r;
        })($b.enumerate(g.party)), heal], {on_cancel: (() => null), roster_sel: i});
      } else if ((what === "locate")) {
        c.spent = $add(c.spent, ["locate"]);
        seen = g.st.seen.setdefault(g.st.level, new $S());
        L = g.level;
        r = (2 + Math.floor($get(t, "locate") / 2));
        for (let $208 = (g.st.y - r), $208e = ((g.st.y + r) + 1); $208 < $208e; $208 += 1) {
          y = $208;
          for (let $209 = (g.st.x - r), $209e = ((g.st.x + r) + 1); $209 < $209e; $209 += 1) {
            x = $209;
            if ((((0 <= x) && (x < L.w)) && ((0 <= y) && (y < $attr(L, "h"))))) {
              seen.add(($mul(y, L.w) + x));
            }
          }
        }
        g.sound.play("spell");
        g.flash("#c0a0ff", 0.3);
        g.say($fmt1("%s's horn hums like a compass: the land about is on your map.", c.name));
      } else if ((what === "teleport")) {
        dice = pony_dice(g, c, "teleport", [], true, $d([]));
        mark_used(c, dice, null);
        done = (r) => {
          let lid, x, y, f;
          c.spent = $add($getattr(c, "spent", []), ["teleport"]);
          if ($T(r.ok)) {
            {
              const $210 = g.d.START;
              const $211 = $u($210);
              lid = $211[0];
              x = $211[1];
              y = $211[2];
              f = $211[3];
            }
            g.say("Pop! The whole party is home.", INK_HI);
            g.flash("#ffffff", 0.4);
            g.change_level(lid, x, y, f);
          } else {
            g.say($fmt1("Pop! %s lands a few feet away, dizzy.", c.name));
          }
          return null;
        };
        roll_with_friends(g, c, dice, 7, done, "Teleport home", "Taking the whole party home is very hard.");
      } else if ((what === "sense")) {
        c.spent = $add(c.spent, ["sense"]);
        g.st.sight = (60 + $mul(10, $get(t, "sense")));
        g.sound.play("spell");
        g.say($fmt1("%s's tail twitches: hidden ways will show themselves.", c.name));
      }
      return null;
    };
    $K(g.ask, g, [w("who_casts"), opts, pick], {on_cancel: (() => null)});
    return null;
  };
  $M.talents_menu = talents_menu;
  rested = (g) => {
    let c;
    for (const $213 of g.party) {
      c = $213;
      c.spent = [];
      if ((c.status === "dead")) {
        c.status = "ok";
      }
      c.hp = c.maxhp;
    }
    return null;
  };
  $M.rested = rested;
  wipe = (g) => {
    let ExploreMode, lost, c, lid, x, y, f, text;
    ExploreMode = $req("modes").ExploreMode;
    lost = Math.floor(g.st.gold / 3);
    g.st.gold = (g.st.gold - lost);
    for (const $214 of g.party) {
      c = $214;
      if ($in(c.status, ["dead", "paralyzed", "asleep", "poisoned"])) {
        c.status = "ok";
      }
      c.hp = Math.max(1, Math.floor(c.maxhp / 2));
    }
    {
      const $215 = g.d.START;
      const $216 = $u($215);
      lid = $216[0];
      x = $216[1];
      y = $216[2];
      f = $216[3];
    }
    { const $217 = lid, $218 = x, $219 = y, $220 = f;
      g.st.level = $217;
      g.st.x = $218;
      g.st.y = $219;
      g.st.facing = $220;
    }
    g.st.prev = null;
    g.roster_override = null;
    g.replace_all(ExploreMode());
    g.mark_seen();
    text = $getattr(g.d, "DEATH", "Everypony is worn out.");
    if (lost) {
      text = $iadd(text, $fmt("\n\n(%d %s were lost along the way.)", [lost, w("money")]));
    }
    g.say("You wake up at home.", INK_HI);
    g.save();
    $K(g.tell, g, [text], {title: "Home again"});
    return null;
  };
  $M.wipe = wipe;
  talk_gate = (g, npc) => {
    if (($T(npc.get("animal")) && !((($222) => {
      let c;
      for (const $223 of $222) {
        c = $223;
        if (!($T($attr(c, "able")))) continue;
        if ($T($getattr(c, "talents", $d([])).get("animals"))) return true;
      }
      return false;
    })(g.party)))) {
      return npc.get("noises", "It chirps and chatters at you, but nopony can understand a word. Somepony who can speak with animals might.");
    }
    return null;
  };
  $M.talk_gate = talk_gate;
  roster_tokens = (c) => {
    return $fmt("%s%d", [font.HEART, $getattr(c, "tokens", 0)]);
  };
  $M.roster_tokens = roster_tokens;
  roster_quirk = (c) => {
    let name;
    name = quirk_name($getattr(c, "quirk", ""));
    while (($T(name) && (font.width(name) > 96))) {
      name = $slice(name, null, -1);
    }
    return name;
  };
  $M.roster_quirk = roster_quirk;
  sheet = (g, c) => {
    let width, stats, info, mark, sections, emblem, lines, spent, tl, tid, die, q, name, text;
    width = 148;
    stats = (($224) => {
      const $r = [];
      let k;
      for (const $225 of $224) {
        k = $225;
        $r.push([$get(rules.STAT_NAMES, k), dname($getattr(c, k))]);
      }
      return $r;
    })(["st", "iq", "lk"]);
    info = [["Stamina", $fmt("%d/%d", [c.hp, c.maxhp])], ["Friendship", $fmt("%s %d", [font.HEART, $getattr(c, "tokens", 0)])], ["Virtue", $getattr(c, "virtue", "")], ["Condition", w(c.status)]];
    mark = rules.CLASSES.get(c.cls, $d([]));
    sections = [];
    emblem = $or($getattr(c, "emblem", ""), () => mark.get("emblem", ""));
    lines = (($226) => {
      const $r = [];
      let line;
      for (const $227 of $226) {
        line = $227;
        $r.push([line, null]);
      }
      return $r;
    })(font.wrap($n.capitalize(emblem), width));
    $n.append(sections, ["Destiny Mark", lines]);
    spent = $getattr(c, "spent", []);
    tl = [];
    for (const $228 of $b.sorted(c.talents.items(), ((kv) => [!$eq($get(kv, 0), mark.get("talent")), talent_name($get(kv, 0))]), null)) {
      const $229 = $u($228);
      tid = $229[0];
      die = $229[1];
      name = talent_name(tid);
      $n.append(tl, [name, ($in(tid, spent) ? "spent" : dname(die))]);
    }
    $n.append(sections, ["Talents", tl]);
    q = $getattr(c, "quirk", null);
    if ($T(q)) {
      {
        const $230 = QUIRKS.get(q, [q, ""]);
        const $231 = $u($230);
        name = $231[0];
        text = $231[1];
      }
      $n.append(sections, ["Quirk", $add([[name, ""]], (($232) => {
        const $r = [];
        let line;
        for (const $233 of $232) {
          line = $233;
          $r.push([line, null]);
        }
        return $r;
      })(font.wrap(text, width)))]);
    }
    return $d(["stats", stats, "info", info, "sections", sections]);
  };
  $M.sheet = sheet;
  create = $f((g, back, view, place, then = null) => {
    let pony, kind, virtue, build, mark, quirk, name, done;
    then = ($T(then) ? then : back);
    pony = $d([]);
    kind = () => {
      let races;
      races = $b.list(rules.RACES);
      $K(g.ask, g, ["What kind of pony?", races, ((r) => [pony.update($d(["race", r])), virtue()]), $n.join("\n", (($235) => {
        const $r = [];
        let r;
        for (const $236 of $235) {
          r = $236;
          $r.push($fmt("%s: %s", [r, $get($get(rules.RACES, r), "text")]));
        }
        return $r;
      })(races))], {on_cancel: back, view: view, place: place});
      return null;
    };
    virtue = () => {
      let vs;
      vs = $b.list(VIRTUES);
      $K(g.ask, g, ["Which virtue?", vs, ((v) => [pony.update($d(["virtue", v])), build()]), ("Your pony's heart. Creatures who value the same virtue warm to them more easily.\n\n" + $n.join("\n", (($238) => {
        const $r = [];
        let v;
        for (const $239 of $238) {
          v = $239;
          $r.push($fmt("%s: %s.", [v, $get(VIRTUES, v)]));
        }
        return $r;
      })(vs)))], {on_cancel: kind, view: view, place: place});
      return null;
    };
    build = () => {
      let earth;
      earth = ($get(pony, "race") === "Earth Pony");
      $K(g.ask, g, ["Strong or brainy?", [[$fmt1("Strong: Body %s, Mind d4", ($T(earth) ? "d8" : "d6")), "strong"], [$fmt1("Brainy: Body %s, Mind d6", ($T(earth) ? "d6" : "d4")), "brainy"]], ((v) => [pony.update($d(["build", v])), mark()]), "Is your pony strong and brave, good at running, climbing and lifting? Or brainy, better at thinking, puzzles and keeping calm?\n\nEverypony starts with Charm d6."], {on_cancel: virtue, view: view, place: place});
      return null;
    };
    mark = () => {
      let race, opts, name, tid, emblem, r;
      race = $get(pony, "race");
      opts = [];
      for (const $241 of MARKS.items()) {
        const $242 = $u($241);
        name = $242[0];
        const $243 = $u($242[1]);
        tid = $243[0];
        emblem = $243[1];
        r = $get(TALENTS, tid).get("race");
        if (($T(r) && !$eq(r, race))) {
          continue;
        }
        $n.append(opts, [$fmt("%s\t%s", [name, talent_name(tid)]), name]);
      }
      $K(g.ask, g, ["Destiny Mark", opts, ((m) => [pony.update($d(["mark", m])), quirk()]), "Your pony's special talent, d6, pictured in the Destiny Mark. (Choosing the talent your kind already has makes it d8.)"], {on_cancel: build, view: view, place: place});
      return null;
    };
    quirk = () => {
      let qs;
      qs = $b.sorted(QUIRKS, ((q) => $get($get(QUIRKS, q), 0)), null);
      $K(g.ask, g, ["A quirk", (($246) => {
        const $r = [];
        let q;
        for (const $247 of $246) {
          q = $247;
          $r.push([$get($get(QUIRKS, q), 0), q]);
        }
        return $r;
      })(qs), ((q) => [pony.update($d(["quirk", q])), name()]), "Nopony is perfect. A quirk gets in the way now and then, and each time it really does, your pony earns a friendship token."], {on_cancel: mark, view: view, place: place});
      return null;
    };
    name = () => {
      g.push($K(TextInput, null, ["A new pony", "And what is this pony called?", ((nm) => done(nm))], {maxlen: 12, on_cancel: quirk, view: view}));
      return null;
    };
    done = (nm) => {
      let c, mk, text, pick;
      c = grow(g, make_pony(g, nm, pony));
      mk = $get(rules.CLASSES, c.cls);
      text = $fmt("%s, %s %s\n\nBody %s   Mind %s   Charm %s\nStamina %d   Friendship tokens %d\n\nDestiny Mark: %s (%s %s)\nVirtue: %s\nQuirk: %s", [c.name, ($in($get(c.race, 0), "AEIO") ? "an" : "a"), c.race, dname(c.st), dname(c.iq), dname(c.lk), c.maxhp, c.tokens, $get(mk, "emblem"), talent_name($get(mk, "talent")), dname($get(c.talents, $get(mk, "talent"))), c.virtue, quirk_name(c.quirk)]);
      if ((c.level > 1)) {
        text = $iadd(text, $fmt("\n\nLevel %d. Talents: %s.", [c.level, $n.join(", ", (($248) => {
          const $r = [];
          let t, v;
          for (const $249 of $248) {
            const $250 = $u($249);
            t = $250[0];
            v = $250[1];
            $r.push($fmt("%s %s", [talent_name(t), dname(v)]));
          }
          return $r;
        })($b.sorted(c.talents.items(), null, null)))]));
      }
      pick = (v) => {
        let where;
        if ((v === "keep")) {
          if (($b.len(g.party) < 6)) {
            $n.append(g.party, c);
            where = "joins the party";
          } else {
            $n.append(g.st.roster, c);
            where = $fmt1("waits at %s", w("guild"));
          }
          g.sound.play("level");
          g.say($fmt("%s %s.", [c.name, where]));
          then();
        } else if ((v === "again")) {
          kind();
        } else {
          back();
        }
        return null;
      };
      $K(g.ask, g, ["A new pony", [["Welcome them", "keep"], ["Start this pony again", "again"], ["Forget it", "forget"]], pick, text], {on_cancel: back, view: view, place: place});
      return null;
    };
    kind();
    return null;
  }, ["g", "back", "view", "place", "then"]);
  $M.create = create;
  make_pony = (g, name, spec) => {
    let c, earth, tid, kt, iid;
    c = Character(name, $get(spec, "race"), $get(spec, "mark"));
    earth = ($get(spec, "race") === "Earth Pony");
    if (($get(spec, "build") === "strong")) {
      { const $252 = ($T(earth) ? 8 : 6), $253 = 4;
        c.st = $252;
        c.iq = $253;
      }
    } else {
      { const $254 = ($T(earth) ? 6 : 4), $255 = 6;
        c.st = $254;
        c.iq = $255;
      }
    }
    c.lk = 6;
    {
      const $256 = 0;
      c.dx = $256;
      c.cn = $256;
    }
    tid = $get($get(MARKS, $get(spec, "mark")), 0);
    c.talents = $d([tid, 6]);
    kt = $get(KIND_TALENT, $get(spec, "race"));
    $set(c.talents, kt, ($eq(kt, tid) ? 8 : 6));
    c.virtue = $get(spec, "virtue");
    c.quirk = $get(spec, "quirk");
    c.tokens = 2;
    { const $257 = $d([]), $258 = [];
      c.used = $257;
      c.spent = $258;
    }
    c.emblem = $get($get(MARKS, $get(spec, "mark")), 1);
    {
      const $259 = stamina(c);
      c.maxhp = $259;
      c.hp = $259;
    }
    {
      const $260 = 0;
      c.maxsp = $260;
      c.sp = $260;
    }
    for (const $261 of $add(g.kits.get(c.cls, []), g.kits.get(c.race, []))) {
      iid = $261;
      if (($T(c.give(iid)) && $in($get($get(ITEMS, iid), "kind"), rules.SLOT_OF))) {
        c.equip_item(($b.len(c.pack) - 1));
      }
    }
    return c;
  };
  $M.make_pony = make_pony;
  grow = (g, c, notes = null) => {
    let want, grown;
    want = $getattr(g.d, "START_LEVEL", 1);
    grown = $lt(c.level, want);
    c.xp = $max2(c.xp, rules.xp_for(want));
    while ($lt(c.level, want)) {
      c.used = $or($getattr(c, "used", null), () => $d([]));
      c.level_up(g.rng);
    }
    c.used = $d([]);
    c.hp = c.maxhp;
    if (($T(grown) && (notes != null))) {
      $n.append(notes, $fmt("%s has grown up a lot this year (level %d).", [c.name, c.level]));
    }
    return c;
  };
  $M.grow = grow;
  freshen = (g, c) => {
    let slot, iid;
    c.spent = [];
    c.status = "ok";
    for (const $262 of $b.list(c.equip.items())) {
      const $263 = $u($262);
      slot = $263[0];
      iid = $263[1];
      if (($T(iid) && (!$in(iid, ITEMS) || ($get($get(ITEMS, iid), "kind") === "quest")))) {
        $set(c.equip, slot, null);
      }
    }
    c.pack = (($264) => {
      const $r = [];
      let iid;
      for (const $265 of $264) {
        iid = $265;
        if (!(($in(iid, ITEMS) && ($get($get(ITEMS, iid), "kind") !== "quest")))) continue;
        $r.push(iid);
      }
      return $r;
    })(c.pack);
    c.maxhp = $max2(c.maxhp, stamina(c));
    c.hp = c.maxhp;
    c.tokens = $max2(2, $getattr(c, "tokens", 0));
    return c;
  };
  $M.freshen = freshen;
  SAVE_DIR = null;
  $M.SAVE_DIR = SAVE_DIR;
  old_saves = (g) => {
    let carry;
    carry = $req("carry");
    return carry.old_saves(g, ", the bell rung", SAVE_DIR);
  };
  $M.old_saves = old_saves;
  bring = (g, d) => {
    let notes, party, roster, c, k, v;
    notes = [];
    party = (($266) => {
      const $r = [];
      let c;
      for (const $267 of $266) {
        c = $267;
        $r.push(freshen(g, Character.from_dict(c)));
      }
      return $r;
    })(d.get("party", []));
    roster = (($268) => {
      const $r = [];
      let c;
      for (const $269 of $268) {
        c = $269;
        $r.push(freshen(g, Character.from_dict(c)));
      }
      return $r;
    })(d.get("roster", []));
    party = $slice((($270) => {
      const $r = [];
      let c;
      for (const $271 of $270) {
        c = $271;
        if (!(($in(c.cls, rules.CLASSES) && $in(c.race, rules.RACES)))) continue;
        $r.push(c);
      }
      return $r;
    })(party), null, 6);
    roster = (($272) => {
      const $r = [];
      let c;
      for (const $273 of $272) {
        c = $273;
        if (!(($in(c.cls, rules.CLASSES) && $in(c.race, rules.RACES)))) continue;
        $r.push(c);
      }
      return $r;
    })(roster);
    if (!$T(party)) {
      return null;
    }
    for (const $274 of $add(party, roster)) {
      c = $274;
      grow(g, c, notes);
    }
    $put(g.party, null, null, null, party);
    g.st.roster = roster;
    g.st.gold = $max2(g.st.gold, $b.int(d.get("gold", 0)));
    for (const $275 of $b.list(g.st.flags)) {
      k = $275;
      if ($n.startswith(k, "past:")) {
        $del(g.st.flags, k);
      }
    }
    for (const $276 of d.get("flags", $d([])).items()) {
      const $277 = $u($276);
      k = $277[0];
      v = $277[1];
      if (($n.startswith(k, "peace:") || $in(k, $getattr(g.d, "REMEMBER", [])))) {
        g.set_flag(("past:" + k));
      }
    }
    if ($T(d.get("won"))) {
      g.set_flag("past:won");
    }
    $n.append(notes, "Every talent is fresh again, and everypony is rested and ready.");
    return notes;
  };
  $M.bring = bring;
  begin = (g) => {
    let d, f, pick, choose_save, brought, own, cancel, more, finished, ask_who;
    d = g.d;
    for (const $278 of $getattr(d, "PAST", [])) {
      f = $278;
      g.set_flag(f);
    }
    pick = (v) => {
      if ((v === "own")) {
        $put(g.party, null, null, null, []);
        own();
      } else if ((v === "import")) {
        choose_save();
      }
      return null;
    };
    choose_save = () => {
      let saves;
      saves = old_saves(g);
      $K(g.ask, g, ["Which ponies?", (($280) => {
        const $r = [];
        let k, label, when, _;
        for (const $281 of $280) {
          const $282 = $u($281);
          k = $282[0];
          const $283 = $u($282[1]);
          label = $283[0];
          when = $283[1];
          _ = $283[2];
          $r.push([$fmt("%s\t%s", [label, when]), k]);
        }
        return $r;
      })($b.enumerate(saves)), ((k) => brought($get($get(saves, k), 2))), $fmt1("Saved games of %s. The ponies come as they were, a year older, with their talents, quirks and friendship tokens, and whatever they carried (but not the last quest's things).", $get(d.IMPORT, 1))], {on_cancel: ask_who});
      return null;
    };
    brought = (data) => {
      let notes;
      notes = bring(g, data);
      if ((notes == null)) {
        g.tell("No ponies could be brought from that game.", ask_who);
        return null;
      }
      g.sound.play("level");
      g.save();
      g.say($fmt1("Your party: %s.", $n.join(", ", (($284) => {
        const $r = [];
        let c;
        for (const $285 of $284) {
          c = $285;
          $r.push(c.name);
        }
        return $r;
      })(g.party))));
      $K(g.tell, g, [$n.join("\n", notes)], {title: "Old friends"});
      return null;
    };
    own = () => {
      let n;
      n = $b.len(g.party);
      if ((n >= 6)) {
        finished();
        return null;
      }
      g.tell((n ? $fmt1("Pony %d of up to six.", (n + 1)) : "Make up to six ponies, one at a time, as the book says: kind, virtue, strong or brainy, Destiny Mark, quirk and name."), (() => $K(create, null, [g, cancel, null, "A new pony"], {then: more})));
      return null;
    };
    cancel = () => {
      if ($T(g.party)) {
        more();
      } else {
        own();
      }
      return null;
    };
    more = () => {
      if (($b.len(g.party) >= 6)) {
        finished();
        return null;
      }
      $K(g.ask, g, ["Another pony?", [["Make another", true], [$fmt1("Set off with %d", $b.len(g.party)), false]], ((v) => ($T(v) ? own() : finished())), $n.join(", ", (($288) => {
        const $r = [];
        let c;
        for (const $289 of $288) {
          c = $289;
          $r.push(c.name);
        }
        return $r;
      })(g.party))], {on_cancel: finished});
      return null;
    };
    finished = () => {
      g.save();
      g.say($fmt1("Your party: %s.", $n.join(", ", (($290) => {
        const $r = [];
        let c;
        for (const $291 of $290) {
          c = $291;
          $r.push(c.name);
        }
        return $r;
      })(g.party))));
      return null;
    };
    ask_who = () => {
      let opts, imp, text;
      opts = [[$getattr(d, "PARTY_LABEL", "The ponies of Thistledown"), "village"]];
      imp = $getattr(d, "IMPORT", null);
      if ($T(imp)) {
        $n.append(opts, [$fmt1("Bring your ponies from %s", $get(imp, 1)), "import", $T(old_saves(g))]);
      }
      $n.append(opts, ["Make your own ponies", "own"]);
      text = $getattr(d, "PARTY_TEXT", "Six young ponies of the village are ready to set out. Or you may make your own, as the book describes.");
      if (($T(imp) && !($T(old_saves(g))))) {
        text = $iadd(text, $fmt1("\n\n(No saved game of %s was found to bring ponies from.)", $get(imp, 1)));
      }
      $K(g.ask, g, ["Who goes?", opts, pick, text], {on_cancel: (() => null)});
      return null;
    };
    ask_who();
    return null;
  };
  $M.begin = begin;
  HOOKS = $d(["locked_door", obstacle, "search", search, "cast_menu", talents_menu, "rested", rested, "wipe", wipe, "talk_gate", talk_gate, "roster_ac", roster_tokens, "roster_pts", roster_quirk, "sheet", sheet, "figure", songbell_doll.figure, "create", create, "begin", begin]);
  $M.HOOKS = HOOKS;
}
