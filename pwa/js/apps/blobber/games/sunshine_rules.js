// Written by tools/port_blobber.py from the Python Blobber's sunshine_rules.py: change that instead.
import { $D, $K, $S, $T, $add, $b, $bits, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $max2, $min2, $mod, $mul, $n, $or, $put, $set, $setattr, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let random, rules, ITEMS, roll, STATS, STAT_TEXT, MUSCLES, HEALTH, MOVES, LOOKS, BRAINS, WILL, TABLES, table, need, P, power, ROMAN, levels_cost, ORIGINS, BUDGET, CP_LEVEL, KINDS, XP, TITLES, title, cost, budget, stat_htk, refresh, new_character, start_hp, level_up, max_pp, worn, lv, inv, hittability, to_hit, weapon, punch_dice, dice, GROWN, grown_hit, regen, take, save, _tone, colours_of, STYLED, civvies, style, fame, whip_bonus, MAX_BP, EVENTS, blunder, WHITE, BLACK, GREY, RED, ORANGE, YELLOW, GREEN, TEAL, BLUE, NAVY, PURPLE, PINK, BROWN, SILVER, GOLD, DYES, piece, simple, _iid, _name, _text, TEARS, GLASS, METAL, make_torn, tear, torn_by, mend_worn, all_torn, mend_price, mend, other_form, describe, foe;
  random = $req("random");
  $M.random = random;
  rules = $req("rules");
  $M.rules = rules;
  ITEMS = $req("rules").ITEMS;
  roll = $req("rules").roll;
  $M.ITEMS = ITEMS;
  $M.roll = roll;
  STATS = [["st", "Muscles"], ["cn", "Health"], ["dx", "Moves"], ["looks", "Looks"], ["iq", "Brains"], ["lk", "Will"], ["per", "Personality"]];
  $M.STATS = STATS;
  STAT_TEXT = $d(["st", "How hard she hits, and a good many of her Hits To Kill.", "cn", "Hits To Kill, and how fast her Power Points come back.", "dx", "Hitting, not being hit, and moving first.", "looks", "Makes people stop and stare; delicate if it is very high.", "iq", "Striking at minds and machines, and shrugging off the same.", "lk", "Getting up again: Power Points come back faster.", "per", "The Whip: talking villains to a standstill."]);
  $M.STAT_TEXT = STAT_TEXT;
  rules.STAT_NAMES.update($d(["st", "Muscles", "iq", "Brains", "dx", "Moves", "cn", "Health", "lk", "Will"]));
  rules.STAT_ABBR.update($d(["st", "MUS", "iq", "BRN", "dx", "MOV", "cn", "HEA", "lk", "WIL"]));
  MUSCLES = [[0, -5, "-5"], [1, -4, "-4"], [3, -3, "-3"], [5, -2, "-2"], [7, -1, "-1"], [9, 0, "0"], [11, 1, "1"], [13, 2, "2"], [15, 3, "3"], [17, 5, "4"], [19, 7, "5"], [21, 10, "1d6"], [31, 20, "2d6"], [51, 30, "3d6"], [76, 40, "4d6"], [101, 50, "5d6"], [151, 60, "6d6"], [201, 70, "7d6"]];
  $M.MUSCLES = MUSCLES;
  HEALTH = [[0, -5, 0], [1, -4, 0], [3, -3, 0], [5, -2, 0], [7, -1, 0], [9, 0, 0], [11, 1, 0], [13, 2, 0], [15, 3, 0], [17, 5, 0], [19, 7, 0], [21, 10, 0.1], [31, 25, 0.2], [51, 50, 0.25], [76, 75, 0.34], [101, 100, 0.5], [151, 125, 1], [201, 150, 2]];
  $M.HEALTH = HEALTH;
  MOVES = [[0, -4, [-4, 1]], [1, -3, [-3, 1]], [3, -2, [-2, 2]], [6, -1, [-1, 3]], [10, 0, [0, 4]], [13, 0, [0, 5]], [15, 1, [1, 6]], [17, 2, [2, 7]], [19, 3, [3, 8]], [21, 5, [4, 9]], [31, 10, [5, 10]], [51, 15, [5, 11]], [76, 20, [6, 12]], [101, 25, [6, 13]], [151, 30, [6, 14]]];
  $M.MOVES = MOVES;
  LOOKS = [[0, 10, 0], [1, 5, 0], [3, 4, 0], [6, 3, 0], [9, 0, 0], [19, -1, 0], [21, -2, 0], [26, -3, 0], [51, -4, 0], [101, -5, 0]];
  $M.LOOKS = LOOKS;
  BRAINS = [[0, 10, [-5, 10]], [1, 5, [-3, 5]], [3, -2, [-2, 1]], [6, -1, [-1, 2]], [9, 0, [0, 3]], [12, 0, [0, 4]], [15, 0, [1, 5]], [17, 0, [2, 6]], [19, 1, [2, 7]], [21, 1, [3, 8]], [26, 2, [3, 9]], [51, 2, [4, 10]], [101, 3, [4, 11]]];
  $M.BRAINS = BRAINS;
  WILL = [[0, -4, 0], [1, -3, 0], [3, -2, 0], [6, -1, 0], [9, 0, 0], [12, 1, 0.1], [15, 2, 0.2], [17, 3, 0.25], [19, 4, 0.5], [21, 5, 1], [26, 10, 2], [51, 15, 3], [101, 20, 4]];
  $M.WILL = WILL;
  TABLES = $d(["st", MUSCLES, "cn", HEALTH, "dx", MOVES, "looks", LOOKS, "iq", BRAINS, "lk", WILL, "per", LOOKS]);
  $M.TABLES = TABLES;
  table = (key, score) => {
    let out, row;
    out = $get($get(TABLES, key), 0);
    for (const $1 of $get(TABLES, key)) {
      row = $1;
      if ($ge(score, $get(row, 0))) {
        out = row;
      }
    }
    return [$get(out, 1), $get(out, 2)];
  };
  $M.table = table;
  need = (level, hittability) => {
    let edge;
    edge = $get([8, 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 0, 0, -1, -1, -2, -2, -3, -3, -4], $max2(0, $min2(20, level)));
    return $max2(2, $add(hittability, edge));
  };
  $M.need = need;
  P = $d([]);
  $M.P = P;
  power = $f((pid, name, cost, text, more = 0, max = 1, unit = "", skill = false) => {
    $set(P, pid, $d(["name", name, "cost", cost, "more", more, "max", max, "unit", unit, "text", text, "skill", skill]));
    return null;
  }, ["pid", "name", "cost", "text", "more", "max", "unit", "skill"]);
  $M.power = power;
  power("inv", "Invulnerability", 5, "Takes a point off every blow, per point.", 5, 25, "pt");
  power("ff", "Forcefield", 3, "Takes a point off every blow while it is up; 1 PP a round for every 2.", 3, 40, "pt");
  power("flight", "Flight", 40, "Punches anyone on the field, from any rank, and is harder to hit.");
  power("heh", "Hit 'Em Harder", 20, "Another d6 of damage with a punch.", 20, 8, "d6");
  power("blast", "Blast", 6, "A bolt at one foe. 1 PP for each d6.", 6, 14, "d6");
  power("big", "Big Blast", 11, "Hits a whole group. 3 PP for each d6.", 11, 10, "d6");
  power("brain", "Brain Blast", 8, "Strikes one mind, whatever it is wearing. 3 PP for each d6. No use on machines.", 8, 12, "d6");
  power("claws", "Claws", 20, "Halves armour, or with two levels ignores it.", 20, 2);
  power("growth", "Growth", 80, "Grows 11 feet taller for every two levels: harder blows and a better Whip, but easier to hit. 5 PP a level.", 30, 9, "lv");
  power("heal", "Healing", 50, "I: 2 PP heal 1 HTK. II: and brings round the fallen. III: at 1 PP each.", 50, 3);
  power("suck", "Suck It Up", 100, "Drinks energy: 4d6 from one foe, half of it hers to keep. Machines lose double.");
  power("blind", "Blinding Flash", 75, "One group is dazzled for a round or two. 10 PP.");
  power("illus", "Illusions", 200, "A whole group fights shadows for up to three rounds. 15 PP.");
  power("minds", "Control Minds", 300, "One foe changes sides. 25 PP.");
  power("machines", "Control Machines", 150, "One machine changes sides. 5 PP.");
  power("invis", "Invisibility", 35, "Very hard to hit while it lasts. 10 PP a round.");
  power("phase", "Pass Through Stuff", 200, "Takes the party through a wall. 20 PP.");
  power("places", "Go Places", 100, "Takes everyone home to the beach house. 30 PP.");
  power("regen", "Immortality", 80, "HTK come back by themselves, 1 a round.", 25, 4, "lv");
  power("read", "Read Minds", 30, "Hears what someone is not saying. 2 PP.");
  power("xray", "See Through Things", 25, "Puts the rooms all round on the map. 5 PP.");
  power("dark", "See in the Dark", 5, "Darkness is no trouble.");
  power("costume", "Costume Change", 20, "Changes clothes in the middle of a fight. 5 PP.");
  $K(power, null, ["martial", "Martial Artist", 50, "+1 to hit and +1d6 with a punch.", 50, 3, "lv"], {skill: true});
  $K(power, null, ["acro", "Acrobatics", 20, "Reaches any foe, and is harder to hit."], {skill: true});
  $K(power, null, ["aid", "First Aid", 20, "Patches everyone up for 2d6 HTK, once after each fight."], {skill: true});
  $K(power, null, ["alarms", "Alarms & Traps", 30, "Opens locks and quiets alarms."], {skill: true});
  $K(power, null, ["stealth", "Stealth", 30, "Fewer unwanted meetings, and the first move in most."], {skill: true});
  $K(power, null, ["talk", "Persuasion", 20, "+4 with the Whip."], {skill: true});
  $K(power, null, ["sleuth", "Detective Work", 20, "Finds what is hidden."], {skill: true});
  ROMAN = ["", "I", "II", "III"];
  $M.ROMAN = ROMAN;
  levels_cost = (pid, n) => {
    let p;
    p = $get(P, pid);
    return ((n <= 0) ? 0 : $add($get(p, "cost"), $mul($get(p, "more"), (n - 1))));
  };
  $M.levels_cost = levels_cost;
  ORIGINS = $d(["Adventuress", $d(["cp", 0, "text", "No powers at all, just nerve, practice and a good tailor. No statistic over 20."]), "Scientific Accident", $d(["cp", 5, "text", "Never lick the apparatus."]), "Supernatural Accident", $d(["cp", 15, "text", "The wrong idol, the right moment."]), "Government", $d(["cp", 18, "text", "Your tax dollars at work."]), "Artificial Being", $d(["cp", 25, "text", "Built, grown or programmed."]), "Extraterrestrial", $d(["cp", 25, "text", "Not from around here."]), "Genetic Quirk", $d(["cp", 32, "text", "Born different, and dressed for it."]), "Supernatural Pupil", $d(["cp", 50, "text", "Years with a master of the mystic arts."]), "Inventor", $d(["cp", 100, "text", "She built it herself. Starts with a suit of powered armour and a ray pistol.", "gifts", ["powersuit", "raygun"]])]);
  $M.ORIGINS = ORIGINS;
  BUDGET = 600;
  $M.BUDGET = BUDGET;
  CP_LEVEL = 50;
  $M.CP_LEVEL = CP_LEVEL;
  KINDS = $d(["Powerhouse", $d(["abbr", "Pow", "text", "Strong, tough, flies.", "stats", [70, 51, 17, 14, 10, 17, 14], "pow", $d(["inv", 8, "flight", 1, "heh", 2]), "gear", ["leo_long", "kneeboots", "shortgloves", "cape", "domino"]]), "Acrobat", $d(["abbr", "Acr", "text", "Fast, and never where you swung.", "stats", [31, 31, 51, 17, 12, 15, 17], "pow", $d(["acro", 1, "stealth", 1, "heh", 2, "martial", 1, "inv", 4, "claws", 1]), "gear", ["catsuit", "ankleboots", "shortgloves", "domino"]]), "Blaster", $d(["abbr", "Bla", "text", "Bolts for one, bursts for a crowd.", "stats", [12, 31, 21, 15, 14, 21, 14], "pow", $d(["blast", 8, "big", 7, "ff", 15, "flight", 1]), "gear", ["bodysuit", "kneeboots", "longgloves", "visor"]]), "Mystic", $d(["abbr", "Mys", "text", "Shadows, secrets and surprises.", "stats", [10, 25, 17, 16, 20, 26, 19], "pow", $d(["brain", 7, "illus", 1, "invis", 1]), "gear", ["strapless", "fishnets", "pumps", "longcape", "tophat"]]), "Mentalist", $d(["abbr", "Men", "text", "Strikes at the mind.", "stats", [10, 25, 15, 15, 26, 26, 19], "pow", $d(["brain", 10, "read", 1, "ff", 25, "blind", 1]), "gear", ["jumpsuit", "ankleboots", "tiara"]]), "Medic", $d(["abbr", "Med", "text", "Keeps everyone else going.", "stats", [11, 31, 17, 15, 17, 26, 19], "pow", $d(["heal", 3, "aid", 1, "brain", 5, "ff", 20]), "gear", ["nurse", "tights", "ankleboots", "nursecap"]]), "Gadgeteer", $d(["abbr", "Gad", "text", "Has something for that.", "stats", [11, 25, 19, 13, 26, 17, 13], "pow", $d(["machines", 1, "alarms", 1, "sleuth", 1, "aid", 1]), "gear", ["jumpsuit", "combatboots", "workgloves", "visor", "utility", "raygun"]]), "Giantess", $d(["abbr", "Gia", "text", "Grows on you.", "stats", [40, 45, 13, 13, 10, 15, 15], "pow", $d(["growth", 5, "inv", 8, "heh", 1]), "gear", ["twopiece", "kneeboots", "shortgloves"]])]);
  $M.KINDS = KINDS;
  $n.clear(rules.RACES);
  rules.RACES.update((($2) => {
    const $r = new $D();
    let k, v;
    for (const $3 of $2) {
      const $4 = $u($3);
      k = $4[0];
      v = $4[1];
      $r.set(k, $d(["text", $get(v, "text")]));
    }
    return $r;
  })(ORIGINS.items()));
  $n.clear(rules.CLASSES);
  rules.CLASSES.update((($5) => {
    const $r = new $D();
    let k, v;
    for (const $6 of $5) {
      const $7 = $u($6);
      k = $7[0];
      v = $7[1];
      $r.set(k, $d(["abbr", $get(v, "abbr"), "hd", 6, "atk", 0, "gear", new $S(["all"]), "skills", [], "text", $get(v, "text")]));
    }
    return $r;
  })(KINDS.items()));
  XP = [0, 0, 1001, 2001, 3001, 4001, 6001, 8001, 10001, 15001, 20001, 25001];
  $M.XP = XP;
  $put(rules.XP_TABLE, null, null, null, $M.XP);
  rules.MAX_LEVEL = ($b.len($M.XP) - 1);
  rules.GOLD_XP = 0;
  TITLES = ["New Kid on the Block", "Rookie Heroine", "Junior Heroine", "Mystery Woman", "Vigilante", "Heroine", "Defender of Society", "Avenger of Evil", "Sentinel of Justice", "Big Leaguer", "Champion", "Super Heroine"];
  $M.TITLES = TITLES;
  title = (c) => {
    return $get($M.TITLES, $min2(c.level, ($b.len($M.TITLES) - 1)));
  };
  $M.title = title;
  cost = (c) => {
    return $add($add($mul(2, $b.sum((($8) => {
      const $r = [];
      let k, _;
      for (const $9 of $8) {
        const $10 = $u($9);
        k = $10[0];
        _ = $10[1];
        $r.push($getattr(c, k));
      }
      return $r;
    })(STATS))), $get($get(ORIGINS, c.race), "cp")), $b.sum((($11) => {
      const $r = [];
      let p, n;
      for (const $12 of $11) {
        const $13 = $u($12);
        p = $13[0];
        n = $13[1];
        $r.push(levels_cost(p, n));
      }
      return $r;
    })(c.pow.items())));
  };
  $M.cost = cost;
  budget = (c) => {
    return (BUDGET + (CP_LEVEL * (c.level - 1)));
  };
  $M.budget = budget;
  stat_htk = (c) => {
    return $b.sum((($14) => {
      const $r = [];
      let k, _;
      for (const $15 of $14) {
        const $16 = $u($15);
        k = $16[0];
        _ = $16[1];
        $r.push($get(table(k, $getattr(c, k)), 0));
      }
      return $r;
    })(STATS));
  };
  $M.stat_htk = stat_htk;
  refresh = (c) => {
    let hurt, spent;
    { const $17 = $sub(c.maxhp, c.hp), $18 = $sub(c.maxsp, c.sp);
      hurt = $17;
      spent = $18;
    }
    c.maxhp = $max2(5, $add(stat_htk(c), c.extra.get("htk", 4)));
    c.maxsp = $b.sum((($19) => {
      const $r = [];
      let k, _;
      for (const $20 of $19) {
        const $21 = $u($20);
        k = $21[0];
        _ = $21[1];
        $r.push($getattr(c, k));
      }
      return $r;
    })(STATS));
    if ((c.status === "dead")) {
      c.hp = 0;
    } else {
      c.hp = $max2(1, $sub(c.maxhp, $max2(0, hurt)));
    }
    c.sp = $max2(0, $sub(c.maxsp, $max2(0, spent)));
    return null;
  };
  $M.refresh = refresh;
  new_character = (c, rng) => {
    let kind, k, _, v;
    kind = $get(KINDS, c.cls);
    for (const $22 of $b.zip(STATS, $get(kind, "stats"))) {
      const $23 = $u($22);
      const $24 = $u($23[0]);
      k = $24[0];
      _ = $24[1];
      v = $23[1];
      $setattr(c, k, v);
    }
    c.pow = $dict($get(kind, "pow"));
    if ((c.race === "Adventuress")) {
      c.pow = (($25) => {
        const $r = new $D();
        let k, n;
        for (const $26 of $25) {
          const $27 = $u($26);
          k = $27[0];
          n = $27[1];
          if (!($T($get($get(P, k), "skill")))) continue;
          $r.set(k, n);
        }
        return $r;
      })(c.pow.items());
      for (const $28 of STATS) {
        const $29 = $u($28);
        k = $29[0];
        _ = $29[1];
        $setattr(c, k, $min2(20, $getattr(c, k)));
      }
    }
    c.bp = 0;
    c.extra = $d(["htk", rng.randint(1, 6)]);
    return null;
  };
  $M.new_character = new_character;
  start_hp = (c, rng) => {
    return $max2(5, $add(stat_htk(c), c.extra.get("htk", 4)));
  };
  $M.start_hp = start_hp;
  level_up = (c, rng) => {
    let n;
    n = rng.randint(1, 6);
    $set(c.extra, "htk", $add(c.extra.get("htk", 4), n));
    refresh(c);
    return [$fmt("%s, +%d HTK, %d character points to spend", [title(c), n, $sub(budget(c), cost(c))])];
  };
  $M.level_up = level_up;
  max_pp = (c, level) => {
    return $b.sum((($30) => {
      const $r = [];
      let k, _;
      for (const $31 of $30) {
        const $32 = $u($31);
        k = $32[0];
        _ = $32[1];
        $r.push($getattr(c, k));
      }
      return $r;
    })(STATS));
  };
  $M.max_pp = max_pp;
  worn = (c) => {
    return (($33) => {
      const $r = [];
      let i;
      for (const $34 of $33) {
        i = $34;
        if (!(($T(i) && $in(i, ITEMS)))) continue;
        $r.push($get(ITEMS, i));
      }
      return $r;
    })(c.equip.values());
  };
  $M.worn = worn;
  lv = (c, pid) => {
    return $add(c.pow.get(pid, 0), $b.sum((($35) => {
      const $r = [];
      let it;
      for (const $36 of $35) {
        it = $36;
        $r.push(it.get("gives", $d([])).get(pid, 0));
      }
      return $r;
    })(worn(c))));
  };
  $M.lv = lv;
  inv = (c) => {
    return lv(c, "inv");
  };
  $M.inv = inv;
  hittability = (c) => {
    let h;
    h = $add($get($get(table("dx", c.dx), 1), 1), $b.sum((($37) => {
      const $r = [];
      let it;
      for (const $38 of $37) {
        it = $38;
        $r.push(it.get("dodge", 0));
      }
      return $r;
    })(worn(c))));
    return Math.max(1, (((h + ($T(lv(c, "flight")) ? 1 : 0)) + ($T(lv(c, "acro")) ? 1 : 0)) - $mul(2, c.extra.get("stiff", 0))));
  };
  $M.hittability = hittability;
  to_hit = (c) => {
    return $add($add($get($get(table("dx", c.dx), 1), 0), lv(c, "martial")), $b.sum((($39) => {
      const $r = [];
      let it;
      for (const $40 of $39) {
        it = $40;
        $r.push(it.get("hit", 0));
      }
      return $r;
    })(worn(c))));
  };
  $M.to_hit = to_hit;
  weapon = (c) => {
    let iid;
    iid = c.equip.get("weapon");
    return ($T(iid) ? ITEMS.get(iid) : null);
  };
  $M.weapon = weapon;
  punch_dice = (c, grown = 0) => {
    let d, plus, s, wp;
    { const $41 = 1, $42 = 0;
      d = $41;
      plus = $42;
    }
    for (const $43 of [$get(table("st", c.st), 1), $get(GROWN, grown)]) {
      s = $43;
      if ($in("d", s)) {
        d = (d + $b.int($get($n.split(s, "d"), 0)));
      } else {
        plus = (plus + $b.int(s));
      }
    }
    d = (d + $add(lv(c, "heh"), lv(c, "martial")));
    wp = weapon(c);
    if (($T(wp) && !($T(wp.get("range"))))) {
      d = (d + wp.get("d6", 0));
    }
    return [d, plus];
  };
  $M.punch_dice = punch_dice;
  dice = (d, plus = 0) => {
    return $fmt("%dd6%s", [d, ($T(plus) ? $fmt1("%+d", plus) : "")]);
  };
  $M.dice = dice;
  GROWN = ["0", "5", "1d6", "2d6", "2d6", "3d6", "3d6", "4d6", "4d6", "5d6"];
  $M.GROWN = GROWN;
  grown_hit = (n) => {
    return ($T(n) ? Math.floor(-((n + 1)) / 3) : 0);
  };
  $M.grown_hit = grown_hit;
  regen = (c) => {
    return ($max2($get(table("cn", c.cn), 1), $get(table("lk", c.lk), 1)) + 1);
  };
  $M.regen = regen;
  take = (c, dmg, shield = 0) => {
    let soak;
    dmg = $max2(0, $sub($sub(dmg, inv(c)), shield));
    soak = $min2(c.sp, dmg);
    c.sp = $sub(c.sp, soak);
    c.hp = $sub(c.hp, $sub(dmg, soak));
    return $sub(dmg, soak);
  };
  $M.take = take;
  const $44 = random;
  save = $f((c, kind, rng = $44) => {
    let stat, r;
    stat = $d(["trap", c.dx, "breath", c.dx, "poison", c.cn, "paralyze", c.lk]).get(kind, c.lk);
    r = rng.randint(1, 20);
    return ((r !== 20) && $le(r, $min2(19, stat)));
  }, ["c", "kind", "rng"]);
  $M.save = save;
  _tone = (col) => {
    let r, g, b, top, low;
    {
      const $47 = (($45) => {
      const $r = [];
      let i;
      for (const $46 of $45) {
        i = $46;
        $r.push($b.int($slice(col, i, (i + 2)), 16));
      }
      return $r;
    })([1, 3, 5]);
      const $48 = $u($47);
      r = $48[0];
      g = $48[1];
      b = $48[2];
    }
    { const $49 = $b.max([r, g, b]), $50 = $b.min([r, g, b]);
      top = $49;
      low = $50;
    }
    if ((top < 64)) {
      return "black";
    }
    if (($sub(top, low) < 28)) {
      return ((top > 190) ? "white" : "grey");
    }
    if ($eq(top, r)) {
      return (($gt(g, $mul(r, 0.68)) && $gt(g, $mul(b, 1.3))) ? "yellow" : (($gt(b, $mul(r, 0.55)) && $gt(b, g)) ? "pink" : (($gt(g, $mul(b, 1.6)) && $gt(g, $mul(r, 0.38))) ? "orange" : "red")));
    }
    if ($eq(top, g)) {
      return ($gt(b, $mul(g, 0.75)) ? "teal" : "green");
    }
    return (($gt(r, $mul(b, 0.6)) && $gt(r, g)) ? "purple" : ($gt(g, $mul(b, 0.8)) ? "teal" : "blue"));
  };
  $M._tone = _tone;
  colours_of = (c, iid) => {
    return $or(c.dyes.get(iid), () => $get(ITEMS, iid).get("colours", []));
  };
  $M.colours_of = colours_of;
  STYLED = ["suit", "legs", "boots", "gloves", "cape", "mask", "belt"];
  $M.STYLED = STYLED;
  civvies = (c) => {
    let suit;
    suit = c.equip.get("suit");
    if ((!$T(suit) || !($T($get(ITEMS, suit).get("civvy"))))) {
      return false;
    }
    return !((($51) => {
      let s;
      for (const $52 of $51) {
        s = $52;
        if (($T(c.equip.get(s)) && !($T($get(ITEMS, $get(c.equip, s)).get("civvy"))))) return true;
      }
      return false;
    })($add(STYLED, ["weapon"])));
  };
  $M.civvies = civvies;
  style = (c) => {
    let pieces, score, notes, tones, iid, themes, n, t;
    pieces = (($53) => {
      const $r = [];
      let s;
      for (const $54 of $53) {
        s = $54;
        if (!($T(c.equip.get(s)))) continue;
        $r.push($get(c.equip, s));
      }
      return $r;
    })(STYLED);
    if (!($T(c.equip.get("suit")))) {
      return [0, ["No costume at all"]];
    }
    if ($T(civvies(c))) {
      return [0, ["In disguise: nobody looks twice"]];
    }
    { const $55 = 0, $56 = [];
      score = $55;
      notes = $56;
    }
    tones = new $S();
    for (const $57 of pieces) {
      iid = $57;
      tones = $bits("|=", tones, (($58) => {
        const $r = new $S();
        let x;
        for (const $59 of $58) {
          x = $59;
          $r.add(_tone(x));
        }
        return $r;
      })(colours_of(c, iid)));
    }
    if ((($b.len(pieces) >= 3) && ($b.len(tones) <= 2))) {
      score = (score + 3);
      $n.append(notes, "Two colours, perfectly matched +3");
    } else if ((($b.len(pieces) >= 3) && ($b.len(tones) <= 3))) {
      score = (score + 2);
      $n.append(notes, "Colours work together +2");
    } else if (($b.len(tones) > 5)) {
      score = (score - 1);
      $n.append(notes, "Every colour in the box -1");
    }
    themes = $d([]);
    for (const $60 of $add(pieces, (($61) => {
      const $r = [];
      let i;
      for (const $62 of $61) {
        i = $62;
        if (!$T(i)) continue;
        $r.push(i);
      }
      return $r;
    })([c.equip.get("weapon"), c.equip.get("gizmo")]))) {
      iid = $60;
      for (const $63 of $get(ITEMS, iid).get("themes", [])) {
        t = $63;
        $set(themes, t, (themes.get(t, 0) + 1));
      }
    }
    if ($T(themes)) {
      t = $b.max($b.sorted(themes, null, null), ((k) => $get(themes, k)), null);
      if (($get(themes, t) >= 4)) {
        score = (score + 3);
        $n.append(notes, $fmt1("A proper theme: %s +3", t));
      } else if (($get(themes, t) === 3)) {
        score = (score + 2);
        $n.append(notes, $fmt1("Getting a theme: %s +2", t));
      }
    }
    if (($T(c.equip.get("mask")) && !($T($get(ITEMS, $get(c.equip, "mask")).get("civvy"))))) {
      score = (score + 1);
      $n.append(notes, "Secret identity +1");
    }
    if ($T(c.equip.get("cape"))) {
      score = (score + 1);
      $n.append(notes, "Something to swish +1");
    }
    n = $b.len((($64) => {
      const $r = [];
      let i;
      for (const $65 of $64) {
        i = $65;
        if (!($T($get(ITEMS, i).get("torn")))) continue;
        $r.push(i);
      }
      return $r;
    })(pieces));
    if (n) {
      score = (score - Math.min(3, n));
      $n.append(notes, $fmt1("In need of mending -%d", Math.min(3, n)));
    }
    if (!($T(c.equip.get("boots")))) {
      score = (score - 1);
      $n.append(notes, "Barefoot -1");
    }
    return [Math.max(0, score), notes];
  };
  $M.style = style;
  fame = (c, g = null) => {
    let f;
    f = $add(c.level, c.extra.get("fame", 0));
    return $add(f, ($T(g) ? g.st.flags.get("squad_fame", 0) : 0));
  };
  $M.fame = fame;
  whip_bonus = (c, g = null, grown = 0) => {
    return (((($add($add($add(c.per, fame(c, g)), c.level), $get(style(c), 0)) + ($T(lv(c, "talk")) ? 4 : 0)) + Math.max(0, (grown - 1))) + ((c.looks >= 17) ? 2 : 0)) + $b.sum((($66) => {
      const $r = [];
      let it;
      for (const $67 of $66) {
        it = $67;
        $r.push(it.get("whip", 0));
      }
      return $r;
    })(worn(c))));
  };
  $M.whip_bonus = whip_bonus;
  MAX_BP = 3;
  $M.MAX_BP = MAX_BP;
  EVENTS = [["A tabloid links %s to a public figure. It is the Mayor. Neither of them has met the other.", null], ["The beach house's telephone number is one digit off a radio station's. %s spends the night taking requests.", "tired"], ["The laundry goes wrong. Everything %s has on is now PINK.", "pink"], ["%s wakes to a bad hair day. The bottle said \"Honey Glow\". The hair is green.", "hair"], ["Three letters arrive for %s: I, R and S. The Squad's petty cash is audited.", "audit"], ["%s wins the lottery, in costume, and cannot prove who she is. The charities ring up all the same.", null], ["%s is doorstepped by a man from the television. The interview is very dull, and everybody saw it.", "fame-"], ["%s appears, by accident, in a jingle for Uncle Moe's Orange Drink. It catches on.", "jingle"], ["%s comes down with an allergy, and sneezes until lunch.", "tired"], ["A cult begins to worship %s. They are very polite, and bring casseroles.", "heal"], ["%s's blind date turns out to be a reporter. The photograph is not flattering.", "fame-"], ["A comedy programme does %s, with a wig and a bad accent. It is, annoyingly, quite funny.", "fame+"]];
  $M.EVENTS = EVENTS;
  blunder = (g, c) => {
    let bp, text, what, note, s, iid, n, d;
    { const $68 = c.bp, $69 = 0;
      bp = $68;
      c.bp = $69;
    }
    if ((!$T(bp) || $gt(g.rng.randint(1, 20), $mul(bp, 3)))) {
      return null;
    }
    {
      const $70 = g.rng.choice(EVENTS);
      const $71 = $u($70);
      text = $71[0];
      what = $71[1];
    }
    note = "";
    if ((what === "pink")) {
      for (const $72 of STYLED) {
        s = $72;
        iid = c.equip.get(s);
        if (($T(iid) && $T($get(ITEMS, iid).get("colours")))) {
          $set(c.dyes, iid, $mul(["#e878b0"], $b.len($get($get(ITEMS, iid), "colours"))));
        }
      }
      note = " (The dressing room can dye it back.)";
    } else if ((what === "hair")) {
      $set(c.look, "hair", "#4ab050");
      note = " (The dressing room can put it right.)";
    } else if ((what === "audit")) {
      n = Math.floor(g.st.gold / 10);
      g.st.gold = (g.st.gold - n);
      note = $fmt1(" (%d dollars gone.)", n);
    } else if ((what === "tired")) {
      c.sp = Math.floor(c.maxsp / 2);
      note = " (Half her Power Points.)";
    } else if ((what === "jingle")) {
      g.st.gold = (g.st.gold + 150);
      note = " (150 dollars in royalties.)";
    } else if ((what === "fame-" || what === "fame+")) {
      d = ((what === "fame+") ? 1 : -1);
      $set(c.extra, "fame", (c.extra.get("fame", 0) + d));
      note = $fmt1(" (Fame %+d.)", d);
    }
    return $add(("BLUNDER EVENT! " + $mod(text, c.name)), note);
  };
  $M.blunder = blunder;
  rules.SLOTS = ["suit", "legs", "boots", "gloves", "cape", "mask", "belt", "weapon", "gizmo"];
  $n.clear(rules.SLOT_OF);
  rules.SLOT_OF.update((($73) => {
    const $r = new $D();
    let s;
    for (const $74 of $73) {
      s = $74;
      $r.set(s, s);
    }
    return $r;
  })(rules.SLOTS));
  rules.LOOT = ["cola", "cola", "bandage", "smoothie", "salts"];
  $n.clear(ITEMS);
  { const $75 = "#f4f0e8", $76 = "#22202a", $77 = "#8a8a98";
    WHITE = $75;
    BLACK = $76;
    GREY = $77;
  }
  $M.WHITE = WHITE;
  $M.BLACK = BLACK;
  $M.GREY = GREY;
  { const $78 = "#c83048", $79 = "#e87830", $80 = "#f0c030";
    RED = $78;
    ORANGE = $79;
    YELLOW = $80;
  }
  $M.RED = RED;
  $M.ORANGE = ORANGE;
  $M.YELLOW = YELLOW;
  { const $81 = "#3a9a50", $82 = "#28a0a0", $83 = "#3868d0", $84 = "#203070";
    GREEN = $81;
    TEAL = $82;
    BLUE = $83;
    NAVY = $84;
  }
  $M.GREEN = GREEN;
  $M.TEAL = TEAL;
  $M.BLUE = BLUE;
  $M.NAVY = NAVY;
  { const $85 = "#7848b0", $86 = "#e878b0", $87 = "#8a5a30";
    PURPLE = $85;
    PINK = $86;
    BROWN = $87;
  }
  $M.PURPLE = PURPLE;
  $M.PINK = PINK;
  $M.BROWN = BROWN;
  { const $88 = "#b8c4d0", $89 = "#e0b040";
    SILVER = $88;
    GOLD = $89;
  }
  $M.SILVER = SILVER;
  $M.GOLD = GOLD;
  DYES = [WHITE, SILVER, GREY, BLACK, RED, ORANGE, YELLOW, GOLD, GREEN, TEAL, BLUE, NAVY, PURPLE, PINK, BROWN];
  $M.DYES = DYES;
  piece = $f((iid, kind, name, shape, cols, price, themes = "", text = "", kw = new $D()) => {
    $set(ITEMS, iid, $dict($d(["kind", kind, "name", name, "shape", shape, "colours", cols, "price", price, "themes", $b.tuple($n.split(themes)), "text", text]), kw));
    return null;
  }, ["iid", "kind", "name", "shape", "cols", "price", "themes", "text"], true);
  $M.piece = piece;
  piece("leotard", "suit", "Leotard", "leotard", [RED, GOLD], 40, "classic", "Where it all began.");
  piece("leo_long", "suit", "Long-Sleeved Leotard", "longleo", [BLUE, WHITE], 45, "classic star", "Room for a nice big emblem.");
  piece("strapless", "suit", "Stage Corset", "strapless", [BLACK, PURPLE], 60, "magic night", "Held up by stage magic.");
  piece("twopiece", "suit", "Crop Top and Trunks", "twopiece", [GREEN, YELLOW], 35, "jungle sport", "For the heroine who may suddenly need the room.");
  piece("bodysuit", "suit", "Bodysuit", "bodysuit", [YELLOW, BLACK], 55, "classic tech", "Neck to ankle, with a contrasting panel.");
  piece("catsuit", "suit", "Catsuit", "bodysuit", [ORANGE, WHITE], 60, "cat night", "Purrfect, says the label.");
  piece("tunic", "suit", "Belted Tunic", "tunic", [WHITE, GOLD], 50, "classic myth", "Very Mount Olympus.");
  piece("jumpsuit", "suit", "Jumpsuit", "jumpsuit", [SILVER, TEAL], 50, "tech space", "Pockets!");
  piece("nurse", "suit", "Candy-Striper Uniform", "uniform", [WHITE, RED], 45, "medic", "The stripes are traditional. The pockets are full of gauze.");
  piece("robe", "suit", "Mystic Robe", "robe", [PURPLE, GOLD], 70, "magic myth", "Embroidered by someone who knew what it meant.");
  $K(piece, null, ["armor_scale", "suit", "Scale Mail Leotard", "scale", [GOLD, RED], 260, "myth classic", "Takes 3 points off every blow."], {gives: $d(["inv", 3])});
  $K(piece, null, ["kevlar", "suit", "Kevlar Suit", "kevlar", [NAVY, BLACK], 420, "tech night", "Takes 5 points off every blow."], {gives: $d(["inv", 5])});
  $K(piece, null, ["powersuit", "suit", "Powered Armour", "armour", [RED, GOLD], 1500, "tech space", "Takes 9 points off every blow and puts a d6 behind hers. Not light on its feet."], {gives: $d(["inv", 9, "heh", 1]), dodge: -2});
  $K(piece, null, ["trench", "suit", "Trench Coat", "trench", ["#b89868", BROWN], 60, "", "Collar up, nobody saw anything."], {civvy: true});
  $K(piece, null, ["sundress", "suit", "Sundress", "sundress", [YELLOW, WHITE], 30, "", "Just somebody visiting her grandmother."], {civvy: true});
  $K(piece, null, ["gown", "suit", "Evening Gown", "gown", [RED, GOLD], 120, "night", "For charity balls and what interrupts them."], {civvy: true});
  $K(piece, null, ["business", "suit", "Business Suit", "business", [GREY, WHITE], 70, "", "Shoulder pads: the armour of 1994."], {civvy: true});
  $K(piece, null, ["tee", "suit", "Squad T-Shirt and Shorts", "tee", [WHITE, ORANGE], 10, "", "From the gift shop. Proceeds to the roof fund."], {civvy: true});
  piece("tights", "legs", "Tights", "tights", [WHITE], 10, "classic", "Bring a spare pair.");
  piece("fishnets", "legs", "Fishnets", "fishnets", [BLACK], 12, "night magic", "A stage tradition.");
  piece("stripes", "legs", "Striped Stockings", "stripes", [RED, WHITE], 14, "medic star", "Candy cane or flag, as you please.");
  piece("leggings", "legs", "Leggings", "leggings", [BLACK], 15, "sport night", "You can actually kick in these.");
  $K(piece, null, ["trousers", "legs", "Trousers", "trousers", [NAVY], 25, "tech", "Pockets, again."], {civvy: true});
  piece("skirt", "legs", "Flared Skirt", "skirt", [RED, WHITE], 20, "classic star", "Shorts underneath, always.");
  $K(piece, null, ["pleats", "legs", "Pleated Battle Skirt", "pleats", [BROWN, GOLD], 45, "myth", "Leather and brass: one point off every blow."], {gives: $d(["inv", 1])});
  piece("tigerlegs", "legs", "Tiger-Striped Tights", "tiger", [ORANGE, BLACK], 18, "cat jungle", "They were on sale.");
  piece("leaflegs", "legs", "Vine Wraps", "vines", [GREEN], 15, "jungle", "Faux. No ferns were harmed.");
  $K(piece, null, ["kneepads", "legs", "Armoured Leggings", "plated", [GREY, RED], 140, "tech space", "Two points off every blow."], {gives: $d(["inv", 2])});
  $K(piece, null, ["pumps", "boots", "Pumps", "pumps", [BLACK], 15, "magic night", "How does she run in those?"], {civvy: true});
  piece("ankleboots", "boots", "Ankle Boots", "ankle", [WHITE, GOLD], 20, "medic cat", "Sensible heel.");
  piece("kneeboots", "boots", "Knee Boots", "knee", [RED, WHITE], 25, "classic star", "The classic. Stripe down the front.");
  piece("thighboots", "boots", "Thigh Boots", "thigh", [BLACK, SILVER], 35, "night", "They take four minutes to get on.");
  piece("combatboots", "boots", "Combat Boots", "combat", [BLACK, GREY], 30, "tech sport", "One more point of damage, where it counts.");
  $K(piece, null, ["sandals", "boots", "Laced Sandals", "sandals", [GOLD], 18, "myth jungle", "Laced to the knee."], {civvy: true});
  $K(piece, null, ["sneakers", "boots", "Sneakers", "sneakers", [WHITE, RED], 15, "sport", "Harder to hit, easier on the arches."], {dodge: 1, civvy: true});
  $K(piece, null, ["skates", "boots", "Rocket Skates", "skates", [PINK, YELLOW], 380, "sport space", "Two harder to hit, and quite loud."], {dodge: 2});
  $K(piece, null, ["jetboots", "boots", "Jet Boots", "jet", [SILVER, RED], 900, "tech space", "Gives FLIGHT to the flightless."], {gives: $d(["flight", 1])});
  piece("shortgloves", "gloves", "Gloves", "short", [WHITE], 10, "classic star medic", "No fingerprints.");
  piece("longgloves", "gloves", "Opera Gloves", "long", [BLACK], 16, "night magic", "For dramatic pointing.");
  piece("gauntlets", "gloves", "Flared Gauntlets", "gauntlets", [RED, GOLD], 30, "classic myth", "They flare. That is the point of them.");
  piece("workgloves", "gloves", "Rubber Work Gloves", "gauntlets", [YELLOW, BLACK], 12, "tech", "Rated to forty thousand volts.");
  $K(piece, null, ["clawgloves", "gloves", "Clawed Gloves", "claws", [ORANGE, WHITE], 160, "cat", "Gives CLAWS: halves armour."], {gives: $d(["claws", 1])});
  $K(piece, null, ["bracelets", "gloves", "Steel Bracelets", "bracelets", [SILVER], 120, "myth star", "One point off every blow, with a ping."], {gives: $d(["inv", 1])});
  piece("leafcuffs", "gloves", "Leaf Cuffs", "bracelets", [GREEN], 12, "jungle", "They grow on you.");
  $K(piece, null, ["powerfists", "gloves", "Power Fists", "fists", [GREY, RED], 650, "tech space", "Another d6: HIT 'EM HARDER."], {gives: $d(["heh", 1])});
  piece("cape", "cape", "Short Cape", "short", [RED, GOLD], 25, "classic star", "Mind the jet engines.");
  piece("longcape", "cape", "Long Cape", "long", [BLACK, PURPLE], 40, "classic magic night", "The lining matters.");
  piece("flagcape", "cape", "Star-Spangled Cape", "flag", [NAVY, WHITE], 45, "star", "Salute it.");
  piece("scarf", "cape", "Long Scarf", "scarf", [WHITE], 15, "sport space", "Streams heroically even indoors.");
  piece("leafcape", "cape", "Leaf Mantle", "leaf", [GREEN, BROWN], 35, "jungle", "Smells of rain.");
  piece("labcoat", "cape", "Doctor's Coat", "coat", [WHITE], 30, "medic tech", "Worn open, for the swish.");
  $K(piece, null, ["wings", "cape", "Feathered Glider Wings", "wings", [WHITE, GOLD], 850, "myth", "Gives FLIGHT."], {gives: $d(["flight", 1])});
  $K(piece, null, ["jetpack", "cape", "Jet Pack", "jetpack", [SILVER, RED], 950, "tech space", "Gives FLIGHT. Do not stand behind."], {gives: $d(["flight", 1])});
  $K(piece, null, ["stealthcloak", "cape", "Stealth Cloak", "long", [NAVY, BLACK], 480, "night", "Three harder to hit."], {dodge: 3});
  piece("domino", "mask", "Domino Mask", "domino", [BLACK], 8, "classic night", "Completely unrecognisable.");
  piece("starmask", "mask", "Star-Spangled Mask", "domino", [NAVY], 10, "classic star", "Two eyeholes and a sense of duty.");
  piece("cowl", "mask", "Cowl", "cowl", [NAVY, WHITE], 20, "classic night", "No peripheral vision whatever.");
  piece("catears", "mask", "Cat-Eared Mask", "catears", [ORANGE, PINK], 15, "cat", "The ears are hers, or so she says.");
  $K(piece, null, ["tiara", "mask", "Tiara", "tiara", [GOLD, RED], 40, "myth star", "Also a fair boomerang."], {whip: 1});
  $K(piece, null, ["visor", "mask", "Visor", "visor", [TEAL], 30, "tech space", "Everything is slightly blue."], {hit: 1});
  $K(piece, null, ["tophat", "mask", "Top Hat", "tophat", [BLACK, PURPLE], 30, "magic", "There is a rabbit. Do not ask."], {whip: 1});
  piece("witchhat", "mask", "Pointed Hat", "witch", [PURPLE, GOLD], 30, "magic night", "Knows its own mind.");
  piece("nursecap", "mask", "Nurse's Cap", "nursecap", [WHITE, RED], 10, "medic", "Pinned on with three pins.");
  $K(piece, null, ["helmet", "mask", "Crash Helmet", "helmet", [RED, WHITE], 150, "tech sport space", "One point off every blow."], {gives: $d(["inv", 1])});
  piece("wreath", "mask", "Wreath of Leaves", "wreath", [GREEN, PINK], 12, "jungle myth", "Watered daily.");
  $K(piece, null, ["psihelm", "mask", "Psi-Shield Circlet", "tiara", [SILVER, TEAL], 420, "tech space magic", "Adds two d6 to a BRAIN BLAST."], {gives: $d(["brain", 2])});
  $K(piece, null, ["sunhat", "mask", "Straw Sun Hat", "sunhat", ["#e8c878", RED], 12, "", "SPF 30."], {civvy: true});
  $K(piece, null, ["shades", "mask", "Sunglasses", "shades", [BLACK], 12, "", "It is Florida."], {civvy: true});
  piece("sash", "belt", "Sash", "sash", [RED], 8, "magic myth jungle", "Tied at the hip.");
  piece("buckle", "belt", "Big Buckle", "buckle", [GOLD, RED], 15, "classic star sport", "A buckle you can see from space.");
  piece("tail", "belt", "Belt and Tail", "tail", [ORANGE, WHITE], 18, "cat", "Good for balance.");
  $K(piece, null, ["medbelt", "belt", "Medical Pouch Belt", "utility", [WHITE, RED], 60, "medic", "Gives FIRST AID."], {gives: $d(["aid", 1])});
  $K(piece, null, ["utility", "belt", "Utility Belt", "utility", [BROWN, GOLD], 140, "tech night", "Gives ALARMS & TRAPS. Something for everything."], {gives: $d(["alarms", 1])});
  piece("chainbelt", "belt", "Chain Belt", "chain", [SILVER], 20, "night myth", "Jingles.");
  $K(piece, null, ["ffbelt", "belt", "Forcefield Belt", "buckle", [TEAL, SILVER], 700, "tech space", "Adds ten points to a FORCEFIELD, or is one."], {gives: $d(["ff", 10])});
  $K(piece, null, ["flagstaff", "weapon", "Parade Staff", "staff", [GOLD, RED], 90, "star", "A d6 more, with a flourish."], {d6: 1, verb: "whacks"});
  $K(piece, null, ["magicstaff", "weapon", "Conjuror's Staff", "orbstaff", [BROWN, PURPLE], 220, "magic", "Adds a d6 to a BLAST, a BIG BLAST and a BRAIN BLAST."], {focus: 1, verb: "whacks"});
  $K(piece, null, ["raygun", "weapon", "Ray Pistol", "raygun", [SILVER, RED], 260, "tech space", "Fires 4d6 at any range. No PP."], {range: 40, shot: "4d6", verb: "zaps"});
  $K(piece, null, ["blaster", "weapon", "Pulse Blaster", "raygun", [GREY, TEAL], 900, "tech space", "Fires 7d6 at any range. No PP."], {range: 40, shot: "7d6", verb: "blasts"});
  $K(piece, null, ["shieldw", "weapon", "Round Shield", "shield", [BLUE, WHITE], 240, "star classic myth", "Three points off every blow."], {gives: $d(["inv", 3])});
  $K(piece, null, ["lasso", "weapon", "Golden Lariat", "lasso", [GOLD], 180, "star myth", "Off-balances better: five, not three."], {trip: 2, verb: "lassoes"});
  $K(piece, null, ["wrench", "weapon", "Three-Foot Wrench", "wrench", [GREY, RED], 80, "tech", "A d6 more. Fits most heads."], {d6: 1, verb: "wrenches"});
  $K(piece, null, ["megaphone", "weapon", "Megaphone", "megaphone", [RED, WHITE], 110, "sport star", "+5 with the Whip."], {whip: 5});
  $K(piece, null, ["umbrella", "weapon", "Trick Umbrella", "umbrella", [BLACK, RED], 130, "night magic", "One harder to hit, and a d6 more."], {d6: 1, dodge: 1, verb: "prods", civvy: true});
  $K(piece, null, ["syringe", "weapon", "Giant Syringe", "syringe", [SILVER, GREEN], 150, "medic", "This may pinch. A d6 more, and a LOVE TAP seldom fails."], {d6: 1, tap: 15, verb: "jabs"});
  $K(piece, null, ["hydrant", "weapon", "Fire Hydrant", "hydrant", [RED, YELLOW], 200, "sport", "Needs MUSCLES of 31. Two d6 more."], {d6: 2, muscles: 31, verb: "clobbers"});
  $K(piece, null, ["wristradio", "gizmo", "Wrist Radio", "watch", [GOLD], 30, "tech classic", "Keeps the Squad in step: she is better at combining attacks."], {radio: true});
  $K(piece, null, ["pendant", "gizmo", "Crystal Pendant", "pendant", [PURPLE], 240, "magic myth", "One more PP back each round."], {regen: 1});
  $K(piece, null, ["nightgoggles", "gizmo", "Night Goggles", "goggles", [GREEN], 70, "night tech", "Gives SEE IN THE DARK."], {gives: $d(["dark", 1])});
  $K(piece, null, ["medkit", "gizmo", "Shoulder Bag", "bag", [WHITE, RED], 60, "medic", "Adds 1d6 to First Aid."], {aid: 1});
  $K(piece, null, ["battery", "gizmo", "Battery Pack", "pack", [YELLOW, BLACK], 520, "tech space", "Three more PP back each round. Hums."], {regen: 3});
  $K(piece, null, ["camera", "gizmo", "Camera", "camera", [BLACK, SILVER], 60, "", "Gives DETECTIVE WORK."], {gives: $d(["sleuth", 1]), civvy: true});
  $K(piece, null, ["luckycharm", "gizmo", "Lucky Bracelet", "watch", [PINK], 300, "classic cat", "One to hit, one to dodge."], {hit: 1, dodge: 1});
  $K(piece, null, ["holobelt", "gizmo", "Image Inducer", "pendant", [TEAL], 800, "tech space", "Gives INVISIBILITY."], {gives: $d(["invis", 1])});
  simple = $f((iid, name, price, text, kw = new $D()) => {
    $set(ITEMS, iid, $dict($d(["kind", "misc", "name", name, "price", price, "text", text]), kw));
    return null;
  }, ["iid", "name", "price", "text"], true);
  $M.simple = simple;
  $K(simple, null, ["cola", "Orange Fizz", 12, "30 PP back."], {use: "points", amount: "30", verb: "drinks"});
  $K(simple, null, ["smoothie", "Power Smoothie", 35, "80 PP back."], {use: "points", amount: "80", verb: "drinks"});
  $K(simple, null, ["bandage", "Bandages", 15, "2d6+4 HTK back."], {use: "heal", amount: "2d6+4", verb: "uses"});
  $K(simple, null, ["trauma", "Trauma Kit", 60, "6d6+10 HTK back; brings round the fallen."], {use: "heal", amount: "6d6+10", verb: "uses", revive: true});
  $K(simple, null, ["sewkit", "Sewing Kit", 30, "Mends everything one heroine has on. There is solder in it."], {use: "mend", verb: "uses"});
  $K(simple, null, ["salts", "Smelling Salts", 20, "Brings round someone out cold."], {use: "salts", verb: "uses"});
  $K(simple, null, ["evergreen", "Evergreen Capsule", 0, "Twenty years off, for an hour or so: all PP and HTK back. Moreish."], {use: "evergreen", verb: "swallows"});
  for (const $90 of [["coat", "Outsize Trench Coat", "Size eighteen, long, with German cigarette cards in the lining."], ["list", "Shopping List", "\"These are the ingredients that you are to get.\" Six chemicals with long names, and at the bottom: FARWELL LABS, PALOMA AND EDGEWATER."], ["labpass", "Farwell Labs Pass", "For the night entrance."], ["wingpass", "Red Wing Pass", "Opens the experimental wing."], ["matchbook", "Golden Palms Matchbook", "A telephone number inside, disconnected, and \"Canasta, Thurs.\""], ["formula", "Antidote Formula", "Three pages of it, in a very neat hand."], ["antidote", "Evergreen Antidote", "Forty doses, in a picnic flask."], ["ticket", "Gator Kingdom Season Ticket", "Admits one. Expired 1987. The turnstile is not fussy."], ["photo", "Old Photograph", "Three girls on a farm gate, summer of 1936. The tall one in the middle is laughing."], ["gearkey", "Brass Crank", "The crank for the big fibreglass gator's jaws."], ["keycard", "Lair Keycard", "A photograph of Dr. Vandergeist, blinking."]]) {
    const $91 = $u($90);
    _iid = $91[0];
    _name = $91[1];
    _text = $91[2];
    $set(ITEMS, _iid, $d(["kind", "quest", "name", _name, "price", 0, "text", _text]));
  }
  TEARS = ["suit", "legs", "boots", "gloves", "cape", "mask", "belt", "gizmo"];
  $M.TEARS = TEARS;
  GLASS = new $S(["visor", "shades", "goggles", "watch", "pendant", "camera", "helmet", "tiara"]);
  $M.GLASS = GLASS;
  METAL = new $S(["armour", "scale", "plated", "fists", "jet", "jetpack", "bracelets", "utility", "chain", "pack", "skates"]);
  $M.METAL = METAL;
  make_torn = () => {
    let iid, it, shape, word, bad, armour;
    for (const $92 of $b.list(ITEMS.items())) {
      const $93 = $u($92);
      iid = $93[0];
      it = $93[1];
      if ((!$in($get(it, "kind"), TEARS) || $T(it.get("torn")) || $in((iid + "~"), ITEMS))) {
        continue;
      }
      shape = $get(it, "shape");
      word = ($in(shape, GLASS) ? "Cracked" : ($in(shape, METAL) ? "Dented" : "Torn"));
      bad = (($94) => {
        const $r = new $D();
        let k, v;
        for (const $95 of $94) {
          const $96 = $u($95);
          k = $96[0];
          v = $96[1];
          if (!(!(k === "gives" || k === "hit" || k === "regen" || k === "aid" || k === "radio"))) continue;
          $r.set(k, v);
        }
        return $r;
      })(it.items());
      armour = Math.floor(it.get("gives", $d([])).get("inv", 0) / 2);
      $set(ITEMS, (iid + "~"), $dict(bad, $d(["name", $fmt("%s %s", [word, $get(it, "name")]), "shape", (shape + "~"), "price", Math.floor($get(it, "price") / 4), "torn", iid, "dodge", $min2(0, it.get("dodge", 0)), "gives", (armour ? $d(["inv", armour]) : $d([])), "text", $fmt("%s in the line of duty.%s It wants mending.", [word, (armour ? $fmt1(" It only takes %d off a blow now.", armour) : (($T(it.get("gives")) || $T(it.get("hit")) || $T(it.get("regen"))) ? " It does nothing but look sorry for itself." : ""))])])));
    }
    return null;
  };
  $M.make_torn = make_torn;
  tear = (c, dmg, rng) => {
    let whole, s, iid;
    if (((dmg < 15) || (rng.randint(1, 100) > Math.min(25, Math.floor(dmg / 3))))) {
      return null;
    }
    whole = (($97) => {
      const $r = [];
      let s;
      for (const $98 of $97) {
        s = $98;
        if (!(($T(c.equip.get(s)) && !($T($get(ITEMS, $get(c.equip, s)).get("torn")))))) continue;
        $r.push(s);
      }
      return $r;
    })(TEARS);
    if (!$T(whole)) {
      return null;
    }
    s = rng.choice(whole);
    iid = $get(c.equip, s);
    $set(c.equip, s, (iid + "~"));
    if ($in(iid, c.dyes)) {
      $set(c.dyes, (iid + "~"), $b.list($get(c.dyes, iid)));
    }
    return $get($get(ITEMS, iid), "name");
  };
  $M.tear = tear;
  torn_by = (c) => {
    return (($99) => {
      const $r = [];
      let s;
      for (const $100 of $99) {
        s = $100;
        if (!($T(ITEMS.get(c.equip.get(s), $d([])).get("torn")))) continue;
        $r.push(s);
      }
      return $r;
    })(TEARS);
  };
  $M.torn_by = torn_by;
  mend_worn = (c, s) => {
    let bad, good;
    bad = $get(c.equip, s);
    {
      const $101 = $get($get(ITEMS, bad), "torn");
      $set(c.equip, s, $101);
      good = $101;
    }
    if ($in(bad, c.dyes)) {
      $set(c.dyes, good, $n.pop(c.dyes, bad));
    }
    return $get($get(ITEMS, good), "name");
  };
  $M.mend_worn = mend_worn;
  all_torn = (g) => {
    return $add((($102) => {
      const $r = [];
      let c, s;
      for (const $103 of $102) {
        c = $103;
        for (const $104 of torn_by(c)) {
          s = $104;
          $r.push([c, s, $get(c.equip, s)]);
        }
      }
      return $r;
    })(g.party), (($105) => {
      const $r = [];
      let n, iid;
      for (const $106 of $105) {
        const $107 = $u($106);
        n = $107[0];
        iid = $107[1];
        if (!($T($get(ITEMS, iid).get("torn")))) continue;
        $r.push([null, n, iid]);
      }
      return $r;
    })($b.enumerate(g.st.wardrobe)));
  };
  $M.all_torn = all_torn;
  mend_price = (iid) => {
    return Math.max(5, Math.floor($get($get(ITEMS, $get($get(ITEMS, iid), "torn")), "price") / 8));
  };
  $M.mend_price = mend_price;
  mend = (g, job) => {
    let c, where, iid;
    {
      const $108 = job;
      const $109 = $u($108);
      c = $109[0];
      where = $109[1];
      iid = $109[2];
    }
    if ($T(c)) {
      return mend_worn(c, where);
    }
    $set(g.st.wardrobe, where, $get($get(ITEMS, iid), "torn"));
    return $get($get(ITEMS, $get($get(ITEMS, iid), "torn")), "name");
  };
  $M.mend = mend;
  other_form = (iid) => {
    return $or(ITEMS.get(iid, $d([])).get("torn"), () => (iid + "~"));
  };
  $M.other_form = other_form;
  make_torn();
  describe = (iid) => {
    let it, text;
    it = $get(ITEMS, iid);
    text = it.get("text", "");
    if ($T(it.get("themes"))) {
      text = $iadd(text, (("\nTheme: " + $n.join(", ", $get(it, "themes"))) + "."));
    }
    if ($T(it.get("civvy"))) {
      text = $iadd(text, "\nOrdinary clothes: fine for a disguise.");
    }
    return text;
  };
  $M.describe = describe;
  $n.clear(rules.MONSTERS);
  foe = $f((kid, name, plural, art, level, hp, ac, dmg, brains = 8, inv = 0, acts = 1, kw = new $D()) => {
    $set(rules.MONSTERS, kid, $dict($d(["name", name, "plural", plural, "art", art, "level", level, "hp", hp, "ac", ac, "hits", 1, "dmg", dmg, "brains", brains, "inv", inv, "acts", acts, "xp", $n.pop(kw, "xp", $mul(220, level)), "gold", $n.pop(kw, "gold", $fmt1("%dd20", level)), "group", [1, 3]]), kw));
    return null;
  }, ["kid", "name", "plural", "art", "level", "hp", "ac", "dmg", "brains", "inv", "acts"], true);
  $M.foe = foe;
  $K(foe, null, ["goon", "Family Goon", "Family Goons", "goon", 1, "5d6+20", 4, "5d6+9", 7], {mook: true});
  $K(foe, null, ["gunsel", "Triggerman", "Triggermen", "gunsel", 2, "5d6+24", 5, "9d6", 8], {mook: true, range: true, shoots: "shoots at"});
  foe("bruiser", "Leg-Breaker", "Leg-Breakers", "bruiser", 2, "10d6+42", 4, "12d6", 5);
  $K(foe, null, ["labrat", "Enormous Lab Rat", "Enormous Lab Rats", "labrat", 1, "5d6+17", 6, "5d6+7", 3], {mook: true});
  $K(foe, null, ["drone", "Security Drone", "Security Drones", "drone", 2, "7d6+17", 8, "9d6"], {robot: true, range: true, shoots: "zaps"});
  $K(foe, null, ["guardbot", "Guard Robot", "Guard Robots", "guardbot", 3, "14d6+68", 4, "14d6"], {robot: true, inv: 5});
  $K(foe, null, ["creeper", "Runaway Geranium", "Runaway Geraniums", "creeper", 3, "14d6+51", 3, "12d6", 2], {hold: 50});
  $K(foe, null, ["blob", "Spilled Experiment", "Spilled Experiments", "spill", 2, "14d6+34", 3, "9d6", 1], {all: [25, "6d6", "splashes everybody!"]});
  foe("youngster", "Made-Young Man", "Made-Young Men", "youngster", 3, "14d6+42", 6, "14d6", 9);
  $K(foe, null, ["moll", "Gun Moll", "Gun Molls", "moll", 3, "10d6+42", 7, "14d6", 11], {range: true, shoots: "sprays lead at"});
  $K(foe, null, ["silk", "Silk-Suit Bodyguard", "Silk-Suit Bodyguards", "silk", 4, "17d6+68", 6, "16d6", 10], {inv: 3});
  $K(foe, null, ["gator", "Alligator", "Alligators", "gator", 3, "14d6+68", 4, "14d6", 2], {inv: 3, hold: 30});
  $K(foe, null, ["gatorman", "Gator-Man", "Gator-Men", "gatorman", 4, "17d6+85", 5, "16d6", 5], {inv: 4});
  $K(foe, null, ["mascot", "Animatronic Mascot", "Animatronic Mascots", "mascot", 4, "17d6+85", 4, "16d6"], {robot: true, inv: 5, all: [20, "7d6", "plays the Gator Kingdom song, very loudly!"]});
  $K(foe, null, ["henchman", "Henchman", "Henchmen", "henchman", 4, "10d6+34", 6, "14d6+7", 8], {mook: true, range: true, shoots: "fires a ray rifle at"});
  $K(foe, null, ["warbot", "War Robot", "War Robots", "warbot", 6, "24d6+119", 5, "21d6"], {robot: true, inv: 8});
  $K(foe, null, ["dupcol", "Columbia Duplicate", "Columbia Duplicates", "dup_columbia", 6, "21d6+135", 9, "23d6"], {robot: true, inv: 8});
  $K(foe, null, ["dupmar", "Marmalade Duplicate", "Marmalade Duplicates", "dup_marmalade", 6, "18d6+90", 11, "21d6"], {robot: true, inv: 4, acts: 2});
  $K(foe, null, ["dupkil", "Kilowatt Duplicate", "Kilowatt Duplicates", "dup_kilowatt", 6, "18d6+75", 8, "18d6"], {robot: true, inv: 5, range: true, shoots: "blasts", all: [35, "12d6", "lets go a burst of lightning!"]});
  $K(foe, null, ["hilda", "Iron Hilda", "Iron Hildas", "hilda", 5, "460", 7, "18d6", 10], {inv: 6, acts: 2, unique: true, proper: true, hit: 8, xp: 3000, gold: "0", all: [15, "7d6", "throws a laboratory bench across the room!"]});
  $K(foe, null, ["mama", "Mama Bellacosa", "Mama Bellacosas", "mama", 6, "500", 8, "21d6", 15], {inv: 4, acts: 2, unique: true, proper: true, hit: 8, xp: 4200, gold: "0", range: true, shoots: "swings a tommy gun at", all: [20, "9d6", "tells everybody to sit down and eat!"]});
  $K(foe, null, ["snapper", "Old Snapper", "Old Snappers", "snapper", 6, "540", 4, "22d6", 2], {inv: 8, acts: 2, unique: true, proper: true, hit: 8, xp: 4200, gold: "0", hold: 40});
  $K(foe, null, ["colossal", "Colossal Marmalade", "Colossal Marmalades", "colossal", 8, "780", 5, "30d6"], {robot: true, inv: 10, acts: 2, unique: true, proper: true, hit: 8, xp: 6000, gold: "0", all: [30, "13d6", "coughs up a fur ball the size of a car!"]});
  $K(foe, null, ["vander", "Dr. Vandergeist", "Dr. Vandergeists", "exosuit", 8, "880", 6, "28d6", 30], {inv: 9, acts: 2, unique: true, proper: true, hit: 8, xp: 8000, gold: "0", range: true, shoots: "fires a gauntlet at", all: [35, "16d6", "sweeps the room with his Geist-Ray!"]});
  rules.HOOKS.update($d(["new_character", new_character, "start_hp", start_hp, "level_up", level_up, "sp", max_pp, "save", save, "take", take]));
}
