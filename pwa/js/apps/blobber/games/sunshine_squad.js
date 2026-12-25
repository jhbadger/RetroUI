// Written by tools/port_blobber.py from the Python Blobber's sunshine_squad.py: change that instead.
import { $K, $S, $T, $add, $attr, $b, $caught, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $getattr, $iadd, $in, $le, $lt, $min2, $mod, $mul, $n, $or, $set, $slice, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let json, os, rules, INK_HI, picture_view, scene_with, Character, ITEMS, roll, WardrobeMode, w, R, lv, A, BuildMode, create, use_on, WARDROBE, CHROME, HELP, WORDS, heroine, PARTY, PLAIN, FASHIONS, GADGETS, HQ_THEME, HQ_MAP, HQ_LEGEND, MUSIC, VIEW_HQ, _saved, saved_party, squad_art, reward, closet, den, bunks, boutique, interview, slip_by, disguised, FIELD, field_powers, cast_menu, use_power, phase, locked_door, search, step, use_item, wipe, sheet, HOOKS;
  json = $shell.json;
  $M.json = json;
  os = $shell.os;
  $M.os = os;
  rules = $req("rules");
  $M.rules = rules;
  INK_HI = $req("game").INK_HI;
  $M.INK_HI = INK_HI;
  picture_view = $req("modes").picture_view;
  scene_with = $req("modes").scene_with;
  $M.picture_view = picture_view;
  $M.scene_with = scene_with;
  Character = $req("rules").Character;
  ITEMS = $req("rules").ITEMS;
  roll = $req("rules").roll;
  $M.Character = Character;
  $M.ITEMS = ITEMS;
  $M.roll = roll;
  WardrobeMode = $req("wardrobe").WardrobeMode;
  $M.WardrobeMode = WardrobeMode;
  w = $req("words").w;
  $M.w = w;
  R = $req("sunshine_rules");
  $M.R = R;
  lv = $req("sunshine_rules").lv;
  $M.lv = lv;
  A = $req("sunshine_art");
  $M.A = A;
  BuildMode = $req("sunshine_build").BuildMode;
  create = $req("sunshine_build").create;
  $M.BuildMode = BuildMode;
  $M.create = create;
  use_on = $req("sunshine_combat").use_on;
  $M.use_on = use_on;
  WARDROBE = $req("sunshine_doll").WARDROBE;
  $M.WARDROBE = WARDROBE;
  CHROME = $d(["background", "halftone", "bg_shade", 0.95, "frame", "comicframe", "bevel", ["#ffffff", "#102848"], "moss", false, "ornament", "sun_ornament", "paper", ["#f8ecc8", "#e0a860"], "roller", ["#8a1830", "#f07088"]]);
  $M.CHROME = CHROME;
  HELP = "Walk: arrow keys or W A S D (Q and E step sideways).\nEnter or Space: deal with what's in front of you, or here.\nC: %s.   1-6: a heroine's sheet; then C for her wardrobe.\nM: map.   F: search.   Esc: the game menu.\n\nEverything in a fight costs Power Points (PP), and blows take PP before Hits To Kill (HTK). PP come back as you walk.\nHaymaker: double damage, if it comes off. Off-balance: easier to hit, and harder. Love Tap: puts out anyone without powers. The Whip: a stern word, and Style helps.\nCombine attacks: two or more on the same foes, as one blow, so armour only helps them once.\nDo It Twice, if she's quick. A Blunder Point makes sure, but at night you may have to pay for it.";
  $M.HELP = HELP;
  WORDS = $d(["continue", "The story so far...", "new_game", "Start at issue #1", "credit", "After the rules of Super Babes", "money", "dollars", "found_money", "The police find %d dollars in the reward fund.", "chest_money", "Inside is %d dollars.", "magic", "power", "Magic", "Powers", "points", "Power Points", "Points", "Power Points", "pts", "PP", "sp", "PP", "cast", "Use a power", "casts", "uses", "cast_short", "Power", "who_casts", "Who uses a power?", "none_cast", "Nobody has a power that would help here.", "too_few", "%s is too worn out to do that.", "help_cast", "use a power", "class", "Kind", "roster_ac", "Inv", "roster_hits", "HTK", "can_train", "%s has made a new level! See the board at the beach house.", "trainable", "New level!", "is_killed", "%s goes down!", "ok", "Fighting fit", "asleep", "Out cold", "dead", "Down", "poisoned", "Woozy", "paralyzed", "Stunned", "is_poisoned", "%s feels woozy!", "is_cured", "%s feels better.", "poison_kills", "%s goes down!", "guild", "the beach house", "Guild", "The Squad Board", "g_train", "Make new levels", "g_add", "Call somebody in", "g_remove", "Leave somebody at %s", "g_create", "Try out a new recruit", "g_order", "Change who stands where", "g_retire", "Let a reserve go", "training", "A New Level!", "temple", "Mercy General", "shop", "The Blue Flamingo", "heal_wounds", "Treat everyone", "raise", "Admit", "healed", "Dr. Reyes stitches, splints and tuts."]);
  $M.WORDS = WORDS;
  rules.skilled = ((c, what) => $T(((what === "traps" || what === "locks") ? lv(c, "alarms") : lv(c, "sleuth"))));
  heroine = $f((name, origin, kind, stats, pow, hp = 4, pack = []) => {
    let look, wear, dyes;
    {
      const $1 = $get(A.SQUAD, name);
      const $2 = $u($1);
      look = $2[0];
      wear = $2[1];
      dyes = $2[2];
    }
    return $d(["name", name, "race", origin, "cls", kind, "gear", (($3) => {
      const $r = [];
      let s;
      for (const $4 of $3) {
        s = $4;
        if (!$in(s, wear)) continue;
        $r.push($get(wear, s));
      }
      return $r;
    })(rules.SLOTS), "pack", $b.list(pack), "set", $dict($b.zip((($5) => {
      const $r = [];
      let k, _;
      for (const $6 of $5) {
        const $7 = $u($6);
        k = $7[0];
        _ = $7[1];
        $r.push(k);
      }
      return $r;
    })(R.STATS), stats), $d(["pow", pow, "look", look, "dyes", dyes, "bp", 0, "extra", $d(["htk", hp])]))]);
  }, ["name", "origin", "kind", "stats", "pow", "hp", "pack"]);
  $M.heroine = heroine;
  PARTY = [$K(heroine, null, ["Columbia", "Government", "Powerhouse", [76, 51, 20, 16, 12, 21, 16], $d(["inv", 10, "flight", 1, "heh", 2, "talk", 1])], {pack: ["bandage"]}), $K(heroine, null, ["Marmalade", "Genetic Quirk", "Acrobat", [35, 40, 52, 18, 12, 15, 18], $d(["claws", 1, "inv", 4, "dark", 1, "acro", 1, "stealth", 1, "heh", 1, "martial", 1])], {pack: ["cola"]}), $K(heroine, null, ["Fern", "Scientific Accident", "Giantess", [40, 45, 14, 13, 10, 14, 15], $d(["growth", 5, "inv", 10, "heh", 1])], {pack: ["cola"]}), $K(heroine, null, ["Kilowatt", "Scientific Accident", "Blaster", [15, 25, 21, 16, 16, 21, 16], $d(["blast", 8, "big", 8, "ff", 15, "suck", 1, "flight", 1])], {pack: ["cola", "cola"]}), $K(heroine, null, ["Calamine", "Supernatural Accident", "Medic", [12, 31, 18, 18, 18, 31, 20], $d(["heal", 3, "brain", 5, "aid", 1, "ff", 15, "talk", 1])], {pack: ["salts", "bandage", "trauma"]}), $K(heroine, null, ["Midnight Rose", "Supernatural Pupil", "Mystic", [10, 25, 20, 20, 20, 31, 20], $d(["brain", 8, "read", 1, "invis", 1, "xray", 1, "stealth", 1, "alarms", 1, "costume", 1])], {pack: ["cola", "cola"]})];
  $M.PARTY = PARTY;
  $set(WARDROBE, "start", ["tee", "tee", "sundress", "sundress", "trench", "business", "sunhat", "shades", "leotard", "cape", "domino", "tights", "leggings", "skirt", "trousers", "sneakers", "pumps", "longgloves", "scarf", "sash"]);
  PLAIN = ["stucco_a", "stucco_b", "stucco_c"];
  $M.PLAIN = PLAIN;
  FASHIONS = ["leotard", "leo_long", "strapless", "twopiece", "bodysuit", "catsuit", "tunic", "jumpsuit", "nurse", "robe", "armor_scale", "trench", "sundress", "gown", "business", "tights", "fishnets", "stripes", "leggings", "trousers", "skirt", "pleats", "tigerlegs", "leaflegs", "pumps", "ankleboots", "kneeboots", "thighboots", "combatboots", "sandals", "sneakers", "shortgloves", "longgloves", "gauntlets", "bracelets", "leafcuffs", "cape", "longcape", "flagcape", "scarf", "leafcape", "labcoat", "domino", "starmask", "cowl", "catears", "tiara", "tophat", "witchhat", "nursecap", "wreath", "sunhat", "shades", "sash", "buckle", "tail", "chainbelt", "lasso", "umbrella", "flagstaff", "luckycharm"];
  $M.FASHIONS = FASHIONS;
  GADGETS = ["kevlar", "powersuit", "kneepads", "skates", "jetboots", "workgloves", "clawgloves", "powerfists", "jetpack", "stealthcloak", "visor", "helmet", "psihelm", "utility", "medbelt", "ffbelt", "raygun", "blaster", "shieldw", "wrench", "megaphone", "syringe", "wristradio", "nightgoggles", "medkit", "battery", "camera", "holobelt"];
  $M.GADGETS = GADGETS;
  HQ_THEME = $d(["wall", "hq_wall", "door", "hq_door", "floor", "hq_floor", "ceil", "hq_ceil", "ambient", 6.0, "variants", [["hq_window", 0.3]]]);
  $M.HQ_THEME = HQ_THEME;
  HQ_MAP = ["###D##CC##M##", "#....#..#...#", "#....#..#...#", "###+##++##+##", "R...........B", "#.k..t...d..B", "##+##ooo##+##", "#...#ooo#...#", "#.J.#ooo#...X", "#####ooo#####"];
  $M.HQ_MAP = HQ_MAP;
  HQ_LEGEND = $d(["o", $d(["solid", true, "wall", "hq_window"]), "D", $d(["solid", true, "wall", "hq_den", "hook", "den"]), "C", $d(["solid", true, "wall", "hq_closet", "hook", "closet"]), "M", $d(["solid", true, "wall", "hq_map", "hook", "briefing"]), "R", $d(["solid", true, "wall", "hq_board", "shop", "guild", "name", "The Squad Board", "art", "whole_squad", "backdrop", "hq_wall", "greeting", "Six photographs, a rota for the washing up, and a list of who has made a new level. New levels bring Character Points: spend them in the Danger Den, north-west."]), "B", $d(["solid", true, "wall", "hq_bunks", "shop", "bunks", "name", "The Bunks"]), "t", $d(["sprite", "potplant"])]);
  $M.HQ_LEGEND = HQ_LEGEND;
  MUSIC = $d(["title", $d(["tempo", 330, "bar", 8, "chords", "Em Em Am Em  C B Em B", "lead", ["square", 0.25, 0.06], "melody", "\n            E4 E4 G4 A4 B4 - A4 G4   | B4 - E5 - D5 B4 A4 G4  |\n            A4 A4 C5 D5 E5 - D5 C5   | B4 - - - G4 - - -      |\n            C5 - G4 - C5 D5 E5 -     | D#5 - B4 - F#4 - A4 -  |\n            G4 - B4 A4 G4 - F#4 -    | B4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 . R2 R2 F2 . R2 ."], ["square", 0.125, 0.025, ". T4 F4 . . T4 F4 ."]], "drums", "k h s k k h s h"]), "hq", $d(["tempo", 200, "bar", 8, "chords", "F Dm Gm C  F Dm Bb C", "lead", ["triangle", 0.5, 0.09], "melody", "\n            A4 - C5 - - - A4 -    | F4 - - - D4 - F4 -    |\n            G4 - Bb4 - - - D5 -   | C5 - - - - - . .      |\n            A4 - C5 - F5 - E5 -   | D5 - - - A4 - - -     |\n            Bb4 - D5 - C5 - Bb4 - | G4 - - - . . . .", "voices", [["triangle", 0.5, 0.18, "R2 - - F2 - - R2 -"], ["square", 0.125, 0.02, ". . T4 . . T4 . ."]], "drums", "k . h . s . h h"]), "city", $d(["tempo", 250, "bar", 8, "chords", "Am F G Am  Am F G E", "lead", ["square", 0.25, 0.055], "melody", "\n            A4 - . C5 . E5 - -    | F5 - E5 - C5 - - -    |\n            D5 - . B4 . G4 - -    | A4 - - - - - . .      |\n            A4 - . C5 . E5 - -    | A5 - G5 - F5 - E5 -   |\n            D5 - . E5 . D5 - B4   | G#4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 R2 R3 R2 R2 R3 R2 R3"], ["square", 0.125, 0.02, "T4 . . T4 . . F4 ."]], "drums", "k . s . k k s ."]), "lab", $d(["tempo", 210, "bar", 8, "chords", "Em Em C B  Em Am B Em", "lead", ["square", 0.125, 0.05], "melody", "\n            E4 . G4 . A#4 - B4 -  | . . E4 . G4 - F#4 -   |\n            C4 . E4 . G4 - A4 -   | F#4 - - - . . . .     |\n            E4 . G4 . B4 - E5 -   | C5 . A4 . E4 - - -    |\n            D#4 . F#4 . A4 - C5 - | B4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . . R2 . . F2 ."]], "drums", "k . h . h . s h"]), "palms", $d(["tempo", 230, "bar", 8, "chords", "Dm G C Am  Dm G C A", "lead", ["triangle", 0.5, 0.09], "melody", "\n            F4 - A4 - - C5 - -    | B4 - - A4 - - G4 -    |\n            E4 - G4 - - B4 - -    | A4 - - - - - . .      |\n            F4 - A4 - - D5 - -    | C5 - - B4 - - A4 -    |\n            G4 - - E4 - - - -     | C#5 - - - . . . .", "voices", [["triangle", 0.5, 0.18, "R2 - - F2 F2 - - R2"], ["square", 0.125, 0.02, "T4 . F4 . . T4 . F4"]], "drums", "h . h s . h s ."]), "gator", $d(["tempo", 270, "bar", 8, "chords", "Gm Gm Cm Gm  Eb D Gm D", "lead", ["square", 0.125, 0.06], "melody", "\n            G4 D4 G4 Bb4 D5 - Bb4 - | G4 - F4 - D4 - - -    |\n            C5 G4 C5 Eb5 G5 - Eb5 - | D5 - Bb4 - G4 - - -   |\n            Eb5 - Bb4 - G4 - Bb4 -  | A4 - F#4 - D4 - F#4 - |\n            G4 Bb4 D5 G5 F5 - D5 -  | A4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R2 . F2 ."]], "drums", "k . s . k . s h"]), "lair", $d(["tempo", 190, "bar", 8, "chords", "Cm Ab G Cm  Fm Cm G G", "lead", ["square", 0.25, 0.05], "melody", "\n            C4 - - Eb4 G4 - - -   | Ab4 - - G4 Eb4 - - -  |\n            B3 - - D4 G4 - F4 -   | Eb4 - - - C4 - - -    |\n            F4 - - Ab4 C5 - - -   | G4 - - Eb4 C4 - - -   |\n            D4 - F4 - Ab4 - B4 -  | G4 - - - . . . .", "voices", [["triangle", 0.5, 0.22, "R2 R2 . R2 . R2 R2 ."], ["square", 0.125, 0.02, ". . T4 . . . F4 ."]], "drums", "k . k . s . . ."]), "combat", $d(["tempo", 340, "bar", 8, "chords", "A A D A  E D A E", "lead", ["square", 0.25, 0.06], "melody", "\n            A4 - C#5 A4 E5 - C#5 -  | A4 C#5 E5 A5 G5 - E5 - |\n            D5 - F#5 D5 A5 - F#5 -  | E5 - C#5 - A4 - - -    |\n            E5 - G#5 E5 B5 - G#5 -  | A5 - F#5 - D5 - F#5 -  |\n            E5 C#5 A4 C#5 E5 - A5 - | G#5 - - - E5 - - -", "voices", [["triangle", 0.5, 0.22, "R2 R3 R2 R3 R2 R3 F2 F3"], ["square", 0.125, 0.025, "T4 . F4 . T4 . F4 ."]], "drums", "k h s h k k s s"]), "victory", $d(["tempo", 260, "bar", 8, "loop", false, "chords", "C F G C", "lead", ["square", 0.25, 0.07], "melody", "\n            G4 - C5 - E5 - G5 -   | A5 - F5 - C5 - A5 -   |\n            B5 - - G5 - - D6 -    | C6 - - - - - . .", "voices", [["triangle", 0.5, 0.22, "R2 - R2 - R2 - R2 -"], ["square", 0.25, 0.03, "T4 - F4 - T4 - F4 -"]], "drums", "k . s . k k s ."])]);
  $M.MUSIC = MUSIC;
  VIEW_HQ = $K(picture_view, null, ["dottie_face"], {texture: "hq_window"});
  $M.VIEW_HQ = VIEW_HQ;
  _saved = $d([]);
  $M._saved = _saved;
  saved_party = (g) => {
    let key, f, party;
    try {
      key = [g.save_path, os.stat(g.save_path).st_mtime_ns];
      if (!$in(key, _saved)) {
        f = $shell.open(g.save_path);
        party = (($8) => {
          const $r = [];
          let c;
          for (const $9 of $8) {
            c = $9;
            $r.push(Character.from_dict(c));
          }
          return $r;
        })($get(json.load(f), "party"));
        f.close();
        $n.clear(_saved);
        $set(_saved, key, party);
      }
      return $get(_saved, key);
    } catch ($e) {
      if (!$caught($e, ["OSError", "ValueError", "KeyError", "TypeError", "AttributeError"])) throw $e;
      return null;
    }
    return null;
  };
  $M.saved_party = saved_party;
  squad_art = (g, name) => {
    let party;
    if ((name === "sun_title")) {
      party = saved_party(g);
    } else if (((name === "whole_squad") && $T(g.st))) {
      party = g.party;
    } else {
      return null;
    }
    return ($T(party) ? A.squad_picture(party, (name === "sun_title")) : null);
  };
  $M.squad_art = squad_art;
  reward = (g, xp, text, fame = 0) => {
    let each;
    g.award_xp(xp);
    if ($T(fame)) {
      g.set_flag("squad_fame", $add($or(g.flag("squad_fame"), () => 0), fame));
    }
    g.sound.play("level");
    each = Math.floor(xp / Math.max(1, $b.len(g.living())));
    return $fmt("%s\n\n(%d experience each%s.)", [text, each, ($T(fame) ? ", and a little more FAME" : "")]);
  };
  $M.reward = reward;
  closet = (g, sq, nxt) => {
    g.push($K(WardrobeMode, null, [0], {title: "The costume room", then: nxt}));
    return null;
  };
  $M.closet = closet;
  den = (g, sq, nxt) => {
    let pick;
    pick = (i) => {
      let c, back;
      c = $get(g.party, i);
      back = (() => den(g, sq, nxt));
      g.push(BuildMode(c, (() => [g.save(), back()]), back));
      return null;
    };
    $K(g.ask, g, ["The Danger Den", (($11) => {
      const $r = [];
      let i, c;
      for (const $12 of $11) {
        const $13 = $u($12);
        i = $13[0];
        c = $13[1];
        $r.push([$fmt("%s\t%d CP", [c.name, $sub(R.budget(c), R.cost(c))]), i]);
      }
      return $r;
    })($b.enumerate(g.party)), pick, "The old racquetball court, with lasers. A heroine can practise here until something gives: usually a wall. Who trains?"], {on_cancel: nxt, view: $K(picture_view, null, ["whole_squad"], {texture: "hq_den"})});
    return null;
  };
  $M.den = den;
  bunks = (g, sq) => {
    let view, pick, n;
    view = $K(picture_view, null, ["dottie_face"], {texture: "hq_bunks"});
    pick = (v) => {
      let lines, c, text, down, jobs, done, job, l, note;
      if (!$T(v)) {
        return null;
      }
      lines = [];
      for (const $14 of g.party) {
        c = $14;
        if ((c.status === "dead")) {
          continue;
        }
        c.status = "ok";
        c.sp = c.maxsp;
        c.hp = $min2(c.maxhp, (c.hp + Math.max(8, Math.floor(c.maxhp / 2))));
        $n.pop(c.extra, "aided", null);
        $n.pop(c.extra, "stiff", null);
        note = R.blunder(g, c);
        if ($T(note)) {
          $n.append(lines, note);
        }
      }
      g.set_flag("rested", ($or(g.flag("rested"), () => 0) + 1));
      g.save();
      g.sound.play("heal");
      text = "Morning, gulls, and pancakes. Power Points are back, bruises are fading, and the game is saved.";
      down = (($15) => {
        const $r = [];
        let c;
        for (const $16 of $15) {
          c = $16;
          if (!((c.status === "dead"))) continue;
          $r.push(c.name);
        }
        return $r;
      })(g.party);
      if ($T(down)) {
        text = $iadd(text, $fmt1("\n\n%s should be in a hospital, not a bunk.", $n.join(" and ", down)));
      }
      jobs = $b.sorted(R.all_torn(g), ((j) => -(R.mend_price($get(j, 2)))), null);
      done = (($17) => {
        const $r = [];
        let _, iid;
        for (const $18 of $17) {
          const $19 = $u($18);
          _ = $19[0];
          _ = $19[1];
          iid = $19[2];
          $r.push($get($get(ITEMS, iid), "torn"));
        }
        return $r;
      })($slice(jobs, null, 2));
      for (const $20 of $slice(jobs, null, 2)) {
        job = $20;
        R.mend(g, job);
      }
      if ($T(done)) {
        $n.append(lines, $fmt("Dottie sat up with her sewing box. The %s %s as good as new.%s", [$n.join(" and the ", (($21) => {
          const $r = [];
          let i;
          for (const $22 of $21) {
            i = $22;
            $r.push($get($get(ITEMS, i), "name"));
          }
          return $r;
        })(done)), (($b.len(done) === 1) ? "is" : "are"), (($b.len(jobs) > 2) ? " There is more in the basket." : "")]));
      }
      for (const $23 of lines) {
        l = $23;
        g.say(l, INK_HI);
      }
      g.save();
      $K(g.tell, g, [$n.join("\n\n", $add([text], lines))], {view: view, title: "Good Morning!"});
      return null;
    };
    n = $b.sum((($25) => {
      const $r = [];
      let c;
      for (const $26 of $25) {
        c = $26;
        $r.push(c.bp);
      }
      return $r;
    })(g.party));
    $K(g.ask, g, ["The Bunks", [["Sleep until morning", true], ["Not yet", false]], pick, ("Three bunk beds and one blanket worth fighting for." + ($T(n) ? $fmt1("\n\nBetween you there are %d Blunder Points owing. They tend to come due in the night.", n) : ""))], {on_cancel: (() => null), view: view});
    return true;
  };
  $M.bunks = bunks;
  boutique = (g, sq) => {
    let view, back, sell, jobs, bill, mend, pick;
    view = $K(picture_view, null, [$get(sq, "art")], {texture: $get(sq, "backdrop")});
    back = () => {
      boutique(g, sq);
      return null;
    };
    sell = () => {
      let seen, sold;
      seen = $b.sorted(new $S(g.st.wardrobe), ((i) => $get($get(ITEMS, i), "name")), null);
      sold = (iid) => {
        $n.remove(g.st.wardrobe, iid);
        g.st.gold = (g.st.gold + Math.floor($get($get(ITEMS, iid), "price") / 2));
        g.sound.play("coin");
        sell();
        return null;
      };
      if (!$T(seen)) {
        $K(g.tell, g, ["Nothing is hanging up at home to sell.", back], {view: view});
        return null;
      }
      $K(g.ask, g, ["Sell what?", (($30) => {
        const $r = [];
        let i;
        for (const $31 of $30) {
          i = $31;
          $r.push([$fmt("%s\t%d", [$get($get(ITEMS, i), "name"), Math.floor($get($get(ITEMS, i), "price") / 2)]), i]);
        }
        return $r;
      })(seen), sold, "Only what nobody has on."], {on_cancel: back, view: view});
      return null;
    };
    jobs = R.all_torn(g);
    bill = $b.sum((($32) => {
      const $r = [];
      let _, iid;
      for (const $33 of $32) {
        const $34 = $u($33);
        _ = $34[0];
        _ = $34[1];
        iid = $34[2];
        $r.push(R.mend_price(iid));
      }
      return $r;
    })(jobs));
    mend = () => {
      let done, job, left, price;
      done = [];
      for (const $35 of $b.sorted(jobs, ((j) => [($get(j, 0) == null), R.mend_price($get(j, 2))]), null)) {
        job = $35;
        price = R.mend_price($get(job, 2));
        if ($le(price, g.st.gold)) {
          g.st.gold = $sub(g.st.gold, price);
          $n.append(done, R.mend(g, job));
        }
      }
      g.sound.play("coin");
      left = ($b.len(jobs) - $b.len(done));
      $K(g.tell, g, [$fmt("Good as new: %s.%s", [$n.join(", ", done), (left ? "\n\nThe rest will have to wait until you can pay for it." : "")]), back], {view: view, title: "Mending"});
      return null;
    };
    pick = (v) => {
      if ((v === "mend")) {
        mend();
      } else if ((v === "try")) {
        g.push($K(WardrobeMode, null, [0], {stock: $get(sq, "stock"), title: $get(sq, "name"), then: back}));
      } else if ((v === "sell")) {
        sell();
      }
      return null;
    };
    g.sound.play("door");
    $K(g.ask, g, [$get(sq, "name"), [["Try things on", "try"], ["Sell old things", "sell"], [$fmt1("Mend everything torn\t%d", bill), "mend", (!($T(sq.get("empty"))) && (($38) => {
      let j;
      for (const $39 of $38) {
        j = $39;
        if ($le(R.mend_price($get(j, 2)), g.st.gold)) return true;
      }
      return false;
    })(jobs))], ["Leave", "no"]], pick, $add($get(sq, "greeting"), $fmt1("\n\nYou have %d dollars.", g.st.gold))], {on_cancel: (() => null), view: view, place: $get(sq, "name")});
    return true;
  };
  $M.boutique = boutique;
  interview = (g, sq, stages, opener, ready, dull) => {
    let view, news, pick;
    view = $K(picture_view, null, [$get(sq, "art")], {texture: $get(sq, "backdrop")});
    news = (($40) => {
      const $r = [];
      let s;
      for (const $41 of $40) {
        s = $41;
        if (!(($T(g.flag(s)) && !($T(g.flag(("news:" + s))))))) continue;
        $r.push(s);
      }
      return $r;
    })(stages);
    pick = (v) => {
      let c, good, pay;
      if (!$T(v)) {
        return null;
      }
      g.set_flag(("news:" + $get(news, 0)));
      c = $b.max(g.party, ((c) => $add(c.per, $mul($get(R.style(c), 0), 3))), null);
      good = ($add(g.rng.randint(1, 20), $get(R.style(c), 0)) >= 8);
      pay = ($T(good) ? 120 : 60);
      g.st.gold = (g.st.gold + pay);
      g.set_flag("squad_fame", ($or(g.flag("squad_fame"), () => 0) + ($T(good) ? 2 : 1)));
      g.sound.play("coin");
      $K(g.tell, g, [$fmt("%s does the talking. %s\n\nThe Courier pays %d dollars, and the Squad is %s.", [c.name, ($T(good) ? "It makes the front page, with a picture, in colour." : "It makes page nine, beside the tide tables. \"FRANKLY RATHER DULL,\" says the letters page."), pay, ($T(good) ? "a good deal more famous" : "slightly more famous")])], {view: view, title: $get(sq, "name")});
      return null;
    };
    $K(g.ask, g, [$get(sq, "name"), [["Give an interview", true, $T(news)], ["Leave", false]], pick, ($add(opener, ($T(news) ? ready : dull)) + "\n\nFame helps with the Whip.")], {on_cancel: (() => null), view: view, place: $get(sq, "name")});
    return null;
  };
  $M.interview = interview;
  slip_by = (g, sq, nxt, fooled, title, how, passed, spotted) => {
    let flag, won, fight, leave_be;
    flag = $K(g.sqkey, g, [], {what: ":won"});
    if ($T(g.flag(flag))) {
      nxt();
      return null;
    }
    won = () => {
      g.set_flag(flag);
      nxt();
      return null;
    };
    fight = () => {
      $K(g.start_combat, g, [$b.list($get(sq, "gang"))], {on_win: won, fled_back: true});
      return null;
    };
    if (!$T(fooled)) {
      g.tell($add(($get(sq, "look") + "\n\n"), spotted), fight);
      return null;
    }
    leave_be = () => {
      let n;
      g.set_flag(flag);
      n = $b.sum((($46) => {
        const $r = [];
        let k, m;
        for (const $47 of $46) {
          const $48 = $u($47);
          k = $48[0];
          m = $48[1];
          $r.push($mul($get($get(rules.MONSTERS, k), "xp"), m));
        }
        return $r;
      })($get(sq, "gang")));
      g.tell(reward(g, n, passed), nxt);
      return null;
    };
    $K(g.ask, g, [title, [[how, true], ["Start something", false]], ((v) => ($T(v) ? leave_be() : fight())), $get(sq, "look")], {on_cancel: leave_be});
    return null;
  };
  $M.slip_by = slip_by;
  disguised = (g) => {
    return (($50) => {
      let c;
      for (const $51 of $50) {
        c = $51;
        if (!($T(R.civvies(c)))) return false;
      }
      return true;
    })(g.able());
  };
  $M.disguised = disguised;
  FIELD = ["heal", "aid", "xray", "read", "phase", "places"];
  $M.FIELD = FIELD;
  field_powers = (g) => {
    let out, i, c, p;
    out = [];
    { let $52n = 0; for (const $52 of g.party) {
      i = $52n++;
      c = $52;
      if (!($T($attr(c, "able")))) {
        continue;
      }
      for (const $53 of FIELD) {
        p = $53;
        if ((!($T(lv(c, p))) || ((p === "aid") && $T(c.extra.get("aided"))))) {
          continue;
        }
        $n.append(out, [i, p, $get($d(["heal", ((lv(c, "heal") >= 3) ? 1 : 2), "aid", 0, "xray", 5, "read", 2, "phase", 20, "places", 30]), p)]);
      }
    } }
    return out;
  };
  $M.field_powers = field_powers;
  cast_menu = (g) => {
    let opts;
    opts = (($54) => {
      const $r = [];
      let i, p, pp;
      for (const $55 of $54) {
        const $56 = $u($55);
        i = $56[0];
        p = $56[1];
        pp = $56[2];
        $r.push([$fmt("%s: %s\t%d", [$get(g.party, i).name, $get($get(R.P, p), "name"), pp]), [i, p, pp], $ge($get(g.party, i).sp, pp)]);
      }
      return $r;
    })(field_powers(g));
    if (!$T(opts)) {
      g.say(w("none_cast"));
      return null;
    }
    $K(g.ask, g, [w("who_casts"), opts, ((v) => use_power(g, ...v))], {on_cancel: (() => null)});
    return null;
  };
  $M.cast_menu = cast_menu;
  use_power = (g, i, p, pp) => {
    let c, heal, extra, t, sq, who, mind, st, L, seen, y, x;
    c = $get(g.party, i);
    if ((p === "heal")) {
      heal = (j) => {
        let t, n;
        t = $get(g.party, j);
        if ($in(t.status, ["dead", "stoned"])) {
          if (((lv(c, "heal") < 2) || (t.status === "stoned"))) {
            g.say($fmt("%s is past what %s can do.", [t.name, c.name]));
            return null;
          }
          { const $58 = "ok", $59 = 0;
            t.status = $58;
            t.hp = $59;
          }
        }
        n = $min2($sub(t.maxhp, t.hp), Math.floor(c.sp / pp));
        if ((n <= 0)) {
          g.say($fmt1("%s needs no healing.", t.name));
          return null;
        }
        t.hp = $iadd(t.hp, n);
        if ($in(t.status, ["asleep", "poisoned"])) {
          t.status = "ok";
        }
        c.sp = $sub(c.sp, $mul(n, pp));
        g.sound.play("heal");
        g.flash("#70ff90", 0.3);
        g.say($fmt("%s heals %s of %d HTK.", [c.name, ((t === c) ? "herself" : t.name), n]));
        cast_menu(g);
        return null;
      };
      $K(g.ask, g, ["Heal whom?", $add((($61) => {
        const $r = [];
        let j, t;
        for (const $62 of $61) {
          const $63 = $u($62);
          j = $63[0];
          t = $63[1];
          $r.push([$fmt("%s\t%d/%d", [t.name, t.hp, t.maxhp]), j, $lt(t.hp, t.maxhp)]);
        }
        return $r;
      })($b.enumerate(g.party)), [["Nobody", null]]), ((j) => ((j != null) ? heal(j) : null))], {on_cancel: (() => null), roster_sel: i});
      return null;
    }
    if ((p === "aid")) {
      $set(c.extra, "aided", true);
      extra = $b.sum((($64) => {
        const $r = [];
        let it;
        for (const $65 of $64) {
          it = $65;
          $r.push(it.get("aid", 0));
        }
        return $r;
      })(R.worn(c)));
      for (const $66 of g.party) {
        t = $66;
        if ($T(t.alive)) {
          t.hp = $min2(t.maxhp, $add(t.hp, roll($fmt1("%dd6", (2 + extra)), g.rng)));
          if ((t.status === "poisoned")) {
            t.status = "ok";
          }
        }
      }
      g.sound.play("heal");
      g.say($fmt1("%s goes round with the iodine. (Again after the next fight.)", c.name));
      return null;
    }
    if ((p === "read")) {
      sq = g.active(g.level.sq(...g.ahead(1)));
      who = $or(sq.get("talk"), () => sq);
      mind = who.get("mind");
      if (!$T(mind)) {
        g.say("There is nobody in front of you to read.");
        return null;
      }
      c.sp = $sub(c.sp, pp);
      g.sound.play("spell");
      g.flash("#d070ff", 0.3);
      $K(g.tell, g, [$fmt("%s listens, politely, to what is not being said.\n\n\"%s\"", [c.name, mind])], {title: who.get("name", ""), view: scene_with(who.get("art", "unknown"))});
      return null;
    }
    if ((p === "phase")) {
      phase(g, c, pp);
      return null;
    }
    c.sp = $sub(c.sp, pp);
    g.sound.play("magic");
    if ((p === "xray")) {
      g.flash("#80e0ff", 0.3);
      g.locate_quietly = true;
      { const $68 = g.st, $69 = g.level;
        st = $68;
        L = $69;
      }
      seen = st.seen.setdefault(st.level, new $S());
      for (let $70 = (st.y - 5), $70e = (st.y + 6); $70 < $70e; $70 += 1) {
        y = $70;
        for (let $71 = (st.x - 5), $71e = (st.x + 6); $71 < $71e; $71 += 1) {
          x = $71;
          if ((((0 <= x) && (x < L.w)) && ((0 <= y) && (y < $attr(L, "h"))))) {
            seen.add(($mul(y, L.w) + x));
            if ($T(L.sq(x, y).get("secret"))) {
              g.set_flag(g.sqkey(x, y, ":found"));
            }
          }
        }
      }
      g.say($fmt1("%s looks through the walls. The rooms nearby are on your map.", c.name));
    } else if ((p === "places")) {
      g.flash("#ffffff", 0.4);
      g.say("The world turns inside out, and smells of pancakes.");
      g.change_level(...g.d.START);
    }
    return null;
  };
  $M.use_power = use_power;
  phase = (g, c, pp) => {
    let L, x, y, bx, by, sq;
    L = g.level;
    {
      const $72 = g.ahead(1);
      const $73 = $u($72);
      x = $73[0];
      y = $73[1];
    }
    {
      const $74 = g.ahead(2);
      const $75 = $u($74);
      bx = $75[0];
      by = $75[1];
    }
    sq = L.sq(x, y);
    if ((!($T(sq.get("solid"))) || $T(L.outdoor) || $T(sq.get("nopick")) || $T(sq.get("goto")) || $T(sq.get("hook")) || !((((0 < x) && (x < (L.w - 1))) && ((0 < y) && (y < ($attr(L, "h") - 1))))) || $T(L.sq(bx, by).get("solid")) || $T(L.sq(bx, by).get("block")))) {
      g.say("There is no way through there.");
      return null;
    }
    c.sp = $sub(c.sp, pp);
    g.sound.play("spell");
    g.say("Holding hands, the Squad walks through the wall.");
    $K(g.move_to, g, [bx, by], {quiet: true});
    return null;
  };
  $M.phase = phase;
  locked_door = (g, x, y, sq, d) => {
    let key, text, opts, sneak, strong, opened, alarm, pick;
    key = sq.get("key", "");
    if (($T(key) && $T(g.has_item(key)))) {
      g.set_flag(g.sqkey(x, y, ":open"));
      g.say($fmt1("You open it with the %s.", g.item_name(key)));
      g.pass_through(x, y, d);
      return true;
    }
    text = sq.get("locked_msg", "The door is locked.");
    if ($T(sq.get("nopick"))) {
      g.sound.play("bump");
      g.tell(text);
      return true;
    }
    opts = [];
    sneak = $b.max((($77) => {
      const $r = [];
      let c;
      for (const $78 of $77) {
        c = $78;
        if (!($T(lv(c, "alarms")))) continue;
        $r.push(c);
      }
      return $r;
    })(g.able()), ((c) => $add(c.dx, $mul(c.level, 4))), null);
    strong = $b.max(g.able(), ((c) => c.st), null);
    if ($T(sneak)) {
      $n.append(opts, [$fmt1("%s works on the lock", sneak.name), "pick"]);
    }
    if ($T(strong)) {
      $n.append(opts, [$fmt1("%s opens it, the other way", strong.name), "force"]);
    }
    $n.append(opts, ["Leave it", "leave"]);
    opened = () => {
      g.set_flag(g.sqkey(x, y, ":open"));
      g.pass_through(x, y, d);
      return null;
    };
    alarm = (say) => {
      let gang;
      g.say(say);
      gang = sq.get("alarm");
      if (($T(gang) && !($T(g.flag(g.sqkey(x, y, ":alarm")))))) {
        g.set_flag(g.sqkey(x, y, ":alarm"));
        g.sound.play("trap");
        g.tell((say + "\n\nAn alarm goes off, and company comes."), (() => g.start_combat($b.list(gang))));
        return true;
      }
      return false;
    };
    pick = (v) => {
      if ((v === "pick")) {
        if ((g.rng.randint(1, 100) <= ((45 + sneak.dx) + $mul(sneak.level, 5)))) {
          g.say($fmt1("%s has it open in a moment, and the alarm never knows.", sneak.name));
          opened();
        } else {
          alarm($fmt1("\"Ah,\" says %s.", sneak.name));
        }
      } else if ((v === "force")) {
        if ((strong.st >= 31)) {
          g.set_flag(g.sqkey(x, y, ":open"));
          if (!($T(alarm($fmt1("%s hands you the door.", strong.name))))) {
            g.pass_through(x, y, d);
          }
        } else {
          g.say($fmt1("%s bruises a shoulder on it.", strong.name));
          g.sound.play("bump");
        }
      }
      return null;
    };
    $K(g.ask, g, ["A Locked Door", opts, pick, text], {on_cancel: (() => null)});
    return true;
  };
  $M.locked_door = locked_door;
  search = (g) => {
    let L, sure, found, rel, x, y;
    L = g.level;
    sure = (($80) => {
      let c;
      for (const $81 of $80) {
        c = $81;
        if (($T(lv(c, "sleuth")) || $T(lv(c, "xray")))) return true;
      }
      return false;
    })(g.able());
    found = false;
    for (const $82 of [0, 1, 3]) {
      rel = $82;
      {
        const $83 = g.ahead(1, rel);
        const $84 = $u($83);
        x = $84[0];
        y = $84[1];
      }
      if (($T(L.sq(x, y).get("secret")) && !($T(g.flag(g.sqkey(x, y, ":found")))) && ($T(sure) || (g.rng.randint(1, 100) <= 45)))) {
        g.set_flag(g.sqkey(x, y, ":found"));
        found = true;
      }
    }
    if ($T(found)) {
      g.sound.play("magic");
      g.say("A hidden door!", INK_HI);
    } else {
      g.say("You look behind everything, and find dust.");
    }
    return null;
  };
  $M.search = search;
  step = (g) => {
    let c;
    for (const $85 of g.party) {
      c = $85;
      if (!$T(c.alive)) {
        continue;
      }
      c.sp = $min2(c.maxsp, (c.sp + Math.max(1, Math.floor(c.maxsp / 80))));
      if (($T(lv(c, "regen")) && ($mod(g.st.steps, 2) === 0))) {
        c.hp = $min2(c.maxhp, $add(c.hp, lv(c, "regen")));
      }
      $set(c.extra, "sight", ($T(lv(c, "dark")) ? 4.5 : 0));
    }
    return null;
  };
  $M.step = step;
  use_item = (g, ci, pi) => {
    let c, it, iid, on, torn, sew;
    c = $get(g.party, ci);
    it = $get(ITEMS, $get(c.pack, pi));
    if (!$in(it.get("use"), ["points", "salts", "evergreen", "heal", "mend", "thaw"])) {
      return false;
    }
    if (!($T($attr(c, "able")))) {
      g.say($fmt1("%s is in no state to.", c.name));
      return true;
    }
    iid = $get(c.pack, pi);
    if (($get(it, "use") === "mend")) {
      torn = (($86) => {
        const $r = [];
        let j, t;
        for (const $87 of $86) {
          const $88 = $u($87);
          j = $88[0];
          t = $88[1];
          if (!($T(R.torn_by(t)))) continue;
          $r.push([j, t]);
        }
        return $r;
      })($b.enumerate(g.party));
      if (!$T(torn)) {
        g.say("Nobody has so much as a loose button.");
        return true;
      }
      sew = (j) => {
        let t;
        if ($in(iid, c.pack)) {
          $n.remove(c.pack, iid);
          t = $get(g.party, j);
          g.sound.play("heal");
          g.say($fmt("%s mends %s's %s.", [c.name, t.name, $n.join(", ", (($89) => {
            const $r = [];
            let s;
            for (const $90 of $89) {
              s = $90;
              $r.push(R.mend_worn(t, s));
            }
            return $r;
          })(R.torn_by(t)))]));
        }
        return null;
      };
      $K(g.ask, g, ["Mend whose things?", (($92) => {
        const $r = [];
        let j, t;
        for (const $93 of $92) {
          const $94 = $u($93);
          j = $94[0];
          t = $94[1];
          $r.push([$fmt("%s\t%d torn", [t.name, $b.len(R.torn_by(t))]), j]);
        }
        return $r;
      })(torn), sew], {on_cancel: (() => null)});
      return true;
    }
    on = (j) => {
      if ($in(iid, c.pack)) {
        g.sound.play("heal");
        g.say(use_on(g, c, $get(g.party, j), iid));
      }
      return null;
    };
    if ($in($get(it, "use"), ["heal", "salts", "thaw"])) {
      $K(g.ask, g, [$fmt1("Use the %s on whom?", $get(it, "name")), (($96) => {
        const $r = [];
        let j, t;
        for (const $97 of $96) {
          const $98 = $u($97);
          j = $98[0];
          t = $98[1];
          $r.push([$fmt("%s\t%d/%d", [t.name, t.hp, t.maxhp]), j]);
        }
        return $r;
      })($b.enumerate(g.party)), on], {on_cancel: (() => null)});
    } else {
      on(ci);
    }
    return true;
  };
  $M.use_item = use_item;
  wipe = (g) => {
    let lost, c;
    lost = Math.floor(g.st.gold / 4);
    g.st.gold = (g.st.gold - lost);
    for (const $99 of g.party) {
      c = $99;
      c.status = "ok";
      c.hp = Math.max(1, Math.floor(c.maxhp / 2));
      c.sp = c.maxsp;
    }
    g.change_level("city", 15, 8, 2);
    $K(g.tell, g, [$fmt1("You wake in a row of beds at MERCY GENERAL. \"Six of you,\" says Dr. Reyes. \"One bus.\"\n\nThe bill comes to %d dollars. Whoever it was got away, this time.", lost)], {title: "Meanwhile...", view: $K(picture_view, null, ["doctor_face"], {texture: "lab_wall"})});
    return null;
  };
  $M.wipe = wipe;
  sheet = (g, c) => {
    let score, _, d, plus, stats, wp, info, left, rows, sections;
    {
      const $101 = R.style(c);
      const $102 = $u($101);
      score = $102[0];
      _ = $102[1];
    }
    {
      const $103 = R.punch_dice(c);
      const $104 = $u($103);
      d = $104[0];
      plus = $104[1];
    }
    stats = (($105) => {
      const $r = [];
      let k, name;
      for (const $106 of $105) {
        const $107 = $u($106);
        k = $107[0];
        name = $107[1];
        $r.push([name, $b.str($getattr(c, k))]);
      }
      return $r;
    })(R.STATS);
    wp = R.weapon(c);
    info = [["HTK", $fmt("%d/%d", [c.hp, c.maxhp])], ["Power Points", $fmt("%d/%d", [c.sp, c.maxsp])], ["Punch", (($T(wp) && $T(wp.get("range"))) ? ($get(wp, "shot") + " (gun)") : R.dice(d, plus))], ["Off every blow", $b.str(R.inv(c))], ["Hittability", $b.str(R.hittability(c))], ["Style", $b.str(score)], ["Fame", $b.str(R.fame(c, g))], ["Blunder Points", $fmt("%d/%d", [c.bp, R.MAX_BP])]];
    left = $sub(R.budget(c), R.cost(c));
    if ((left >= 10)) {
      $n.append(info, ["To spend", $fmt1("%d CP", left)]);
    }
    rows = (skill) => {
      let out, p, n, unit;
      out = [];
      for (const $108 of R.P) {
        p = $108;
        if ((!$eq($get($get(R.P, p), "skill"), skill) || !($T(lv(c, p))))) {
          continue;
        }
        { const $109 = lv(c, p), $110 = $get($get(R.P, p), "unit");
          n = $109;
          unit = $110;
        }
        $n.append(out, [$get($get(R.P, p), "name"), ($T(unit) ? $fmt("%d%s", [n, unit]) : ((p === "heal") ? $get(R.ROMAN, n) : ""))]);
      }
      return out;
    };
    sections = [["Powers", rows(false)], ["Skills", rows(true)]];
    return $d(["stats", stats, "info", info, "sections", (($111) => {
      const $r = [];
      let s;
      for (const $112 of $111) {
        s = $112;
        if (!($T($get(s, 1)))) continue;
        $r.push(s);
      }
      return $r;
    })(sections)]);
  };
  $M.sheet = sheet;
  HOOKS = $d(["art", squad_art, "den", den, "closet", closet, "shop:bunks", bunks, "shop:boutique", boutique, "cast_menu", cast_menu, "locked_door", locked_door, "search", search, "step", step, "use_item", use_item, "wipe", wipe, "sheet", sheet, "create", create, "roster_ac", ((c) => $b.str(R.inv(c)))]);
  $M.HOOKS = HOOKS;
}
