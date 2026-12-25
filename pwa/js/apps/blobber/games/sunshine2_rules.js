// Written by tools/port_blobber.py from the Python Blobber's sunshine2_rules.py: change that instead.
import { $K, $S, $T, $and, $b, $class, $d, $eq, $fmt1, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $n, $or, $put, $set, $setattr, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let rules, ITEMS, R, piece, simple, foe, lv, WHITE, SILVER, BLACK, RED, ORANGE, YELLOW, GOLD, TEAL, BLUE, NAVY, PURPLE, PINK, BabesCombat, START_LEVEL, _iid, _shops, _name, _text, STAGES, dry, stiffen, LACQUERED, WindowCombat, PLANS, practise, grow, freshen;
  rules = $req("rules");
  $M.rules = rules;
  ITEMS = $req("rules").ITEMS;
  $M.ITEMS = ITEMS;
  R = $req("sunshine_rules");
  $M.R = R;
  piece = $req("sunshine_rules").piece;
  simple = $req("sunshine_rules").simple;
  foe = $req("sunshine_rules").foe;
  lv = $req("sunshine_rules").lv;
  WHITE = $req("sunshine_rules").WHITE;
  SILVER = $req("sunshine_rules").SILVER;
  BLACK = $req("sunshine_rules").BLACK;
  RED = $req("sunshine_rules").RED;
  ORANGE = $req("sunshine_rules").ORANGE;
  YELLOW = $req("sunshine_rules").YELLOW;
  GOLD = $req("sunshine_rules").GOLD;
  TEAL = $req("sunshine_rules").TEAL;
  BLUE = $req("sunshine_rules").BLUE;
  NAVY = $req("sunshine_rules").NAVY;
  PURPLE = $req("sunshine_rules").PURPLE;
  PINK = $req("sunshine_rules").PINK;
  $M.piece = piece;
  $M.simple = simple;
  $M.foe = foe;
  $M.lv = lv;
  $M.WHITE = WHITE;
  $M.SILVER = SILVER;
  $M.BLACK = BLACK;
  $M.RED = RED;
  $M.ORANGE = ORANGE;
  $M.YELLOW = YELLOW;
  $M.GOLD = GOLD;
  $M.TEAL = TEAL;
  $M.BLUE = BLUE;
  $M.NAVY = NAVY;
  $M.PURPLE = PURPLE;
  $M.PINK = PINK;
  BabesCombat = $req("sunshine_combat").BabesCombat;
  $M.BabesCombat = BabesCombat;
  R.XP = $iadd(R.XP, [32001, 40001, 50001]);
  $put(rules.XP_TABLE, null, null, null, R.XP);
  rules.MAX_LEVEL = ($b.len(R.XP) - 1);
  R.TITLES = $iadd(R.TITLES, ["Household Name", "Living Legend", "Balloon in the Parade"]);
  START_LEVEL = 7;
  $M.START_LEVEL = START_LEVEL;
  for (const $1 of [["gown", "dress"], ["sundress", "dress surf"], ["business", "dress"]]) {
    const $2 = $u($1);
    _iid = $2[0];
    _shops = $2[1];
    $set($get(ITEMS, _iid), "shop", _shops);
  }
  $K(piece, null, ["ballgown", "suit", "Ball Gown", "ballgown", [TEAL, WHITE], 160, "", "Yards and yards of it. Doors are a problem."], {civvy: true, shop: "dress"});
  $K(piece, null, ["cocktail", "suit", "Cocktail Dress", "cocktail", [BLACK, SILVER], 90, "night", "Goes anywhere. Has been everywhere."], {civvy: true, shop: "dress"});
  $K(piece, null, ["swimsuit", "suit", "Racing Swimsuit", "swimsuit", [NAVY, YELLOW], 35, "sport classic", "Chlorine-proof, with go-faster stripes."], {civvy: true, shop: "surf"});
  $K(piece, null, ["wetsuit", "suit", "Wetsuit", "wetsuit", [BLACK, TEAL], 480, "sport tech", "Takes 4 points off every blow, and lacquer runs off it: half of it, anyway."], {gives: $d(["inv", 4]), dry: 50, shop: "surf"});
  $K(piece, null, ["rashguard", "suit", "Rash Guard and Board Shorts", "boardshorts", [ORANGE, TEAL], 40, "sport", "For falling off things in."], {civvy: true, shop: "surf"});
  $K(piece, null, ["pyjamas", "suit", "Flannel Pyjamas", "pyjamas", [BLUE, WHITE], 35, "", "Buttoned to the chin. Two pockets, for biscuits."], {civvy: true, shop: "slumber"});
  $K(piece, null, ["nightgown", "suit", "Cotton Nightgown", "nightgown", [WHITE, PINK], 40, "", "To the ankle, with a ribbon. Good for haunting a landing."], {civvy: true, shop: "slumber"});
  $K(piece, null, ["bathrobe", "suit", "Terry Bathrobe", "robe", [PINK, WHITE], 45, "", "Belted twice round. Like wearing a towel with ambitions."], {civvy: true, shop: "slumber"});
  $K(piece, null, ["raincoat", "suit", "Yellow Raincoat", "trench", [YELLOW, NAVY], 220, "", "Two thirds of the lacquer runs off it. No armour at all."], {civvy: true, dry: 65});
  $K(piece, null, ["masterpiece", "suit", "Odette's Masterpiece", "masterpiece", [WHITE, GOLD], 4000, "classic star myth magic night sport tech medic cat jungle space", "One of a kind, and it goes with everything. Takes 8 points off every blow, keeps off half the lacquer, and gives a PP back each round."], {gives: $d(["inv", 8]), dry: 50, regen: 1});
  $K(piece, null, ["slippers", "boots", "Bunny Slippers", "bunnies", [PINK, WHITE], 15, "", "Silent. Judgemental."], {civvy: true, dodge: 1});
  $K(piece, null, ["flipflops", "boots", "Flip-Flops", "flipflops", [ORANGE, TEAL], 8, "", "Flip. Flop."], {civvy: true});
  $K(piece, null, ["sleepmask", "mask", "Sleep Mask", "domino", [PURPLE, PINK], 10, "night", "Pushed up, mostly. There are eyeholes. Do not ask why."], {civvy: true});
  $K(piece, null, ["divemask", "mask", "Diving Mask", "divemask", [TEAL, BLACK], 40, "sport", "A quarter of the lacquer misses."], {dry: 25});
  $K(piece, null, ["oilcape", "cape", "Oilskin Cape", "long", [NAVY, YELLOW], 180, "classic", "A quarter of the lacquer runs off it."], {dry: 25});
  $K(piece, null, ["boa", "cape", "Feather Boa", "scarf", [PINK], 60, "magic night", "Adds one to the Whip. Sheds."], {whip: 1});
  $K(piece, null, ["surfboard", "weapon", "Surfboard", "surfboard", [WHITE, RED], 320, "sport", "Needs MUSCLES of 31. Two d6 more, and two points off every blow from behind it."], {d6: 2, muscles: 31, gives: $d(["inv", 2]), verb: "wipes out"});
  $K(piece, null, ["shears", "weapon", "Vera's Shears", "shears", [SILVER, RED], 900, "night tech", "Three d6 more. They were made for cutting people dead."], {d6: 3, verb: "snips"});
  $K(piece, null, ["tapewhip", "weapon", "Steel Tape Measure", "lasso", [YELLOW], 260, "tech classic", "Off-balances better, and 25 feet long."], {trip: 3, verb: "snaps"});
  R.make_torn();
  $K(simple, null, ["remover", "Nail Polish Remover", 25, "Takes the lacquer off, all of it, even from somebody who has gone quite stiff."], {use: "thaw", verb: "uses"});
  $put(rules.LOOT, null, null, null, ["cola", "smoothie", "smoothie", "bandage", "remover", "sewkit"]);
  $K(simple, null, ["cannoli", "Box of Cannoli", 0, "All PP and HTK back. Mama Bellacosa made them herself."], {use: "evergreen", verb: "eats"});
  for (const $3 of [["notebook", "Bea's Notebook", "\"Nobody sells that many mannequins. Nobody MAKES that many. Monique's got eleven new ones. Wipeout has nine. Whispers, six. All since the fourth. All different FACES. Who makes one of each?\" The last page says: \"Going in tonight.\""], ["slip_dress", "Delivery Slip: Chez Monique", "\"1 (one) lady, evening, standing.\" The address has been torn off. What is left says PIER."], ["slip_surf", "Delivery Slip: Wipeout", "\"1 (one) lady, sporting, waving.\" The address has been torn off. What is left says 9."], ["slip_slumber", "Delivery Slip: Whispers", "\"1 (one) lady, drowsy, candlestick.\" The address has been torn off. What is left says HALLORAN DISPLAY CO."], ["lamp", "Lacquer Lamp", "A salon hair dryer, a paint sprayer and something that hums. One lever. It says FIX."], ["reviver", "The Un-Fixer", "The lacquer lamp, with Skip's lever on it. It says FIX, and under that, in biro, UN."], ["floorkey", "Floorwalker's Key", "For the workroom lift at Halloran's. It is on a ribbon with a whistle."]]) {
    const $4 = $u($3);
    _iid = $4[0];
    _name = $4[1];
    _text = $4[2];
    $set(ITEMS, _iid, $d(["kind", "quest", "name", _name, "price", 0, "text", _text]));
  }
  $K(foe, null, ["dummy", "Walking Mannequin", "Walking Mannequins", "dummy", 5, "16d6+85", 5, "17d6"], {robot: true, inv: 6, lacquer: 8});
  $K(foe, null, ["hangers", "Flight of Coat Hangers", "Flights of Coat Hangers", "hangers", 4, "8d6+35", 9, "15d6"], {robot: true, mook: true});
  $K(foe, null, ["clerk", "Stock Clerk", "Stock Clerks", "clerk", 5, "10d6+45", 6, "16d6", 8], {mook: true, range: true, shoots: "squirts lacquer at", lacquer: 25});
  $K(foe, null, ["surfer", "Boardwalk Dummy", "Boardwalk Dummies", "surfer", 6, "18d6+95", 6, "20d6"], {robot: true, inv: 6, hold: 30});
  $K(foe, null, ["sleeper", "Sleepwalking Dummy", "Sleepwalking Dummies", "sleeper", 6, "20d6+110", 4, "20d6"], {robot: true, inv: 6, hold: 45, lacquer: 10});
  $K(foe, null, ["spritzer", "Perfume Girl", "Perfume Girls", "spritzer", 7, "15d6+85", 8, "17d6"], {robot: true, inv: 5, range: true, shoots: "spritzes", lacquer: 40});
  $K(foe, null, ["sprayer", "Spray Drone", "Spray Drones", "sprayer", 6, "11d6+55", 9, "17d6"], {robot: true, range: true, shoots: "sprays", lacquer: 45, inv: 3});
  $K(foe, null, ["dressform", "Tailor's Dummy", "Tailor's Dummies", "dressform", 7, "18d6+110", 5, "20d6"], {robot: true, inv: 7, range: true, shoots: "fires pins at", all: [25, "11d6", "goes off like a pincushion in a cannon!"]});
  $K(foe, null, ["floorwalker", "Floorwalker", "Floorwalkers", "floorwalker", 8, "23d6+140", 7, "24d6"], {robot: true, inv: 8, lacquer: 15});
  $K(foe, null, ["till", "Runaway Cash Register", "Runaway Cash Registers", "till", 8, "24d6+170", 4, "24d6"], {robot: true, inv: 11, gold: "20d20", all: [30, "13d6", "pays out, in quarters, at speed!"]});
  $K(foe, null, ["lackey", "Lift Attendant", "Lift Attendants", "lackey", 7, "14d6+75", 7, "20d6", 9], {mook: true, range: true, shoots: "squirts lacquer at", lacquer: 30});
  $K(foe, null, ["emptygown", "Empty Gown", "Empty Gowns", "emptygown", 8, "520", 8, "20d6"], {robot: true, inv: 6, acts: 2, unique: true, hit: 8, xp: 6500, gold: "0", hold: 30, lacquer: 12, all: [25, "9d6", "twirls, and everything in the shop goes round with it!"]});
  $K(foe, null, ["kahuna", "Big Kahuna", "Big Kahunas", "kahuna", 8, "560", 5, "21d6"], {robot: true, inv: 8, acts: 2, unique: true, hit: 8, xp: 6500, gold: "0", all: [30, "9d6", "bounces, and the whole shop jumps!"]});
  $K(foe, null, ["ted", "Mister Snuggles", "Mister Snuggleses", "ted", 8, "540", 4, "21d6"], {robot: true, inv: 9, acts: 2, unique: true, proper: true, hit: 8, xp: 6500, gold: "0", hold: 60});
  $K(foe, null, ["vera", "Vera Similitude", "Vera Similitudes", "vera", 9, "700", 9, "22d6", 18], {inv: 8, acts: 2, unique: true, proper: true, hit: 9, xp: 9000, gold: "0", range: true, shoots: "turns the lamp on", lacquer: 22, all: [20, "10d6", "throws a whole tray of pins!"]});
  $K(foe, null, ["santa", "Window Santa", "Window Santas", "santa", 9, "850", 6, "25d6"], {robot: true, inv: 10, acts: 2, unique: true, hit: 9, xp: 9000, gold: "0", all: [30, "11d6", "says HO. HO. HO. and the windows come in!"]});
  $K(foe, null, ["maniac", "Mannequin Maniac", "Mannequin Maniacs", "maniac", 11, "960", 8, "24d6", 26], {inv: 10, acts: 2, unique: true, hit: 9, xp: 14000, gold: "0", range: true, shoots: "turns the great lamp on", lacquer: 17, all: [30, "11d6", "cries \"HOLD THAT POSE!\" and floods the room with light!"]});
  STAGES = ["", "%s feels it setting: her elbows have gone.", "%s can hardly bend. Her smile has stuck."];
  $M.STAGES = STAGES;
  dry = (c) => {
    return $min2(85, $b.sum((($5) => {
      const $r = [];
      let it;
      for (const $6 of $5) {
        it = $6;
        if (!(!($T(it.get("torn"))))) continue;
        $r.push(it.get("dry", 0));
      }
      return $r;
    })(R.worn(c))));
  };
  $M.dry = dry;
  stiffen = (c, beats = null) => {
    let n, text;
    n = (c.extra.get("stiff", 0) + 1);
    if ((n >= 3)) {
      $n.pop(c.extra, "stiff", null);
      c.status = "stoned";
      text = $fmt1("%s stops, one hand out, smiling. She is a MANNEQUIN.", c.name);
    } else {
      $set(c.extra, "stiff", n);
      text = $mod($get(STAGES, n), c.name);
    }
    if ((beats != null)) {
      $n.append(beats, [text, ["spell", LACQUERED, "trap"]]);
    }
    return (n >= 3);
  };
  $M.stiffen = stiffen;
  LACQUERED = "#ffd8b0";
  $M.LACQUERED = LACQUERED;
  WindowCombat = $class("WindowCombat", BabesCombat, {
    foe_now: null,
    foe_act: function (g, gi, f, beats, x) {
      const self = this;
      self.foe_now = $get(self.groups, gi).m;
      try {
        $super(WindowCombat, "foe_act").call(self, g, gi, f, beats, x);
      } finally {
        self.foe_now = null;
      }
      return null;
    },
    hurt: function (g, i, dmg, beats, text) {
      const self = this;
      let c, sealed, out, m, s;
      c = $get(g.party, i);
      sealed = $and(lv(c, "ff"), () => self.h(c).ff);
      out = $super(WindowCombat, "hurt").call(self, g, i, dmg, beats, text);
      m = $or(self.foe_now, () => $d([]));
      if (($T(c.alive) && $T(m.get("lacquer")) && !$T(sealed) && $le(g.rng.randint(1, 100), $get(m, "lacquer")) && $gt(g.rng.randint(1, 100), dry(c)))) {
        s = self.h(c);
        if ($T(stiffen(c, beats))) {
          {
            const $7 = false;
            s.ff = $7;
            s.invis = $7;
          }
          s.grown = 0;
        }
        $n.append(beats, ["", self.snap(g, i)]);
      }
      return out;
    },
    win: function (g) {
      const self = this;
      let stiff;
      $super(WindowCombat, "win").call(self, g);
      stiff = (($8) => {
        const $r = [];
        let c;
        for (const $9 of $8) {
          c = $9;
          if (!((c.status === "stoned"))) continue;
          $r.push(c.name);
        }
        return $r;
      })(g.party);
      if ($T(stiff)) {
        g.say($fmt1("%s cannot move a finger. Nail polish remover should do it.", $n.join(" and ", stiff)));
      }
      return null;
    },
  });
  WindowCombat.$made.$class = WindowCombat;
  WindowCombat.$called = "WindowCombat";
  $M.WindowCombat = WindowCombat;
  PLANS = $d(["Columbia", ["inv", "st", "cn", "inv", "heh"], "Marmalade", ["inv", "dx", "cn", "st", "martial", "inv"], "Fern", ["inv", "cn", "growth", "st", "inv"], "Kilowatt", ["blast", "big", "cn", "ff", "lk", "inv"], "Calamine", ["cn", "brain", "ff", "lk", "inv"], "Midnight Rose", ["brain", "cn", "lk", "inv", "dx"]]);
  $M.PLANS = PLANS;
  practise = (c, keep = 0) => {
    let plan, stats, stuck, k, what, old, now;
    plan = PLANS.get(c.name, ["inv", "cn", "lk"]);
    stats = (($10) => {
      const $r = new $S();
      let k, _;
      for (const $11 of $10) {
        const $12 = $u($11);
        k = $12[0];
        _ = $12[1];
        $r.add(k);
      }
      return $r;
    })(R.STATS);
    {
      const $13 = 0;
      stuck = $13;
      k = $13;
    }
    while ((stuck < $b.len(plan))) {
      what = $get(plan, $modn(k, $b.len(plan)));
      k = (k + 1);
      old = ($in(what, stats) ? $getattr(c, what) : c.pow.get(what, 0));
      if ($in(what, stats)) {
        $setattr(c, what, (old + 3));
      } else if ($lt(old, $get($get(R.P, what), "max"))) {
        $set(c.pow, what, (old + 1));
      }
      if ($lt($sub(R.budget(c), R.cost(c)), keep)) {
        if ($in(what, stats)) {
          $setattr(c, what, old);
        } else if ($T(old)) {
          $set(c.pow, what, old);
        } else {
          $n.pop(c.pow, what, null);
        }
      }
      now = ($in(what, stats) ? $getattr(c, what) : c.pow.get(what, 0));
      stuck = ($eq(now, old) ? (stuck + 1) : 0);
    }
    R.refresh(c);
    return null;
  };
  $M.practise = practise;
  grow = (c, rng) => {
    c.xp = $max2(c.xp, rules.xp_for(START_LEVEL));
    while ((c.level < START_LEVEL)) {
      c.level_up(rng);
    }
    { const $14 = "ok", $15 = c.maxhp, $16 = c.maxsp;
      c.status = $14;
      c.hp = $15;
      c.sp = $16;
    }
    return null;
  };
  $M.grow = grow;
  freshen = (c) => {
    let slot, iid, k;
    for (const $17 of $b.list(c.equip.items())) {
      const $18 = $u($17);
      slot = $18[0];
      iid = $18[1];
      if (($T(iid) && !$in(iid, ITEMS))) {
        $set(c.equip, slot, null);
      } else if (($T(iid) && $T($get(ITEMS, iid).get("torn")))) {
        R.mend_worn(c, slot);
      }
    }
    c.pack = (($19) => {
      const $r = [];
      let i;
      for (const $20 of $19) {
        i = $20;
        if (!(($in(i, ITEMS) && ($get($get(ITEMS, i), "kind") !== "quest") && (i !== "evergreen")))) continue;
        $r.push(i);
      }
      return $r;
    })(c.pack);
    for (const $21 of ["aided", "evergreen", "stiff"]) {
      k = $21;
      $n.pop(c.extra, k, null);
    }
    return c;
  };
  $M.freshen = freshen;
}
