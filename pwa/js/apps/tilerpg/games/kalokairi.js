// Written by tools/port_tilerpg.py from the Python TileRPG game kalokairi: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $class, $d, $del, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $stop, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let Voice, datetime, math, random, re, deque, tilerpg, blank, cap, DIRS, HOME_DIR, art_pixels, bookshelf, disc, grid_of, planks, rect, roof, shade, speckle, speckle_within, stone_blocks, F, MONO, S, keys, SAVE_FILE, YEAR, START, WEEKDAYS, WEEKDAYS_GR, MONTHS, CITY_GROUND, INSIDE_FLOOR, WALKABLE, SPRITES, PLAIN, VOWEL, PAIRS, CONS, VOICELESS, GLIDES, NO_GLIDE, ONSETS, deaccent, is_greek, phonemes, syllables, over_words, SAY_AS, say_word, sayit, ROMAN, roman_word, roman, HAIR, STYLES, EYES, SHIRTS, SKIN, SKINS, NAMES, HOME_NAMES, FROM, PERSON_SHAPES, EYE, person, PEOPLE, ANIMAL_SHAPES, ANIMAL_ART, kid_rows, player_art, blank_px, draw_item, ITEMS, grass, gravel, sea, whitewash, shutters, SIGNS, draw_sign, draw_terrain, TERRAIN, ANIMATED_TERRAIN, with_mark, all_tiles, CARD_BG, clock_picture, on_card, picture, Area, Mob, CITY_W, CITY_H, SITES, CITY_SPOTS, make_city, pebble_spots, ROOM_TILES, ROOMS, FLOOR_OF, KEEPER, make_interior, ROLES, ANIMALS, VILLAGERS, PLACES, ROAMERS, make_person, generate_world, reachable, THINGS, ALPHABET, LETTER, FULL, SOUND, MEANING, GLOSS, GREEK, LEVELS, LEVEL_TEXT, CHAPTERS, day, step, HI, GOODBYE, CHAT, SHOP, TREAT, FAVOURITE, COUNT, PRAISE, NEARLY, RANKS, THING_EN, all_words, WORDS, MUSIC, TITLE, BANNER, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, ROMAN_C, SAY_C, LOG_TAGS, PAGED, HELP, ASK, HOW_REPLY, Game;
  Voice = $req("shell").Voice;
  $M.Voice = Voice;
  datetime = $req("datetime");
  $M.datetime = datetime;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  deque = $req("collections").deque;
  $M.deque = deque;
  tilerpg = $req("tilerpg");
  $M.tilerpg = tilerpg;
  blank = $req("core").blank;
  cap = $req("core").cap;
  DIRS = $req("core").DIRS;
  HOME_DIR = $req("shell").HOME_DIR;
  $M.blank = blank;
  $M.cap = cap;
  $M.DIRS = DIRS;
  $M.HOME_DIR = HOME_DIR;
  art_pixels = $req("art").art_pixels;
  bookshelf = $req("art").bookshelf;
  disc = $req("art").disc;
  grid_of = $req("art").grid_of;
  planks = $req("art").planks;
  rect = $req("art").rect;
  roof = $req("art").roof;
  shade = $req("art").shade;
  speckle = $req("art").speckle;
  speckle_within = $req("art").speckle_within;
  stone_blocks = $req("art").stone_blocks;
  $M.art_pixels = art_pixels;
  $M.bookshelf = bookshelf;
  $M.disc = disc;
  $M.grid_of = grid_of;
  $M.planks = planks;
  $M.rect = rect;
  $M.roof = roof;
  $M.shade = shade;
  $M.speckle = speckle;
  $M.speckle_within = speckle_within;
  $M.stone_blocks = stone_blocks;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  S = $req("ui").S;
  $M.F = F;
  $M.MONO = MONO;
  $M.S = S;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "kalokairi";
  $M.SAVE_FILE = SAVE_FILE;
  YEAR = 2026;
  $M.YEAR = YEAR;
  START = datetime.datetime(YEAR, 7, 1, 10, 0);
  $M.START = START;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  WEEKDAYS_GR = ["Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο", "Κυριακή"];
  $M.WEEKDAYS_GR = WEEKDAYS_GR;
  MONTHS = $d([7, ["July", "Ιουλίου"], 8, ["August", "Αυγούστου"]]);
  $M.MONTHS = MONTHS;
  CITY_GROUND = new $S(["grass", "flowers", "cobbles", "path", "plaza", "quay", "sand", "pier", "gate", "bunting"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["boards", "floor_tiles", "stone_floor", "rug"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  WALKABLE = $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["exit"]));
  $M.WALKABLE = WALKABLE;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  PLAIN = $d(["ά", "α", "έ", "ε", "ή", "η", "ί", "ι", "ό", "ο", "ύ", "υ", "ώ", "ω", "ΐ", "ϊ", "ΰ", "ϋ"]);
  $M.PLAIN = PLAIN;
  VOWEL = $d(["α", "ah", "ε", "eh", "η", "ee", "ι", "ee", "ο", "oh", "υ", "ee", "ω", "oh", "ϊ", "ee", "ϋ", "ee"]);
  $M.VOWEL = VOWEL;
  PAIRS = $d(["αι", "eh", "ει", "ee", "οι", "ee", "υι", "ee", "ου", "oo"]);
  $M.PAIRS = PAIRS;
  CONS = $d(["β", "v", "γ", "gh", "δ", "dh", "ζ", "z", "θ", "th", "κ", "k", "λ", "l", "μ", "m", "ν", "n", "ξ", "ks", "π", "p", "ρ", "r", "σ", "s", "ς", "s", "τ", "t", "φ", "f", "χ", "kh", "ψ", "ps"]);
  $M.CONS = CONS;
  VOICELESS = new $S("θκξπσςτφχψ");
  $M.VOICELESS = VOICELESS;
  GLIDES = new $S(["ι", "υ", "ει", "οι"]);
  $M.GLIDES = GLIDES;
  NO_GLIDE = ["κυρι", "κύρι", "εισιτήρι", "κυριακ", "ιουλ", "ιούλ", "ιουν", "ιωάνν", "ιωανν", "αύρι", "τετράδι", "γενέθλι", "οικογένει", "μεσημέρια", "δημιουργ", "βιβλιο", "κτίρι", "άγι", "αγι", "εστιατόρι", "ιατρ", "επιτραπέζι", "διάλειμμ", "κόρι", "τέλει", "ιστορι", "κωνσταντίνιο", "ωκεάνι", "μυστήρι", "θέλημ", "γεωργία"];
  $M.NO_GLIDE = NO_GLIDE;
  ONSETS = $bits("|", $sub((($1) => {
    const $r = new $S();
    let a, b;
    for (const $2 of $1) {
      a = $2;
      for (const $3 of ["r", "l"]) {
        b = $3;
        $r.add($add(a, b));
      }
    }
    return $r;
  })(["p", "t", "k", "b", "d", "g", "f", "v", "th", "dh", "kh", "gh"]), new $S(["tl", "dl", "dhl"])), new $S(["st", "sp", "sk", "str", "spr", "skr", "ks", "ps", "ts", "dz", "sf", "sth", "skh"]));
  $M.ONSETS = ONSETS;
  deaccent = (s) => {
    return $n.join("", (($4) => {
      const $r = [];
      let c;
      for (const $5 of $4) {
        c = $5;
        $r.push(PLAIN.get(c, c));
      }
      return $r;
    })(s));
  };
  $M.deaccent = deaccent;
  is_greek = (c) => {
    return (($le("Ͱ", c) && $le(c, "Ͽ")) || ($le("ἀ", c) && $le(c, "῾")));
  };
  $M.is_greek = is_greek;
  phonemes = (word) => {
    let w, glide_ok, out, i, n, c, two, flat, accent, start, rest, front, nxt, unit, sound, stress, step;
    w = $n.lower(word);
    glide_ok = !((($6) => {
      let p;
      for (const $7 of $6) {
        p = $7;
        if ($n.startswith(w, p)) return true;
      }
      return false;
    })(NO_GLIDE));
    { const $8 = [], $9 = 0, $10 = $b.len(w);
      out = $8;
      i = $9;
      n = $10;
    }
    while ((i < n)) {
      { const $11 = $get(w, i), $12 = $slice(w, i, (i + 2));
        c = $11;
        two = $12;
      }
      flat = deaccent(two);
      accent = (($b.len(two) === 2) && $in($get(two, 1), PLAIN));
      if (($in(c, VOWEL) || $in(c, PLAIN))) {
        if (($in(flat, PAIRS) && $in($get(two, 0), VOWEL) && !$in($get(two, 1), "ϊϋΐΰ"))) {
          { const $13 = flat, $14 = $get(PAIRS, flat), $15 = accent, $16 = 2;
            unit = $13;
            sound = $14;
            stress = $15;
            step = $16;
          }
        } else if (((flat === "αυ" || flat === "ευ" || flat === "ηυ") && $in($get(two, 0), VOWEL) && !$in($get(two, 1), "ϋΰ"))) {
          nxt = $slice(w, (i + 2), (i + 3));
          $n.append(out, ["v", $get(VOWEL, c), accent]);
          $n.append(out, ["c", ((!$T(nxt) || $in(nxt, VOICELESS)) ? "f" : "v")]);
          i = (i + 2);
          if ((nxt === "β" || nxt === "φ")) {
            i = (i + 1);
          }
          continue;
        } else {
          unit = deaccent(c);
          { const $17 = $get(VOWEL, unit), $18 = $in(c, PLAIN), $19 = 1;
            sound = $17;
            stress = $18;
            step = $19;
          }
        }
        nxt = $slice(w, (i + step), ((i + step) + 1));
        if (($in(unit, GLIDES) && !$T(stress) && $T(glide_ok) && $T(nxt) && ($in(nxt, VOWEL) || $in(nxt, PLAIN)) && !$in(nxt, "ϊϋΐΰ") && ($T(out) && ($get($get(out, -1), 0) === "c")))) {
          if (!$in($get($get(out, -1), 1), ["y"])) {
            $n.append(out, ["c", "y"]);
          }
        } else {
          $n.append(out, ["v", sound, stress]);
        }
        i = (i + step);
        continue;
      }
      start = (i === 0);
      if ((two === "μπ")) {
        out = $iadd(out, ($T(start) ? [["c", "b"]] : [["c", "m"], ["c", "b"]]));
        i = (i + 2);
        continue;
      }
      if ((two === "ντ")) {
        out = $iadd(out, ($T(start) ? [["c", "d"]] : [["c", "n"], ["c", "d"]]));
        i = (i + 2);
        continue;
      }
      if ((two === "γκ" || two === "γγ")) {
        out = $iadd(out, ($T(start) ? [["c", "g"]] : [["c", "n"], ["c", "g"]]));
        i = (i + 2);
        continue;
      }
      if ((two === "τσ" || two === "τζ")) {
        $n.append(out, ["c", ((two === "τσ") ? "ts" : "dz")]);
        i = (i + 2);
        continue;
      }
      if ((($b.len(two) === 2) && $eq($get(two, 0), $get(two, 1)))) {
        i = (i + 1);
        two = $slice(w, i, (i + 2));
      }
      rest = $slice(w, (i + 1), (i + 3));
      front = ($in($slice(rest, null, 1), $b.tuple("εέηήιίυύΐϊ")) || ($in(deaccent(rest), ["αι", "ει", "οι", "υι"]) && !$in($slice(rest, null, 1), PLAIN)));
      if (((c === "γ") && $T(front))) {
        $n.append(out, ["c", "y"]);
      } else if (((c === "γ") && $in($slice(rest, null, 1), ["χ", "ξ"]))) {
        $n.append(out, ["c", "n"]);
      } else if (((c === "χ") && $T(front))) {
        $n.append(out, ["c", "h"]);
      } else if (((c === "σ") && $T($slice(rest, null, 1)) && $in($slice(rest, null, 1), "βγδμ"))) {
        $n.append(out, ["c", "z"]);
      } else if ($in(c, CONS)) {
        $n.append(out, ["c", $get(CONS, c)]);
      }
      i = (i + 1);
    }
    return out;
  };
  $M.phonemes = phonemes;
  syllables = (word) => {
    let ph, vs, out, lead, k, v, end, mid, cut, on;
    ph = phonemes(word);
    vs = (($20) => {
      const $r = [];
      let i, p;
      for (const $21 of $20) {
        const $22 = $u($21);
        i = $22[0];
        p = $22[1];
        if (!(($get(p, 0) === "v"))) continue;
        $r.push(i);
      }
      return $r;
    })($b.enumerate(ph));
    if (!$T(vs)) {
      return [[$n.join("", (($23) => {
        const $r = [];
        let p;
        for (const $24 of $23) {
          p = $24;
          $r.push($get(p, 1));
        }
        return $r;
      })(ph)), false]];
    }
    out = [];
    lead = (($25) => {
      const $r = [];
      let p;
      for (const $26 of $25) {
        p = $26;
        $r.push($get(p, 1));
      }
      return $r;
    })($slice(ph, null, $get(vs, 0)));
    { let $27n = 0; for (const $27 of vs) {
      k = $27n++;
      v = $27;
      end = (((k + 1) < $b.len(vs)) ? $get(vs, (k + 1)) : $b.len(ph));
      mid = (($28) => {
        const $r = [];
        let p;
        for (const $29 of $28) {
          p = $29;
          $r.push($get(p, 1));
        }
        return $r;
      })($slice(ph, (v + 1), end));
      if (((k + 1) < $b.len(vs))) {
        cut = 0;
        while ((cut < $b.len(mid))) {
          on = $slice(mid, cut);
          if (($T(on) && ($get(on, -1) === "y") && ($b.len(on) > 1))) {
            on = $slice(on, null, -1);
          }
          if ((($b.len(on) <= 1) || $in($n.join("", on), ONSETS))) {
            break;
          }
          cut = (cut + 1);
        }
      } else {
        cut = $b.len(mid);
      }
      $n.append(out, [$add($add($n.join("", lead), $get($get(ph, v), 1)), $n.join("", $slice(mid, null, cut))), $get($get(ph, v), 2)]);
      lead = $slice(mid, cut);
    } }
    return out;
  };
  $M.syllables = syllables;
  over_words = (text, fn) => {
    let out, word, c;
    { const $30 = [], $31 = "";
      out = $30;
      word = $31;
    }
    for (const $32 of (text + "\u0000")) {
      c = $32;
      if (($T(is_greek(c)) && (c !== "·") && (c !== ";"))) {
        word = $iadd(word, c);
        continue;
      }
      if ($T(word)) {
        $n.append(out, fn(word));
        word = "";
      }
      $n.append(out, $d([";", "?", "·", ";", "«", "\"", "»", "\""]).get(c, c));
    }
    return $n.join("", $slice(out, null, -1));
  };
  $M.over_words = over_words;
  SAY_AS = $d(["δυο", "DHYOH", "μου", "moo", "σου", "soo"]);
  $M.SAY_AS = SAY_AS;
  say_word = (word) => {
    let sy;
    if ($in($n.lower(word), SAY_AS)) {
      return $get(SAY_AS, $n.lower(word));
    }
    sy = syllables(word);
    return $n.join("-", (($33) => {
      const $r = [];
      let t, s;
      for (const $34 of $33) {
        const $35 = $u($34);
        t = $35[0];
        s = $35[1];
        $r.push(($T(s) ? $n.upper(t) : t));
      }
      return $r;
    })(sy));
  };
  $M.say_word = say_word;
  sayit = (text) => {
    return over_words(text, say_word);
  };
  $M.sayit = sayit;
  ROMAN = $d(["α", "a", "β", "v", "γ", "g", "δ", "d", "ε", "e", "ζ", "z", "η", "i", "θ", "th", "ι", "i", "κ", "k", "λ", "l", "μ", "m", "ν", "n", "ξ", "x", "ο", "o", "π", "p", "ρ", "r", "σ", "s", "ς", "s", "τ", "t", "υ", "y", "φ", "f", "χ", "h", "ψ", "ps", "ω", "o", "ϊ", "i", "ϋ", "y", "ά", "á", "έ", "é", "ή", "í", "ί", "í", "ό", "ó", "ύ", "ý", "ώ", "ó", "ΐ", "í", "ΰ", "ý"]);
  $M.ROMAN = ROMAN;
  roman_word = (word) => {
    let w, out, i, c, two, step, got, nxt;
    { const $36 = $n.lower(word), $37 = "", $38 = 0;
      w = $36;
      out = $37;
      i = $38;
    }
    while ((i < $b.len(w))) {
      { const $39 = $get(w, i), $40 = $slice(w, i, (i + 2));
        c = $39;
        two = $40;
      }
      step = 2;
      if ((two === "ου" || two === "ού")) {
        got = (($get(two, 1) === "ύ") ? "oú" : "ou");
      } else if (($in($slice(two, null, 1), ["α", "ε"]) && $in($slice(two, 1), ["υ", "ύ"]))) {
        nxt = $slice(w, (i + 2), (i + 3));
        got = $add((($get(two, 1) === "υ") ? $get($d(["α", "a", "ε", "e"]), c) : $get($d(["α", "á", "ε", "é"]), c)), ((!$T(nxt) || $in(nxt, VOICELESS)) ? "f" : "v"));
      } else if ((two === "μπ")) {
        got = ((i === 0) ? "b" : "mb");
      } else if ((two === "ντ")) {
        got = ((i === 0) ? "d" : "nd");
      } else if ((two === "γκ")) {
        got = ((i === 0) ? "g" : "ng");
      } else if ((two === "γγ")) {
        got = "ng";
      } else {
        step = 1;
        got = ROMAN.get(c, c);
        if (((c === "γ") && $in(deaccent($slice(w, (i + 1), (i + 2))), $b.tuple("ειηυ")))) {
          got = "y";
        }
      }
      out = $iadd(out, got);
      i = (i + step);
    }
    if ($T($n.isupper($slice(word, null, 1)))) {
      out = $add($n.upper($slice(out, null, 1)), $slice(out, 1));
    }
    if ((($b.len(word) > 1) && $T($n.isupper(word)))) {
      out = $n.upper(out);
    }
    return out;
  };
  $M.roman_word = roman_word;
  roman = (text) => {
    return over_words(text, roman_word);
  };
  $M.roman = roman;
  HAIR = $d(["Black", "#1e1a20", "Brown", "#5a3a24", "Chestnut", "#8a4a22", "Fair", "#e0bc68", "Red", "#c8502a"]);
  $M.HAIR = HAIR;
  STYLES = ["Short", "Long", "Braids", "Curly"];
  $M.STYLES = STYLES;
  EYES = $d(["Brown", "#5a3418", "Blue", "#3a78d8", "Green", "#3a9a4a", "Hazel", "#8a7a2a"]);
  $M.EYES = EYES;
  SHIRTS = $d(["Red", "#d8443a", "Blue", "#3a6ad0", "Green", "#3a9a52", "Yellow", "#e8c030", "Orange", "#e8802a", "White", "#f0f0ec"]);
  $M.SHIRTS = SHIRTS;
  SKIN = ["#f6dcc4", "#f0cca8", "#e0b48c", "#c89870", "#a87850", "#6a4630"];
  $M.SKIN = SKIN;
  SKINS = ["fair", "light", "golden", "olive", "brown", "dark"];
  $M.SKINS = SKINS;
  NAMES = [["Αλέξης", "Αλεξάνδρα"], ["Γιώργος", "Γεωργία"], ["Δημήτρης", "Δήμητρα"], ["Γιάννης", "Ιωάννα"], ["Κώστας", "Κωνσταντίνα"], ["Μιχάλης", "Μιχαέλα"], ["Χρήστος", "Χριστίνα"], ["Άγγελος", "Αγγελική"], ["Βασίλης", "Βασιλική"], ["Φίλιππος", "Φιλίππα"]];
  $M.NAMES = NAMES;
  HOME_NAMES = $d(["M", ["Alex", "George", "Jim", "John", "Gus", "Mike", "Chris", "Angelo", "Bill", "Phil"], "F", ["Alexa", "Georgia", "Demi", "Joanna", "Connie", "Michaela", "Christina", "Angie", "Vicky", "Pippa"]]);
  $M.HOME_NAMES = HOME_NAMES;
  FROM = $d(["America", "την Αμερική", "Australia", "την Αυστραλία", "Canada", "τον Καναδά", "England", "την Αγγλία", "Germany", "τη Γερμανία", "somewhere else", "το εξωτερικό"]);
  $M.FROM = FROM;
  PERSON_SHAPES = $d(["k", ["................", "................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....kekkek.....", ".....kkkkkk.....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "....kcccccck....", ".....cccccc.....", ".....pppppp.....", ".....pp..pp.....", ".....kk..kk.....", "....sss..sss...."], "g", ["................", "................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....kekkek.....", ".....kkkkkk.....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "....kccccccck...", ".....cccccc.....", "....pppppppp....", "....pppppppp....", ".....kk..kk.....", ".....ss..ss....."], "M", ["................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....kekkek.....", ".....kttttk.....", "......kkkk......", ".....cwwwwc.....", "....ccccbccc....", "...cccccccccc...", "...ccccbccccc...", "...kcccccccck...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "W", ["................", "......hhhh......", ".....hhhhhh.....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "...kcccccccck...", "...kcccbcccck...", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....ss....ss...."], "O", ["................", "................", ".....bbbbbb.....", "....bbbbbbbb....", ".....hkkkkh.....", ".....kekkek.....", ".....kttttk.....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "...kcccccccck...", "....cccccccc....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "A", ["................", "................", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hkekkekh....", "....hhkkkkhh....", ".....hhtthh.....", ".....cccccc.....", "....cccccccc....", "...kcccccccck...", "....wwwwwwww....", "....wwwwwwww....", "...pppppppppp...", "...pppppppppp...", "....ss....ss...."], "P", ["....bbbbbbbb....", ".....bbbbbb.....", ".....bbbbbb.....", ".....hkkkkh.....", ".....kekkek.....", ".....tkkkkt.....", ".....tttttt.....", "....ctttttc.....", "....cctttccc....", "...ccccwccccc...", "...cccwwwcccc...", "...kcccwccccck..", "....cccccccc....", "....cccccccc....", "...cccccccccc...", "....ss....ss...."], "B", [".....wwwwww.....", "....wwwwwwww....", ".....wwwwww.....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", "......kkkk......", ".....cwwwwc.....", "....ccwwwwcc....", "...kcwwwwwwck...", "...kcwwwwwwck...", ".....wwwwww.....", "....pwwwwwwp....", "...pppppppppp...", "...pppppppppp...", "....ss....ss...."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a2a";
  $M.EYE = EYE;
  person = $f((shape, hair, shirt, legs = "#2a3a5a", shoes = "#4a3424", skin = $get(SKIN, 2), collar = null, beard = null, hat = null, eyes = EYE) => {
    return [shape, $d(["h", hair, "k", skin, "e", eyes, "c", shirt, "w", ($T(collar) ? collar : shirt), "t", ($T(beard) ? beard : skin), "p", legs, "s", shoes, "b", ($T(hat) ? hat : shade(shirt, 0.7))])];
  }, ["shape", "hair", "shirt", "legs", "shoes", "skin", "collar", "beard", "hat", "eyes"]);
  $M.person = person;
  PEOPLE = $d(["yiayia", $K(person, null, ["A", "#3a4a8a", "#5a4a7a", "#2a2a4a", "#1a1a1a"], {collar: "#f4f0e4", beard: "#3a4a8a"}), "pappous", $K(person, null, ["O", "#e8e8e8", "#f0f0ea", "#4a5a6a"], {skin: $get(SKIN, 3), beard: "#e8e8e8", hat: "#1e2e5a", collar: "#3a6ad0"}), "fotini", $K(person, null, ["B", "#5a3018", "#e87a9a", "#c85a7a"], {skin: $get(SKIN, 2), collar: "#fafafa"}), "nikos", $K(person, null, ["k", "#2a1a10", "#e8802a", "#3a5a8a"], {skin: $get(SKIN, 3), collar: "#f4f4f4"}), "stavros", $K(person, null, ["M", "#2a2a2a", "#2a5aa0", "#3a3a3a"], {skin: $get(SKIN, 4), beard: "#2a2a2a", collar: "#f4f4f4"}), "katerina", $K(person, null, ["g", "#3a2010", "#30b0c0", "#f0f0f0"], {skin: $get(SKIN, 3), collar: "#f4f4f4"}), "thanasis", $K(person, null, ["M", "#6a6a6a", "#f4f4f4", "#1e1e28"], {skin: $get(SKIN, 2), beard: "#6a6a6a", collar: "#1e1e28", hat: "#1e1e28"}), "despina", $K(person, null, ["W", "#8a2a1a", "#5aa04a", "#3a6a3a"], {skin: $get(SKIN, 1), collar: "#f4f4e0"}), "sofia", $K(person, null, ["W", "#3a2418", "#7a5ac0", "#3a3a6a"], {skin: $get(SKIN, 2), collar: "#f4f4f4"}), "aris", $K(person, null, ["k", "#6a3a1a", "#e8d040", "#c83a3a"], {skin: $get(SKIN, 2), collar: "#c83a3a"}), "rena", $K(person, null, ["W", "#1e1a20", "#fafafa", "#e8eef4", "#f4f4f4"], {skin: $get(SKIN, 3), collar: "#60b0e0", hat: "#c83a3a"}), "manolis", $K(person, null, ["O", "#4a3a2a", "#3a6ad0", "#1e2e5a"], {skin: $get(SKIN, 2), beard: "#4a3a2a", hat: "#e8b020", collar: "#e8b020"}), "papas", $K(person, null, ["P", "#8a8a8a", "#1e1e24"], {skin: $get(SKIN, 2), beard: "#b0b0b0", hat: "#141418", collar: "#e0b840"}), "vangelis", $K(person, null, ["O", "#5a4a3a", "#8a6a4a", "#5a4a32"], {skin: $get(SKIN, 4), beard: "#5a4a3a", hat: "#c8b070", collar: "#e0d0b0"}), "tourist", $K(person, null, ["W", "#e0bc68", "#f08ab0", "#f4f4f4"], {skin: $get(SKIN, 0), collar: "#f4e060"}), "playerm", person("k", "#5a3a24", "#d8443a"), "playerf", person("g", "#5a3a24", "#d8443a")]);
  $M.PEOPLE = PEOPLE;
  ANIMAL_SHAPES = $d(["cat", ["................", "................", "................", "................", "....f.....f.....", "....ff...ff.....", "....fffffff.....", "....fefffef.....", "....ffpnpff.....", ".....fffff......", "....ffllfff..f..", "...ffffllfff.f..", "...ffffffffff...", "...ffffffffff...", "....ff....ff....", "................"], "goat", ["................", "................", "..h..h..........", "..hh.hh.........", "...ffff.........", "..lffeff........", "..ffffff........", "..nfffffffffff..", "....lfffffffffl.", "....ffffffffff..", "....ffffffffff..", "....ffllllffff..", "....ff.ll..fff..", "....ff.....ff...", "....ff.....ff...", "....hh.....hh..."], "gull", ["................", "................", "................", "................", "......fff.......", ".....ffeff......", ".....ffffbb.....", "......ffff......", "....ffffff......", "..ddddffff......", ".ddddddfff......", "...dddffff......", ".....fff........", "......b.b.......", ".....bb.bb......", "................"]]);
  $M.ANIMAL_SHAPES = ANIMAL_SHAPES;
  ANIMAL_ART = $d(["cat", ["cat", $d(["f", "#e0903a", "e", "#3a8a3a", "p", "#f0b0a8", "n", "#8a3a2a", "l", "#f8ecd8"])], "goat", ["goat", $d(["f", "#f0ece0", "e", "#2a2a1a", "h", "#6a5a42", "l", "#d8d0bc", "n", "#e0a0a0"])], "gull", ["gull", $d(["f", "#fafafa", "e", "#1a1a1a", "b", "#e8a020", "d", "#9aa4b0"])]]);
  $M.ANIMAL_ART = ANIMAL_ART;
  kid_rows = (sex, style) => {
    let rows, y, x;
    rows = (($41) => {
      const $r = [];
      let r;
      for (const $42 of $41) {
        r = $42;
        $r.push($b.list(r));
      }
      return $r;
    })($get(PERSON_SHAPES, ((sex === "F") ? "g" : "k")));
    if ((style === "Long")) {
      for (let $43 = 4, $43e = 11; $43 < $43e; $43 += 1) {
        y = $43;
        for (const $44 of [4, 11]) {
          x = $44;
          $set($get(rows, y), x, "h");
        }
      }
    } else if ((style === "Braids")) {
      for (let $45 = 4, $45e = 9; $45 < $45e; $45 += 1) {
        y = $45;
        for (const $46 of [4, 11]) {
          x = $46;
          $set($get(rows, y), x, "h");
        }
      }
      for (const $47 of [3, 12]) {
        x = $47;
        $set($get(rows, 9), x, "r");
        {
          const $48 = "h";
          $set($get(rows, 10), x, $48);
          $set($get(rows, 11), x, $48);
        }
      }
    } else if ((style === "Curly")) {
      $set(rows, 1, $b.list(".....hhhhhh....."));
      $set(rows, 2, $b.list("....hhhhhhhh...."));
      $set(rows, 3, $b.list("....hhhhhhhh...."));
      $set(rows, 4, $b.list("....hhkkkkhh...."));
    }
    return (($49) => {
      const $r = [];
      let r;
      for (const $50 of $49) {
        r = $50;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows);
  };
  $M.kid_rows = kid_rows;
  player_art = (p) => {
    let _, pal;
    {
      const $51 = $K(person, null, [(($get(p, "sex") === "F") ? "g" : "k"), $get(HAIR, $get(p, "hair")), $get(SHIRTS, $get(p, "shirt")), (($get(p, "sex") === "M") ? "#3a5a8a" : shade($get(SHIRTS, $get(p, "shirt")), 0.75)), "#8a5a32", $get(SKIN, $get(p, "skin"))], {collar: "#f8f8f8", eyes: $get(EYES, $get(p, "eyes"))});
      const $52 = $u($51);
      _ = $52[0];
      pal = $52[1];
    }
    $set(pal, "r", "#3a8af0");
    return [pal, kid_rows($get(p, "sex"), $get(p, "style"))];
  };
  $M.player_art = player_art;
  blank_px = () => {
    return (() => {
      const $r = [];
      let _;
      for (let $54 = 0, $54e = 16; $54 < $54e; $54 += 1) {
        _ = $54;
        $r.push($mul([null], 16));
      }
      return $r;
    })();
  };
  $M.blank_px = blank_px;
  draw_item = (name) => {
    let g, x, y, d, i, a, r, t, x0, x1;
    g = blank_px();
    if ((name === "tomato")) {
      disc(g, 7.5, 9, 4.8, "#d8342a");
      disc(g, 6, 7.5, 1.2, "#f07a6a");
      rect(g, 6, 4, 9, 4, "#3a8a3a");
      rect(g, 7, 2, 8, 5, "#3a8a3a");
    } else if ((name === "lemon")) {
      disc(g, 7.5, 8.5, 4.2, "#f4d830");
      rect(g, 2, 8, 13, 9, "#f4d830");
      disc(g, 6, 7, 1.2, "#fcf0a0");
      rect(g, 8, 3, 10, 4, "#3a8a3a");
    } else if ((name === "apple")) {
      disc(g, 5.8, 9, 3.8, "#c83a3a");
      disc(g, 9.2, 9, 3.8, "#d84a3a");
      rect(g, 7, 3, 7, 6, "#5a3a1a");
      rect(g, 8, 3, 10, 4, "#4a9a3a");
    } else if ((name === "bread")) {
      rect(g, 2, 6, 13, 12, "#c88a40");
      disc(g, 4.5, 6.5, 2.8, "#d89a50");
      disc(g, 8, 6, 3, "#d89a50");
      disc(g, 11.5, 6.5, 2.6, "#d89a50");
      for (const $55 of [5, 8, 11]) {
        x = $55;
        rect(g, x, 6, x, 9, "#f0d098");
      }
    } else if ((name === "koulouri")) {
      for (let $56 = 0, $56e = 16; $56 < $56e; $56 += 1) {
        y = $56;
        for (let $57 = 0, $57e = 16; $57 < $57e; $57 += 1) {
          x = $57;
          d = math.hypot((x - 7.5), (y - 8));
          if (((2.8 <= d) && (d <= 6))) {
            $set($get(g, y), x, (($mod($add($mul(x, 7), $mul(y, 5)), 4) === 0) ? "#f4e4b0" : "#b8742c"));
          }
        }
      }
    } else if ((name === "cheese")) {
      for (let $58 = 5, $58e = 13; $58 < $58e; $58 += 1) {
        y = $58;
        rect(g, ((y < 8) ? (14 - ((y - 3) * 2)) : 2), y, 13, y, "#faf6e4");
      }
      rect(g, 2, 9, 13, 9, "#e4dcc0");
      for (const $59 of [[6, 11], [10, 7], [11, 11]]) {
        const $60 = $u($59);
        x = $60[0];
        y = $60[1];
        $set($get(g, y), x, "#d0c8a8");
      }
    } else if ((name === "milk")) {
      rect(g, 4, 5, 11, 14, "#f4f8ff");
      rect(g, 5, 3, 10, 4, "#d0dcec");
      rect(g, 4, 8, 11, 11, "#3a7ad0");
    } else if ((name === "water")) {
      rect(g, 4, 3, 11, 14, "#c8e8f8");
      rect(g, 5, 6, 10, 13, "#5ab0e8");
    } else if ((name === "coffee")) {
      rect(g, 3, 6, 10, 12, "#f8f8f4");
      rect(g, 4, 6, 9, 7, "#4a2a14");
      rect(g, 11, 7, 12, 10, "#f8f8f4");
      rect(g, 1, 13, 12, 13, "#d8d8d0");
      for (const $61 of [1, 3]) {
        y = $61;
        {
          const $62 = "#c8c8d0";
          $set($get(g, y), 5, $62);
          $set($get(g, (y + 1)), 6, $62);
          $set($get(g, y), 8, $62);
          $set($get(g, (y + 1)), 9, $62);
        }
      }
    } else if ((name === "fish")) {
      disc(g, 6.5, 8, 3.6, "#6a9ac0");
      rect(g, 3, 7, 10, 9, "#6a9ac0");
      rect(g, 11, 6, 12, 10, "#4a7aa0");
      rect(g, 13, 4, 13, 12, "#4a7aa0");
      rect(g, 4, 9, 9, 10, "#d8e8f0");
      $set($get(g, 7), 4, "#101010");
    } else if ((name === "egg")) {
      disc(g, 7.5, 9, 4.2, "#f8ecd8");
      disc(g, 7.5, 7, 3.2, "#f8ecd8");
      disc(g, 6.2, 7, 1, "#ffffff");
    } else if ((name === "icecream")) {
      for (let $63 = 0, $63e = 6; $63 < $63e; $63 += 1) {
        i = $63;
        rect(g, (5 + Math.floor(i / 2)), (9 + i), (10 - Math.floor(i / 2)), (9 + i), "#d8a050");
      }
      disc(g, 5.5, 6, 2.6, "#f8a0b8");
      disc(g, 9.5, 6, 2.6, "#f8f0d0");
      disc(g, 7.5, 3.6, 2.4, "#8a5a3a");
    } else if ((name === "lemonade")) {
      rect(g, 4, 4, 10, 14, "#f8f0a0");
      rect(g, 4, 2, 10, 4, "#e8f4f8");
      rect(g, 9, 0, 9, 5, "#e84a4a");
      disc(g, 5, 4, 1.8, "#f4d830");
    } else if ((name === "letter")) {
      rect(g, 1, 4, 14, 12, "#f8f4e8");
      for (let $64 = 0, $64e = 7; $64 < $64e; $64 += 1) {
        i = $64;
        {
          const $65 = "#b0a488";
          $set($get(g, (4 + Math.floor((i * 5) / 7))), (1 + i), $65);
          $set($get(g, (4 + Math.floor((i * 5) / 7))), (14 - i), $65);
        }
      }
      rect(g, 11, 9, 13, 11, "#c83a3a");
    } else if ((name === "pebble")) {
      disc(g, 7.5, 9.5, 4.4, "#e8e4d8");
      rect(g, 2, 9, 13, 11, "#e8e4d8");
      rect(g, 4, 13, 11, 13, "#a8a494");
      rect(g, 7, 7, 8, 12, "#2a6ad0");
      rect(g, 5, 7, 10, 7, "#2a6ad0");
    } else if ((name === "sun")) {
      for (let $66 = 0, $66e = 8; $66 < $66e; $66 += 1) {
        a = $66;
        for (let $67 = 5, $67e = 8; $67 < $67e; $67 += 1) {
          r = $67;
          x = $b.round((7.5 + (r * math.cos(((a * math.pi) / 4)))));
          y = $b.round((7.5 + (r * math.sin(((a * math.pi) / 4)))));
          if ((((0 <= x) && (x < 16)) && ((0 <= y) && (y < 16)))) {
            $set($get(g, y), x, "#f8b020");
          }
        }
      }
      disc(g, 7.5, 7.5, 4, "#fad040");
    } else if ((name === "moon")) {
      disc(g, 7.5, 7.5, 6, "#f4f0c8");
      disc(g, 10, 6, 5, null);
    } else if ((name === "heart")) {
      disc(g, 4.7, 6, 3, "#e83a5a");
      disc(g, 10.3, 6, 3, "#e83a5a");
      for (let $68 = 0, $68e = 7; $68 < $68e; $68 += 1) {
        i = $68;
        rect(g, (2 + i), (7 + i), (13 - i), (7 + i), "#e83a5a");
      }
      disc(g, 4, 5, 1, "#ffb0c0");
    } else if ((name === "head")) {
      disc(g, 7.5, 8, 5.5, $get(SKIN, 2));
      rect(g, 3, 2, 12, 4, "#5a3a24");
      {
        const $69 = "#1a1a1a";
        $set($get(g, 8), 5, $69);
        $set($get(g, 8), 10, $69);
      }
      rect(g, 6, 11, 9, 11, "#b05a4a");
    } else if ((name === "hand")) {
      rect(g, 4, 7, 11, 13, $get(SKIN, 2));
      { let $70n = 0; for (const $70 of [3, 1, 2, 4]) {
        i = $70n++;
        t = $70;
        rect(g, (4 + (i * 2)), t, (4 + (i * 2)), 8, $get(SKIN, 2));
      } }
      rect(g, 12, 8, 13, 9, $get(SKIN, 2));
    } else if ((name === "foot")) {
      rect(g, 4, 1, 7, 11, $get(SKIN, 2));
      rect(g, 4, 10, 13, 13, $get(SKIN, 2));
      rect(g, 4, 14, 13, 14, shade($get(SKIN, 2), 0.7));
    } else if ((name === "belly")) {
      rect(g, 2, 2, 13, 14, "#e8c030");
      disc(g, 7.5, 9, 4.6, $get(SKIN, 2));
      $set($get(g, 9), 7, "#8a5a3a");
    } else if ((name === "eye")) {
      for (let $71 = 0, $71e = 16; $71 < $71e; $71 += 1) {
        y = $71;
        for (let $72 = 0, $72e = 16; $72 < $72e; $72 += 1) {
          x = $72;
          if (((Math.pow(((x - 7.5) / 7.5), 2) + Math.pow(((y - 7.5) / 4.5), 2)) <= 1)) {
            $set($get(g, y), x, "#ffffff");
          }
        }
      }
      disc(g, 7.5, 7.5, 3, "#3a78d8");
      disc(g, 7.5, 7.5, 1.4, "#101018");
    } else if ((name === "tooth")) {
      rect(g, 4, 2, 11, 8, "#fafaf4");
      rect(g, 4, 9, 6, 13, "#fafaf4");
      rect(g, 9, 9, 11, 13, "#fafaf4");
      rect(g, 4, 2, 11, 2, "#d8d8cc");
    } else if ((name === "note")) {
      rect(g, 9, 2, 10, 11, "#e8e0ff");
      disc(g, 7.6, 11, 2.4, "#e8e0ff");
      rect(g, 10, 2, 13, 4, "#e8e0ff");
    } else if ((name === "star")) {
      for (const $73 of [[2, 7, 8], [3, 7, 8], [4, 6, 9], [5, 6, 9], [6, 1, 14], [7, 3, 12], [8, 4, 11], [9, 4, 11], [10, 4, 11], [11, 3, 12], [12, 3, 5], [13, 2, 3]]) {
        const $74 = $u($73);
        y = $74[0];
        x0 = $74[1];
        x1 = $74[2];
        rect(g, x0, y, x1, y, "#f8d040");
      }
      rect(g, 10, 12, 12, 12, "#f8d040");
      rect(g, 12, 13, 13, 13, "#f8d040");
    } else if ((name === "hit")) {
      for (let $75 = 0, $75e = 16; $75 < $75e; $75 += 1) {
        i = $75;
        {
          const $76 = (((2 < i) && (i < 13)) ? "#f8e060" : null);
          $set($get(g, i), i, $76);
          $set($get(g, i), (15 - i), $76);
        }
      }
    } else {
      throw $err("KeyError", name);
    }
    return g;
  };
  $M.draw_item = draw_item;
  ITEMS = ["tomato", "lemon", "apple", "bread", "koulouri", "cheese", "milk", "water", "coffee", "fish", "egg", "icecream", "lemonade", "letter", "pebble", "sun", "moon", "heart", "head", "hand", "foot", "belly", "eye", "tooth", "note", "star", "hit"];
  $M.ITEMS = ITEMS;
  grass = (rng, base = "#9aa84e") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.88), shade(base, 1.1), "#b8b060"], 0.4);
    return g;
  };
  $M.grass = grass;
  gravel = (rng, base, p = 0.35) => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.93), shade(base, 1.05)], p);
    return g;
  };
  $M.gravel = gravel;
  sea = (rng, frame, base = "#2a7ab8") => {
    let g, y, x;
    g = grid_of(base);
    for (let $77 = (1 + frame), $77e = 16; $77 < $77e; $77 += 4) {
      y = $77;
      for (let $78 = $modn((y * 3), 5), $78e = 16; $78 < $78e; $78 += 6) {
        x = $78;
        rect(g, x, y, (x + 2), y, shade(base, 1.3));
      }
    }
    return g;
  };
  $M.sea = sea;
  whitewash = (rng, line = "#d8dce4") => {
    let g;
    g = grid_of("#f6f6f2");
    speckle(g, rng, ["#eceef0", "#fcfcfa"], 0.2);
    rect(g, 0, 15, 15, 15, line);
    return g;
  };
  $M.whitewash = whitewash;
  shutters = (g, colour = "#2a6ac8", frame = 0) => {
    rect(g, 4, 4, 11, 11, colour);
    rect(g, 6, 5, 9, 10, (!$T(frame) ? "#a8d8f0" : "#b8e4f8"));
    rect(g, 7, 5, 8, 10, "#f4f4f4");
    rect(g, 4, 7, 5, 7, shade(colour, 0.75));
    rect(g, 10, 7, 11, 7, shade(colour, 0.75));
    return g;
  };
  $M.shutters = shutters;
  SIGNS = $d(["bakery", ["#b8742c", "bread"], "grocer", ["#3a8a3a", "apple"], "kafeneio", ["#5a3a24", "coffee"], "post", ["#e8b020", "letter"], "school", ["#7a5ac0", "star"], "clinic", ["#f4f4f4", null]]);
  $M.SIGNS = SIGNS;
  draw_sign = (sid) => {
    let bg, item, g, px, y, x, c;
    {
      const $79 = $get(SIGNS, sid);
      const $80 = $u($79);
      bg = $80[0];
      item = $80[1];
    }
    g = whitewash(random.Random(sid));
    rect(g, 1, 1, 14, 13, "#2a4a8a");
    rect(g, 2, 2, 13, 12, bg);
    if ((item == null)) {
      rect(g, 6, 3, 9, 11, "#d83a3a");
      rect(g, 4, 5, 11, 8, "#d83a3a");
      return g;
    }
    px = draw_item(item);
    for (let $81 = 2, $81e = 13; $81 < $81e; $81 += 1) {
      y = $81;
      for (let $82 = 2, $82e = 14; $82 < $82e; $82 += 1) {
        x = $82;
        c = $get($get(px, Math.trunc((((y - 1.5) * 16) / 12))), Math.trunc((((x - 1.5) * 16) / 13)));
        if ($T(c)) {
          $set($get(g, y), x, c);
        }
      }
    }
    return g;
  };
  $M.draw_sign = draw_sign;
  draw_terrain = (name, frame = 0) => {
    let rng, g, _, row, y, x, i, k, cx, off, half, a, b, dx, dy, c;
    rng = random.Random($add(name, $b.str(((name !== "sea") ? frame : 0))));
    if ($n.startswith(name, "sign_")) {
      return draw_sign($slice(name, 5));
    }
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $83 = 0, $83e = 8; $83 < $83e; $83 += 1) {
        _ = $83;
        { const $84 = rng.randrange(1, 14), $85 = rng.randrange(1, 15);
          x = $84;
          y = $85;
        }
        $set($get(g, y), x, rng.choice(["#e84a5a", "#f4f4f4", "#f0d040", "#c060d0"]));
      }
      return g;
    }
    if ((name === "cobbles")) {
      g = grid_of("#f0f0ea");
      for (let $86 = 0, $86e = 4; $86 < $86e; $86 += 1) {
        row = $86;
        off = ($modn(row, 2) * 3);
        for (let $87 = -6, $87e = 16; $87 < $87e; $87 += 6) {
          x = $87;
          rect(g, (x + off), (row * 4), ((x + off) + 4), ((row * 4) + 2), shade("#a8a8a4", rng.uniform(0.9, 1.1)));
        }
      }
      return g;
    }
    if ((name === "path")) {
      g = grid_of("#d8c49a");
      speckle(g, rng, ["#c8b488", "#e4d2ac"], 0.4);
      return g;
    }
    if ((name === "plaza")) {
      return stone_blocks(rng, "#d4c8b0", "#b0a48c", 8, 8);
    }
    if ((name === "quay")) {
      return stone_blocks(rng, "#b0aca4", "#8a867e", 8, 4);
    }
    if ((name === "sand")) {
      g = grid_of("#f0dca8");
      speckle(g, rng, ["#e4ce98", "#f8e8c0"], 0.3);
      return g;
    }
    if ((name === "sea")) {
      return sea(rng, frame);
    }
    if ((name === "shallows")) {
      g = sea(rng, frame, "#5ac0d0");
      rect(g, 0, frame, 15, frame, "#f0fcfc");
      return g;
    }
    if ((name === "pier")) {
      g = planks(rng, "#b08a5c", "#7a5a38");
      rect(g, 0, 0, 0, 15, "#6a4a2c");
      rect(g, 15, 0, 15, 15, "#6a4a2c");
      return g;
    }
    if ((name === "rock")) {
      g = draw_terrain("sea", frame);
      disc(g, 7, 9, 5.5, "#8a8478");
      disc(g, 6, 7, 3, "#a8a294");
      return g;
    }
    if ((name === "hill")) {
      g = grass(rng, "#8a944a");
      for (let $88 = 0, $88e = 3; $88 < $88e; $88 += 1) {
        _ = $88;
        disc(g, rng.randrange(2, 14), rng.randrange(2, 14), 1.8, rng.choice(["#b0a890", "#6a7a3a"]));
      }
      return g;
    }
    if ((name === "olive")) {
      g = grass(rng);
      rect(g, 6, 9, 9, 15, "#7a6a52");
      {
        const $89 = "#7a6a52";
        $set($get(g, 12), 5, $89);
        $set($get(g, 13), 10, $89);
      }
      disc(g, 7.5, 5.5, 5.6, "#7a9a6a");
      speckle_within(g, rng, "#7a9a6a", ["#96b486", "#5e7e52", "#3a3a4a"], 0.4);
      return g;
    }
    if ((name === "cypress")) {
      g = grass(rng);
      for (let $90 = 0, $90e = 15; $90 < $90e; $90 += 1) {
        y = $90;
        half = Math.min(3, (1 + Math.floor(y / 3)));
        rect(g, (8 - half), y, (7 + half), y, ($T($mod(y, 3)) ? "#2a5a34" : "#34683e"));
      }
      rect(g, 7, 14, 8, 15, "#5a3a20");
      return g;
    }
    if ((name === "lemon_tree" || name === "plane_tree")) {
      g = ((name === "lemon_tree") ? grass(rng) : draw_terrain("plaza"));
      rect(g, 6, 10, 9, 15, "#7a5a3a");
      disc(g, 7.5, 6, 6.4, "#3a8a3a");
      disc(g, 5.5, 4.5, 3, "#4a9e48");
      if ((name === "lemon_tree")) {
        for (const $91 of [[4, 5], [9, 3], [11, 7], [6, 9]]) {
          const $92 = $u($91);
          x = $92[0];
          y = $92[1];
          rect(g, x, y, (x + 1), (y + 1), "#f4d830");
        }
      }
      return g;
    }
    if ((name === "tomato_plant")) {
      g = gravel(rng, "#8a6a42", 0.4);
      rect(g, 7, 1, 8, 15, "#b89a6a");
      disc(g, 7.5, 6, 5, "#3a8a3a");
      for (const $93 of [[4, 5], [9, 4], [8, 8], [5, 9]]) {
        const $94 = $u($93);
        x = $94[0];
        y = $94[1];
        rect(g, x, y, (x + 1), (y + 1), "#d8342a");
      }
      return g;
    }
    if ((name === "bougainvillea")) {
      g = whitewash(rng);
      disc(g, 7.5, 6, 6.2, "#3a7a3a");
      for (let $95 = 0, $95e = 40; $95 < $95e; $95 += 1) {
        _ = $95;
        { const $96 = rng.randrange(1, 15), $97 = rng.randrange(0, 13);
          x = $96;
          y = $97;
        }
        if ((math.hypot((x - 7.5), (y - 6)) < 6.5)) {
          $set($get(g, y), x, rng.choice(["#e0409a", "#d0308a", "#f070b8"]));
        }
      }
      return g;
    }
    if ((name === "wall_low")) {
      g = grass(rng);
      rect(g, 0, 5, 15, 13, "#f4f4f0");
      rect(g, 0, 13, 15, 14, "#b8bcc4");
      return g;
    }
    if ((name === "fence")) {
      g = grass(rng);
      for (const $98 of [5, 10]) {
        y = $98;
        rect(g, 0, y, 15, (y + 1), "#8a6a44");
      }
      for (const $99 of [2, 8, 14]) {
        x = $99;
        rect(g, x, 2, (x + 1), 14, "#9a7a52");
      }
      return g;
    }
    if ((name === "gate")) {
      g = draw_terrain("path");
      rect(g, 0, 2, 1, 15, "#8a6a44");
      rect(g, 14, 2, 15, 15, "#8a6a44");
      return g;
    }
    if ((name === "bench")) {
      g = draw_terrain("plaza");
      rect(g, 1, 6, 14, 8, "#2a6ac8");
      rect(g, 1, 3, 14, 4, "#2a6ac8");
      rect(g, 2, 9, 2, 12, "#2a2a2a");
      rect(g, 13, 9, 13, 12, "#2a2a2a");
      return g;
    }
    if ((name === "fountain")) {
      g = draw_terrain("plaza");
      disc(g, 7.5, 8.5, 6.6, "#c8c0b0");
      disc(g, 7.5, 8.5, 5, "#5ab0e0");
      rect(g, 6, 3, 9, 9, "#d8d0c0");
      for (const $100 of [[5, (5 + frame)], [10, (5 + frame)], [4, 7], [11, 7]]) {
        const $101 = $u($100);
        x = $101[0];
        y = $101[1];
        $set($get(g, y), x, "#e8f8ff");
      }
      return g;
    }
    if ((name === "umbrella")) {
      g = draw_terrain("sand");
      rect(g, 7, 8, 8, 15, "#8a6a44");
      for (let $102 = 1, $102e = 9; $102 < $102e; $102 += 1) {
        y = $102;
        half = Math.min(7, (2 + y));
        for (let $103 = (8 - half), $103e = (8 + half); $103 < $103e; $103 += 1) {
          x = $103;
          $set($get(g, y), x, ($modn(Math.floor(x / 3), 2) ? "#e84a3a" : "#fafafa"));
        }
      }
      return g;
    }
    if ((name === "boat")) {
      g = draw_terrain("sea", frame);
      rect(g, 1, 7, 14, 8, "#e84a3a");
      rect(g, 2, 9, 13, 11, "#f4f4f4");
      rect(g, 3, 12, 12, 12, "#3a6ad0");
      rect(g, 7, 2, 7, 7, "#8a6a44");
      $set($get(g, 9), 3, "#1a1a1a");
      return g;
    }
    if ((name === "nets")) {
      g = draw_terrain("quay");
      disc(g, 7.5, 9, 5.5, "#e0b040");
      for (let $104 = 2, $104e = 14; $104 < $104e; $104 += 2) {
        i = $104;
        for (let $105 = 4, $105e = 15; $105 < $105e; $105 += 1) {
          y = $105;
          if ((math.hypot((i - 7.5), (y - 9)) < 5.5)) {
            $set($get(g, y), i, "#a87a20");
          }
        }
      }
      {
        const $106 = "#e84a3a";
        $set($get(g, 6), 5, $106);
        $set($get(g, 11), 10, $106);
      }
      return g;
    }
    if ($n.startswith(name, "ferry")) {
      g = draw_terrain("sea", frame);
      k = $slice(name, 5);
      if ((k === "_top")) {
        rect(g, 0, 4, 15, 15, "#f8f8f8");
        rect(g, 5, 0, 10, 5, "#2a5ab8");
        rect(g, 5, 2, 10, 3, "#f8f8f8");
        for (let $107 = 1, $107e = 16; $107 < $107e; $107 += 4) {
          x = $107;
          rect(g, x, 9, (x + 1), 11, "#4a8ac0");
        }
      } else {
        rect(g, 0, 0, 15, 5, "#f8f8f8");
        rect(g, 0, 6, 15, 12, "#2a5ab8");
        rect(g, 0, 13, 15, 13, "#c83a3a");
        for (let $108 = 1, $108e = 16; $108 < $108e; $108 += 4) {
          x = $108;
          rect(g, x, 2, (x + 1), 3, "#4a8ac0");
        }
      }
      return g;
    }
    if ((name === "windmill")) {
      g = whitewash(rng);
      rect(g, 5, 5, 10, 15, "#5a3a24");
      rect(g, 0, 0, 1, 15, "#9aa84e");
      rect(g, 14, 0, 15, 15, "#9aa84e");
      return g;
    }
    if ((name === "windmill_top")) {
      g = grass(rng);
      rect(g, 3, 8, 12, 15, "#f6f6f2");
      for (let $109 = 2, $109e = 8; $109 < $109e; $109 += 1) {
        y = $109;
        rect(g, (8 - (y - 1)), y, (7 + (y - 1)), y, "#8a6a44");
      }
      for (let $110 = -7, $110e = 8; $110 < $110e; $110 += 1) {
        i = $110;
        {
          const $111 = ($T(frame) ? [i, i] : [i, 0]);
          const $112 = $u($111);
          a = $112[0];
          b = $112[1];
        }
        for (const $113 of [[a, b], [-b, a]]) {
          const $114 = $u($113);
          dx = $114[0];
          dy = $114[1];
          { const $115 = (7 + dx), $116 = (8 + dy);
            x = $115;
            y = $116;
          }
          if ((((0 <= x) && (x < 16)) && ((0 <= y) && (y < 16)))) {
            $set($get(g, y), x, ((Math.abs(i) > 2) ? "#f8f0d8" : "#5a3a24"));
          }
        }
      }
      return g;
    }
    if ((name === "tables_out")) {
      g = draw_terrain("plaza");
      disc(g, 7.5, 7.5, 4.5, "#2a6ac8");
      disc(g, 7.5, 7.5, 3.5, "#f4f8ff");
      rect(g, 1, 6, 2, 9, "#c89a50");
      rect(g, 13, 6, 14, 9, "#c89a50");
      rect(g, 7, 7, 8, 8, "#4a2a14");
      return g;
    }
    if ((name === "bunting")) {
      g = draw_terrain("plaza");
      rect(g, 0, 2, 15, 2, "#8a8a8a");
      for (let $117 = 0, $117e = 16; $117 < $117e; $117 += 5) {
        x = $117;
        c = ($modn(Math.floor(x / 5), 2) ? "#2a6ac8" : "#f8f8f8");
        for (let $118 = 0, $118e = 4; $118 < $118e; $118 += 1) {
          k = $118;
          rect(g, (x + Math.floor(k / 2)), (3 + k), ((x + 3) - Math.floor(k / 2)), (3 + k), c);
        }
      }
      return g;
    }
    if ((name === "wall")) {
      return shutters(whitewash(rng), "#2a6ac8", frame);
    }
    if ((name === "wall_green")) {
      return shutters(whitewash(rng), "#3a8a5a", frame);
    }
    if ((name === "wall_red")) {
      return shutters(whitewash(rng), "#b83a3a", frame);
    }
    if ((name === "wall_plain")) {
      return whitewash(rng);
    }
    if ((name === "roof")) {
      g = grid_of("#eceae2");
      speckle(g, rng, ["#e0ded4", "#f6f4ee"], 0.3);
      return g;
    }
    if ((name === "roof_edge")) {
      g = draw_terrain("roof");
      rect(g, 0, 13, 15, 15, "#c8ccd4");
      return g;
    }
    if ((name === "chimney")) {
      g = draw_terrain("roof");
      rect(g, 5, 4, 10, 12, "#fafaf8");
      rect(g, 5, 12, 10, 13, "#b0b4bc");
      rect(g, 6, 5, 9, 6, "#4a4a4a");
      return g;
    }
    if ((name === "tiles_red")) {
      return roof(rng, "#c8693e");
    }
    if ((name === "dome")) {
      g = draw_terrain("roof");
      disc(g, 7.5, 10, 6.8, "#2a6ac8");
      disc(g, 5.5, 8, 2, "#5a94e4");
      rect(g, 7, 0, 8, 4, "#f4f4f4");
      rect(g, 6, 1, 9, 1, "#f4f4f4");
      rect(g, 0, 15, 15, 15, "#c8ccd4");
      return g;
    }
    if ((name === "belfry")) {
      g = whitewash(rng);
      rect(g, 4, 3, 11, 12, "#7ab8e8");
      disc(g, 7.5, 7, 2.6, "#d8a830");
      rect(g, 5, 9, 10, 9, "#d8a830");
      rect(g, 7, 10, 8, 11, "#8a6a1a");
      return g;
    }
    if ((name === "door")) {
      g = whitewash(rng);
      rect(g, 3, 1, 12, 15, "#1e56a8");
      rect(g, 4, 2, 7, 14, "#2a6ac8");
      rect(g, 8, 2, 11, 14, "#2a6ac8");
      {
        const $119 = "#f0d060";
        $set($get(g, 9), 7, $119);
        $set($get(g, 9), 9, $119);
      }
      return g;
    }
    if ((name === "boards")) {
      return planks(rng, "#cfa372", "#a07a50");
    }
    if ((name === "floor_tiles")) {
      g = grid_of("#f0ece0");
      for (let $120 = 0, $120e = 16; $120 < $120e; $120 += 1) {
        y = $120;
        for (let $121 = 0, $121e = 16; $121 < $121e; $121 += 1) {
          x = $121;
          if ($modn((Math.floor(x / 8) + Math.floor(y / 8)), 2)) {
            $set($get(g, y), x, "#b8ccdc");
          }
        }
      }
      return g;
    }
    if ((name === "stone_floor")) {
      return stone_blocks(rng, "#dcd6c8", "#bcb6a8", 8, 8);
    }
    if ((name === "rug")) {
      g = grid_of("#a83a2a");
      rect(g, 1, 1, 14, 14, "#f0e0c0");
      rect(g, 2, 2, 13, 13, "#a83a2a");
      for (let $122 = 4, $122e = 12; $122 < $122e; $122 += 3) {
        i = $122;
        rect(g, i, i, (i + 1), (i + 1), "#f0d060");
        rect(g, ((15 - i) - 1), i, (15 - i), (i + 1), "#2a6ac8");
      }
      return g;
    }
    if ((name === "iwall")) {
      g = whitewash(rng);
      rect(g, 0, 11, 15, 11, "#9ab8e0");
      rect(g, 0, 12, 15, 15, "#dce6f0");
      return g;
    }
    if ((name === "window")) {
      g = draw_terrain("iwall");
      rect(g, 2, 1, 13, 10, "#2a6ac8");
      rect(g, 3, 2, 12, 9, (!$T(frame) ? "#8ad0f4" : "#9adcfa"));
      rect(g, 3, 7, 12, 9, "#3a8ac8");
      rect(g, 7, 2, 8, 9, "#2a6ac8");
      return g;
    }
    if ((name === "exit")) {
      g = draw_terrain("boards");
      rect(g, 2, 0, 13, 15, "#1e56a8");
      rect(g, 4, 2, 11, 13, "#2a6ac8");
      $set($get(g, 8), 10, "#f0d060");
      return g;
    }
    if ((name === "counter" || name === "case")) {
      g = grid_of("#8a5a34");
      rect(g, 0, 0, 15, 4, "#e0c8a0");
      rect(g, 0, 5, 15, 5, "#5a3a20");
      if ((name === "case")) {
        rect(g, 0, 0, 15, 9, "#dceef4");
        for (let $123 = 1, $123e = 15; $123 < $123e; $123 += 4) {
          x = $123;
          disc(g, (x + 1.5), 6, 1.8, rng.choice(["#d89040", "#c87a30", "#e8c070"]));
        }
        rect(g, 0, 10, 15, 10, "#5a3a20");
      }
      return g;
    }
    if ((name === "oven")) {
      g = grid_of("#e8dcc8");
      disc(g, 7.5, 9, 6.4, "#b8a488");
      rect(g, 4, 7, 11, 13, "#2a1a10");
      rect(g, 5, 10, 10, 13, ($T(frame) ? "#f0a030" : "#e07020"));
      return g;
    }
    if ((name === "table" || name === "chair")) {
      g = draw_terrain("boards");
      if ((name === "table")) {
        rect(g, 1, 3, 14, 12, "#8a5a34");
        rect(g, 2, 4, 13, 11, "#f4f8ff");
        for (let $124 = 2, $124e = 14; $124 < $124e; $124 += 4) {
          x = $124;
          rect(g, x, 4, (x + 1), 11, "#7aa8e0");
        }
        disc(g, 7.5, 7.5, 1.8, "#e0c050");
      } else {
        rect(g, 4, 1, 5, 14, "#2a6ac8");
        rect(g, 10, 8, 11, 14, "#2a6ac8");
        rect(g, 4, 7, 11, 9, "#e0c070");
        rect(g, 4, 2, 10, 3, "#2a6ac8");
      }
      return g;
    }
    if ((name === "bed")) {
      g = draw_terrain("boards");
      rect(g, 1, 1, 14, 14, "#fafafa");
      rect(g, 1, 6, 14, 14, "#3a7ad0");
      for (const $125 of [8, 11]) {
        y = $125;
        rect(g, 1, y, 14, y, "#f4f4f4");
      }
      rect(g, 3, 2, 12, 4, "#e8eef8");
      return g;
    }
    if ((name === "fridge")) {
      g = draw_terrain("boards");
      rect(g, 2, 0, 13, 15, "#f4f8fa");
      rect(g, 2, 5, 13, 5, "#a8b4bc");
      rect(g, 11, 2, 11, 3, "#8a949c");
      rect(g, 11, 7, 11, 10, "#8a949c");
      rect(g, 4, 8, 6, 10, "#e84a3a");
      return g;
    }
    if ((name === "stove")) {
      g = grid_of("#d8dce0");
      rect(g, 1, 1, 14, 14, "#f4f4f4");
      for (const $126 of [4.5, 11]) {
        cx = $126;
        disc(g, cx, 4.5, 2.4, "#2a2a2a");
        disc(g, cx, 4.5, 1, ($T(frame) ? "#f07a30" : "#4a8af0"));
      }
      rect(g, 3, 9, 12, 13, "#3a3a40");
      return g;
    }
    if ((name === "bookcase")) {
      return bookshelf(rng);
    }
    if ((name === "shelf")) {
      return bookshelf(rng, ["#e84a4a", "#f0c040", "#4a9af0", "#60c060", "#f4f4f4", "#f08a30"]);
    }
    if ((name === "crate")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 14, "#b08a54");
      rect(g, 2, 4, 13, 9, "#7a5a34");
      for (let $127 = 0, $127e = 8; $127 < $127e; $127 += 1) {
        i = $127;
        disc(g, (3 + ($modn(i, 4) * 3)), (5 + (Math.floor(i / 4) * 3)), 1.4, rng.choice(["#d8342a", "#f4d830", "#f08a30", "#5aa04a"]));
      }
      rect(g, 1, 11, 14, 11, "#7a5a34");
      return g;
    }
    if ((name === "blackboard")) {
      g = draw_terrain("iwall");
      rect(g, 0, 1, 15, 11, "#2a4a3a");
      rect(g, 0, 12, 15, 12, "#a87a4a");
      for (const $128 of [[2, 8], [3, 6], [4, 4], [5, 6], [6, 8], [3, 7], [4, 7], [5, 7], [9, 4], [9, 5], [9, 6], [9, 7], [9, 8], [10, 4], [11, 5], [10, 6], [11, 7], [10, 8]]) {
        const $129 = $u($128);
        x = $129[0];
        y = $129[1];
        $set($get(g, y), x, "#f0f0e8");
      }
      return g;
    }
    if ((name === "desk")) {
      g = draw_terrain("floor_tiles");
      rect(g, 1, 3, 14, 10, "#c89a60");
      rect(g, 1, 11, 14, 11, "#8a6a40");
      rect(g, 2, 12, 2, 15, "#5a5a62");
      rect(g, 13, 12, 13, 15, "#5a5a62");
      rect(g, 4, 5, 8, 8, "#f4f4f4");
      return g;
    }
    if ((name === "icon")) {
      g = draw_terrain("iwall");
      rect(g, 3, 1, 12, 12, "#d8a830");
      rect(g, 4, 2, 11, 11, "#8a2a2a");
      disc(g, 7.5, 5.5, 2.6, "#f0d070");
      disc(g, 7.5, 5.5, 1.5, "#d8a070");
      rect(g, 5, 8, 10, 11, "#2a3a8a");
      return g;
    }
    if ((name === "candles")) {
      g = draw_terrain("stone_floor");
      rect(g, 2, 9, 13, 13, "#d8a830");
      for (let $130 = 3, $130e = 14; $130 < $130e; $130 += 3) {
        x = $130;
        rect(g, x, 5, x, 9, "#f8f0d8");
        $set($get(g, ($T(frame) ? 4 : 3)), x, "#f8b030");
      }
      return g;
    }
    if ((name === "pew")) {
      g = draw_terrain("stone_floor");
      rect(g, 1, 3, 14, 5, "#7a4a2a");
      rect(g, 1, 8, 14, 11, "#8a5a34");
      return g;
    }
    if ((name === "plant")) {
      g = draw_terrain("boards");
      rect(g, 4, 9, 11, 15, "#f4f4f4");
      rect(g, 5, 10, 10, 14, "#2a6ac8");
      disc(g, 7.5, 5, 4.6, "#4aa04a");
      disc(g, 6, 4, 2, "#6ac060");
      return g;
    }
    if ((name === "bouzouki")) {
      g = draw_terrain("iwall");
      disc(g, 7.5, 10, 3.8, "#b0642a");
      disc(g, 7.5, 10, 1.2, "#2a1a10");
      rect(g, 7, 0, 8, 8, "#5a3018");
      return g;
    }
    if ((name === "mailboxes")) {
      g = draw_terrain("iwall");
      rect(g, 0, 1, 15, 12, "#e8b020");
      for (const $131 of [2, 6, 10]) {
        y = $131;
        for (const $132 of [1, 6, 11]) {
          x = $132;
          rect(g, x, y, (x + 3), (y + 2), "#f8e8b0");
        }
      }
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = $add(["grass", "flowers", "cobbles", "path", "plaza", "quay", "sand", "sea", "shallows", "pier", "rock", "hill", "olive", "cypress", "lemon_tree", "plane_tree", "tomato_plant", "bougainvillea", "wall_low", "fence", "gate", "bench", "fountain", "umbrella", "boat", "nets", "ferry_top", "ferry_hull", "windmill", "windmill_top", "tables_out", "bunting", "wall", "wall_green", "wall_red", "wall_plain", "roof", "roof_edge", "chimney", "tiles_red", "dome", "belfry", "door", "boards", "floor_tiles", "stone_floor", "rug", "iwall", "window", "exit", "counter", "case", "oven", "table", "chair", "bed", "fridge", "stove", "bookcase", "shelf", "crate", "blackboard", "desk", "icon", "candles", "pew", "plant", "bouzouki", "mailboxes"], (($133) => {
    const $r = [];
    let s;
    for (const $134 of $133) {
      s = $134;
      $r.push(("sign_" + s));
    }
    return $r;
  })(SIGNS));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["sea", "shallows", "rock", "boat", "ferry_top", "ferry_hull", "fountain", "windmill_top", "oven", "stove", "candles"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  with_mark = (px) => {
    let y, x;
    px = (($135) => {
      const $r = [];
      let r;
      for (const $136 of $135) {
        r = $136;
        $r.push($b.list(r));
      }
      return $r;
    })(px);
    for (const $137 of [0, 1, 2, 3, 5]) {
      y = $137;
      for (const $138 of [13, 14]) {
        x = $138;
        $set($get(px, y), x, "#ffd820");
      }
      for (const $139 of [12, 15]) {
        x = $139;
        $set($get(px, y), x, "#3a2a00");
      }
    }
    for (let $140 = 12, $140e = 16; $140 < $140e; $140 += 1) {
      x = $140;
      {
        const $141 = "#3a2a00";
        $set($get(px, 4), x, $141);
        $set($get(px, 6), x, $141);
      }
    }
    return px;
  };
  $M.with_mark = with_mark;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, px, up, key, a, b;
    tiles = $d([]);
    for (const $142 of TERRAIN) {
      name = $142;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $143 of PEOPLE.items()) {
      const $144 = $u($143);
      name = $144[0];
      const $145 = $u($144[1]);
      shape = $145[0];
      pal = $145[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $146 of ANIMAL_ART.items()) {
      const $147 = $u($146);
      name = $147[0];
      const $148 = $u($147[1]);
      shape = $148[0];
      pal = $148[1];
      $set(sprites, name, art_pixels(pal, $get(ANIMAL_SHAPES, shape)));
    }
    for (const $149 of $b.list(sprites)) {
      name = $149;
      px = $get(sprites, name);
      up = $add($slice(px, 1), [$mul([null], 16)]);
      for (const $150 of [[name, px, up], [(name + "!"), with_mark(px), with_mark(up)]]) {
        const $151 = $u($150);
        key = $151[0];
        a = $151[1];
        b = $151[2];
        { const $152 = a, $153 = b;
          $set(tiles, key, $152);
          $set(tiles, (key + "@1"), $153);
        }
        SPRITES.add(key);
      }
    }
    for (const $154 of ITEMS) {
      name = $154;
      $set(tiles, name, draw_item(name));
      SPRITES.add(name);
    }
    return tiles;
  };
  $M.all_tiles = all_tiles;
  CARD_BG = "#dff0fa";
  $M.CARD_BG = CARD_BG;
  clock_picture = (h, m) => {
    let n, g, c, y, k, a, r, col, x, s, d;
    n = 32;
    g = (() => {
      const $r = [];
      let _;
      for (let $156 = 0, $156e = n; $156 < $156e; $156 += 1) {
        _ = $156;
        $r.push($mul([CARD_BG], n));
      }
      return $r;
    })();
    c = 15.5;
    for (let $157 = 0, $157e = n; $157 < $157e; $157 += 1) {
      y = $157;
      for (let $158 = 0, $158e = n; $158 < $158e; $158 += 1) {
        x = $158;
        d = math.hypot((x - c), (y - c));
        if ((d <= 15)) {
          $set($get(g, y), x, ((d > 13) ? "#2a5ab8" : "#fcfcf8"));
        }
      }
    }
    for (let $159 = 0, $159e = 12; $159 < $159e; $159 += 1) {
      k = $159;
      a = ((k * math.pi) / 6);
      r = 11.3;
      { const $160 = $b.round((c + $mul(r, math.sin(a)))), $161 = $b.round((c - $mul(r, math.cos(a))));
        x = $160;
        y = $161;
      }
      $set($get(g, y), x, "#1a2a4a");
      if (($modn(k, 3) === 0)) {
        $set($get(g, $b.round((c - (10.3 * math.cos(a))))), $b.round((c + (10.3 * math.sin(a)))), "#1a2a4a");
      }
    }
    for (const $162 of [[($mul(m, math.pi) / 30), 10, "#1a2a4a"], [((($mod(h, 12) + (m / 60)) * math.pi) / 6), 6, "#c83a3a"]]) {
      const $163 = $u($162);
      a = $163[0];
      r = $163[1];
      col = $163[2];
      for (let $164 = 0, $164e = $mul(r, 3); $164 < $164e; $164 += 1) {
        s = $164;
        x = $b.round((c + ((s / 3) * math.sin(a))));
        y = $b.round((c - ((s / 3) * math.cos(a))));
        $set($get(g, y), x, col);
        if ((((x + 1) < n) && (col !== "#1a2a4a"))) {
          $set($get(g, y), (x + 1), col);
        }
      }
    }
    return g;
  };
  $M.clock_picture = clock_picture;
  on_card = (px) => {
    return (($165) => {
      const $r = [];
      let row;
      for (const $166 of $165) {
        row = $166;
        $r.push((($167) => {
          const $r = [];
          let c;
          for (const $168 of $167) {
            c = $168;
            $r.push(($T(c) ? c : CARD_BG));
          }
          return $r;
        })(row));
      }
      return $r;
    })(px);
  };
  $M.on_card = on_card;
  picture = (name, you = null) => {
    let g, _, h, m, what, n, px, cols, out, r, pal, rows, shape, k, row;
    if ($n.startswith(name, "#")) {
      g = (() => {
        const $r = [];
        let _;
        for (let $170 = 0, $170e = 16; $170 < $170e; $170 += 1) {
          _ = $170;
          $r.push($mul([CARD_BG], 16));
        }
        return $r;
      })();
      rect(g, 1, 1, 14, 14, "#5a5a5a");
      rect(g, 2, 2, 13, 13, name);
      return g;
    }
    if ($n.startswith(name, "clock:")) {
      {
        const $171 = $n.split(name, ":");
        const $172 = $u($171);
        _ = $172[0];
        h = $172[1];
        m = $172[2];
      }
      return clock_picture($b.int(h), $b.int(m));
    }
    if ($n.startswith(name, "count:")) {
      {
        const $173 = $n.split(name, ":");
        const $174 = $u($173);
        _ = $174[0];
        what = $174[1];
        n = $174[2];
      }
      n = $b.int(n);
      px = on_card(picture(what));
      cols = $min2(5, n);
      out = [];
      for (let $175 = 0, $175e = -(Math.floor(-n / 5)); $175 < $175e; $175 += 1) {
        r = $175;
        k = Math.min(5, (n - (5 * r)));
        for (const $176 of px) {
          row = $176;
          $n.append(out, $add($mul(row, k), $mul($mul([CARD_BG], 16), (cols - k))));
        }
      }
      return out;
    }
    if (((name === "you") && $T(you))) {
      {
        const $177 = player_art(you);
        const $178 = $u($177);
        pal = $178[0];
        rows = $178[1];
      }
      return on_card(art_pixels(pal, rows));
    }
    if ($in(name, PEOPLE)) {
      {
        const $179 = $get(PEOPLE, name);
        const $180 = $u($179);
        shape = $180[0];
        pal = $180[1];
      }
      return on_card(art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    if ($in(name, ANIMAL_ART)) {
      {
        const $181 = $get(ANIMAL_ART, name);
        const $182 = $u($181);
        shape = $182[0];
        pal = $182[1];
      }
      return on_card(art_pixels(pal, $get(ANIMAL_SHAPES, shape)));
    }
    if ($in(name, ITEMS)) {
      return on_card(draw_item(name));
    }
    return draw_terrain(name);
  };
  $M.picture = picture;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null) {
      const self = this;
      { const $183 = kind, $184 = key, $185 = grid, $186 = name;
        self.kind = $183;
        self.key = $184;
        self.grid = $185;
        self.name = $186;
      }
      { const $187 = $b.len(grid), $188 = $b.len($get(grid, 0));
        self.h = $187;
        self.w = $188;
      }
      self.edge = edge;
      self.dark = false;
      self.mobs = [];
      self.items = $d([]);
      self.links = $d([]);
      self.labels = $d([]);
      self.skin = $d([]);
      self.seen = $b.bytearray($mul($bytes([1]), $mul(self.w, self.h)));
      self.opaque = new $S();
      self.start = [0, 0];
      self.site = null;
      self.spots = $d([]);
      self.lit = new $S();
      return null;
    }, ["kind", "key", "grid", "name", "edge"]),
    inside: function (x, y) {
      const self = this;
      return (((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)));
    },
    mob_at: function (x, y) {
      const self = this;
      let m;
      for (const $189 of self.mobs) {
        m = $189;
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
      { const $190 = tile, $191 = name, $192 = x, $193 = y;
        self.tile = $190;
        self.name = $191;
        self.x = $192;
        self.y = $193;
      }
      {
        const $194 = false;
        self.hostile = $194;
        self.boss = $194;
        self.ally = $194;
      }
      self.role = null;
      self.roam = null;
      self.home = null;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  { const $195 = 52, $196 = 38;
    CITY_W = $195;
    CITY_H = $196;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  SITES = $d(["church", ["η εκκλησία", "the church", 22, 30, 5, "wall_plain", "roof", 26, null], "home", ["το σπίτι", "home", 2, 9, 13, "wall", "roof", 6, null], "school", ["το σχολείο", "the school", 14, 22, 13, "wall_red", "tiles_red", 18, "school"], "clinic", ["το ιατρείο", "the doctor's", 27, 33, 13, "wall", "roof", 30, "clinic"], "post", ["το ταχυδρομείο", "the post office", 38, 43, 13, "wall_green", "roof", 40, "post"], "bakery", ["ο φούρνος", "the bakery", 3, 8, 19, "wall_red", "roof", 5, "bakery"], "grocer", ["το παντοπωλείο", "the grocer's", 11, 16, 19, "wall_green", "tiles_red", 13, "grocer"], "kafeneio", ["το καφενείο", "the kafeneio", 20, 28, 19, "wall", "roof", 24, "kafeneio"]]);
  $M.SITES = SITES;
  CITY_SPOTS = $d(["pier_end", [26, 33], "pier", [27, 30], "home_door", [4, 14], "home_bench", [9, 15], "garden", [11, 14], "plaza_w", [17, 22], "plaza_e", [30, 23], "plane", [22, 24], "cafe_door", [22, 20], "cafe_table", [27, 21], "quay_boat", [36, 26], "quay_nets", [41, 26], "beach", [8, 28], "beach_e", [15, 28], "school_yard", [20, 15], "pasture", [43, 6], "goat", [45, 5], "mill", [10, 5], "behind_church", [26, 1], "by_boat", [46, 26], "olives", [15, 4], "under_umbrella", [12, 30], "church_door", [27, 7], "well", [28, 24], "post_door", [38, 14], "mill_goat", [9, 2], "gull", [38, 27], "cat", [8, 15], "stage", [22, 21], "p1", [19, 22], "p2", [20, 25], "p3", [25, 25], "p4", [26, 23], "p5", [18, 24], "p6", [29, 21], "p7", [23, 26], "p8", [16, 24], "p9", [31, 24], "q1", [25, 27], "q2", [28, 27], "q3", [24, 27], "q4", [29, 27], "q5", [23, 27], "q6", [30, 27], "q7", [22, 27], "q8", [31, 27], "q9", [21, 27], "q10", [32, 27], "q11", [20, 27], "q12", [33, 27], "q13", [22, 25], "q14", [31, 25]]);
  $M.CITY_SPOTS = CITY_SPOTS;
  make_city = (world) => {
    let W, H, g, rng, y, x, area, sid, gr, en, x0, x1, front, wall, rf, dx, sign, shore;
    { const $197 = CITY_W, $198 = CITY_H;
      W = $197;
      H = $198;
    }
    g = blank(W, H, "grass");
    rng = random.Random($get(world, "seed"));
    for (let $199 = 0, $199e = H; $199 < $199e; $199 += 1) {
      y = $199;
      for (let $200 = 0, $200e = W; $200 < $200e; $200 += 1) {
        x = $200;
        if ((rng.random() < 0.05)) {
          $set($get(g, y), x, "flowers");
        }
      }
    }
    for (let $201 = 0, $201e = W; $201 < $201e; $201 += 1) {
      x = $201;
      $set($get(g, 0), x, ($T($mod(x, 4)) ? "hill" : "cypress"));
    }
    for (let $202 = 0, $202e = 27; $202 < $202e; $202 += 1) {
      y = $202;
      {
        const $203 = ($T($mod(y, 3)) ? "hill" : "cypress");
        $set($get(g, y), 0, $203);
        $set($get(g, y), (W - 1), $203);
      }
    }
    for (let $204 = 1, $204e = 8; $204 < $204e; $204 += 1) {
      y = $204;
      for (let $205 = 12, $205e = 21; $205 < $205e; $205 += 1) {
        x = $205;
        if ((($mod($add(x, y), 3) === 0) && !(y === 4 || y === 7))) {
          $set($get(g, y), x, "olive");
        }
      }
      for (let $206 = 2, $206e = 7; $206 < $206e; $206 += 1) {
        x = $206;
        if (($mod($add($mul(x, 2), y), 5) === 0)) {
          $set($get(g, y), x, "olive");
        }
      }
    }
    for (let $207 = 1, $207e = (W - 1); $207 < $207e; $207 += 1) {
      x = $207;
      $set($get(g, 8), x, "path");
      {
        const $208 = "cobbles";
        $set($get(g, 14), x, $208);
        $set($get(g, 15), x, $208);
      }
      $set($get(g, 20), x, "cobbles");
    }
    area = $K(Area, null, ["city", ["city"], g, "Γλαρονήσι"], {edge: "sea"});
    for (let $209 = 1, $209e = (W - 1); $209 < $209e; $209 += 1) {
      x = $209;
      for (const $210 of [10, 11, 12, 13, 16, 17, 18, 19]) {
        y = $210;
        $set($get(g, y), x, ((y === 13 || y === 19) ? "wall_low" : "grass"));
      }
    }
    for (const $211 of [12, 13, 24, 25, 35, 36, 45, 46]) {
      x = $211;
      for (let $212 = 8, $212e = 15; $212 < $212e; $212 += 1) {
        y = $212;
        $set($get(g, y), x, "cobbles");
      }
    }
    for (const $213 of [9, 10, 18, 30, 31, 42, 43]) {
      x = $213;
      for (let $214 = 15, $214e = 21; $214 < $214e; $214 += 1) {
        y = $214;
        $set($get(g, y), x, "cobbles");
      }
    }
    for (let $215 = 6, $215e = 9; $215 < $215e; $215 += 1) {
      y = $215;
      for (let $216 = 24, $216e = 29; $216 < $216e; $216 += 1) {
        x = $216;
        $set($get(g, y), x, "plaza");
      }
    }
    {
      const $217 = "cypress";
      $set($get(g, 6), 23, $217);
      $set($get(g, 6), 29, $217);
    }
    for (const $218 of SITES.items()) {
      const $219 = $u($218);
      sid = $219[0];
      const $220 = $u($219[1]);
      gr = $220[0];
      en = $220[1];
      x0 = $220[2];
      x1 = $220[3];
      front = $220[4];
      wall = $220[5];
      rf = $220[6];
      dx = $220[7];
      sign = $220[8];
      for (let $221 = x0, $221e = (x1 + 1); $221 < $221e; $221 += 1) {
        x = $221;
        for (let $222 = (front - 3), $222e = front; $222 < $222e; $222 += 1) {
          y = $222;
          $set($get(g, y), x, (((y < (front - 1)) || (rf !== "roof")) ? rf : "roof_edge"));
        }
        $set($get(g, front), x, wall);
      }
      $set($get(g, front), dx, "door");
      if ($T(sign)) {
        $set($get(g, front), (dx + 1), ("sign_" + sign));
      }
      $set(area.links, [dx, front], ["bld", sid]);
      $set(area.labels, [dx, front], gr);
    }
    $set($get(g, 2), 26, "dome");
    {
      const $223 = "dome";
      $set($get(g, 2), 23, $223);
      $set($get(g, 2), 29, $223);
    }
    {
      const $224 = "belfry";
      $set($get(g, 5), 23, $224);
      $set($get(g, 5), 29, $224);
    }
    {
      const $225 = "chimney";
      $set($get(g, 11), 8, $225);
      $set($get(g, 17), 4, $225);
      $set($get(g, 11), 28, $225);
      $set($get(g, 17), 27, $225);
    }
    {
      const $226 = "bougainvillea";
      $set($get(g, 13), 3, $226);
      $set($get(g, 19), 7, $226);
      $set($get(g, 19), 21, $226);
      $set($get(g, 13), 33, $226);
    }
    for (const $227 of [[33, 40, 19, "wall"], [45, 49, 19, "wall_red"], [47, 50, 13, "wall"]]) {
      const $228 = $u($227);
      x0 = $228[0];
      x1 = $228[1];
      front = $228[2];
      wall = $228[3];
      for (let $229 = x0, $229e = (x1 + 1); $229 < $229e; $229 += 1) {
        x = $229;
        for (let $230 = (front - 3), $230e = front; $230 < $230e; $230 += 1) {
          y = $230;
          $set($get(g, y), x, ((y < (front - 1)) ? "roof" : "roof_edge"));
        }
        $set($get(g, front), x, ($T($mod(x, 2)) ? wall : "wall_plain"));
      }
      $set($get(g, front), x0, "bougainvillea");
    }
    { const $231 = "windmill_top", $232 = "windmill";
      $set($get(g, 3), 8, $231);
      $set($get(g, 4), 8, $232);
    }
    $set(area.labels, [8, 4], "ο μύλος");
    for (let $233 = 8, $233e = 13; $233 < $233e; $233 += 1) {
      x = $233;
      $set($get(g, 5), x, "path");
    }
    for (let $234 = 5, $234e = 9; $234 < $234e; $234 += 1) {
      y = $234;
      $set($get(g, y), 10, "path");
    }
    for (let $235 = 38, $235e = 50; $235 < $235e; $235 += 1) {
      x = $235;
      {
        const $236 = "fence";
        $set($get(g, 2), x, $236);
        $set($get(g, 7), x, $236);
      }
    }
    for (let $237 = 2, $237e = 8; $237 < $237e; $237 += 1) {
      y = $237;
      {
        const $238 = "fence";
        $set($get(g, y), 38, $238);
        $set($get(g, y), 49, $238);
      }
    }
    $set($get(g, 7), 41, "gate");
    $set(area.labels, [43, 4], "οι κατσίκες");
    for (const $239 of [11, 12, 13]) {
      y = $239;
      for (const $240 of [10, 11]) {
        x = $240;
        $set($get(g, y), x, "grass");
      }
    }
    {
      const $241 = "wall_low";
      $set($get(g, 10), 10, $241);
      $set($get(g, 10), 11, $241);
    }
    { const $242 = "tomato_plant", $243 = "lemon_tree";
      $set($get(g, 12), 10, $242);
      $set($get(g, 12), 11, $243);
    }
    for (let $244 = 21, $244e = 27; $244 < $244e; $244 += 1) {
      y = $244;
      for (let $245 = 15, $245e = 34; $245 < $245e; $245 += 1) {
        x = $245;
        $set($get(g, y), x, "plaza");
      }
    }
    $set($get(g, 23), 22, "plane_tree");
    $set($get(g, 23), 27, "fountain");
    $set(area.labels, [22, 23], "η πλατεία");
    for (const $246 of [[20, 23], [24, 23], [31, 22]]) {
      const $247 = $u($246);
      x = $247[0];
      y = $247[1];
      $set($get(g, y), x, "bench");
    }
    for (const $248 of [[26, 21], [28, 21], [21, 21]]) {
      const $249 = $u($248);
      x = $249[0];
      y = $249[1];
      $set($get(g, y), x, "tables_out");
    }
    for (const $250 of [[3, 23], [8, 24], [12, 22], [37, 23], [42, 24], [47, 22]]) {
      const $251 = $u($250);
      x = $251[0];
      y = $251[1];
      $set($get(g, y), x, ((x < 20) ? "olive" : "lemon_tree"));
    }
    for (const $252 of [[5, 22], [10, 24], [39, 22], [45, 23], [35, 24]]) {
      const $253 = $u($252);
      x = $253[0];
      y = $253[1];
      $set($get(g, y), x, "flowers");
    }
    for (let $254 = 1, $254e = (W - 1); $254 < $254e; $254 += 1) {
      x = $254;
      $set($get(g, 26), x, "quay");
    }
    for (let $255 = 27, $255e = H; $255 < $255e; $255 += 1) {
      y = $255;
      for (let $256 = 0, $256e = W; $256 < $256e; $256 += 1) {
        x = $256;
        $set($get(g, y), x, "sea");
      }
    }
    for (let $257 = 19, $257e = (W - 1); $257 < $257e; $257 += 1) {
      x = $257;
      $set($get(g, 27), x, "quay");
    }
    for (let $258 = 1, $258e = 19; $258 < $258e; $258 += 1) {
      x = $258;
      shore = (31 + (((5 < x) && (x < 14)) ? 1 : 0));
      for (let $259 = 27, $259e = shore; $259 < $259e; $259 += 1) {
        y = $259;
        $set($get(g, y), x, "sand");
      }
      $set($get(g, shore), x, "shallows");
    }
    {
      const $260 = "hill";
      $set($get(g, 26), 0, $260);
      $set($get(g, 26), (W - 1), $260);
    }
    for (let $261 = 27, $261e = 31; $261 < $261e; $261 += 1) {
      y = $261;
      $set($get(g, y), 0, "rock");
    }
    $set($get(g, 27), (W - 1), "rock");
    $set(area.labels, [8, 28], "η παραλία");
    $set(area.labels, [38, 27], "το λιμάνι");
    for (const $262 of [[6, 29], [12, 29], [16, 28]]) {
      const $263 = $u($262);
      x = $263[0];
      y = $263[1];
      $set($get(g, y), x, "umbrella");
    }
    for (let $264 = 28, $264e = 35; $264 < $264e; $264 += 1) {
      y = $264;
      {
        const $265 = "pier";
        $set($get(g, y), 26, $265);
        $set($get(g, y), 27, $265);
      }
    }
    for (let $266 = 28, $266e = 32; $266 < $266e; $266 += 1) {
      x = $266;
      $set($get(g, 32), x, "ferry_top");
      $set($get(g, 33), x, "ferry_hull");
    }
    for (const $267 of [[36, 28], [41, 29], [46, 28], [22, 29]]) {
      const $268 = $u($267);
      x = $268[0];
      y = $268[1];
      $set($get(g, y), x, "boat");
    }
    {
      const $269 = "nets";
      $set($get(g, 26), 39, $269);
      $set($get(g, 26), 48, $269);
    }
    for (const $270 of [[3, 34], [14, 35], [44, 34], [37, 33], [20, 33]]) {
      const $271 = $u($270);
      x = $271[0];
      y = $271[1];
      $set($get(g, y), x, "rock");
    }
    area.start = $get(CITY_SPOTS, "pier");
    return area;
  };
  $M.make_city = make_city;
  pebble_spots = (city, seed) => {
    let rng, ok, taken, spots, out, gap, p;
    rng = random.Random((seed + 7));
    ok = reachable(city, city.start, ((x, y) => $in($get($get(city.grid, y), x), CITY_GROUND)));
    taken = $bits("|", new $S(CITY_SPOTS.values()), (($272) => {
      const $r = new $S();
      let x, y;
      for (const $273 of $272) {
        const $274 = $u($273);
        x = $274[0];
        y = $274[1];
        $r.add([x, (y + 1)]);
      }
      return $r;
    })(city.links));
    spots = (($275) => {
      const $r = [];
      let p;
      for (const $276 of $275) {
        p = $276;
        if (!((!$in(p, taken) && $in($get($get(city.grid, $get(p, 1)), $get(p, 0)), ["grass", "flowers", "sand", "plaza", "path", "quay"]) && (($get(p, 1) < 8) || ($get(p, 1) > 20) || $in($get(p, 0), [10, 11]))))) continue;
        $r.push(p);
      }
      return $r;
    })($b.sorted(ok, null, null));
    rng.shuffle(spots);
    { const $277 = [], $278 = 6;
      out = $277;
      gap = $278;
    }
    while (($b.len(out) < $b.len(ALPHABET))) {
      for (const $279 of spots) {
        p = $279;
        if ((($b.len(out) < $b.len(ALPHABET)) && (($280) => {
          let q;
          for (const $281 of $280) {
            q = $281;
            if (!((($b.abs($sub($get(p, 0), $get(q, 0))) + $b.abs($sub($get(p, 1), $get(q, 1)))) >= gap))) return false;
          }
          return true;
        })(out))) {
          $n.append(out, p);
        }
      }
      gap = (gap - 1);
    }
    return out;
  };
  $M.pebble_spots = pebble_spots;
  ROOM_TILES = $d(["W", "iwall", "w", "window", "E", "exit", "=", "counter", "C", "case", "o", "oven", "T", "table", "c", "chair", "B", "bed", "f", "fridge", "k", "stove", "b", "bookcase", "h", "shelf", "x", "crate", "K", "blackboard", "d", "desk", "I", "icon", "i", "candles", "n", "pew", "p", "plant", "r", "rug", "z", "bouzouki", "M", "mailboxes"]);
  $M.ROOM_TILES = ROOM_TILES;
  ROOMS = $d(["home", ["WWWwWWWWWwWWWW", "Wkf,,bWB,,,BpW", "W,,,,,W,,,,,,W", "W,1,,,W,,r,,,W", "W,,Tc,WW,WWWWW", "W,,c,,,,,,,2,W", "Wp,,,,,,,,T,cW", "WWWWWWEWWWWWWW"], "bakery", ["WWWWWWWWWW", "Woo,@,,hhW", "WCCCC=CC,W", "W,,,,,,,,W", "Wp,,,1,,,W", "WWWWEWWWWW"], "grocer", ["WWWWWWWWWW", "Whhhh@hhhW", "W==CC==,,W", "W,,1,,,,xW", "Wx,x,,,,xW", "WWWWWEWWWW"], "kafeneio", ["WWwWWzWWwWW", "Whhh@hh,,,W", "W======,,,W", "W,,,,,,,,,W", "W,Tc,2,cT,W", "W,c,,,,1,,W", "WWWWWEWWWWW"], "school", ["WWwWKKKWwWW", "Wb,,,@,,,bW", "W,,,,,,,,,W", "W,d,d,d,d,W", "W,,,,1,,,,W", "W,d,d,d,d,W", "WWWWWEWWWWW"], "clinic", ["WWWwWWWWW", "Wb,,,,,BW", "W,@,,,1,W", "Wdd,,,,,W", "W,,,,c,cW", "WWWWEWWWW"], "post", ["WMMMMMMMW", "W,,,@,,,W", "W====,==W", "W,,,,,,,W", "Wp,,,,1,W", "WWWWEWWWW"], "church", ["WIWIWIWIW", "Wi,,1,,iW", "W,,,,,,,W", "Wn,n,n,nW", "W,,,,,,,W", "Wn,n,n,nW", "Wi,,,,,iW", "WWWWEWWWW"]]);
  $M.ROOMS = ROOMS;
  FLOOR_OF = $d(["home", "boards", "bakery", "floor_tiles", "grocer", "boards", "kafeneio", "floor_tiles", "school", "floor_tiles", "clinic", "floor_tiles", "post", "boards", "church", "stone_floor"]);
  $M.FLOOR_OF = FLOOR_OF;
  KEEPER = $d(["bakery", "fotini", "grocer", "despina", "kafeneio", "thanasis", "post", "manolis"]);
  $M.KEEPER = KEEPER;
  make_interior = (world, sid) => {
    let rows, w, h, floor, g, area, y, row, x, ch;
    rows = $get(ROOMS, sid);
    { const $282 = $b.len($get(rows, 0)), $283 = $b.len(rows);
      w = $282;
      h = $283;
    }
    floor = $get(FLOOR_OF, sid);
    g = blank(w, h, floor);
    area = Area("inside", ["bld", sid], g, $get($get(SITES, sid), 0));
    area.site = sid;
    { let $284n = 0; for (const $284 of rows) {
      y = $284n++;
      row = $284;
      if (($b.len(row) !== w)) {
        throw $err("ValueError", $fmt("%s row %d", [sid, y]));
      }
      { let $285n = 0; for (const $285 of row) {
        x = $285n++;
        ch = $285;
        if (($in(ch, ",@") || $n.isdigit(ch))) {
          if ((ch !== ",")) {
            $set(area.spots, ch, [x, y]);
          }
          continue;
        }
        $set($get(g, y), x, $get(ROOM_TILES, ch));
        if ((ch === "E")) {
          area.start = [x, (y - 1)];
        }
      } }
    } }
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["yiayia", ["Γιαγιά", "Γιαγιά", ["η γιαγιά σου", "your grandmother"], "F"], "pappous", ["Παππούς", "Παππού", ["ο παππούς σου", "your grandfather"], "M"], "fotini", ["κυρία Φωτεινή", "κυρία Φωτεινή", ["η φουρνάρισσα", "the baker"], "F"], "nikos", ["Νίκος", "Νίκο", ["ο γιος της Φωτεινής", "the baker's son"], "M"], "stavros", ["κύριος Σταύρος", "κύριε Σταύρο", ["ο ψαράς", "the fisherman"], "M"], "katerina", ["Κατερίνα", "Κατερίνα", ["η κόρη του Σταύρου", "the fisherman's daughter"], "F"], "thanasis", ["κύριος Θανάσης", "κύριε Θανάση", ["ο καφετζής", "the kafeneio's owner"], "M"], "despina", ["κυρία Δέσποινα", "κυρία Δέσποινα", ["η μπακάλισσα", "the grocer"], "F"], "sofia", ["κυρία Σοφία", "κυρία Σοφία", ["η δασκάλα", "the teacher"], "F"], "aris", ["Άρης", "Άρη", ["ο γιος της Σοφίας", "the teacher's son"], "M"], "rena", ["κυρία Ρένα", "κυρία Ρένα", ["η γιατρός", "the doctor"], "F"], "manolis", ["κύριος Μανώλης", "κύριε Μανώλη", ["ο ταχυδρόμος", "the postman"], "M"], "papas", ["παπα-Λευτέρης", "παπα-Λευτέρη", ["ο παπάς", "the priest"], "M"], "vangelis", ["κύριος Βαγγέλης", "κύριε Βαγγέλη", ["ο βοσκός", "the goatherd"], "M"], "tourist", ["η τουρίστρια", "κυρία", ["η τουρίστρια", "a tourist from Athens"], "F"], "cat", ["η Ψιψίνα", "Ψιψίνα", ["η γάτα", "the cat"], "F"], "goat", ["η Μπέμπα", "Μπέμπα", ["η κατσίκα", "the goat"], "F"], "gull", ["ο γλάρος", "γλάρε", ["ο γλάρος", "the gull"], "M"]]);
  $M.ROLES = ROLES;
  ANIMALS = new $S(["cat", "goat", "gull"]);
  $M.ANIMALS = ANIMALS;
  VILLAGERS = (($286) => {
    const $r = [];
    let r;
    for (const $287 of $286) {
      r = $287;
      if (!((!$in(r, ANIMALS) && (r !== "tourist")))) continue;
      $r.push(r);
    }
    return $r;
  })(ROLES);
  $M.VILLAGERS = VILLAGERS;
  PLACES = $d(["yiayia", $d([1, "home:1", 5, "city:garden", 6, "home:1", 12, "city:p4"]), "pappous", $d([1, "city:pier", 2, "city:home_bench", 4, "home:2", 6, "kafeneio:2", 11, "city:home_bench", 12, "city:p1"]), "fotini", $d([1, "bakery:@", 12, "city:p3"]), "nikos", $d([1, "city:plaza_w", 6, "bakery:1", 8, "city:plaza_w", 12, "city:p5"]), "stavros", $d([1, "city:quay_boat", 12, "city:p6"]), "katerina", $d([1, "city:beach", 5, "grocer:1", 6, "city:beach_e", 12, "city:p2"]), "thanasis", $d([1, "kafeneio:@", 12, "city:stage"]), "despina", $d([1, "grocer:@", 12, "city:p9"]), "sofia", $d([1, "school:@", 12, "city:p8"]), "aris", $d([1, "city:school_yard", 10, "clinic:1", 11, "city:school_yard", 12, "city:plaza_w"]), "rena", $d([1, "clinic:@", 12, "city:well"]), "manolis", $d([1, "post:@", 12, "city:plaza_e"]), "papas", $d([1, "church:1", 7, "city:church_door", 8, "church:1", 12, "city:p7"]), "vangelis", $d([1, "city:pasture", 12, "city:q13"]), "tourist", $d([7, "city:plaza_e", 8, null]), "cat", $d([1, "city:cat"]), "goat", $d([1, "city:goat"]), "gull", $d([1, "city:gull"])]);
  $M.PLACES = PLACES;
  ROAMERS = $d(["cat", new $S(["cobbles", "plaza"]), "goat", new $S(["grass", "flowers"]), "gull", new $S(["quay", "pier"])]);
  $M.ROAMERS = ROAMERS;
  make_person = (role, x, y) => {
    let m;
    m = Mob(role, $get($get(ROLES, role), 0), x, y);
    m.role = role;
    m.home = [x, y];
    m.roam = ROAMERS.get(role);
    return m;
  };
  $M.make_person = make_person;
  generate_world = (seed) => {
    return $d(["seed", seed]);
  };
  $M.generate_world = generate_world;
  reachable = (a, start, ok) => {
    let seen, q, x, y, dx, dy, n;
    { const $288 = new $S([$b.tuple(start)]), $289 = deque([$b.tuple(start)]);
      seen = $288;
      q = $289;
    }
    while ($T(q)) {
      {
        const $290 = q.popleft();
        const $291 = $u($290);
        x = $291[0];
        y = $291[1];
      }
      for (const $292 of DIRS) {
        const $293 = $u($292);
        dx = $293[0];
        dy = $293[1];
        n = [$add(x, dx), $add(y, dy)];
        if (($T(a.inside(...n)) && !$in(n, seen) && $T(ok(...n)))) {
          seen.add(n);
          $n.append(q, n);
        }
      }
    }
    return seen;
  };
  $M.reachable = reachable;
  THINGS = $d(["olive", ["η ελιά", "The same word for the tree and for what's on it."], "cypress", ["το κυπαρίσσι", "Dark, thin and very tall. A good place to stand at noon."], "lemon_tree", ["η λεμονιά", "Το λεμόνι is the lemon, η λεμονιά the tree it grows on."], "plane_tree", ["ο πλάτανος", "Two hundred years old, they say, and it has heard every word."], "tomato_plant", ["η ντομάτα", "Still warm from the sun."], "bougainvillea", ["το λουλούδι", "A flower: well, about ten thousand."], "wall_low", ["ο τοίχος", "Whitewashed every Easter."], "fence", ["ο φράχτης", "For keeping goats in. It doesn't."], "bench", ["το παγκάκι", "Somebody's grandfather has only just got up from it."], "fountain", ["η βρύση", "Cold, sweet water from the mountain."], "umbrella", ["η ομπρέλα", "The same for sun and rain. Here, sun."], "boat", ["η βάρκα", "Red, white and blue, with an eye painted on the bow to see where she's going."], "nets", ["το δίχτυ", "A fishing net, smelling of exactly what you'd think."], "ferry_top", ["το πλοίο", "The ferry. Twice a week, if the wind lets it."], "ferry_hull", ["το πλοίο", "The ferry. Twice a week, if the wind lets it."], "sea", ["η θάλασσα", "So clear you can count the pebbles."], "shallows", ["η θάλασσα", "Warm as a bath, at the edge."], "rock", ["ο βράχος", "A gull is using it."], "hill", ["το βουνό", "Thyme, stones, and bees."], "windmill", ["ο μύλος", "It hasn't ground any flour since Pappous was your age."], "windmill_top", ["ο μύλος", "The sails creak round in the wind."], "wall", ["το παράθυρο", "Blue shutters, half closed against the sun."], "wall_green", ["το παράθυρο", "Green shutters, and a cat's tail."], "wall_red", ["το παράθυρο", "Red shutters, and somebody's radio."], "wall_plain", ["ο τοίχος", "So white it hurts your eyes."], "belfry", ["η καμπάνα", "The church bell. It's very loud and slightly late."], "tables_out", ["το τραπέζι", "Set out under the sky, with a chair on each side."], "iwall", ["ο τοίχος", "Thick, white and cool."], "window", ["το παράθυρο", "Through it: sea, all the way across."], "exit", ["η πόρτα", "Blue, like all of them."], "counter", ["ο πάγκος", "Worn smooth by elbows."], "case", ["το ψωμί", "Loaves, rings and pies, behind glass."], "oven", ["ο φούρνος", "The same word is an oven and a bakery."], "table", ["το τραπέζι", "There is always something to eat on it."], "chair", ["η καρέκλα", "Wood and straw, and it squeaks."], "bed", ["το κρεβάτι", "Yours, for the summer."], "fridge", ["το ψυγείο", "Full. It's always full."], "stove", ["η κουζίνα", "The cooker, and also the kitchen it's in."], "bookcase", ["το βιβλίο", "A whole wall of books."], "shelf", ["το ράφι", "Tins, jars, boxes and bottles."], "crate", ["το μήλο", "Apples, oranges, tomatoes: today's."], "blackboard", ["ο πίνακας", "Somebody has written ΑΒ, large."], "desk", ["το θρανίο", "A name's been carved in it: ΜΑΡΚΟΣ 1958. That's Pappous."], "icon", ["η εικόνα", "Gold leaf, and eyes that follow you kindly."], "candles", ["το κερί", "One of them is for your whole family, says the priest."], "pew", ["η καρέκλα", "A church chair, tall, stiff and shiny."], "plant", ["ο βασιλικός", "Basil, in a painted feta tin. Every house has one."], "bouzouki", ["το μπουζούκι", "Κύριος Θανάσης takes it down on feast days."], "mailboxes", ["το γράμμα", "A letter, like a letter of the alphabet. The same word, too."]]);
  $M.THINGS = THINGS;
  ALPHABET = [["Α", "α", "άλφα", "a, as in father", "αγάπη", "love"], ["Β", "β", "βήτα", "v, as in van", "βάρκα", "boat"], ["Γ", "γ", "γάμα", "a soft g, like gargling; y before an e or i sound", "γάτα", "cat"], ["Δ", "δ", "δέλτα", "dh: the th in this", "δέντρο", "tree"], ["Ε", "ε", "έψιλον", "e, as in egg", "ελιά", "olive"], ["Ζ", "ζ", "ζήτα", "z, as in zoo", "ζάχαρη", "sugar"], ["Η", "η", "ήτα", "ee, as in see", "ήλιος", "sun"], ["Θ", "θ", "θήτα", "th, as in thin", "θάλασσα", "sea"], ["Ι", "ι", "γιώτα", "ee, as in see", "ιστορία", "story"], ["Κ", "κ", "κάπα", "k, as in skip", "καρέκλα", "chair"], ["Λ", "λ", "λάμδα", "l, as in lemon", "λεμόνι", "lemon"], ["Μ", "μ", "μι", "m, as in moon", "μέλι", "honey"], ["Ν", "ν", "νι", "n, as in net", "νησί", "island"], ["Ξ", "ξ", "ξι", "ks, as in fox", "ξύλο", "wood"], ["Ο", "ο", "όμικρον", "o, as in pot", "όνομα", "name"], ["Π", "π", "πι", "p, as in spin", "πόρτα", "door"], ["Ρ", "ρ", "ρο", "r, rolled a little", "ρολόι", "clock"], ["Σ", "σ", "σίγμα", "s, as in sun (ς at the end of a word)", "σκύλος", "dog"], ["Τ", "τ", "ταυ", "t, as in stop", "τυρί", "cheese"], ["Υ", "υ", "ύψιλον", "ee again, as in see", "ύπνος", "sleep"], ["Φ", "φ", "φι", "f, as in fish", "φίλος", "friend"], ["Χ", "χ", "χι", "h from the throat, like the ch in loch", "χέρι", "hand"], ["Ψ", "ψ", "ψι", "ps, as in lips", "ψάρι", "fish"], ["Ω", "ω", "ωμέγα", "o, as in pot: the same as Ο", "ώρα", "hour"]];
  $M.ALPHABET = ALPHABET;
  LETTER = (($294) => {
    const $r = new $D();
    let a;
    for (const $295 of $294) {
      a = $295;
      $r.set($get(a, 0), a);
    }
    return $r;
  })(ALPHABET);
  $M.LETTER = LETTER;
  {
    const $296 = $b.range(5);
    const $297 = $u($296);
    FULL = $297[0];
    SOUND = $297[1];
    MEANING = $297[2];
    GLOSS = $297[3];
    GREEK = $297[4];
  }
  $M.FULL = FULL;
  $M.SOUND = SOUND;
  $M.MEANING = MEANING;
  $M.GLOSS = GLOSS;
  $M.GREEK = GREEK;
  LEVELS = $d([1, FULL, 2, FULL, 3, FULL, 4, SOUND, 5, SOUND, 6, MEANING, 7, MEANING, 8, GLOSS, 9, GLOSS, 10, GREEK, 11, GREEK, 12, GREEK]);
  $M.LEVELS = LEVELS;
  LEVEL_TEXT = $d([FULL, "Greek, Roman letters, how to say it, and English", SOUND, "Greek, how to say it, and English", MEANING, "Greek and English; new words still say how they sound", GLOSS, "Greek, with a hint for the new words", GREEK, "Greek. (Τι; still tells you everything.)"]);
  $M.LEVEL_TEXT = LEVEL_TEXT;
  CHAPTERS = [];
  $M.CHAPTERS = CHAPTERS;
  day = (gr, en, date, story, steps) => {
    $n.append(CHAPTERS, $d(["gr", gr, "en", en, "date", date, "story", story, "steps", steps]));
    return null;
  };
  $M.day = day;
  step = $f((who, gr, en, script, hunt = [], end = []) => {
    return $d(["who", who, "gr", gr, "en", en, "script", script, "hunt", $b.list(hunt), "end", $b.list(end)]);
  }, ["who", "gr", "en", "script", "hunt", "end"]);
  $M.step = step;
  HI = [["Καλημέρα!", "Good morning!"], ["Καληνύχτα!", "Good night!"], ["Παρακαλώ!", "Please!"]];
  $M.HI = HI;
  day("Η άφιξη", "The arrival", [7, 1], "THE FERRY\n\nThe ferry is four hours late, which Mum said would happen. Then a white village slides out from behind a rock, with a blue dome, a windmill and about a hundred cats, and somebody on the pier is waving a hat.\n\nThat's your grandfather. You've talked to him on a screen every Sunday of your life: in English, because his is good (thirty years on cargo ships) and your Greek isn't anything. Your grandmother always stands behind him, saying something long and loving that nobody translates.\n\n\"Six weeks,\" Mum said at the airport. \"You'll pick it up.\"\n\nGlaronisi: Gull Island. It's the first of July. You have a bag, a hat, and one word of Greek, and you're not sure how to say it.\n\n(Walk up to Pappous, the old man with the ! beside him.)", [step("pappous", "Μίλα με τον παππού", "Talk to Pappous, on the pier", [["s", "pappous", "Γεια σου, {Me}!", "Hello, {Me}!"], ["e", "pappous", "Look at you! So tall. At home they call you {home}, yes? Here you are {me}. It is the name you were baptised with, and your grandmother will use no other."], ["e", "pappous", "Now. My English is on holiday from tomorrow, like everybody. Today it works one more day. So listen."], ["n", "How to read the guide", "Under the Greek you'll see it twice more: in Roman letters, and then as an English speaker would say it.\n\nCAPITALS show the loud part: kah-lee-MEH-rah. In Greek writing that's what the little mark is for: Καλημέρα.\n\ndh is the th in this. th is the th in thin.\nkh is the ch in loch. gh is a soft, gargled g.\n\nIf you want a thing said again, or explained, press X (or the Τι; button: 'What?'). Nobody minds, ever. All summer long."], ["w", [["Γεια σου", "Hello (and goodbye), to one person", null], ["Ναι", "Yes", null], ["Όχι", "No", null]]], ["e", "pappous", "Careful! Ναι is yes, though it sounds like your 'no'. Όχι is no, though it sounds like your 'okay'. Many a tourist has had two dinners because of this."], ["r", "Pappous asks you: 'Καλά;' He wants to know if you're all right. You are.", [["Όχι!", "No!"], ["Ναι!", "Yes!"], ["Γεια σου!", "Hello!"]], 1, "pappous", ["Μπράβο! Πάμε σπίτι.", "Well done! Let's go home."], ["Όχι; Γιατί όχι;", "No? Why not?"]], ["e", "pappous", "Yiayia is in the kitchen. She has been in the kitchen since Tuesday. Up through the square, then up again: the house on the left, with the blue door."]]), step("yiayia", "Πήγαινε στη γιαγιά", "Find Yiayia, in the kitchen at home (the house at the top left, with the pink flowers)", [["s", "yiayia", "Καλώς ήρθες, αγάπη μου!", "Welcome, my love!"], ["e", null, "She holds your face in both hands and says a great deal more. You catch one word in fifty. Then she points at a chair, and a plate."], ["w", [["Καλώς ήρθες", "Welcome", null], ["Ευχαριστώ", "Thank you", null], ["Παρακαλώ", "Please (and: you're welcome)", null], ["Πεινάς;", "Are you hungry?", null]]], ["s", "yiayia", "Πεινάς;", "Are you hungry?"], ["r", "You are, rather. What do you say?", [["Ναι, ευχαριστώ!", "Yes, thank you!"], ["Όχι, καληνύχτα!", "No, good night!"], ["Καλώς ήρθες!", "Welcome!"]], 0, "yiayia", ["Μπράβο, {Me}! Φάε, φάε!", "Well done, {Me}! Eat, eat!"], ["Δεν πειράζει. Φάε, φάε!", "Never mind. Eat, eat!"]], ["e", null, "You find out later that 'no' gets you the same plate, only slightly fuller."]]), step("pappous", "Τα πρώτα γράμματα", "Learn your first letters with Pappous, on the pier", [["e", "pappous", "The alphabet! Twenty-four letters. People are afraid of it. But look: these nine you know already. They look the same and they sound the same. A gift!"], ["L", "ΑΕΖΙΚΜΝΟΤ"], ["e", "pappous", "Now you can read. Yes, already. Go on."], ["read", [["ΝΑΙ", "ναι", "yes"], ["ΜΑΜΑ", "μαμά", "mum"], ["ΚΑΚΑΟ", "κακάο", "cocoa"], ["ΤΑΞΙ", "ταξί", "taxi"], ["ΚΙΜΟΝΟ", "κιμονό", "kimono"]]], ["n", "Two letters, one sound", "In ΝΑΙ, the Α and the Ι together say 'eh': neh. Greek has a few of these pairs. You'll meet them at the bakery.\n\nAnd did you see ΤΑΞΙ? The Ξ is the x: the Greek letter ksi. You read it without being told.\n\nAround the island there are 24 painted pebbles, one for each letter. Pappous did them when Mum was small, and then the cat moved them. Walk over one to pick it up."]]), $K(step, null, ["yiayia", "Πες «καλημέρα»", "Go back to Yiayia, and then meet the village", [["w", [["Καλημέρα", "Good morning", "sun"], ["Καλησπέρα", "Good evening", null], ["Καληνύχτα", "Good night", "moon"]]], ["n", "Good, good, good", "Καλή μέρα is 'good day', καλή νύχτα 'good night'. Καλ- is good, wherever you find it: καλά, 'well'; καλό ταξίδι, 'good journey'; καλοκαίρι, summer, 'good weather'.\n\nΚαλημέρα is for the morning, καλησπέρα from the afternoon on. Καληνύχτα is only for going to bed."], ["e", null, "Yiayia gives you a basket, points out of the window at the village, and says two words you now know: Καλημέρα, and Ευχαριστώ. You're being sent to buy bread."]]], {hunt: [$d(["say", ["Πες «καλημέρα» στην κυρία Φωτεινή, στον φούρνο.", "Say good morning to κυρία Φωτεινή, at the bakery (the lower street, with the loaf on its sign)."], "role", "fotini", "r", ["It's ten in the morning. The baker smiles at you.", HI, 0, ["Καλημέρα, αγάπη μου! Καλώς ήρθες!", "Good morning, my love! Welcome!"], ["Καληνύχτα; Όχι, όχι!", "Good night? No, no!"]]]), $d(["say", ["Πες «ευχαριστώ» στην κυρία Φωτεινή.", "She gives you the bread. Say thank you to κυρία Φωτεινή."], "role", "fotini", "r", ["She puts a warm loaf in your basket, and won't take any money. You say:", [["Παρακαλώ", "Please"], ["Ευχαριστώ", "Thank you"], ["Όχι", "No"]], 1, ["Παρακαλώ! Γεια σου!", "You're welcome! Goodbye!"], ["«Ευχαριστώ»!", "'Thank you'!"]]]), $d(["say", ["Πες «γεια σου» στον Νίκο, στην πλατεία.", "Say hello to Νίκος, the baker's son: he's in the square."], "role", "nikos", "r", ["A boy of about your age, with a football under one arm.", [["Καληνύχτα!", "Good night!"], ["Ναι!", "Yes!"], ["Γεια σου!", "Hello!"]], 2, ["Γεια σου! Γεια!", "Hello! Hi!"], ["Ε; Χα χα!", "Eh? Ha ha!"]]])], end: [["s", "yiayia", "Μπράβο! Ευχαριστώ, αγάπη μου.", "Well done! Thank you, my love."], ["e", null, "It gets dark, all at once, like a lamp being put out. Your bed is under a window, with the sea in it."], ["r", "Time for bed. What do you say to Yiayia?", [["Καλημέρα!", "Good morning!"], ["Καληνύχτα!", "Good night!"], ["Πεινάς;", "Are you hungry?"]], 1, "yiayia", ["Καληνύχτα, {Me}. Όνειρα γλυκά.", "Good night, {Me}. Sweet dreams."], ["Όχι! Καληνύχτα, αγάπη μου.", "No! Good night, my love."]]]})]);
  day("Πώς σε λένε;", "What's your name?", [7, 2], "THE SECOND MORNING\n\nYou wake to a bell, a cockerel and a motor scooter, in that order. There's toast with honey. Yiayia says Καλημέρα, and you say Καλημέρα, and she tells the whole of the upper street that you said it.\n\nPappous, on his bench outside, remarks that his English is feeling a little weak this morning. The school's shut for the summer, he says, but the teacher has the key, and she's expecting you.", [step("sofia", "Πήγαινε στο σχολείο", "See κυρία Σοφία at the school, two doors along the upper street", [["s", "sofia", "Γεια σου! Καλώς ήρθες στο σχολείο.", "Hello! Welcome to the school."], ["e", "sofia", "My English is all right, but we'll use it less and less. First thing anybody will ask you:"], ["w", [["Πώς σε λένε;", "What's your name? (how do they call you?)", null], ["Με λένε {Me}", "My name is {Me} (they call me {Me})", "you"], ["Κι εσένα;", "And yours? And you?", null], ["Χάρηκα!", "Pleased to meet you!", null]]], ["e", "sofia", "πού, 'where', sounds like 'poo', and πώς, 'how', like 'poss'. All the English children laugh. Laugh now. Good: that's done."], ["s", "sofia", "Με λένε Σοφία. Εσένα; Πώς σε λένε;", "My name is Sofia. And you? What's your name?"], ["b", "Με λένε {Me}", "My name is {Me}"], ["s", "sofia", "Χάρηκα, {Me}!", "Pleased to meet you, {Me}!"], ["n", "Why not {me}?", "Boys' and men's names end in -ς when they're the one doing something: ο Νίκος, ο Άρης. Call to them, or say 'they call him...', and the -ς drops off: Νίκο! Άρη! Με λένε Νίκο.\n\nGirls' and women's names stay as they are: η Κατερίνα, Κατερίνα!"]]), step("nikos", "Μίλα με τον Νίκο", "Talk to Νίκος, in the square", [["s", "nikos", "Γεια! Τι κάνεις;", "Hi! How are you?"], ["w", [["Τι κάνεις;", "How are you? (what are you doing?)", null], ["Καλά, εσύ;", "Fine, and you?", null], ["Πολύ καλά", "Very well", null], ["Έτσι κι έτσι", "So-so", null]]], ["r", "He asks again: 'Τι κάνεις;' You slept well, and there was honey.", [["Πολύ καλά, εσύ;", "Very well, and you?"], ["Με λένε {Me}.", "My name is {Me}."], ["Όχι, ευχαριστώ.", "No, thank you."]], 0, "nikos", ["Κι εγώ καλά!", "I'm fine too!"], ["Ε; Τι κάνεις; Καλά;", "Eh? How are you? Fine?"]], ["s", "nikos", "Εμένα με λένε Νίκο. Εσένα;", "My name is Nikos. Yours?"], ["r", "Your turn.", [["Με λένε {Me}. Χάρηκα!", "My name is {Me}. Pleased to meet you!"], ["Σε λένε Νίκο.", "Your name is Nikos."], ["Έτσι κι έτσι.", "So-so."]], 0, "nikos", ["Χάρηκα! Είμαστε φίλοι τώρα.", "Pleased to meet you! We're friends now."], ["Χα χα! Εσένα, πώς σε λένε;", "Ha ha! What's YOUR name?"]]]), step("pappous", "Γράμματα που κοροϊδεύουν", "More letters with Pappous, on his bench outside the house", [["e", "pappous", "Today, the liars. Five letters that look like yours and say something else. Watch them: they smile at you, and then you ask for a beer and get a veer."], ["L", "ΒΗΡΥΧ"], ["read", [["ΝΕΡΟ", "νερό", "water"], ["ΒΑΡΚΑ", "βάρκα", "boat"], ["ΧΕΡΙ", "χέρι", "hand"], ["ΤΥΡΙ", "τυρί", "cheese"], ["ΧΑΡΤΗΣ", "χάρτης", "map"]]], ["n", "Three ways to say ee", "Η, Ι and Υ all say ee. So do ΕΙ and ΟΙ. Greek children get it wrong in dictation for years, so don't worry.\n\nReading is easy, though: each of them is always ee, every time. Greek doesn't do what English does with 'cough' and 'though'."]]), step("katerina", "Μίλα με την Κατερίνα", "Meet Κατερίνα, on the beach at the bottom of the village", [["e", null, "A girl with a snorkel pushed up on her head looks you over."], ["s", "katerina", "Γεια σου! Είσαι ο εγγονός του κυρίου Μάρκου;||Γεια σου! Είσαι η εγγονή του κυρίου Μάρκου;", "Hello! Are you Mr Markos's {grandson|granddaughter}?"], ["w", [["Είμαι", "I am", null], ["Είσαι", "You are", null], ["Είναι", "He is, she is, it is, they are", null], ["Από πού είσαι;", "Where are you from?", null]]], ["n", "To be", "είμαι   I am\nείσαι   you are\nείναι   he, she, it is; they are\nείμαστε  we are\n\nYou don't need a word for 'I' or 'you': the ending says who. Είμαι από... is 'I'm from...'. There's an εγώ, 'I', for when you want to make a point of it."], ["s", "katerina", "Από πού είσαι;", "Where are you from?"], ["b", "Είμαι από {from}", "I'm from {land}"], ["p", "Εσύ ___ από την Ελλάδα;", ["είμαι", "είσαι", "είναι"], 1, "'You are' is είσαι."], ["p", "Η Κατερίνα ___ από το νησί.", ["είναι", "είμαι", "είσαι"], 0, "'She is' is είναι."], ["p", "Εγώ ___ {ο|η} {me}.", ["είναι", "είσαι", "είμαι"], 2, "'I am' is είμαι."], ["s", "katerina", "Ωραία! Εγώ είμαι η Κατερίνα. Κολυμπάς;", "Lovely! I'm Katerina. Do you swim?"], ["r", "The sea's right there. You do swim.", [["Όχι!", "No!"], ["Ναι!", "Yes!"], ["Καληνύχτα!", "Good night!"]], 1, "katerina", ["Τέλεια! Πάμε!", "Perfect! Let's go!"], ["Όχι;! Έλα, πάμε!", "No?! Come on, let's go!"]]])]);
  day("Το σπίτι", "The house", [7, 5], "SUNDAY\n\nThe bell rings for an hour. Everybody you've met is in a clean shirt, and everybody asks Τι κάνεις; and you say Καλά, εσύ; so many times that it stops being words and turns into just something your mouth does.\n\n\"That,\" says Pappous, \"is the language going in.\"\n\nHe's stopped using the words 'door' and 'table', you notice. He points, and waits.", [step("pappous", "Τα άλλα γράμματα", "The last letters, with Pappous, outside the house", [["e", "pappous", "The rest of the family! These look like nothing at home, so they can't lie to you. You know some from mathematics. Π, yes? Like the pie."], ["L", "ΓΔΘΛΞΠΣΦΨΩ"], ["read", [["ΣΠΙΤΙ", "σπίτι", "house"], ["ΦΙΛΟΣ", "φίλος", "friend"], ["ΘΑΛΑΣΣΑ", "θάλασσα", "sea"], ["ΨΑΡΙ", "ψάρι", "fish"], ["ΔΕΛΦΙΝΙ", "δελφίνι", "dolphin"], ["ΓΛΑΡΟΝΗΣΙ", "Γλαρονήσι", "Glaronisi, Gull Island"]]], ["e", "pappous", "That is all of them. Twenty-four. Homer had no more than you have now."]]), $K(step, null, ["yiayia", "Τα πράγματα του σπιτιού", "Learn the things in the house from Yiayia, in the kitchen", [["s", "yiayia", "Έλα εδώ, {Me}. Τι είναι αυτό;", "Come here, {Me}. What's this?"], ["w", [["Τι είναι αυτό;", "What's this?", null], ["η πόρτα", "the door", "door"], ["το παράθυρο", "the window", "window"], ["το τραπέζι", "the table", "table"], ["η καρέκλα", "the chair", "chair"], ["το κρεβάτι", "the bed", "bed"]]], ["n", "Three words for 'the'", "Every Greek noun is a he, a she or an it:\n\nο   he    ο παππούς, ο ήλιος (the sun)\nη   she   η γιαγιά, η πόρτα (the door)\nτο  it    το σπίτι (the house)\n\nA door isn't really a she. It's only a way of sorting words. The ending usually tells you: -ος, -ας, -ης are ο; -α and -η are η; -ο, -ι and -μα are το."], ["p", "___ πόρτα", ["ο", "η", "το"], 1, "πόρτα ends in -α: η."], ["p", "___ τραπέζι", ["ο", "η", "το"], 2, "τραπέζι ends in -ι: το."], ["p", "___ παππούς", ["ο", "η", "το"], 0, "Pappous is certainly a he: ο."], ["p", "___ παράθυρο", ["ο", "η", "το"], 2, "παράθυρο ends in -ο: το."], ["s", "yiayia", "Τώρα, πού είναι; Δείξε μου!", "Now, where is it? Show me!"]]], {hunt: [$d(["say", ["Πού είναι η καρέκλα;", "Where's the chair? (Walk into it.)"], "tile", ["chair"], "site", "home"]), $d(["say", ["Πού είναι το παράθυρο;", "Where's the window?"], "tile", ["window"], "site", "home"]), $d(["say", ["Πού είναι το κρεβάτι;", "Where's the bed?"], "tile", ["bed"], "site", "home"]), $d(["say", ["Πού είναι το τραπέζι;", "Where's the table?"], "tile", ["table"], "site", "home"]), $d(["say", ["Πού είναι η πόρτα;", "Where's the door?"], "tile", ["exit"], "site", "home"])], end: [["s", "yiayia", "Μπράβο, {Me}! Όλα σωστά!", "Well done, {Me}! All correct!"], ["b", "Αυτό είναι το τραπέζι", "This is the table"]]}), $K(step, null, ["aris", "Τι είναι αυτό;", "Άρης, the teacher's small son, wants something: he's outside the school", [["e", null, "He's about six. He points at your hat, your shoe, the school, the sky and a dog, and says the same thing each time."], ["s", "aris", "Τι είναι αυτό; Τι είναι αυτό;", "What's this? What's this?"], ["w", [["ο ήλιος", "the sun", "sun"], ["η θάλασσα", "the sea", "sea"], ["η γάτα", "the cat", "cat"], ["το δέντρο", "the tree", "olive"], ["η βάρκα", "the boat", "boat"]]], ["p", "___ ήλιος", ["ο", "η", "το"], 0, "ήλιος ends in -ος: ο."], ["p", "___ θάλασσα", ["ο", "η", "το"], 1, "θάλασσα ends in -α: η."], ["p", "___ δέντρο", ["ο", "η", "το"], 2, "δέντρο ends in -ο: το."], ["s", "aris", "Πού είναι η γάτα; Πού είναι η βάρκα;", "Where's the cat? Where's the boat?"]]], {hunt: [$d(["say", ["Πού είναι η γάτα;", "Where's the cat? (She's somewhere along the upper street.)"], "role", "cat"]), $d(["say", ["Πού είναι η θάλασσα;", "Where's the sea? (It's not hard to find.)"], "tile", ["sea", "shallows"]]), $d(["say", ["Πού είναι η βάρκα;", "Where's the boat? (Try from the quay.)"], "tile", ["boat"]])], end: [["s", "aris", "Ναι! Η γάτα, η θάλασσα, η βάρκα! Είσαι {φίλος|φίλη} μου!", "Yes! The cat, the sea, the boat! You're my friend!"], ["e", null, "He takes your hand, and doesn't give it back for an hour."]]}), step("stavros", "Ο ψαράς", "Κύριος Σταύρος, the fisherman, wants a word: he's by his boat on the quay", [["s", "stavros", "Γεια σου! Εσύ είσαι {ο|η} {me};", "Hello! Are you {me}?"], ["r", "You are.", [["Ναι, είμαι {ο|η} {me}.", "Yes, I'm {me}."], ["Όχι, είμαι η γάτα.", "No, I'm the cat."], ["Είναι το σπίτι.", "It's the house."]], 0, "stavros", ["Χάρηκα! Εγώ είμαι ο Σταύρος.", "Pleased to meet you! I'm Stavros."], ["Χα χα χα! Η γάτα!", "Ha ha ha! The cat!"]], ["s", "stavros", "Αυτό είναι το ψάρι. Είναι για τη γιαγιά.", "This is the fish. It's for your grandmother."], ["w", [["το ψάρι", "the fish", "fish"], ["το νησί", "the island", null], ["εδώ", "here", null], ["εκεί", "there", null]]], ["b", "Το ψάρι είναι εδώ", "The fish is here"], ["b", "Η βάρκα είναι εκεί", "The boat is there"], ["s", "stavros", "Μπράβο! Πες γεια στη γιαγιά!", "Well done! Say hello to your grandmother!"], ["e", null, "The fish is as long as your arm, and looks disappointed in you. You carry it home through the whole village, and everybody tells you what it is: το ψάρι! Nobody is ever going to let you forget το ψάρι."]])]);
  day("Ο φούρνος", "The bakery", [7, 9], "ONE LOAF, TWO EURO\n\nYou've been here a week. The soles of your feet have gone hard. You can read every shop sign in the village, very slowly, out loud, like a detective.\n\nThis morning Yiayia gives you the basket, and some coins as well. You're going to have to do it properly: not just thank you, but how many, and how much.\n\n(From today the Roman letters are gone. You don't need them: you can read. The guide to how it sounds stays, for now.)", [step("pappous", "Μετράμε!", "Learn to count with Pappous, at home", [["s", "pappous", "Μετράμε! Ένα, δύο, τρία...", "Let's count! One, two, three..."], ["w", [["ένα", "one", "count:koulouri:1"], ["δύο", "two", "count:koulouri:2"], ["τρία", "three", "count:koulouri:3"], ["τέσσερα", "four", "count:koulouri:4"], ["πέντε", "five", "count:koulouri:5"]]], ["w", [["έξι", "six", "count:egg:6"], ["εφτά", "seven", "count:egg:7"], ["οχτώ", "eight", "count:egg:8"], ["εννιά", "nine", "count:egg:9"], ["δέκα", "ten", "count:egg:10"]]], ["b", "ένα δύο τρία τέσσερα πέντε", "one two three four five"], ["b", "έξι εφτά οχτώ εννιά δέκα", "six seven eight nine ten"], ["e", "pappous", "You know these already: a TRIangle, a PENTagon, a HEXagon, an OCTopus, a DECade. Your language has been borrowing from mine for a long time. Mostly it doesn't give things back."]]), step("sofia", "Δύο γράμματα, ένας ήχος", "Κυρία Σοφία has the letter pairs for you, at the school", [["s", "sofia", "Καλημέρα! Δύο γράμματα, ένας ήχος.", "Good morning! Two letters, one sound."], ["n", "Pairs", "ου   oo    σου, ούζο\nαι   eh    ναι, παιδί\nει, οι  ee   είμαι, οι\nμπ   b     μπάλα (ball)\nντ   d     ντομάτα (tomato)\nγκ   g     γκολ (goal)\nτσ   ts    τσάι (tea)\n\nIn the middle of a word μπ and ντ often keep a little m or n: πέντε, PEHN-deh.\n\nαυ and ευ are av or af, ev or ef: αυτό, ahf-TOH."], ["read", [["ΜΠΑΛΑ", "μπάλα", "ball"], ["ΝΤΟΜΑΤΑ", "ντομάτα", "tomato"], ["ΓΚΟΛ", "γκολ", "goal"], ["ΣΟΥΒΛΑΚΙ", "σουβλάκι", "souvlaki"], ["ΤΣΑΙ", "τσάι", "tea"], ["ΜΠΑΝΑΝΑ", "μπανάνα", "banana"], ["ΠΑΙΔΙ", "παιδί", "child"]]], ["s", "sofia", "Τέλεια! Διαβάζεις ελληνικά!", "Perfect! You can read Greek!"]]), step("fotini", "Στον φούρνο", "Buy bread from κυρία Φωτεινή, at the bakery", [["s", "fotini", "Καλημέρα, {Me}! Τι θέλεις;", "Good morning, {Me}! What would you like?"], ["w", [["Τι θέλεις;", "What do you want?", null], ["Θέλω", "I want, I'd like", null], ["το ψωμί", "the bread", "bread"], ["το κουλούρι", "the koulouri (a sesame bread ring)", "koulouri"], ["Πόσο κάνει;", "How much is it?", null], ["ευρώ", "euro, euros", null]]], ["n", "One, a, an", "'One' and 'a' are the same word, and it changes with the noun:\n\nένας καφές   a coffee   (ο)\nμία γάτα     a cat      (η)\nένα ψωμί     a loaf     (το)\n\nΘέλω ένα ψωμί, παρακαλώ: I'd like a loaf, please. With παρακαλώ on the end you can't go wrong."], ["b", "Θέλω ένα ψωμί παρακαλώ", "I'd like a loaf, please"], ["r", "Yiayia said one loaf, and two koulouria.", [["Θέλω δύο ψωμιά και ένα κουλούρι.", "I want two loaves and one koulouri."], ["Θέλω ένα ψωμί και δύο κουλούρια, παρακαλώ.", "I'd like one loaf and two koulouria, please."], ["Θέλω τη γάτα, παρακαλώ.", "I'd like the cat, please."]], 1, "fotini", ["Αμέσως! Ορίστε.", "Right away! Here you are."], ["Ε; Τι θέλει η γιαγιά;", "Eh? What does your grandmother want?"]], ["r", "Now find out what it costs.", [["Τι είναι αυτό;", "What's this?"], ["Πού είναι;", "Where is it?"], ["Πόσο κάνει;", "How much is it?"]], 2, "fotini", ["Τρία ευρώ, αγάπη μου.", "Three euros, my love."], ["Αυτό; Ψωμί είναι!", "This? It's bread!"]], ["p", "«Τρία ευρώ»", ["€2", "€3", "€6"], 1, "τρία is three."], ["s", "fotini", "Ευχαριστώ! Και ένα κουλούρι για σένα.", "Thank you! And a koulouri for you."]]), $K(step, null, ["yiayia", "Λεμόνια και ντομάτες", "Yiayia needs things from the garden: ask her in the kitchen", [["s", "yiayia", "{Me}, θέλω τρία λεμόνια και τέσσερις ντομάτες, παρακαλώ.", "{Me}, I need three lemons and four tomatoes, please."], ["w", [["το λεμόνι", "the lemon", "lemon"], ["η ντομάτα", "the tomato", "tomato"], ["Φτάνει!", "That's enough!", null], ["Κι άλλο;", "Another? More?", null]]], ["n", "Four, or four", "Three and four change too, a little: τρία λεμόνια, τέσσερα λεμόνια, but τρεις ντομάτες, τέσσερις ντομάτες. Το words on one side, ο and η words on the other.\n\nThe garden's just outside, to the right of the house: one lemon tree, one very full tomato plant."]]], {hunt: [$d(["say", ["Τρία λεμόνια από τη λεμονιά.", "Three lemons from the lemon tree."], "tile", ["lemon_tree"], "n", 3, "what", "lemon"]), $d(["say", ["Τέσσερις ντομάτες από τον κήπο.", "Four tomatoes from the garden."], "tile", ["tomato_plant"], "n", 4, "what", "tomato"])], end: [["s", "yiayia", "Ένα, δύο, τρία λεμόνια. Τέσσερις ντομάτες. Μπράβο!", "One, two, three lemons. Four tomatoes. Well done!"], ["p", "How many tomatoes? «Τέσσερις»", ["3", "4", "5"], 1, "τέσσερα, τέσσερις: four."], ["e", null, "Lunch is salad, and fish with lemon. You bought it, carried it or picked it, all of it, and asked for it in Greek."]]})]);
  day("Μου αρέσει!", "I like it!", [7, 14], "THE MARKET COMES\n\nOn Tuesdays a boat brings the vegetables. By nine the whole island is at the grocer's, squeezing things.\n\nYou've started to dream in small pieces of it. Last night a fish asked you Πόσο κάνει; and you knew the answer.\n\nPappous spoke to you at breakfast for a full minute before you noticed none of it was English. You'd understood 'bread', 'sea', 'your grandmother' and 'don't tell'.", [step("despina", "Στο παντοπωλείο", "Help κυρία Δέσποινα at the grocer's, on the lower street", [["s", "despina", "Καλημέρα, {Me}! Τι θέλεις σήμερα;", "Good morning, {Me}! What would you like today?"], ["w", [["το τυρί", "the cheese", "cheese"], ["το γάλα", "the milk", "milk"], ["το νερό", "the water", "water"], ["ο καφές", "the coffee", "coffee"], ["το μήλο", "the apple", "apple"], ["το αυγό", "the egg", "egg"]]], ["n", "The one it's done to", "When something gets wanted, bought, seen or eaten, 'the' changes:\n\nο καφές    Θέλω τον καφέ\nη ντομάτα   Θέλω την ντομάτα\nτο τυρί    Θέλω το τυρί\n\nThe ο words lose their -ς, just as Νίκος does when you call him. The το words never change at all. Be fond of the το words."], ["p", "Θέλω ___ καφέ, παρακαλώ.", ["ο", "τον", "την"], 1, "ο καφές becomes τον καφέ."], ["p", "Θέλω ___ γάλα.", ["το", "τον", "την"], 0, "το γάλα never changes."], ["p", "Θέλω ___ ντομάτα.", ["η", "τον", "την"], 2, "η ντομάτα becomes την ντομάτα."], ["b", "Θέλω το γάλα και το τυρί", "I want the milk and the cheese"], ["r", "The list says: milk, cheese, six eggs.", [["Το γάλα, το τυρί και έξι αυγά, παρακαλώ.", "The milk, the cheese and six eggs, please."], ["Το νερό, το ψωμί και έξι μήλα, παρακαλώ.", "The water, the bread and six apples, please."], ["Τον καφέ και εφτά αυγά, παρακαλώ.", "The coffee and seven eggs, please."]], 0, "despina", ["Ορίστε! Έξι αυγά. Κάνει εφτά ευρώ.", "Here you are! Six eggs. That's seven euros."], ["Κάτσε, κάτσε. Τι λέει το χαρτί;", "Wait, wait. What does the paper say?"]], ["p", "«Εφτά ευρώ»", ["€6", "€8", "€7"], 2, "εφτά is seven."]]), step("nikos", "Σου αρέσει;", "Νίκος is in the square with two ice creams", [["s", "nikos", "{Me}! Σου αρέσει το παγωτό;", "{Me}! Do you like ice cream?"], ["w", [["το παγωτό", "the ice cream", "icecream"], ["Μου αρέσει", "I like it (it pleases me)", null], ["Δεν μου αρέσει", "I don't like it", null], ["Σου αρέσει;", "Do you like it?", null]]], ["n", "Not, and no", "Όχι is 'no', by itself. To say you don't do a thing, put δεν before it:\n\nΘέλω.        I want.\nΔεν θέλω.    I don't want.\nΔεν είμαι η γάτα.   I'm not the cat.\n\nMου αρέσει is 'it pleases me'. If there's more than one of them: μου αρέσουν τα μήλα, 'I like apples'."], ["r", "It's chocolate and strawberry.", [["Ναι, μου αρέσει πολύ!", "Yes, I like it a lot!"], ["Όχι, δεν μου αρέσει.", "No, I don't like it."], ["Δεν είμαι το παγωτό.", "I'm not the ice cream."]], 0, "nikos", ["Ορίστε! Ένα για σένα.", "Here! One for you."], ["Δεν σου αρέσει;! Έλα τώρα!", "You don't like it?! Come off it!"]], ["p", "«I don't want» ", ["Όχι θέλω", "Δεν θέλω", "Θέλω όχι"], 1, "δεν goes before the verb."], ["b", "Δεν μου αρέσει το γάλα", "I don't like milk"], ["b", "Μου αρέσει η θάλασσα", "I like the sea"], ["s", "nikos", "Εμένα μου αρέσει το ποδόσφαιρο. Παίζεις;", "I like football. Do you play?"]]), $K(step, null, ["katerina", "Τα χρώματα", "Κατερίνα is at the grocer's, bored, and wants a game", [["s", "katerina", "Παίζουμε χρώματα! Μπλε, κόκκινο, κίτρινο...", "Let's play colours! Blue, red, yellow..."], ["w", [["μπλε", "blue", "#2a6ac8"], ["κόκκινο", "red", "#d8342a"], ["κίτρινο", "yellow", "#f4d830"], ["πράσινο", "green", "#3a9a4a"], ["άσπρο", "white", "#fafafa"], ["μαύρο", "black", "#181818"]]], ["n", "Colours match", "A colour, like any word that describes, copies its noun's ending:\n\nο άσπρος τοίχος    the white wall\nη άσπρη γάτα       the white cat\nτο άσπρο σπίτι     the white house\n\nΜπλε is French, and refuses."], ["p", "η ___ ντομάτα", ["κόκκινος", "κόκκινη", "κόκκινο"], 1, "η ντομάτα, so κόκκινη."], ["p", "το ___ σπίτι", ["άσπρος", "άσπρη", "άσπρο"], 2, "το σπίτι, so άσπρο."], ["s", "katerina", "Τώρα βρες κάτι κίτρινο!", "Now find something yellow!"]]], {hunt: [$d(["say", ["Βρες κάτι κίτρινο!", "Find something yellow! (There's one in Yiayia's garden, for a start.)"], "tile", ["lemon_tree", "sand", "nets", "mailboxes", "case"]]), $d(["say", ["Βρες κάτι κόκκινο!", "Find something red!"], "tile", ["tomato_plant", "boat", "wall_red", "crate", "umbrella", "rug"]]), $d(["say", ["Βρες κάτι μπλε!", "Find something blue! (You're not going to have any trouble.)"], "tile", ["sea", "wall", "bench", "ferry_hull", "exit", "window", "tables_out", "bed", "shallows"]])], end: [["s", "katerina", "Μπράβο! Το κίτρινο, το κόκκινο και το μπλε!", "Well done! Yellow, red and blue!"], ["p", "Η ελληνική σημαία (the Greek flag) είναι...", ["κόκκινη και μαύρη", "μπλε και άσπρη", "πράσινη και κίτρινη"], 1, "Blue and white: the sea, and everything that isn't."]]}), step("yiayia", "Ένα, πολλά", "Yiayia is in the garden, with a lot of everything", [["s", "yiayia", "Μία ντομάτα, πολλές ντομάτες! Πολλά λεμόνια!", "One tomato, many tomatoes! Lots of lemons!"], ["n", "More than one", "ο φίλος      οι φίλοι      friends\nη γάτα       οι γάτες      cats\nτο μήλο      τα μήλα       apples\nτο παιδί     τα παιδιά     children\n\nSo -ος makes -οι; -α and -η make -ες; -ο makes -α; -ι makes -ια. And 'the' is οι, οι, τα."], ["p", "ένα μήλο, δύο ___", ["μήλο", "μήλα", "μήλες"], 1, "-ο makes -α."], ["p", "μία γάτα, τρεις ___", ["γάτες", "γάτα", "γατιά"], 0, "-α makes -ες."], ["p", "ένα παιδί, πέντε ___", ["παιδί", "παιδιά", "παιδές"], 1, "-ι makes -ια."], ["p", "ένας φίλος, δύο ___", ["φίλες", "φίλα", "φίλοι"], 2, "-ος makes -οι."], ["w", [["πολύ", "very, a lot", null], ["λίγο", "a little", null], ["και", "and", null], ["Νόστιμο!", "Delicious!", null]]], ["r", "She gives you a tomato with salt on it, and waits.", [["Νόστιμο! Μου αρέσει πολύ!", "Delicious! I like it a lot!"], ["Δεν μου αρέσουν οι ντομάτες.", "I don't like tomatoes."], ["Πόσο κάνει;", "How much is it?"]], 0, "yiayia", ["Αχ, το παιδί μου! Φάε κι άλλο!", "Ah, my child! Have another!"], ["Τι;! Φάε, φάε!", "What?! Eat, eat!"]]])]);
  day("Η οικογένεια", "The family", [7, 20], "TWENTY PEOPLE AT LUNCH\n\nSome were cousins. Some, it turned out, had just been passing. All of them kissed you, and each one asked the same four questions, and by the sixth aunt you were answering before they'd finished.\n\n\"My English,\" says Pappous in Greek, \"is asleep.\" Τα αγγλικά μου κοιμούνται. He folds his hands on his chest to show you.\n\n(From today people's words come with English, but without the guide to how they sound, unless the word's new. You know how they sound.)", [step("yiayia", "Το άλμπουμ", "Yiayia has the photograph album out, in the kitchen", [["s", "yiayia", "Κοίτα, {Me}. Η οικογένειά μου.", "Look, {Me}. My family."], ["w", [["η μαμά", "mum", null], ["ο μπαμπάς", "dad", null], ["ο αδερφός", "the brother", "nikos"], ["η αδερφή", "the sister", "katerina"], ["η γιαγιά", "grandmother", "yiayia"], ["ο παππούς", "grandfather", "pappous"]]], ["n", "Mine, yours, his, hers", "It comes after, and 'the' stays in front:\n\nη μαμά μου    my mum\nη μαμά σου    your mum\nη μαμά του    his mum\nη μαμά της    her mum\nη μαμά μας    our mum\n\n'The mum of me', then. You've been hearing it since the first day: αγάπη μου, 'love of me', my love."], ["p", "«my grandfather»", ["ο παππούς σου", "ο παππούς μου", "ο παππούς της"], 1, "μου: my."], ["p", "«her brother»", ["ο αδερφός της", "ο αδερφός του", "η αδερφή της"], 0, "της: her."], ["s", "yiayia", "Αυτή είναι η μαμά σου. Είναι πέντε χρονών εδώ.", "This is your mum. She's five years old here."], ["e", null, "Your mother, aged five, with no front teeth, is holding a chicken. You'll be needing a copy of that."], ["b", "Αυτή είναι η μαμά μου", "This is my mum"]]), step("aris", "Πόσων χρονών είσαι;", "Άρης has questions, by the school", [["s", "aris", "{Me}! Πόσων χρονών είσαι;", "{Me}! How old are you?"], ["w", [["Πόσων χρονών είσαι;", "How old are you?", null], ["έντεκα", "eleven", "count:lemon:11"], ["δώδεκα", "twelve", null], ["είκοσι", "twenty", null], ["Έχω", "I have", null], ["ο σκύλος", "the dog", null]]], ["n", "To have", "έχω       I have\nέχεις     you have\nέχει      he, she, it has\nέχουμε    we have\nέχετε     you all have\nέχουν     they have\n\nLearn these six endings and you've learned most Greek verbs: -ω, -εις, -ει, -ουμε, -ετε, -ουν. Θέλω goes the same way: θέλω, θέλεις, θέλει...\n\nTens and teens: δεκατρία (13), δεκατέσσερα (14)... είκοσι ένα (21)."], ["b", "Είμαι έντεκα χρονών", "I'm eleven years old"], ["s", "aris", "Εγώ είμαι έξι! Έχεις σκύλο; Έχεις γάτα;", "I'm six! Have you got a dog? Have you got a cat?"], ["p", "Εγώ δεν ___ σκύλο.", ["έχεις", "έχω", "έχει"], 1, "'I': -ω."], ["p", "Εσύ ___ μία γάτα;", ["έχεις", "έχουν", "έχω"], 0, "'You': -εις."], ["p", "Ο Άρης ___ πολλές ερωτήσεις.", ["έχω", "έχουμε", "έχει"], 2, "'He': -ει."], ["s", "aris", "Εγώ έχω έναν σκύλο! Δεν έχω σκύλο. Θέλω έναν σκύλο!", "I've got a dog! I haven't got a dog. I WANT a dog!"]]), $K(step, null, ["stavros", "Τι δουλειά κάνεις;", "Κύριος Σταύρος is mending a net on the quay", [["s", "stavros", "Εγώ είμαι ψαράς. Η κυρία Σοφία είναι δασκάλα.", "I'm a fisherman. Mrs Sofia is a teacher."], ["w", [["ο ψαράς", "the fisherman", "stavros"], ["η δασκάλα", "the teacher (a woman)", "sofia"], ["η γιατρός", "the doctor (a woman)", "rena"], ["ο ταχυδρόμος", "the postman", "manolis"], ["ο βοσκός", "the shepherd, the goatherd", "vangelis"], ["ο παπάς", "the priest", "papas"]]], ["n", "What you are", "Say what somebody does, and there's no 'a': Είμαι ψαράς, 'I'm fisherman'.\n\nSome jobs have two forms, δάσκαλος and δασκάλα. Others only change the 'the': ο γιατρός, η γιατρός."], ["s", "stavros", "Έχω ψάρια για όλους. Βοήθα με!", "I've got fish for everyone. Help me!"]]], {hunt: [$d(["say", ["Ένα ψάρι για τη γιατρό.", "One fish for the doctor."], "role", "rena", "re", ["Για μένα; Ευχαριστώ, {Me}!", "For me? Thank you, {Me}!"]]), $d(["say", ["Ένα ψάρι για τον βοσκό.", "One fish for the goatherd. (He's up the hill, on the right, with his goats.)"], "role", "vangelis", "re", ["Ψάρι! Μπράβο, παιδί μου!", "Fish! Well done, my child!"]]), $d(["say", ["Ένα ψάρι για τον παπά.", "One fish for the priest."], "role", "papas", "re", ["Να είσαι καλά, παιδί μου!", "Bless you, my child! (May you be well!)"]]), $d(["say", ["Ένα ψάρι για τον ταχυδρόμο.", "One fish for the postman."], "role", "manolis", "re", ["Α, ψάρι, όχι γράμμα! Ευχαριστώ!", "Ah, a fish, not a letter! Thank you!"]])], end: [["s", "stavros", "Μπράβο, {Me}! Κι εσύ; Τι θέλεις να γίνεις;", "Well done, {Me}! And you? What do you want to be?"], ["p", "Η κυρία Ρένα είναι...", ["δασκάλα", "γιατρός", "ψαράς"], 1, "She's the doctor: γιατρός."], ["p", "Ο κύριος Βαγγέλης είναι...", ["βοσκός", "παπάς", "ταχυδρόμος"], 0, "He has the goats: βοσκός."]]}), step("thanasis", "Στο καφενείο", "Order for Pappous at the kafeneio, on the lower street", [["e", null, "Pappous is already here, at his table, with his friends and a backgammon board. He tips his head towards the counter. It's your round."], ["s", "thanasis", "Καλώς τον! Τι θα πάρετε;||Καλώς την! Τι θα πάρετε;", "Look who's here! What will you have?"], ["w", [["Γεια σας", "Hello (to a grown-up, or to several people)", null], ["Τι κάνετε;", "How are you? (politely)", null], ["Συγγνώμη", "Excuse me, sorry", null], ["η λεμονάδα", "the lemonade", "lemonade"], ["Στην υγειά μας!", "Cheers! (to our health!)", null]]], ["n", "One you, two yous", "To a friend, or a child: εσύ, γεια σου, τι κάνεις; To a grown-up you don't know well, or to more than one person: εσείς, γεια σας, τι κάνετε;\n\nThe verb ends in -ετε. Yiayia and Pappous are always εσύ. Nobody's cross if you mix them up, but they're very pleased when you don't."], ["p", "You meet the priest. You say:", ["Γεια σου, τι κάνεις;", "Γεια σας, τι κάνετε;"], 1, "Politely: σας, κάνετε."], ["p", "You meet Άρης. You say:", ["Γεια σου, τι κάνεις;", "Γεια σας, τι κάνετε;"], 0, "He's six: σου, κάνεις."], ["r", "A coffee for Pappous, a lemonade for you.", [["Έναν καφέ και μία λεμονάδα, παρακαλώ.", "A coffee and a lemonade, please."], ["Μία γάτα και έναν παππού, παρακαλώ.", "A cat and a grandfather, please."], ["Συγγνώμη, δεν έχω καφέ.", "Sorry, I haven't got any coffee."]], 0, "thanasis", ["Αμέσως! Πολύ ωραία ελληνικά!", "Right away! Very nice Greek!"], ["Χα! Άλλη μία φορά;", "Ha! One more time?"]], ["s", "pappous", "Στην υγειά μας, {Me}!", "Cheers, {Me}!"]])]);
  day("Πού είναι;", "Where is it?", [7, 27], "THE POSTMAN'S KNEE\n\nΚύριος Μανώλης has fallen off his scooter, which he does, he says, every July. Nothing's broken, but he can't manage the steps.\n\nThere are four letters, and they're addressed the way everybody here addresses things: a name, or just what the person does, in capitals, in a hurry.\n\nYou can read capitals. Word has got about.", [$K(step, null, ["manolis", "Δεξιά, αριστερά", "Help κύριος Μανώλης at the post office, on the upper street, to the right", [["s", "manolis", "Γεια σου, {Me}! Πονάει το πόδι μου. Βοήθεια!", "Hello, {Me}! My leg hurts. Help!"], ["w", [["δεξιά", "right, on the right", null], ["αριστερά", "left, on the left", null], ["ευθεία", "straight on", null], ["κοντά", "near", null], ["μακριά", "far", null]]], ["n", "To, at, in, on", "One small word does all four: σε. It sticks to 'the':\n\nσε + τον   στον φούρνο     to/at the bakery\nσε + την   στην πλατεία    to/in the square\nσε + το    στο σπίτι       to/at home\n\nΠάω στην παραλία: I'm going to the beach. Είμαι στην παραλία: I'm at the beach."], ["p", "Πάω ___ σχολείο.", ["στον", "στην", "στο"], 2, "το σχολείο: στο."], ["p", "Είμαι ___ πλατεία.", ["στην", "στο", "στον"], 0, "η πλατεία: στην."], ["p", "Ο Νίκος είναι ___ φούρνο.", ["στο", "στον", "στην"], 1, "ο φούρνος: στον."], ["s", "manolis", "Έχω τέσσερα γράμματα. Ορίστε!", "I've got four letters. Here you are!"]]], {hunt: [$d(["say", ["ΓΡΑΜΜΑ: ΚΥΡΙΑ ΔΕΣΠΟΙΝΑ, ΠΑΝΤΟΠΩΛΕΙΟ", "A letter: Mrs Despina, the grocer's."], "role", "despina", "re", ["Ένα γράμμα! Από την αδερφή μου!", "A letter! From my sister!"]]), $d(["say", ["ΓΡΑΜΜΑ: Ο ΨΑΡΑΣ, ΛΙΜΑΝΙ", "A letter: the fisherman, the harbour."], "role", "stavros", "re", ["Ωχ. Λογαριασμός. Ευχαριστώ, {Me}.", "Oh. A bill. Thank you, {Me}."]]), $d(["say", ["ΓΡΑΜΜΑ: ΓΙΑΤΡΟΣ, ΙΑΤΡΕΙΟ", "A letter: the doctor, the surgery."], "role", "rena", "re", ["Ευχαριστώ πολύ! Πώς είναι ο κύριος Μανώλης;", "Thank you very much! How's Mr Manolis?"]]), $d(["say", ["ΓΡΑΜΜΑ: ΚΑΤΕΡΙΝΑ, ΠΑΡΑΛΙΑ, ΚΟΝΤΑ ΣΤΗ ΘΑΛΑΣΣΑ", "A letter: Katerina, the beach, near the sea."], "role", "katerina", "re", ["Για μένα; Από την Αθήνα! Τέλεια!", "For me? From Athens! Great!"]])], end: [["s", "manolis", "Τέσσερα γράμματα! Είσαι καλός ταχυδρόμος!||Τέσσερα γράμματα! Είσαι καλή ταχυδρόμος!", "Four letters! You're a good {postman|postwoman}!"], ["e", null, "He gives you his second-best cap. It comes down over your ears."]]}), step("sofia", "Το χωριό", "Κυρία Σοφία has drawn a map of the village, at the school", [["s", "sofia", "Αυτό είναι το χωριό. Τι έχει το χωριό;", "This is the village. What is there in the village?"], ["w", [["η εκκλησία", "the church", "dome"], ["το σχολείο", "the school", "blackboard"], ["ο φούρνος", "the bakery; the oven", "oven"], ["το καφενείο", "the kafeneio, the café", "tables_out"], ["το λιμάνι", "the harbour", "nets"], ["η παραλία", "the beach", "umbrella"], ["η πλατεία", "the square", "fountain"]]], ["n", "Reading a direction", "Πήγαινε is 'go', στρίψε is 'turn'.\n\nΠήγαινε ευθεία.        Go straight on.\nΣτρίψε δεξιά.          Turn right.\nΣτρίψε αριστερά.       Turn left.\nΕίναι κοντά.           It's near.\nΕίναι δίπλα στο...     It's next to the..."], ["b", "Πήγαινε ευθεία και στρίψε δεξιά", "Go straight on and turn right"], ["p", "Η παραλία είναι...", ["στον φούρνο", "κοντά στη θάλασσα", "στην εκκλησία"], 1, "The beach is near the sea: it would be odd if it weren't."], ["t", "Το σπίτι του παππού είναι δίπλα στον κήπο. Το σχολείο είναι δεξιά από το σπίτι. Η εκκλησία είναι μακριά, πάνω στο βουνό. Το λιμάνι είναι κάτω, κοντά στην πλατεία.", "Pappous's house is next to the garden. The school is to the right of the house. The church is far off, up on the hill. The harbour is down below, near the square.", [["Πού είναι η εκκλησία;", ["στο λιμάνι", "στο βουνό", "στο σπίτι"], 1], ["Τι είναι κοντά στην πλατεία;", ["το λιμάνι", "το σχολείο", "η εκκλησία"], 0]]]]), $K(step, null, ["papas", "Ένα μήνυμα", "The priest, outside the church on the hill, is looking for somebody quick", [["s", "papas", "Καλημέρα, παιδί μου. Έχεις γρήγορα πόδια;", "Good morning, my child. Have you got quick feet?"], ["r", "You have.", [["Γεια σας! Ναι, έχω.", "Hello! Yes, I have."], ["Γεια σου! Όχι, έχεις.", "Hi! No, you have."], ["Δεν είμαι πόδι.", "I'm not a foot."]], 0, "papas", ["Ωραία! Άκου, λοιπόν.", "Lovely! Listen, then."], ["Χμ. Άκου, παιδί μου.", "Hm. Listen, my child."]], ["w", [["ο μύλος", "the windmill", "windmill"], ["Πήγαινε!", "Go!", null], ["Στρίψε!", "Turn!", null], ["δίπλα", "next to, beside", null]]], ["s", "papas", "Βρες τα κλειδιά μου! Πού είναι; Άκου.", "Find my keys! Where are they? Listen."]]], {hunt: [$d(["say", ["Πήγαινε αριστερά, στον μύλο.", "Go left, to the windmill."], "tile", ["windmill"], "re", ["Δεν είναι εδώ. Έχει ένα χαρτί: «ΣΤΟ ΚΑΦΕΝΕΙΟ».", "They're not here. There's a note: AT THE KAFENEIO."]]), $d(["say", ["Πήγαινε κάτω, στο καφενείο.", "Go down to the kafeneio."], "role", "thanasis", "re", ["Τα κλειδιά του παπά; Όχι. Ρώτα στον φούρνο!", "The priest's keys? No. Ask at the bakery!"]]), $d(["say", ["Πήγαινε στον φούρνο, αριστερά από το παντοπωλείο.", "Go to the bakery, to the left of the grocer's."], "role", "fotini", "re", ["Τα κλειδιά; Ναι! Ήταν μέσα στο ψωμί!", "The keys? Yes! They were in the bread!"]])], end: [["s", "papas", "Μέσα στο ψωμί; Πάλι! Ευχαριστώ, {Me}!", "In the bread? Again! Thank you, {Me}!"]]}), step("tourist", "Η τουρίστρια", "A lost lady with a suitcase is standing in the square", [["e", null, "She's from Athens. She's been walking round the plane tree for ten minutes. She looks at you, brown as a nut, in a postman's cap, and speaks to you in Greek. Fast."], ["s", "tourist", "Συγγνώμη! Πού είναι το λιμάνι, παρακαλώ;", "Excuse me! Where's the harbour, please?"], ["r", "It's just below the square.", [["Είναι κάτω, κοντά στη θάλασσα.", "It's down there, near the sea."], ["Είναι μακριά, πάνω στο βουνό.", "It's a long way, up on the hill."], ["Με λένε {Me}.", "My name is {Me}."]], 0, "tourist", ["Α, ναι! Το βλέπω. Και ο φούρνος;", "Oh, yes! I see it. And the bakery?"], ["Στο βουνό;! Το λιμάνι;!", "On the hill?! The harbour?!"]], ["r", "From the square, the bakery's on the street just above, at the left-hand end.", [["Στρίψε δεξιά. Είναι στο σχολείο.", "Turn right. It's in the school."], ["Αριστερά, δίπλα στο παντοπωλείο.", "On the left, next to the grocer's."], ["Δεν έχω φούρνο.", "I haven't got an oven."]], 1, "tourist", ["Ευχαριστώ πολύ! Είσαι από το νησί;", "Thank you very much! Are you from the island?"], ["Εε... ευχαριστώ;", "Er... thank you?"]], ["e", null, "She thinks you're from here. She really does."], ["r", "Are you from the island?", [["Όχι. Αλλά ο παππούς μου, ναι!", "No. But my grandfather is, yes!"], ["Ναι, είμαι η γάτα.", "Yes, I'm the cat."], ["Πόσο κάνει;", "How much is it?"]], 0, "tourist", ["Μπράβο σου! Μιλάς πολύ ωραία!", "Good for you! You speak beautifully!"], ["Χα χα! Καλό καλοκαίρι!", "Ha ha! Have a good summer!"]]])]);
  day("Πάμε!", "Let's go!", [8, 1], "AUGUST\n\nΚαλό μήνα! everyone says, all day: good month. You say it before they do.\n\nThe four of you are a gang now: Νίκος, Κατερίνα, Άρης και {me}. Nobody decided it. The rules are that Άρης always has to be allowed to play, that the last one in the sea buys the ice cream, and that nobody speaks English, because the other three can't.\n\n(From today the English is gone from what people say. New words get a hint underneath. For all the rest there's Τι;, as always.)", [step("nikos", "Τι κάνουμε;", "Νίκος is in the square, making plans", [["s", "nikos", "Καλό μήνα! Τι κάνουμε σήμερα; Παίζουμε;", "Happy new month! What are we doing today? Shall we play?"], ["w", [["παίζω", "I play", null], ["τρέχω", "I run", null], ["κολυμπάω", "I swim", "sea"], ["διαβάζω", "I read, I study", "bookcase"], ["τρώω", "I eat", "bread"], ["πίνω", "I drink", "water"], ["Πάμε!", "Let's go!", null]]], ["n", "I play, you play", "παίζω       τρώω       κολυμπάω\nπαίζεις     τρως       κολυμπάς\nπαίζει      τρώει      κολυμπάει\nπαίζουμε    τρώμε      κολυμπάμε\nπαίζετε     τρώτε      κολυμπάτε\nπαίζουν     τρώνε      κολυμπάνε\n\nParents: -ω. Most verbs go like παίζω. A few, like τρώω and κολυμπάω, squash up.\n\nGreek has no 'I am playing': παίζω is both."], ["p", "Εμείς ___ στην πλατεία.", ["παίζω", "παίζουμε", "παίζουν"], 1, "We: -ουμε."], ["p", "Η Κατερίνα ___ στη θάλασσα.", ["κολυμπάει", "κολυμπάς", "κολυμπάω"], 0, "She: κολυμπάει."], ["p", "Εσύ ___ πολλά βιβλία;", ["διαβάζει", "διαβάζω", "διαβάζεις"], 2, "You: -εις."], ["p", "Τα παιδιά ___ παγωτό.", ["τρώω", "τρώνε", "τρως"], 1, "They: τρώνε."], ["b", "Τα παιδιά παίζουν στην πλατεία", "The children are playing in the square"]]), $K(step, null, ["aris", "Πάνω, κάτω", "Άρης has lost his ball, by the school", [["s", "aris", "Πού είναι η μπάλα μου;! Πάνω; Κάτω; Μέσα;", "Where's my ball?! Up? Down? Inside?"], ["w", [["πάνω", "up, on top of", null], ["κάτω", "down, under", null], ["μέσα", "in, inside", null], ["έξω", "out, outside", null], ["πίσω", "behind", null], ["μπροστά", "in front of", null], ["η μπάλα", "the ball", null]]], ["n", "Behind the, under the", "πάνω στο τραπέζι        on the table\nκάτω από το τραπέζι     under the table\nμέσα στο σπίτι          inside the house\nπίσω από την εκκλησία   behind the church\nμπροστά στον φούρνο     in front of the bakery\nδίπλα στη βρύση          next to the fountain\n\nSome take σε (στο), some take από. Your ear will sort it out."], ["p", "Η γάτα είναι κάτω ___ το τραπέζι.", ["στο", "από", "και"], 1, "κάτω από: under."], ["p", "Το ψωμί είναι ___ στον φούρνο.", ["μέσα", "πίσω", "κάτω"], 0, "In the oven, it's to be hoped: μέσα."], ["p", "Το ψάρι είναι μέσα ___ θάλασσα.", ["στη", "από", "στο"], 0, "η θάλασσα: στη."], ["s", "aris", "Η μπάλα είναι κοντά στη βρύση; Πάμε να δούμε!", "Is the ball near the fountain? Let's go and see!"]]], {hunt: [$d(["say", ["Κοίτα στη βρύση, στην πλατεία.", "Look at the fountain, in the square."], "tile", ["fountain"], "re", ["Η μπάλα δεν είναι εδώ. Αλλά ο γλάρος...", "The ball isn't here. But the gull..."]]), $d(["say", ["Ρώτα τον γλάρο, στο λιμάνι!", "Ask the gull, at the harbour!"], "role", "gull", "re", ["Κρα! (Ο γλάρος κοιτάει μια κίτρινη ομπρέλα.)", "Kra! (The gull is looking at a beach umbrella.)"]]), $d(["say", ["Κοίτα κάτω από μια ομπρέλα, στην παραλία.", "Look under an umbrella, on the beach."], "tile", ["umbrella"], "re", ["Η μπάλα! Κάτω από την ομπρέλα!", "The ball! Under the umbrella!"]])], end: [["s", "aris", "Η μπάλα μου! Είσαι {ο καλύτερος|η καλύτερη}!", "My ball! You're the best!"]]}), $K(step, null, ["vangelis", "Η Μπέμπα", "Κύριος Βαγγέλης, up the hill, is one goat short", [["s", "vangelis", "Η Μπέμπα έφυγε! Η κατσίκα μου! Αχ, αχ!", "Bemba's gone! My goat! Oh dear, oh dear!"], ["w", [["η κατσίκα", "the goat", "goat"], ["Έλα!", "Come!", null], ["Περίμενε!", "Wait!", null], ["Σιγά!", "Slowly! Gently!", null], ["Φύγε!", "Go away!", null]]], ["n", "Telling somebody to", "To one person (or goat): -ε, or so. Έλα! Φύγε! Περίμενε! Κοίτα!\nTo several, or politely: -τε. Ελάτε! Φύγετε! Περιμένετε! Κοιτάξτε!\n\nNot to: μη. Μη φεύγεις! Don't go!"], ["s", "vangelis", "Είναι πίσω από τον μύλο, νομίζω. Πήγαινε, {Me}!", "She's behind the windmill, I think. Go, {Me}!"]]], {hunt: [$d(["say", ["Η Μπέμπα είναι πίσω από τον μύλο.", "Bemba is behind the windmill."], "role", "goat", "put", ["goat", "city:mill_goat"], "r", ["She has somebody's straw hat in her mouth. She sees you, and gets ready to run.", [["Φύγε, Μπέμπα!", "Go away, Bemba!"], ["Έλα, Μπέμπα! Σιγά, σιγά...", "Come, Bemba! Gently, gently..."], ["Μπέμπα, πόσο κάνει;", "Bemba, how much is it?"]], 1, ["Μεεε.", "Meh."], ["Μεεε!!", "Meh!!"]]])], end: [["s", "vangelis", "Η Μπέμπα μου! Και... το καπέλο μου. Δεν πειράζει!", "My Bemba! And... my hat. Never mind!"], ["p", "Η Μπέμπα ___ το καπέλο.", ["τρώει", "πίνει", "διαβάζει"], 0, "She's eating it: τρώει."]]}), $K(step, null, ["katerina", "Κρυφτό!", "Κατερίνα is on the beach: it's hide-and-seek", [["s", "katerina", "Παίζουμε κρυφτό! Εσύ μετράς. Μέχρι το δέκα!", "We're playing hide-and-seek! You count. Up to ten!"], ["b", "ένα δύο τρία τέσσερα πέντε έξι", "one two three four five six"], ["b", "εφτά οχτώ εννιά δέκα", "seven eight nine ten"], ["w", [["Φτου!", "Ptoo! (what you shout when you find someone)", null], ["Σε βρήκα!", "Found you!", null], ["Πού είσαι;", "Where are you?", null]]], ["s", null, "Φωνές: «Είμαι πίσω από την εκκλησία!» «Όχι, μην το λες!»", "Voices: 'I'm behind the church!' 'No, don't tell!'"]]], {hunt: [$d(["say", ["Ο Άρης είναι πίσω από την εκκλησία.", "Aris is behind the church."], "role", "aris", "put", ["aris", "city:behind_church"], "re", ["Χι χι χι! Με βρήκες!", "Hee hee hee! You found me!"]]), $d(["say", ["Ο Νίκος είναι στο λιμάνι, δεξιά, κοντά σε μια βάρκα.", "Nikos is at the harbour, on the right, near a boat."], "role", "nikos", "put", ["nikos", "city:by_boat"], "re", ["Ωχ! Πώς με βρήκες;", "Oh! How did you find me?"]]), $d(["say", ["Η Κατερίνα είναι στην παραλία, κάτω από μια ομπρέλα.", "Katerina is on the beach, under an umbrella."], "role", "katerina", "put", ["katerina", "city:under_umbrella"], "re", ["Φτου! Μπράβο! Τώρα μετράω εγώ!", "Ptoo! Well done! Now I'll count!"]])], end: [["s", "katerina", "Παίζεις πολύ καλά! Αύριο πάλι;", "You play really well! Again tomorrow?"], ["r", "Tomorrow, the day after, and every day till the boat goes.", [["Ναι! Πάμε στη θάλασσα τώρα!", "Yes! Let's go to the sea now!"], ["Όχι, δεν παίζω.", "No, I don't play."], ["Φύγε, Κατερίνα!", "Go away, Katerina!"]], 0, "katerina", ["Πάμε! Ο τελευταίος πληρώνει το παγωτό!", "Let's go! The last one pays for the ice cream!"], ["Χα χα! Πάμε, πάμε!", "Ha ha! Let's go, let's go!"]]]})]);
  day("Τι ώρα είναι;", "What time is it?", [8, 3], "ΔΕΥΤΕΡΑ\n\nΤο πρωί είναι ήσυχο. Η γιαγιά ποτίζει τα λουλούδια. Ο παππούς λέει: «Σήμερα δεν καταλαβαίνω αγγλικά. Καθόλου.»\n\nΚαι γελάει.\n\nΈχεις δύο εβδομάδες ακόμα στο νησί.\n\n||MONDAY\n\nThe morning is quiet. Yiayia is watering the flowers. Pappous says, 'Today I don't understand English. At all.'\n\nAnd he laughs.\n\nYou have two weeks left on the island.", [step("thanasis", "Το ρολόι", "Ask κύριος Θανάσης the time, at the kafeneio", [["s", "thanasis", "Γεια σου, {Me}! Το ρολόι μου είναι παλιό. Τι ώρα είναι;", "Hello, {Me}! My clock is old. What time is it?"], ["w", [["Τι ώρα είναι;", "What time is it?", "clock:10:10"], ["Είναι μία η ώρα", "It's one o'clock", "clock:1:0"], ["Είναι τρεις η ώρα", "It's three o'clock", "clock:3:0"], ["Είναι έξι και μισή", "It's half past six", "clock:6:30"], ["Είναι οχτώ και τέταρτο", "It's a quarter past eight", "clock:8:15"], ["Είναι πέντε παρά τέταρτο", "It's a quarter to five", "clock:4:45"]]], ["n", "And, and less", "και: past. παρά: to, 'less'.\n\nτρεις και δέκα        3:10\nτρεις και μισή       3:30\nτέσσερις παρά δέκα   3:50\n\nOne, three and four change, because ώρα is a she-word: μία, τρεις, τέσσερις. 'At three' is στις τρεις; 'at one' is στη μία."], ["pic", "clock:9:30", "Τι ώρα είναι;", ["Είναι εννιά και μισή", "Είναι δέκα και μισή", "Είναι εννιά παρά τέταρτο"], 0, "εννιά και μισή: 9:30."], ["pic", "clock:11:45", "Τι ώρα είναι;", ["Είναι έντεκα και τέταρτο", "Είναι έντεκα και μισή", "Είναι δώδεκα παρά τέταρτο"], 2, "δώδεκα παρά τέταρτο: 11:45."], ["pic", "clock:4:0", "Τι ώρα είναι;", ["Είναι τέσσερα η ώρα", "Είναι τέσσερις η ώρα", "Είναι δύο η ώρα"], 1, "ώρα is a she-word: τέσσερις."], ["s", "thanasis", "Μπράβο! Στο νησί η ώρα είναι πάντα «περίπου».", "Well done! On the island the time is always 'about'."]]), step("sofia", "Οι μέρες", "The days of the week, with κυρία Σοφία, at the school", [["s", "sofia", "Σήμερα είναι Δευτέρα. Αύριο είναι Τρίτη.", "Today is Monday. Tomorrow is Tuesday."], ["w", [["Δευτέρα", "Monday (the second day)", null], ["Τρίτη", "Tuesday (the third)", null], ["Τετάρτη", "Wednesday (the fourth)", null], ["Πέμπτη", "Thursday (the fifth)", null], ["Παρασκευή", "Friday (preparation)", null], ["Σάββατο", "Saturday (the sabbath)", null], ["Κυριακή", "Sunday (the Lord's)", null]]], ["w", [["σήμερα", "today", null], ["αύριο", "tomorrow", null], ["χθες", "yesterday", null]]], ["b", "Δευτέρα Τρίτη Τετάρτη Πέμπτη", "Monday Tuesday Wednesday Thursday"], ["b", "Παρασκευή Σάββατο Κυριακή", "Friday Saturday Sunday"], ["p", "Σήμερα είναι Δευτέρα. Αύριο είναι...", ["Κυριακή", "Τρίτη", "Πέμπτη"], 1, "Δευτέρα, Τρίτη."], ["p", "Σήμερα είναι Σάββατο. Χθες ήταν...", ["Παρασκευή", "Κυριακή", "Τετάρτη"], 0, "Παρασκευή, Σάββατο."]]), step("stavros", "Πάμε για ψάρεμα;", "Κύριος Σταύρος has an offer, on the quay", [["s", "stavros", "{Me}, θέλεις να έρθεις για ψάρεμα;", "{Me}, do you want to come fishing?"], ["w", [["το πρωί", "in the morning", "sun"], ["το μεσημέρι", "at midday", null], ["το βράδυ", "in the evening", "moon"], ["νωρίς", "early", null], ["αργά", "late", null]]], ["r", "You do. You really do. When?", [["Ναι! Τι ώρα;", "Yes! What time?"], ["Όχι, δεν έχω ώρα.", "No, I haven't got a watch."], ["Χθες, ευχαριστώ.", "Yesterday, thanks."]], 0, "stavros", ["Την Πέμπτη, στις πέντε το πρωί!", "On Thursday, at five in the morning!"], ["Χα! Λοιπόν: την Πέμπτη, στις πέντε το πρωί!", "Ha! Well: on Thursday, at five in the morning!"]], ["p", "Πότε; (When?)", ["την Τρίτη, στις πέντε το βράδυ", "την Πέμπτη, στις πέντε το πρωί", "την Πέμπτη, στις έξι το πρωί"], 1, "Πέμπτη, πέντε, πρωί."], ["r", "Five in the morning.", [["Πολύ αργά!", "Very late!"], ["Πολύ νωρίς! Αλλά ναι!", "Very early! But yes!"], ["Δεν μου αρέσει η Πέμπτη.", "I don't like Thursday."]], 1, "stavros", ["Το ψάρι δεν κοιμάται! Στις πέντε, λοιπόν!", "The fish don't sleep! At five, then!"], ["Αργά;! Χα χα! Στις πέντε, λοιπόν!", "Late?! Ha ha! At five, then!"]], ["pic", "clock:5:0", "Στις...", ["πέντε", "έξι", "δώδεκα"], 0, "στις πέντε: at five."]]), step("yiayia", "Η μέρα της γιαγιάς", "Read with Yiayia, in the kitchen", [["s", "yiayia", "Διάβασε, {Me}. Το έγραψα εγώ, για σένα.", "Read, {Me}. I wrote it myself, for you."], ["t", "Το πρωί, στις εφτά, πίνω καφέ με τον παππού. Μετά πάω στον κήπο. Στις δέκα πάω στον φούρνο και παίρνω ψωμί. Το μεσημέρι τρώμε μαζί. Το βράδυ ο παππούς πάει στο καφενείο κι εγώ διαβάζω ένα βιβλίο. Στις έντεκα λέμε «καληνύχτα».", "In the morning, at seven, I drink coffee with Pappous. Then I go to the garden. At ten I go to the bakery and get bread. At midday we eat together. In the evening Pappous goes to the kafeneio and I read a book. At eleven we say good night.", [["Τι πίνει η γιαγιά το πρωί;", ["γάλα", "καφέ", "νερό"], 1], ["Τι ώρα πάει στον φούρνο;", ["στις εφτά", "στις έντεκα", "στις δέκα"], 2], ["Πού πάει ο παππούς το βράδυ;", ["στο καφενείο", "στον κήπο", "στη θάλασσα"], 0], ["Τι κάνει η γιαγιά το βράδυ;", ["κολυμπάει", "διαβάζει", "τρέχει"], 1]]], ["w", [["μετά", "then, afterwards", null], ["μαζί", "together", null], ["κάθε μέρα", "every day", null]]], ["b", "Κάθε μέρα τρώμε μαζί", "Every day we eat together"], ["b", "Το πρωί πίνω γάλα", "In the morning I drink milk"], ["s", "yiayia", "Μπράβο, {Me} μου. Διαβάζεις σαν τον παππού σου.", "Well done, my {Me}. You read like your grandfather."]])]);
  day("Πονάει!", "It hurts!", [8, 10], "Η ΜΠΑΛΑ ΚΑΙ ΤΟ ΔΕΝΤΡΟ\n\nΗ μπάλα ήταν πάνω στο δέντρο. Ο Άρης ήταν κάτω από το δέντρο.\n\nΜετά ο Άρης ήταν πάνω στο δέντρο.\n\nΚαι μετά η μπάλα και ο Άρης ήταν κάτω. Μαζί. Πολύ γρήγορα.\n\nΤώρα ο Άρης είναι στη γιατρό. Πάμε να τον δούμε.\n\n||THE BALL AND THE TREE\n\nThe ball was up in the tree. Aris was under the tree.\n\nThen Aris was up in the tree.\n\nAnd then the ball and Aris were down. Together. Very fast.\n\nNow Aris is at the doctor's. Let's go and see him.", [$K(step, null, ["rena", "Στο ιατρείο", "Find out how Άρης is, at the doctor's", [["s", "rena", "Γεια σου, {Me}. Ο Άρης είναι καλά. Αλλά πονάει.", "Hello, {Me}. Aris is all right. But he's in pain."], ["w", [["το κεφάλι", "the head", "head"], ["το χέρι", "the hand, the arm", "hand"], ["το πόδι", "the foot, the leg", "foot"], ["η κοιλιά", "the belly", "belly"], ["το μάτι", "the eye", "eye"], ["το δόντι", "the tooth", "tooth"], ["Πονάει", "It hurts", null]]], ["n", "Τι έχεις;", "Πονάει το κεφάλι μου.\nΠονάει το πόδι μου.\nΠονάει η κοιλιά μου.\n\nΠονάνε τα μάτια μου.\nΠονάνε τα δόντια μου.\n\nένα: πονάει\nπολλά: πονάνε"], ["s", "aris", "Πονάει το πόδι μου! Και το χέρι μου! Και τα μαλλιά μου!", "My leg hurts! And my arm! And my hair!"], ["pic", "foot", "Τι πονάει;", ["Πονάει το κεφάλι του", "Πονάει το πόδι του", "Πονάει το δόντι του"], 1, "το πόδι"], ["pic", "tooth", "Τι πονάει;", ["Πονάει το δόντι του", "Πονάει η κοιλιά του", "Πονάει το μάτι του"], 0, "το δόντι"], ["p", "___ τα μάτια μου.", ["Πονάει", "Πονάνε", "Πονάω"], 1, "πολλά: πονάνε"], ["b", "Πονάει το πόδι μου", "My leg hurts"], ["s", "rena", "{Me}, βοήθα με, σε παρακαλώ.", "{Me}, help me, please."]]], {hunt: [$d(["say", ["Ο Άρης διψάει. Φέρε νερό από τη βρύση.", "Aris is thirsty. Bring water from the fountain."], "tile", ["fountain"], "re", ["Κρύο νερό!", "Cold water!"]]), $d(["say", ["Ο Άρης πεινάει. Φέρε ένα κουλούρι.", "Aris is hungry. Bring a koulouri."], "role", "fotini", "r", ["", [["Πονάει το κουλούρι μου.", "My koulouri hurts."], ["Ένα κουλούρι για τον Άρη, παρακαλώ.", "A koulouri for Aris, please."], ["Θέλω δέκα ψωμιά.", "I want ten loaves."]], 1, ["Για τον Άρη; Δύο κουλούρια! Δεν κάνει τίποτα.", "For Aris? Two koulouria! There's nothing to pay."], ["Τι; Για ποιον;", "What? For whom?"]]]), $d(["say", ["Πες το στη μαμά του Άρη, στο σχολείο.", "Tell Aris's mum, at the school."], "role", "sofia", "r", ["", [["Ο Άρης είναι στη γιατρό. Πονάει το πόδι του.", "Aris is at the doctor's. His leg hurts."], ["Ο Άρης είναι στο δέντρο. Διαβάζει.", "Aris is up the tree. He's reading."], ["Πονάει το κεφάλι της γιατρού.", "The doctor's head hurts."]], 0, ["Αχ, αυτό το παιδί! Έρχομαι! Ευχαριστώ, {Me}.", "Oh, that child! I'm coming! Thank you, {Me}."], ["Τι λες; Πού είναι ο Άρης;", "What are you saying? Where's Aris?"]]])], end: [["s", "aris", "Νερό! Κουλούρι! Δεν πονάει τώρα!", "Water! Koulouri! It doesn't hurt now!"], ["s", "rena", "Το καλύτερο φάρμακο. Ευχαριστώ, {Me}.", "The best medicine. Thank you, {Me}."]]}), step("katerina", "Πώς είσαι;", "Η Κατερίνα είναι στην παραλία. Δεν μιλάει: something's the matter", [["s", "katerina", "...", "..."], ["w", [["{χαρούμενος|χαρούμενη}", "happy", null], ["{λυπημένος|λυπημένη}", "sad", null], ["{κουρασμένος|κουρασμένη}", "tired", null], ["{άρρωστος|άρρωστη}", "ill", null], ["Γιατί;", "Why?", null], ["Γιατί", "Because", null]]], ["n", "Ο Νίκος, η Κατερίνα", "ο Νίκος είναι χαρούμενος\nη Κατερίνα είναι χαρούμενη\nτο παιδί είναι χαρούμενο\n\nΓιατί; Γιατί!\n(Η ερώτηση: why? Η απάντηση: because.)"], ["p", "Η Κατερίνα είναι ___.", ["λυπημένος", "λυπημένη", "λυπημένο"], 1, "η: -η"], ["p", "Ο παππούς είναι ___.", ["κουρασμένος", "κουρασμένη", "κουρασμένο"], 0, "ο: -ος"], ["r", "", [["Πώς είσαι; Γιατί είσαι λυπημένη;", "How are you? Why are you sad?"], ["Πόσο κάνει η παραλία;", "How much is the beach?"], ["Είσαι η γάτα;", "Are you the cat?"]], 0, "katerina", ["Γιατί φεύγεις. Σε έξι μέρες.", "Because you're leaving. In six days."], ["Χα. Είμαι λυπημένη. Γιατί φεύγεις.", "Ha. I'm sad. Because you're leaving."]], ["r", "", [["Κι εγώ είμαι {λυπημένος|λυπημένη}. Αλλά τώρα είμαι εδώ. Πάμε για παγωτό;", "I'm sad too. But I'm here now. Shall we go for an ice cream?"], ["Δεν μου αρέσεις.", "I don't like you."], ["Είναι έξι και μισή.", "It's half past six."]], 0, "katerina", ["...Ναι. Σοκολάτα. Εσύ πληρώνεις.", "...Yes. Chocolate. You're paying."], ["Ε;", "Eh?"]]]), step("stavros", "Ο καιρός", "Κύριος Σταύρος is looking at the sky", [["s", "stavros", "Κοίτα τον ουρανό. Σήμερα φυσάει πολύ.", "Look at the sky. It's very windy today."], ["w", [["Κάνει ζέστη", "It's hot", "sun"], ["Κάνει κρύο", "It's cold", null], ["Φυσάει", "It's windy", "windmill_top"], ["Βρέχει", "It's raining", null], ["Έχει ήλιο", "It's sunny", "sun"]]], ["t", "Τον Αύγουστο στο νησί κάνει πολλή ζέστη. Έχει ήλιο κάθε μέρα και δεν βρέχει ποτέ. Αλλά φυσάει το μελτέμι. Όταν φυσάει πολύ, ο Σταύρος δεν πάει για ψάρεμα και το πλοίο δεν έρχεται.", "In August on the island it's very hot. It's sunny every day and it never rains. But the meltemi blows. When it's very windy, Stavros doesn't go fishing and the ferry doesn't come.", [["Τι καιρό κάνει τον Αύγουστο;", ["Κάνει κρύο", "Βρέχει", "Κάνει ζέστη"], 2], ["Τι είναι το μελτέμι;", ["ο αέρας", "το πλοίο", "το ψάρι"], 0], ["Όταν φυσάει πολύ, το πλοίο...", ["έρχεται", "δεν έρχεται", "κολυμπάει"], 1]]], ["s", "stavros", "Το πλοίο δεν έρχεται... Σου αρέσει αυτό, ε;", "The ferry doesn't come... You like that, eh?"], ["r", "", [["Ναι! Θέλω να μείνω εδώ!", "Yes! I want to stay here!"], ["Όχι, κάνει κρύο.", "No, it's cold."], ["Βρέχει στο κεφάλι μου.", "It's raining on my head."]], 0, "stavros", ["Χα χα! Φύσα, μελτέμι, φύσα!", "Ha ha! Blow, meltemi, blow!"], ["Χα! Πού;", "Ha! Where?"]]]), step("yiayia", "Η γιαγιά ξέρει", "Η γιαγιά σε περιμένει στην κουζίνα", [["s", "yiayia", "{Me}, είσαι {κουρασμένος|κουρασμένη}; Πονάει κάτι;", "{Me}, are you tired? Does something hurt?"], ["r", "", [["Όχι, γιαγιά. Είμαι καλά. Πεινάω!", "No, Yiayia. I'm fine. I'm hungry!"], ["Ναι, πονάει το σπίτι.", "Yes, the house hurts."], ["Όχι, είμαι Τρίτη.", "No, I'm Tuesday."]], 0, "yiayia", ["ΠΕΙΝΑΕΙ! Μάρκο! Το παιδί πεινάει!", "HUNGRY! Markos! The child's hungry!"], ["Αχ, το παιδί είναι άρρωστο!", "Oh, the child's ill!"]], ["b", "Δεν πονάει τίποτα γιαγιά", "Nothing hurts, Yiayia"], ["b", "Είμαι πολύ {χαρούμενος|χαρούμενη} εδώ", "I'm very happy here"], ["s", "yiayia", "Κι εγώ, {Me} μου. Κι εγώ.", "Me too, my {Me}. Me too."]])]);
  day("Χθες και αύριο", "Yesterday and tomorrow", [8, 13], "ΔΥΟ ΜΕΡΕΣ ΠΡΙΝ\n\nΣε δύο μέρες είναι το πανηγύρι: δεκαπέντε Αυγούστου, η γιορτή της Παναγίας. Είναι η πιο μεγάλη γιορτή του καλοκαιριού.\n\nΌλο το χωριό δουλεύει. Η γιαγιά μαγειρεύει. Ο κύριος Θανάσης παίζει μπουζούκι όλη μέρα και ο σκύλος του φεύγει από το σπίτι.\n\nΟ παππούς κάθεται στο παγκάκι του και θυμάται.\n\n||TWO DAYS BEFORE\n\nIn two days it's the panigiri: the fifteenth of August, the feast of the Virgin Mary. It's the biggest feast of the summer.\n\nThe whole village is working. Yiayia is cooking. Mr Thanasis plays the bouzouki all day, and his dog leaves home.\n\nPappous sits on his bench and remembers.", [step("pappous", "Όταν ήμουν παιδί", "Ο παππούς είναι στο παγκάκι του, έξω από το σπίτι", [["s", "pappous", "Έλα, κάτσε. Όταν ήμουν παιδί, δεν είχα παπούτσια.", "Come, sit. When I was a child, I had no shoes."], ["n", "Σήμερα, χθες", "σήμερα      χθες\n\nείμαι       ήμουν\nέχω         είχα\nπάω         πήγα\nτρώω        έφαγα\nβλέπω       είδα\nκάνω        έκανα\nπαίζω       έπαιξα"], ["w", [["ήμουν", "I was", null], ["είχα", "I had", null], ["πήγα", "I went", null], ["έφαγα", "I ate", null], ["είδα", "I saw", null], ["έκανα", "I did, I made", null]]], ["p", "Χθες ___ στην παραλία.", ["πάω", "πήγα", "πάμε"], 1, "χθες: πήγα"], ["p", "Χθες ___ ένα μεγάλο ψάρι.", ["είδα", "βλέπω", "έχω"], 0, "χθες: είδα"], ["p", "Χθες ___ παγωτό.", ["τρώω", "τρώμε", "έφαγα"], 2, "χθες: έφαγα"], ["t", "Όταν ήμουν έντεκα χρονών, πήγα στο λιμάνι και είδα ένα μεγάλο πλοίο. Δεν είχα λεφτά, δεν είχα παπούτσια. Ο καπετάνιος είπε: «Τι θέλεις;» Κι εγώ είπα: «Θέλω να δω τον κόσμο.» Είδα τον κόσμο. Είναι ωραίος. Αλλά δεν έχει τη γιαγιά σου.", "When I was eleven years old, I went to the harbour and saw a big ship. I had no money, I had no shoes. The captain said, 'What do you want?' And I said, 'I want to see the world.' I saw the world. It's beautiful. But it hasn't got your grandmother in it.", [["Πόσων χρονών ήταν ο παππούς;", ["δέκα", "έντεκα", "είκοσι"], 1], ["Τι είδε στο λιμάνι;", ["ένα πλοίο", "μια γάτα", "τη γιαγιά"], 0], ["Τι δεν έχει ο κόσμος;", ["θάλασσα", "πλοία", "τη γιαγιά"], 2]]]]), step("katerina", "Τι θα κάνεις;", "Η Κατερίνα κάνει σχέδια, στην παραλία", [["s", "katerina", "Αύριο θα κολυμπήσω, θα φάω παγωτό και θα χορέψω!", "Tomorrow I'll swim, I'll eat ice cream and I'll dance!"], ["n", "Αύριο", "θα...\n\nσήμερα      χθες        αύριο\n\nπάω         πήγα        θα πάω\nτρώω        έφαγα       θα φάω\nβλέπω       είδα        θα δω\nπαίζω       έπαιξα      θα παίξω\nχορεύω      χόρεψα      θα χορέψω\nέρχομαι     ήρθα        θα έρθω\n\nκαι: Θέλω να πάω. Θέλω να φάω. Θέλω να χορέψω."], ["w", [["θα πάω", "I'll go", null], ["θα φάω", "I'll eat", null], ["θα δω", "I'll see", null], ["θα χορέψω", "I'll dance", "note"], ["θα έρθω", "I'll come", null], ["το πανηγύρι", "the festival, the saint's feast", "bunting"]]], ["p", "Αύριο ___ στο πανηγύρι.", ["πήγα", "θα πάω", "ήμουν"], 1, "αύριο: θα πάω"], ["p", "Χθες ___ ψάρι. Αύριο ___ παγωτό.", ["θα φάω, έφαγα", "τρώω, τρώω", "έφαγα, θα φάω"], 2, "χθες: έφαγα. αύριο: θα φάω"], ["b", "Αύριο θα χορέψω στην πλατεία", "Tomorrow I'll dance in the square"], ["b", "Θέλω να πάω στο πανηγύρι", "I want to go to the festival"], ["s", "katerina", "Εσύ ξέρεις να χορεύεις; Όχι; Θα σου δείξω!", "Do you know how to dance? No? I'll show you!"]]), $K(step, null, ["papas", "Οι προσκλήσεις", "Ο παπα-Λευτέρης είναι στην εκκλησία", [["s", "papas", "{Me}, θα πας σε όλους; Θα τους πεις για το πανηγύρι;", "{Me}, will you go to everyone? Will you tell them about the festival?"], ["w", [["Θα έρθετε;", "Will you come? (politely)", null], ["Βέβαια!", "Of course!", null], ["η γιορτή", "the feast, the holiday, the name day", null]]], ["b", "Θα έρθετε στο πανηγύρι", "Will you come to the festival?"]]], {hunt: [$d(["say", ["Πες το στη γιατρό.", "Tell the doctor."], "role", "rena", "r", ["", [["Θα έρθετε στο πανηγύρι;", "Will you come to the festival?"], ["Πήγατε στο πανηγύρι;", "Did you go to the festival?"], ["Πονάει το πανηγύρι;", "Does the festival hurt?"]], 0, ["Βέβαια! Θα φέρω και φάρμακα για την κοιλιά.", "Of course! And I'll bring medicine for the stomach."], ["Χμ; Ποιο πανηγύρι;", "Hm? What festival?"]]]), $d(["say", ["Πες το στον βοσκό.", "Tell the goatherd."], "role", "vangelis", "r", ["", [["Κύριε Βαγγέλη, θα φάτε τη Μπέμπα;", "Mr Vangelis, are you going to eat Bemba?"], ["Κύριε Βαγγέλη, θα έρθετε το Σάββατο;", "Mr Vangelis, will you come on Saturday?"], ["Κύριε Βαγγέλη, ήμουν κατσίκα.", "Mr Vangelis, I was a goat."]], 1, ["Θα έρθουμε! Κι εγώ και η Μπέμπα!", "We'll come! Me and Bemba!"], ["ΤΙ ΕΙΠΕΣ;!", "WHAT DID YOU SAY?!"]]]), $d(["say", ["Πες το στη μπακάλισσα.", "Tell the grocer."], "role", "despina", "r", ["", [["Θα έρθετε χθες;", "Will you come yesterday?"], ["Θέλω δύο πανηγύρια.", "I want two festivals."], ["Καλημέρα! Θα έρθετε στο πανηγύρι;", "Good morning! Will you come to the festival?"]], 2, ["Βέβαια θα έρθω! Θα χορέψουμε;", "Of course I'll come! Shall we dance?"], ["Τι λες, παιδί μου;", "What are you saying, my child?"]]])], end: [["s", "papas", "Θα έρθουν όλοι; Δόξα τω Θεώ! Μπράβο, παιδί μου.", "They're all coming? God be praised! Well done, my child."]]}), step("yiayia", "Ένα γράμμα στη μαμά", "Η γιαγιά έχει χαρτί και μολύβι", [["s", "yiayia", "Η μαμά σου περιμένει γράμμα. Στα ελληνικά!", "Your mum's waiting for a letter. In Greek!"], ["b", "Αγαπημένη μου μαμά", "My dear Mum"], ["b", "Χθες πήγα για ψάρεμα και είδα ένα δελφίνι", "Yesterday I went fishing and saw a dolphin"], ["b", "Έφαγα πολλά παγωτά με τον Νίκο", "I ate a lot of ice creams with Nikos"], ["b", "Το Σάββατο θα χορέψω στο πανηγύρι", "On Saturday I'll dance at the festival"], ["b", "Η γιαγιά λέει ότι είσαι πολύ αδύνατη", "Yiayia says you're too thin"], ["b", "Σ' αγαπώ πολύ", "I love you very much"], ["s", "yiayia", "Αχ. Η μαμά σου θα κλάψει.", "Ah. Your mum will cry."], ["s", "yiayia", "Κι εγώ λίγο.", "And me, a little."]])]);
  day("Το πανηγύρι", "The festival", [8, 15], "ΔΕΚΑΠΕΝΤΕ ΑΥΓΟΥΣΤΟΥ\n\nΟι καμπάνες χτυπάνε από το πρωί. Η πλατεία έχει σημαίες, τραπέζια, φώτα. Όλοι είναι εδώ.\n\nΗ γιαγιά φοράει το καλό της φόρεμα. Ο παππούς φοράει γραβάτα και δεν του αρέσει.\n\nΑύριο έρχεται το πλοίο. Αλλά αύριο είναι αύριο.\n\nΣήμερα χορεύουμε.\n\n||THE FIFTEENTH OF AUGUST\n\nThe bells have been ringing since morning. The square has flags, tables, lights. Everyone's here.\n\nYiayia is wearing her good dress. Pappous is wearing a tie and doesn't like it.\n\nTomorrow the ferry comes. But tomorrow is tomorrow.\n\nToday we dance.", [$K(step, null, ["yiayia", "Χρόνια πολλά!", "Η γιαγιά είναι στην πλατεία", [["s", "yiayia", "Χρόνια πολλά, {Me} μου!", "Many happy returns, my {Me}!"], ["w", [["Χρόνια πολλά!", "Many happy returns! (for any feast or birthday)", "star"], ["ο χορός", "the dance", "note"], ["το τραγούδι", "the song", "note"], ["Άλλο ένα!", "One more!", null]]], ["s", "yiayia", "Πήγαινε να πεις χρόνια πολλά σε όλους!", "Go and wish everyone many happy returns!"]]], {hunt: [$d(["say", ["Πες «χρόνια πολλά» στον παπά.", "Say χρόνια πολλά to the priest."], "role", "papas", "r", ["", [["Χρόνια πολλά! Τι κάνετε;", "Many happy returns! How are you?"], ["Χρόνια πολλά! Τι κάνεις, Λευτέρη;", "Many happy returns! How are you, Lefteris?"], ["Καληνύχτα σας.", "Good night."]], 0, ["Χρόνια πολλά, παιδί μου! Τα κλειδιά μου είναι εδώ, κοίτα!", "Many happy returns, my child! My keys are here, look!"], ["Χμ! Στον παπά λέμε «τι κάνετε».", "Hm! To the priest we say 'τι κάνετε'."]]]), $d(["say", ["Η κυρία Φωτεινή θέλει βοήθεια.", "Mrs Fotini needs help."], "role", "fotini", "r", ["", [["Τι θέλετε; Θα φέρω εγώ το ψωμί!", "What do you need? I'll bring the bread!"], ["Πόσο κάνει ο Νίκος;", "How much is Nikos?"], ["Δεν μου αρέσει το ψωμί.", "I don't like bread."]], 0, ["Αγάπη μου! Είκοσι ψωμιά! Πάρε κι ένα κουλούρι.", "My love! Twenty loaves! Take a koulouri too."], ["Χα χα! Έλα, το ψωμί!", "Ha ha! Come on, the bread!"]]]), $d(["say", ["Ο Νίκος κρατάει δύο λεμονάδες.", "Nikos is holding two lemonades."], "role", "nikos", "r", ["", [["Φύγε!", "Go away!"], ["Στην υγειά μας, Νίκο!", "Cheers, Nikos!"], ["Είμαι άρρωστος.", "I'm ill."]], 1, ["Στην υγειά μας! Του χρόνου πάλι, ε;", "Cheers! Again next year, eh?"], ["Έλα, πιες!", "Come on, drink!"]]])], end: [["s", "yiayia", "Έλα, τώρα τρώμε!", "Come on, now we eat!"]]}), step("katerina", "Ο χορός", "Η Κατερίνα σε περιμένει για τον χορό", [["s", "katerina", "Έλα! Δώσε μου το χέρι σου. Άκου τη μουσική!", "Come on! Give me your hand. Listen to the music!"], ["s", "thanasis", "Όλοι μαζί! Δεξιά, δεξιά, μπροστά, πίσω!", "All together! Right, right, forward, back!"], ["pic", "note", "«Δεξιά!»", ["←", "→", "↑", "↓"], 1, "δεξιά →"], ["pic", "note", "«Δεξιά! Κι άλλο!»", ["←", "→", "↑", "↓"], 1, "δεξιά →"], ["pic", "note", "«Μπροστά!»", ["←", "→", "↑", "↓"], 2, "μπροστά ↑"], ["pic", "note", "«Πίσω!»", ["←", "→", "↑", "↓"], 3, "πίσω ↓"], ["pic", "note", "«Αριστερά!»", ["←", "→", "↑", "↓"], 0, "αριστερά ←"], ["pic", "note", "«Και πάλι δεξιά!»", ["←", "→", "↑", "↓"], 1, "δεξιά →"], ["s", "katerina", "Χορεύεις! {Me}, χορεύεις!", "You're dancing! {Me}, you're dancing!"], ["s", null, "Όλο το χωριό χορεύει. Η γιαγιά, η γιατρός, ο παπάς. Και η κατσίκα.", "The whole village is dancing. Yiayia, the doctor, the priest. And the goat."]]), step("sofia", "Η τελευταία ερώτηση", "Η κυρία Σοφία έχει κάτι για σένα", [["s", "sofia", "{Me}, θυμάσαι την πρώτη μέρα; Διάβασε αυτό.", "{Me}, do you remember the first day? Read this."], ["t", "Ένα παιδί ήρθε στο νησί με το πλοίο. Δεν ήξερε τη γλώσσα. Δεν ήξερε τους ανθρώπους. Κάθε μέρα μάθαινε λίγο: μία λέξη στον φούρνο, δύο λέξεις στο λιμάνι. Τώρα το παιδί μιλάει με όλους. Και η γιαγιά του παιδιού, που περίμενε έντεκα χρόνια, μιλάει με το παιδί.", "A child came to the island on the ferry. The child didn't know the language, or the people. Every day the child learned a little: one word at the bakery, two words at the harbour. Now the child talks to everyone. And the child's grandmother, who had waited eleven years, talks to the child.", [["Πώς ήρθε το παιδί στο νησί;", ["με το πλοίο", "με την κατσίκα", "με τα πόδια"], 0], ["Πού έμαθε μία λέξη;", ["στο βουνό", "στον φούρνο", "στο δέντρο"], 1], ["Ποιο είναι το παιδί;", ["ο Άρης", "η Μπέμπα", "εγώ"], 2]]], ["s", "sofia", "Ναι. Εσύ. Άριστα δέκα!", "Yes. You. Ten out of ten!"]]), step("pappous", "Δύο λόγια", "Ο παππούς θέλει ησυχία στην πλατεία", [["s", "pappous", "Ησυχία! Ησυχία! {Ο εγγονός|Η εγγονή} μου θα πει δύο λόγια.", "Quiet! Quiet! My {grandson|granddaughter} is going to say a few words."], ["s", null, "Η μουσική σταματάει. Όλο το νησί σε κοιτάει. Ακόμα και ο γλάρος.", "The music stops. The whole island looks at you. Even the gull."], ["b", "Γεια σας με λένε {Me}", "Hello, my name is {Me}"], ["b", "Είμαι από {from} αλλά τώρα είμαι και από εδώ", "I'm from {land}, but now I'm from here too"], ["b", "Δεν ήξερα ελληνικά και τώρα μιλάω με τη γιαγιά μου", "I didn't know Greek, and now I talk with my grandmother"], ["b", "Σας ευχαριστώ όλους πολύ", "Thank you all very much"], ["b", "Του χρόνου θα έρθω πάλι", "Next year I'll come again"], ["s", null, "Για ένα δευτερόλεπτο, τίποτα. Μετά ο κύριος Βαγγέλης πετάει το καπέλο του. (Η Μπέμπα το τρώει.) Και όλοι φωνάζουν:", "For one second, nothing. Then Mr Vangelis throws his hat in the air. (Bemba eats it.) And everyone shouts:"], ["s", null, "ΜΠΡΑΒΟ, {ME}!", "BRAVO, {ME}!"], ["s", "pappous", "Η γιαγιά σου δεν κλαίει. Είναι ο αέρας.", "Your grandmother isn't crying. It's the wind."], ["s", "yiayia", "Ο παππούς σου κλαίει.", "Your grandfather's crying."]])]);
  GOODBYE = step("pappous", "Το πλοίο", "Όλοι είναι στο λιμάνι. Ο παππούς σε περιμένει", [["s", null, "Το πλοίο ήρθε στην ώρα του. Για πρώτη φορά.", "The ferry came on time. For the first time ever."], ["w", [["Καλό ταξίδι!", "Have a good journey!", "ferry_top"], ["Θα μου λείψεις", "I'll miss you", "heart"], ["Σ' αγαπώ", "I love you", "heart"], ["Του χρόνου!", "Until next year!", null]]], ["s", "nikos", "Πάρε την μπάλα μου. Θα τη φέρεις του χρόνου!", "Take my ball. You'll bring it back next year!"], ["s", "aris", "Τι είναι αυτό; Γιατί φεύγεις; Πού πας; Θα έρθεις αύριο;", "What's this? Why are you leaving? Where are you going? Will you come tomorrow?"], ["s", "katerina", "Γράψε μου. Στα ελληνικά, ε;", "Write to me. In Greek, right?"], ["s", "yiayia", "Σ' αγαπώ, {Me} μου. Ορίστε: λίγο φαγητό για το πλοίο.", "I love you, my {Me}. Here: a little food for the ferry."], ["s", null, "Είναι τρεις μεγάλες σακούλες.", "It's three large bags."], ["r", "", [["Θα μου λείψεις, γιαγιά. Σ' αγαπώ.", "I'll miss you, Yiayia. I love you."], ["Πόσο κάνει;", "How much is it?"], ["Δεν πεινάω.", "I'm not hungry."]], 0, "yiayia", ["Κι εγώ, αγάπη μου. Κι εγώ.", "Me too, my love. Me too."], ["Δεν πεινάει;! Μάρκο!", "Not hungry?! Markos!"]], ["e", "pappous", "One word of English, from an old sailor. I have kept it for today: proud."], ["s", "pappous", "Καλό ταξίδι, {Me}. Του χρόνου.", "Have a good journey, {Me}. Until next year."]]);
  $M.GOODBYE = GOODBYE;
  CHAT = $d(["yiayia", [["Φάε, {Me}, φάε!", "Eat, {Me}, eat!"], ["Πού πας; Έφαγες;", "Where are you going? Have you eaten?"], ["Αχ, πώς μεγάλωσες αυτό το καλοκαίρι!", "Ah, how you've grown this summer!"]], "pappous", [["Καλά, {Me};", "All right, {Me}?"], ["Σιγά σιγά. Η γλώσσα είναι σαν τη θάλασσα.", "Little by little. The language is like the sea."], ["Αγγλικά; Τι είναι τα αγγλικά;", "English? What's English?"]], "fotini", [["Καλημέρα, αγάπη μου!", "Good morning, my love!"], ["Το ψωμί είναι ζεστό σήμερα.", "The bread's warm today."], ["Ο Νίκος λέει ότι τρέχεις γρήγορα!", "Nikos says you run fast!"]], "nikos", [["Γεια!", "Hi!"], ["Παίζουμε μπάλα;", "Shall we play ball?"], ["Χθες έβαλα τρία γκολ!", "I scored three goals yesterday!"]], "stavros", [["Γεια σου, {Me}!", "Hello, {Me}!"], ["Σήμερα έχω πολλά ψάρια.", "I've got a lot of fish today."], ["Η θάλασσα είναι ήσυχη. Αύριο θα φυσήξει.", "The sea's calm. Tomorrow it'll blow."]], "katerina", [["Γεια σου! Πάμε για μπάνιο;", "Hello! Shall we go for a swim?"], ["Είδα ένα χταπόδι!", "I saw an octopus!"], ["Σε πέντε λεπτά στη θάλασσα. Εντάξει;", "In the sea in five minutes. All right?"]], "thanasis", [["Καλώς ήρθες!", "Welcome!"], ["Ο παππούς σου χάνει στο τάβλι. Πάλι!", "Your grandfather's losing at backgammon. Again!"], ["Θα παίξω ένα τραγούδι για σένα στο πανηγύρι.", "I'll play a song for you at the festival."]], "despina", [["Καλημέρα! Τι κάνεις;", "Good morning! How are you?"], ["Τα μήλα είναι πολύ ωραία σήμερα.", "The apples are very nice today."], ["Τι θα μαγειρέψει η γιαγιά σου;", "What's your grandmother going to cook?"]], "sofia", [["Γεια σου, {Me}. Πάμε καλά!", "Hello, {Me}. We're doing well!"], ["Κάθε μέρα μία λέξη!", "One word every day!"], ["Δεν είσαι μαθητής τώρα. Είσαι φίλος.||Δεν είσαι μαθήτρια τώρα. Είσαι φίλη.", "You're not a pupil now. You're a friend."]], "aris", [["Τι είναι αυτό;", "What's this?"], ["Τι είναι αυτό; Και αυτό; Και αυτό;", "What's this? And this? And this?"], ["Γιατί; Γιατί; Γιατί;", "Why? Why? Why?"]], "rena", [["Γεια σου! Όλα καλά;", "Hello! Everything all right?"], ["Πίνεις νερό; Κάνει ζέστη!", "Are you drinking water? It's hot!"], ["Καπέλο, νερό, ύπνος. Κατάλαβες;", "Hat, water, sleep. Understood?"]], "manolis", [["Γεια σου! Γράμμα; Όχι σήμερα.", "Hello! A letter? Not today."], ["Δεν έπεσα σήμερα. Ακόμα.", "I haven't fallen off today. Yet."], ["Έχεις γράμμα από τη μαμά σου!", "You've got a letter from your mum!"]], "papas", [["Καλώς το παιδί!", "Welcome, child!"], ["Μήπως είδες τα κλειδιά μου;", "Have you by any chance seen my keys?"], ["Τα κλειδιά μου... α, εδώ είναι.", "My keys... ah, here they are."]], "vangelis", [["Γεια σου, παιδί μου!", "Hello, my child!"], ["Η Μπέμπα σήμερα είναι καλή. Νομίζω.", "Bemba's being good today. I think."], ["Η Μπέμπα έφαγε το ημερολόγιο. Τι μέρα είναι;", "Bemba ate the calendar. What day is it?"]], "tourist", $mul([["Γεια σας!", "Hello!"]], 3), "cat", $mul([["Νιάου.", "Miaow."]], 3), "goat", $mul([["Μεεε.", "Meh."]], 3), "gull", $mul([["Κρα!", "Kra!"]], 3)]);
  $M.CHAT = CHAT;
  SHOP = $d(["fotini", [["koulouri", "ένα κουλούρι", "a koulouri", 1], ["bread", "ένα ψωμί", "a loaf", 2]], "despina", [["apple", "ένα μήλο", "an apple", 1], ["cheese", "ένα τυρί", "a cheese", 4], ["milk", "ένα γάλα", "a milk", 2]], "thanasis", [["lemonade", "μία λεμονάδα", "a lemonade", 2], ["icecream", "ένα παγωτό", "an ice cream", 3], ["coffee", "έναν καφέ", "a coffee", 2]]]);
  $M.SHOP = SHOP;
  TREAT = (($298) => {
    const $r = new $D();
    let rows, k, gr, en, _;
    for (const $299 of $298) {
      rows = $299;
      for (const $300 of rows) {
        const $301 = $u($300);
        k = $301[0];
        gr = $301[1];
        en = $301[2];
        _ = $301[3];
        $r.set(k, [gr, en]);
      }
    }
    return $r;
  })(SHOP.values());
  $M.TREAT = TREAT;
  FAVOURITE = $d(["yiayia", "coffee", "pappous", "koulouri", "fotini", "coffee", "nikos", "icecream", "stavros", "coffee", "katerina", "icecream", "thanasis", "apple", "despina", "icecream", "sofia", "coffee", "aris", "icecream", "rena", "apple", "manolis", "lemonade", "papas", "cheese", "vangelis", "bread", "tourist", "lemonade", "cat", "milk", "goat", "bread", "gull", "koulouri"]);
  $M.FAVOURITE = FAVOURITE;
  COUNT = ["μηδέν", "ένα", "δύο", "τρία", "τέσσερα", "πέντε", "έξι", "εφτά", "οχτώ", "εννιά", "δέκα"];
  $M.COUNT = COUNT;
  PRAISE = ["Μπράβο!", "Σωστά!", "Τέλεια!", "Πολύ καλά!", "Άριστα!", "Ναι!"];
  $M.PRAISE = PRAISE;
  NEARLY = ["Όχι ακριβώς.", "Δεν πειράζει.", "Σχεδόν!", "Σιγά σιγά."];
  $M.NEARLY = NEARLY;
  RANKS = [[0, "τουρίστας", "τουρίστρια", "a tourist"], [25, "επισκέπτης", "επισκέπτρια", "a visitor"], [60, "μαθητής", "μαθήτρια", "a pupil"], [110, "φίλος του νησιού", "φίλη του νησιού", "a friend of the island"], [170, "νησιώτης", "νησιώτισσα", "an islander"]];
  $M.RANKS = RANKS;
  THING_EN = $d(["η ελιά", "the olive (the tree, and the fruit)", "το κυπαρίσσι", "the cypress", "η λεμονιά", "the lemon tree", "ο πλάτανος", "the plane tree", "το λουλούδι", "the flower", "ο τοίχος", "the wall", "ο φράχτης", "the fence", "το παγκάκι", "the bench", "η βρύση", "the fountain, the tap", "η ομπρέλα", "the umbrella", "το δίχτυ", "the net", "το πλοίο", "the ship, the ferry", "ο βράχος", "the rock", "το βουνό", "the mountain, the hill", "η καμπάνα", "the bell", "ο πάγκος", "the counter", "το ψυγείο", "the fridge", "η κουζίνα", "the cooker, the kitchen", "το βιβλίο", "the book", "το ράφι", "the shelf", "ο πίνακας", "the blackboard", "το θρανίο", "the school desk", "η εικόνα", "the icon, the picture", "το κερί", "the candle", "ο βασιλικός", "the basil", "το μπουζούκι", "the bouzouki", "το γράμμα", "the letter"]);
  $M.THING_EN = THING_EN;
  all_words = () => {
    let out, ch, tile, gr, _, st, s, en, pic;
    out = $d([]);
    for (const $302 of $add(CHAPTERS, [$d(["steps", [GOODBYE]])])) {
      ch = $302;
      for (const $303 of $get(ch, "steps")) {
        st = $303;
        for (const $304 of $get(st, "script")) {
          s = $304;
          if (($get(s, 0) === "w")) {
            for (const $305 of $get(s, 1)) {
              const $306 = $u($305);
              gr = $306[0];
              en = $306[1];
              pic = $306[2];
              out.setdefault(gr, [en, pic]);
            }
          }
        }
      }
    }
    for (const $307 of THINGS.items()) {
      const $308 = $u($307);
      tile = $308[0];
      const $309 = $u($308[1]);
      gr = $309[0];
      _ = $309[1];
      out.setdefault(gr, [THING_EN.get(gr, ""), tile]);
    }
    return out;
  };
  $M.all_words = all_words;
  WORDS = all_words();
  $M.WORDS = WORDS;
  MUSIC = $d(["village", $d(["tempo", 168, "bar", 8, "chords", "D A7 A7 D  G D A7 D", "lead", ["square", 0.25, 0.03], "melody", "\n            F#5 - A5 - F#5 - D5 - | E5 - G5 - E5 - C#5 - |\n            E5 F#5 G5 - F#5 - E5 - | D5 - F#5 - A5 - - - |\n            B5 - A5 - G5 - B5 - | A5 - F#5 - D5 - - - |\n            E5 - G5 F#5 E5 - C#5 - | D5 - - - . . . .", "voices", [["triangle", 0.5, 0.17, "R2 - . . F2 - . ."], ["square", 0.125, 0.018, ". . T4 . . . T4 ."]], "drums", "k . h . s . h ."]), "home", $d(["tempo", 104, "bar", 6, "chords", "G Em C D  G C D G", "lead", ["triangle", 0.5, 0.09], "melody", "\n            D5 - - B4 - - | G4 - B4 E5 - - | E5 - D5 C5 - E5 | D5 - - - . . |\n            B4 - D5 G5 - - | E5 - C5 G4 - - | A4 - C5 F#5 - E5 |\n            G5 - - - . .", "voices", [["triangle", 0.5, 0.14, "R2 - . F3 . ."]], "drums", "k . . h . ."]), "sea", $d(["tempo", 92, "bar", 8, "chords", "Am G F E  Am Dm E Am", "lead", ["triangle", 0.5, 0.08], "melody", "\n            A4 - - C5 E5 - - - | D5 - - B4 G4 - - - |\n            A4 - C5 - F5 - E5 - | E5 - - - - - . . |\n            E5 - A5 - G5 F5 E5 - | F5 - - D5 A4 - - - |\n            B4 - C5 - D5 - G#4 - | A4 - - - - - . .", "voices", [["triangle", 0.5, 0.13, "R2 - F2 - T3 - F2 -"]], "drums", ". . . . h . . ."]), "lesson", $d(["tempo", 84, "bar", 8, "chords", "D Bm G A7", "lead", ["triangle", 0.5, 0.035], "melody", "\n            F#5 - - - A5 - - - | D5 - - - F#5 - - - |\n            B4 - - - D5 - - - | C#5 - - - E5 - . .", "voices", [["triangle", 0.5, 0.06, "R2 - - - F2 - - -"]], "drums", ". . . . . . . ."]), "dance", $d(["tempo", 210, "bar", 7, "chords", "D D A7 D  G D A7 D", "lead", ["square", 0.25, 0.04], "melody", "\n            D5 - E5 F#5 - A5 - | F#5 - G5 F#5 - D5 - |\n            E5 - F#5 G5 - E5 - | F#5 - E5 D5 - - - |\n            B5 - A5 G5 - B5 - | A5 - G5 F#5 - D5 - |\n            E5 - G5 F#5 - C#5 - | D5 - - D5 - - .", "voices", [["triangle", 0.5, 0.2, "R2 - - F2 - F2 -"], ["square", 0.125, 0.025, ". T4 T4 . T4 . T4"]], "drums", "k . h s . s h"])]);
  $M.MUSIC = MUSIC;
  TITLE = "Kalokairi";
  $M.TITLE = TITLE;
  BANNER = "ΚΑΛΟΚΑΙΡΙ";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Georgia", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 6;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#1e5a96";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = [];
  $M.BOXED = BOXED;
  PANEL = "#123a66";
  $M.PANEL = PANEL;
  LOG_BG = "#0c2a4c";
  $M.LOG_BG = LOG_BG;
  INK = "#f4f8fc";
  $M.INK = INK;
  INK_DIM = "#a8c4e0";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#ffd860";
  $M.ACCENT = ACCENT;
  GOOD = "#8af0a8";
  $M.GOOD = GOOD;
  BAD = "#ffa090";
  $M.BAD = BAD;
  ROMAN_C = "#ffc890";
  $M.ROMAN_C = ROMAN_C;
  SAY_C = "#a0e8d8";
  $M.SAY_C = SAY_C;
  LOG_TAGS = $d(["info", INK_DIM, "talk", INK, "you", ACCENT, "bad", BAD, "good", GOOD, "quest", ACCENT, "help", SAY_C, "heart", "#ffa8c0", "word", ROMAN_C]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "you", "journal", "story", "ending", "words", "notes"];
  $M.PAGED = PAGED;
  HELP = "KALOKAIRI  (καλοκαίρι: summer)\n\nArrow keys / WASD   move. Walk into people to\n                    talk to them, and into things\n                    to learn what they're called.\nX      Τι;  (What?) The last thing anybody said,\n       again, with how to say it and what it means.\n       Use it as often as you like.\nT      talk to whoever's beside you\nJ      your notebook: what's to do\nK      your words        G   the grammar notes\nP      practise the words you know least\nU      your bag (eat, or give to somebody)\nI      you               E   who's near you\nM      map               + / -  zoom\nO      the Greek voice on and off (if your\n       computer has one)\nV / B  sound / music     N   new game\n\nIN A LESSON\nSpace or Return  go on\nArrows, 1-9      choose an answer; Return\nBackspace        take back the last word\nX   Τι;          L   say it again\nEscape           leave (it starts again next time)\n\nTHE SUMMER\nTwelve days. A yellow ! means somebody has\nsomething for you; J says who and where. When the\nday's things are done, go to bed (at home: the blue\nbed), and it's the next of the twelve.\n\nThere's no hurry, and nothing you can lose. A wrong\nanswer only comes round again.\n\nTHE HELP GOES AWAY\nDays 1 to 3:   Greek, Roman letters, how to say it,\n               and English.\nDays 4 and 5:  no more Roman letters.\nDays 6 and 7:  how to say it, for new words only.\nDays 8 and 9:  Greek, and a hint for new words.\nFrom day 10:   Greek. X is always there.\nThe menu's Help setting can keep it all, or take it\nall away now.\n\nHOW TO READ THE GUIDE\nCAPITALS are the loud syllable: kah-lee-MEH-rah.\ndh  the th in this       th  the th in thin\nkh  the ch in loch       gh  a soft, gargled g\n\nTHE PEBBLES\nThere are 24 painted pebbles about the island, a\nletter on each. Walk over one to pick it up.\n\nGamepad: d-pad moves and chooses, A goes on, B backs\nout, X is Τι;, Y your notebook, LB your bag, RB\ntalks, View the map, Start the menu.\n\nEscape closes this; Space, Return or a tap turns the\npage.\n";
  $M.HELP = HELP;
  ASK = $d(["means", ["What does this mean?", "Τι σημαίνει;"], "greek", ["How do you say this in Greek?", "Πώς το λένε στα ελληνικά;"], "pic", ["What is this?", "Τι είναι αυτό;"], "listen", ["Listen. What did you hear?", "Άκου. Τι άκουσες;"], "letter", ["What sound does this letter make?", "Τι γράμμα είναι;"], "read", ["How do you read this?", "Πώς διαβάζεται;"], "gap", ["Which is right?", "Ποιο είναι σωστό;"], "spell", ["Spell it", "Γράψε το"], "build", ["Put the words in order", "Βάλε τις λέξεις στη σειρά"], "reply", ["What do you say?", "Τι λες;"], "text", ["Read", "Διάβασε"], "new", ["A new word", "Νέα λέξη"], "newletter", ["A new letter", "Νέο γράμμα"], "go", ["Go on", "Πάμε"], "again", ["Say it", "Άκου"], "todo", ["To do", "Σήμερα"], "bed", ["Go home to bed", "Ώρα για ύπνο"], "words", ["Words", "Λέξεις"], "pebbles", ["Pebbles", "Βότσαλα"], "bye", ["Goodbye", "Γεια σου"], "buy", ["Buy something", "Θέλω..."], "give", ["Give something", "Για σένα!"], "howare", ["How are you?", "Τι κάνεις;"], "practise", ["Practise your words", "Επανάληψη"], "nothing", ["Nothing", "Τίποτα"], "goback", ["Go back to", "Πίσω:"]]);
  $M.ASK = ASK;
  HOW_REPLY = [["Καλά, ευχαριστώ! Εσύ;", "Fine, thanks! You?"], ["Πολύ καλά!", "Very well!"], ["Έτσι κι έτσι. Κάνει ζέστη.", "So-so. It's hot."], ["Μια χαρά!", "Just fine!"], ["Καλά, δόξα τω Θεώ.", "Well, thank God."]];
  $M.HOW_REPLY = HOW_REPLY;
  Game = $class("Game", tilerpg.game.Game, {
    STAY: "Stay a little longer",
    MENU_ENDINGS: ["won"],
    buttons: function () {
      const self = this;
      return [["what", "Τι;", $attr(self, "what")], ["talk", "Talk", $attr(self, "talk_near")], ["notes", "Notes", $attr(self, "journal")], ["words", "Words", $attr(self, "show_words")], ["practise", "Practise", $attr(self, "practise")], ["bag", "Bag", $attr(self, "use_menu")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.ls = null;
      self.ls_btns = [];
      self.last = null;
      self.voice = $or($getattr(self, "voice", null), () => Voice());
      self.voice.off = $T(saved.get("voice_off"));
      self.help_mode = ($in(saved.get("help"), ["auto", "full", "greek"]) ? saved.get("help") : "auto");
      return null;
    },
    saved_options: function () {
      const self = this;
      return $d(["voice_off", self.voice.off, "help", self.help_mode]);
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "what"), "y", $attr(self, "journal"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "talk_near")]));
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["x X", $attr(self, "what"), "t T", $attr(self, "talk_near"), "k K", $attr(self, "show_words"), "g G", $attr(self, "show_notes"), "p P", $attr(self, "practise"), "o O", $attr(self, "toggle_voice")])));
    },
    aimed: function (dx, dy) {
      const self = this;
      self.aim = null;
      return null;
    },
    make_you: $static((who) => {
      let i, p, k;
      i = $max2(0, $min2(($b.len(NAMES) - 1), $get(who, "greek")));
      p = $d(["name", $get(who, "name"), "sex", $get(who, "sex"), "greek", i, "from", $get(who, "from")]);
      for (const $310 of ["hair", "style", "eyes", "shirt", "skin"]) {
        k = $310;
        $set(p, k, $get(who, k));
      }
      {
        const $311 = 0;
        $set(p, "held", $311);
        $set(p, "out", $311);
      }
      return p;
    }),
    random_who: $static((rng, sex = null) => {
      let i;
      sex = ($T(sex) ? sex : rng.choice("MF"));
      i = rng.randrange($b.len(NAMES));
      return $d(["name", $get($get(HOME_NAMES, sex), i), "sex", sex, "greek", i, "hair", rng.choice($b.sorted(HAIR, null, null)), "style", rng.choice(((sex === "F") ? STYLES : ["Short", "Short", "Curly", "Long"])), "eyes", rng.choice($b.sorted(EYES, null, null)), "shirt", rng.choice($b.sorted(SHIRTS, null, null)), "skin", rng.randrange(1, 5), "from", "America"]);
    }),
    ask_you: function (done) {
      const self = this;
      let rng, start, both, read, preview, sheet, surprise, a_name, chosen, field;
      rng = random.Random();
      start = self.random_who(rng);
      both = (($312) => {
        const $r = [];
        let n;
        for (const $313 of $312) {
          n = $313;
          $r.push($fmt1("%s / %s", n));
        }
        return $r;
      })(NAMES);
      read = (w) => {
        let sex, i, name;
        sex = $or(w.get("sex"), () => $get(start, "sex"));
        i = $n.index(both, $get(w, "greek"));
        name = $or($n.replace($slice($n.join(" ", $n.split($get(w, "name"))), null, 14), "{", ""), () => $get($get(HOME_NAMES, sex), i));
        return self.make_you($d(["name", name, "sex", sex, "greek", i, "hair", $get(w, "hair"), "style", $get(w, "style"), "eyes", $get(w, "eyes"), "shirt", $get(w, "shirt"), "skin", $n.index(SKINS, $get(w, "skin")), "from", $get(w, "from")]));
      };
      preview = (w) => {
        let pal, rows;
        {
          const $314 = player_art(read(w));
          const $315 = $u($314);
          pal = $315[0];
          rows = $315[1];
        }
        return art_pixels(pal, rows);
      };
      sheet = (w) => {
        let p, gr;
        p = read(w);
        gr = $get($get(NAMES, $get(p, "greek")), ($get(p, "sex") === "F"));
        return [[$fmt1("At home you're %s.", $get(p, "name")), INK, F("Helvetica", 12, "bold")], [$fmt1("Here you're %s.", gr), ACCENT, F("Helvetica", 17, "bold")], [$fmt("%s: %s", [roman(gr), sayit(gr)]), ROMAN_C, F("Helvetica", 12)], ["It's the name you were baptised with, and nobody's used it since. You're eleven, you don't speak any Greek, and the ferry's nearly in.", INK_DIM, F("Helvetica", 11, "italic")]];
      };
      surprise = (w) => {
        let fresh;
        fresh = self.random_who(rng, w.get("sex"));
        return $d(["hair", $get(fresh, "hair"), "style", $get(fresh, "style"), "eyes", $get(fresh, "eyes"), "shirt", $get(fresh, "shirt"), "skin", $get(SKINS, $get(fresh, "skin")), "greek", $get(both, $get(fresh, "greek"))]);
      };
      a_name = (w) => {
        return rng.choice($get(HOME_NAMES, $or(w.get("sex"), () => "M")));
      };
      chosen = (w) => {
        done(((w == null) ? null : read(w)));
        return null;
      };
      field = (key, label, values, default$) => {
        return $d(["kind", "choice", "key", key, "label", label, "values", values, "default", default$, "menu", true, "label_width", 10]);
      };
      self.shell.ask_form("You", $d(["heading", ["ΚΑΛΟΚΑΙΡΙ", F("Georgia", 16, "bold")], "subheading", "Kalokairi: summer. An island, two grandparents, and twenty-four letters.", "name", $get(start, "name"), "name_label", "Name at home:", "size", 11, "sexes", [["M", "Boy"], ["F", "Girl"]], "sex", $get(start, "sex"), "fields", [field("greek", "Greek name", both, $get(both, $get(start, "greek"))), field("from", "Home is", $b.list(FROM), $get(start, "from")), field("hair", "Hair", $b.sorted(HAIR, null, null), $get(start, "hair")), field("style", "Style", $b.list(STYLES), $get(start, "style")), field("eyes", "Eyes", $b.sorted(EYES, null, null), $get(start, "eyes")), field("skin", "Skin", $b.list(SKINS), $get(SKINS, $get(start, "skin"))), field("shirt", "Shirt", $b.sorted(SHIRTS, null, null), $get(start, "shirt"))], "preview", preview, "preview_column", 1, "preview_zoom", 7, "sheet", sheet, "sheet_wrap", 300, "actions", [["Surprise me", surprise], ["Another name", a_name]], "begin", "Πάμε! Let's go", "cancel", true]), chosen);
      return null;
    },
    new_game: function (you = null) {
      const self = this;
      let city, x, y, _, got;
      if ((you == null)) {
        if ($T($getattr(self, "headless", false))) {
          you = self.make_you(self.random_who(random));
        } else {
          got = (y) => {
            if ((y == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              y = self.make_you(self.random_who(random));
            }
            self.new_game(y);
            return null;
          };
          self.ask_you(got);
          return null;
        }
      }
      self.setup_world(random.randrange(2147483648));
      self.p = you;
      self.st = $d(["ch", 1, "done", [], "hunt", null, "moved", $d([]), "words", $d([]), "letters", [], "knows", [], "notes", [], "euro", 5, "bag", [], "given", $d([]), "fans", [], "right", 0, "wrong", 0, "asked", 0, "once", [], "phase", "course", "perfect", 0]);
      self.turn = 0;
      self.city_pos = null;
      self.ls = null;
      self.last = null;
      self.paint_you();
      self.reset_view();
      self.shell.log_clear();
      city = self.get_area(["city"]);
      for (const $316 of self.pebbles.items()) {
        const $317 = $u($316);
        const $318 = $u($317[0]);
        x = $318[0];
        y = $318[1];
        _ = $317[1];
        $set(city.items, [x, y], "pebble");
      }
      { const $319 = city, $320 = $b.list($get(CITY_SPOTS, "pier_end"));
        self.area = $319;
        self.pos = $320;
      }
      self.begin_day();
      self.say("Walk into people to talk to them (arrows, or tap). Look for the yellow ! and press ? for help.", "info");
      self.layout();
      self.show_story();
      self.save();
      return null;
    },
    setup_world: function (seed) {
      const self = this;
      let city;
      $super(Game, "setup_world").call(self, seed);
      city = make_city(self.world);
      self.pebbles = (($321) => {
        const $r = new $D();
        let i, p;
        for (const $322 of $321) {
          const $323 = $u($322);
          i = $323[0];
          p = $323[1];
          $r.set(p, i);
        }
        return $r;
      })($b.enumerate(pebble_spots(city, seed)));
      return null;
    },
    paint_you: function () {
      const self = this;
      let pal, rows, px, tiles;
      {
        const $324 = player_art(self.p);
        const $325 = $u($324);
        pal = $325[0];
        rows = $325[1];
      }
      px = art_pixels(pal, rows);
      tiles = $d(["you", px, "you@1", $add($slice(px, 1), [$mul([null], 16)])]);
      SPRITES.add("you");
      self.screen.add_tiles(tiles);
      self.animated = $bits("|=", self.animated, new $S(["you"]));
      self.tile_names = $bits("|=", self.tile_names, new $S(tiles));
      if ($T(self.shown)) {
        self.layout();
      }
      return null;
    },
    restore: function (g) {
      const self = this;
      let p, city, x, y, i;
      p = $dict($get(g, "p"));
      if ((!$in(p.get("hair"), HAIR) || !$in(p.get("shirt"), SHIRTS) || !$in(p.get("from"), FROM))) {
        throw $err("ValueError", "bad you");
      }
      self.setup_world($b.int($get(g, "seed")));
      self.p = p;
      self.st = $dict($get(g, "st"));
      if (!((($326) => (1 <= $326) && ($326 <= $b.len(CHAPTERS)))($get(self.st, "ch")))) {
        throw $err("ValueError", "bad day");
      }
      self.turn = $b.int(g.get("turn", 0));
      self.reset_view();
      self.paint_you();
      city = self.get_area(["city"]);
      for (const $327 of self.pebbles.items()) {
        const $328 = $u($327);
        const $329 = $u($328[0]);
        x = $329[0];
        y = $329[1];
        i = $328[1];
        if (!$in(i, $get(self.st, "letters"))) {
          $set(city.items, [x, y], "pebble");
        }
      }
      self.city_pos = g.get("city_pos");
      self.area = self.get_area($b.tuple($get(g, "key")));
      self.pos = (($330) => {
        const $r = [];
        let v;
        for (const $331 of $330) {
          v = $331;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if ((!($T(self.area.inside(...self.pos))) || !($T(self.can_stand(...self.pos))))) {
        throw $err("ValueError", "bad position");
      }
      self.settle(self.area);
      self.say($fmt("%s. %s", [self.date_text(), self.t("Back again. Press ? for help.", "Καλώς ήρθες πάλι!")]), "quest");
      self.layout();
      return null;
    },
    saved_game: function () {
      const self = this;
      return $d(["seed", $get(self.world, "seed"), "p", self.p, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos]);
    },
    can_save: function () {
      const self = this;
      return $T($getattr(self, "st", null));
    },
    names: function () {
      const self = this;
      let p, f, me, call;
      p = self.p;
      f = ($get(p, "sex") === "F");
      me = $get($get(NAMES, $get(p, "greek")), f);
      call = (($T(f) || ($get(me, -1) !== "ς")) ? me : $slice(me, null, -1));
      return $d(["me", me, "Me", call, "ME", $n.upper(deaccent($n.lower(call))), "home", $get(p, "name"), "from", $get(FROM, $get(p, "from")), "land", (($get(p, "from") !== "somewhere else") ? $get(p, "from") : "abroad")]);
    },
    fill: function (text) {
      const self = this;
      let f, names;
      f = ($get(self.p, "sex") === "F");
      if ($in("||", text)) {
        text = $get($n.split(text, "||"), f);
      }
      text = re.sub("\\{([^{}|]*)\\|([^{}|]*)\\}", ((m) => m.group(($T(f) ? 2 : 1))), text);
      names = self.names();
      return re.sub("\\{(\\w+)\\}", ((m) => names.get(m.group(1), m.group(0))), text);
    },
    fill_en: function (text) {
      const self = this;
      let n, k;
      n = self.names();
      for (const $332 of ["me", "Me", "ME"]) {
        k = $332;
        text = $n.replace(text, $fmt1("{%s}", k), cap(roman(deaccent($n.lower($get(n, k))))));
      }
      return self.fill(text);
    },
    errand: function (stp) {
      const self = this;
      let text;
      text = self.fill_en($get(stp, "en"));
      if ($gt(self.level(), FULL)) {
        return text;
      }
      return $n.join("", (($333) => {
        const $r = [];
        let w;
        for (const $334 of $333) {
          w = $334;
          $r.push(((($335) => {
            let c;
            for (const $336 of $335) {
              c = $336;
              if ($T(is_greek(c))) return true;
            }
            return false;
          })(w) ? cap(roman(deaccent($n.lower(w)))) : w));
        }
        return $r;
      })(re.split("(\\W+)", text)));
    },
    level: function () {
      const self = this;
      if ((self.help_mode === "full")) {
        return FULL;
      }
      if ((self.help_mode === "greek")) {
        return GREEK;
      }
      return ($T($getattr(self, "st", null)) ? $get(LEVELS, $get(self.st, "ch")) : FULL);
    },
    t: function (en, gr) {
      const self = this;
      return ($ge(self.level(), GLOSS) ? gr : en);
    },
    ask: function (key) {
      const self = this;
      let en, gr, lv;
      {
        const $337 = $get(ASK, key);
        const $338 = $u($337);
        en = $338[0];
        gr = $338[1];
      }
      lv = self.level();
      return ($eq(lv, FULL) ? en : ($lt(lv, GLOSS) ? $fmt("%s  (%s)", [gr, en]) : gr));
    },
    strength: function (gr) {
      const self = this;
      return $get(self.st, "words").get(gr, 0);
    },
    glosses: function (gr) {
      const self = this;
      let low, out, now, ch, st, s, word, en, _, bare;
      low = $fmt1(" %s ", re.sub("[^\\w' ]", " ", $n.lower(gr)));
      out = [];
      now = $get(self.st, "ch");
      for (const $339 of [now, (now - 1)]) {
        ch = $339;
        if (!(((1 <= ch) && (ch <= $b.len(CHAPTERS))))) {
          continue;
        }
        for (const $340 of $get($get(CHAPTERS, (ch - 1)), "steps")) {
          st = $340;
          for (const $341 of $get(st, "script")) {
            s = $341;
            if (($get(s, 0) !== "w")) {
              continue;
            }
            for (const $342 of $get(s, 1)) {
              const $343 = $u($342);
              word = $343[0];
              en = $343[1];
              _ = $343[2];
              word = self.fill(word);
              bare = $n.strip(re.sub("[;!.]", "", $n.lower(word)));
              bare = re.sub("^(ο|η|το) ", "", bare);
              if (($in($fmt1(" %s ", bare), low) && (self.strength(word) < 3) && (($344) => {
                let b, _;
                for (const $345 of $344) {
                  const $346 = $u($345);
                  b = $346[0];
                  _ = $346[1];
                  if (!(!$eq(bare, b))) return false;
                }
                return true;
              })(out))) {
                $n.append(out, [bare, en]);
              }
            }
          }
        }
      }
      return (($347) => {
        const $r = [];
        let x;
        for (const $348 of $347) {
          x = $348;
          $r.push($fmt1("%s: %s", x));
        }
        return $r;
      })($slice(out, null, 3));
    },
    help_lines: function (gr, en, reveal = false, new$ = false) {
      const self = this;
      let lv, out;
      lv = ($T(reveal) ? FULL : self.level());
      out = [];
      if (!((($349) => {
        let c;
        for (const $350 of $349) {
          c = $350;
          if ($T(is_greek(c))) return true;
        }
        return false;
      })(gr))) {
        return (($T(en) && !$eq(en, gr)) ? [[en, "en"]] : []);
      }
      if ($eq(lv, FULL)) {
        $n.append(out, [roman(gr), "roman"]);
      }
      if (($le(lv, SOUND) || ($T(new$) && $eq(lv, MEANING)))) {
        $n.append(out, [sayit(gr), "say"]);
      }
      if (($T(en) && ($le(lv, MEANING) || $T(new$)))) {
        $n.append(out, [en, "en"]);
      } else if ($eq(lv, GLOSS)) {
        out = $iadd(out, (($351) => {
          const $r = [];
          let g;
          for (const $352 of $351) {
            g = $352;
            $r.push([g, "en"]);
          }
          return $r;
        })(self.glosses(gr)));
      }
      return out;
    },
    portrait: function (role, x, y, size) {
      const self = this;
      let low, name;
      low = self.show_picture(role, x, y, size);
      name = cap(self.speaker(role));
      low = self.para($sub(x, S(8)), $add(low, S(6)), name, F("Helvetica", 11, "bold"), ACCENT, $add(size, S(16)), true);
      if (($eq(self.level(), FULL) || $T($get(self.ls, "reveal")))) {
        self.para($sub(x, S(8)), low, $fmt1("%s", sayit(name)), F("Helvetica", 11), SAY_C, $add(size, S(16)), true);
      }
      return null;
    },
    speaker: function (role) {
      const self = this;
      return ($in(role, ROLES) ? $get($get(ROLES, role), 0) : "");
    },
    utter: $f(function (role, gr, en, quiet = false) {
      const self = this;
      let who, text, style;
      { const $353 = self.fill(gr), $354 = self.fill_en(en);
        gr = $353;
        en = $354;
      }
      self.last = [role, gr, en];
      who = self.speaker(role);
      self.say($fmt("%s%s", [($T(who) ? (cap(who) + ": ") : ""), gr]), "talk");
      for (const $355 of self.help_lines(gr, en)) {
        const $356 = $u($355);
        text = $356[0];
        style = $356[1];
        self.say(("    " + text), $get($d(["roman", "word", "say", "help", "en", "info"]), style));
      }
      if (!$T(quiet)) {
        self.voice.speak(gr);
      }
      return null;
    }, ["role", "gr", "en", "quiet"]),
    what: function () {
      const self = this;
      let goal, gr, en, text, style, role;
      if ((self.overlay === "lesson")) {
        self.lesson_reveal();
        return null;
      }
      if (($T(self.busy) || $T(self.talk) || $T(self.menu) || !($T($getattr(self, "st", null))))) {
        return null;
      }
      goal = self.goal();
      if ($T(self.last)) {
        {
          const $357 = self.last;
          const $358 = $u($357);
          role = $358[0];
          gr = $358[1];
          en = $358[2];
        }
      } else if ($T(goal)) {
        {
          const $359 = $get(goal, "say");
          const $360 = $u($359);
          gr = $360[0];
          en = $360[1];
        }
        role = null;
      } else {
        self.say("Nobody's said anything yet.", "info");
        return null;
      }
      { const $361 = self.st, $362 = "asked"; $set($361, $362, ($get($361, $362) + 1)); }
      { const $363 = self.fill(gr), $364 = self.fill_en(en);
        gr = $363;
        en = $364;
      }
      self.say($fmt1("Τι;  %s", gr), "you");
      for (const $365 of self.help_lines(gr, en, true)) {
        const $366 = $u($365);
        text = $366[0];
        style = $366[1];
        self.say(("    " + text), $get($d(["roman", "word", "say", "help", "en", "info"]), style));
      }
      self.voice.speak(gr);
      return null;
    },
    toggle_voice: function () {
      const self = this;
      if ((self.voice.cmd == null)) {
        self.say("This computer hasn't got a Greek voice. (On macOS, add one in System Settings, Accessibility, Spoken Content; on Linux, install espeak-ng.)", "info");
        return null;
      }
      self.voice.off = !$T(self.voice.off);
      self.voice.stop();
      self.say($fmt1("(The Greek voice is %s.)", ($T(self.voice.off) ? "off" : "on")), "info");
      return null;
    },
    learn_word: function (gr, n = 1) {
      const self = this;
      let w, before;
      w = $get(self.st, "words");
      before = w.get(gr);
      $set(w, gr, $max2(0, $min2(5, $add(($T(before) ? before : 0), n))));
      return (before == null);
    },
    rank: function () {
      const self = this;
      let n, best, gr;
      n = ($b.sum((($367) => {
        const $r = [];
        let v;
        for (const $368 of $367) {
          v = $368;
          if (!((v >= 2))) continue;
          $r.push(1);
        }
        return $r;
      })($get(self.st, "words").values())) + $b.len($get(self.st, "letters")));
      best = $get((($369) => {
        const $r = [];
        let r;
        for (const $370 of $369) {
          r = $370;
          if (!((n >= $get(r, 0)))) continue;
          $r.push(r);
        }
        return $r;
      })(RANKS), -1);
      gr = $get(best, (($get(self.p, "sex") === "F") ? 2 : 1));
      return [gr, $get(best, 3)];
    },
    chapter: function () {
      const self = this;
      return $get(CHAPTERS, ($get(self.st, "ch") - 1));
    },
    steps: function () {
      const self = this;
      if (($get(self.st, "phase") === "goodbye")) {
        return [GOODBYE];
      }
      if (($get(self.st, "phase") === "after")) {
        return [];
      }
      return $get(self.chapter(), "steps");
    },
    open_steps: function () {
      const self = this;
      let st, steps, left;
      { const $371 = self.st, $372 = self.steps();
        st = $371;
        steps = $372;
      }
      if ($T($get(st, "hunt"))) {
        return [];
      }
      left = (() => {
        const $r = [];
        let i;
        for (let $374 = 0, $374e = $b.len(steps); $374 < $374e; $374 += 1) {
          i = $374;
          if (!(!$in(i, $get(st, "done")))) continue;
          $r.push(i);
        }
        return $r;
      })();
      if (!$T(left)) {
        return [];
      }
      if ($in(0, left)) {
        return [0];
      }
      if (($b.len(left) > 1)) {
        return (($375) => {
          const $r = [];
          let i;
          for (const $376 of $375) {
            i = $376;
            if (!((i !== ($b.len(steps) - 1)))) continue;
            $r.push(i);
          }
          return $r;
        })(left);
      }
      return left;
    },
    day_done: function () {
      const self = this;
      return (($get(self.st, "phase") === "course") && ($b.len($get(self.st, "done")) >= $b.len(self.steps())));
    },
    goal: function () {
      const self = this;
      let h, stp, who;
      h = ($T($getattr(self, "st", null)) ? $get(self.st, "hunt") : null);
      if (!$T(h)) {
        return null;
      }
      stp = $get(self.steps(), $get(h, "step"));
      if (($get(h, "k") < $b.len($get(stp, "hunt")))) {
        return $get($get(stp, "hunt"), $get(h, "k"));
      }
      who = $get(stp, "who");
      return $d(["say", [$fmt1("Πίσω: %s.", self.speaker(who)), $fmt1("Go back to %s.", self.speaker(who))], "role", who, "back", true]);
    },
    role_step: function (role) {
      const self = this;
      let i;
      for (const $377 of self.open_steps()) {
        i = $377;
        if ($eq($get($get(self.steps(), i), "who"), role)) {
          return i;
        }
      }
      return null;
    },
    begin_day: function () {
      const self = this;
      let st, city, a, x, y;
      st = self.st;
      { const $378 = [], $379 = null, $380 = $d([]);
        $set(st, "done", $378);
        $set(st, "hunt", $379);
        $set(st, "moved", $380);
      }
      self.last = null;
      city = self.get_area(["city"]);
      if (($get(st, "ch") === 12)) {
        for (const $381 of [[18, 21], [19, 21], [23, 21], [25, 21], [30, 21], [32, 21], [17, 25], [28, 25], [32, 25]]) {
          const $382 = $u($381);
          x = $382[0];
          y = $382[1];
          if (($get($get(city.grid, y), x) === "plaza")) {
            $set($get(city.grid, y), x, "bunting");
          }
        }
      }
      for (const $383 of self.cache.values()) {
        a = $383;
        self.settle(a);
      }
      if (($get(st, "ch") > 1)) {
        { const $384 = st, $385 = "euro"; $set($384, $385, ($get($384, $385) + 3)); }
      }
      self.say($fmt("%s: %s", [self.date_text(), $get(self.chapter(), "gr")]), "quest");
      return null;
    },
    show_story: function () {
      const self = this;
      let c, gr, _, en, head;
      c = self.chapter();
      {
        const $386 = $n.partition($get(c, "story"), ($in("||\n", $get(c, "story")) ? "||\n" : "||"));
        const $387 = $u($386);
        gr = $387[0];
        _ = $387[1];
        en = $387[2];
      }
      head = $fmt("%s\n%s", [self.date_text(), ($ge(self.level(), GLOSS) ? $get(c, "gr") : $fmt("%s  (%s)", [$get(c, "gr"), $get(c, "en")]))]);
      if (!$T(en)) {
        en = gr;
        gr = "";
      }
      self.story_pair = [head, $n.strip(gr), $n.strip(en)];
      self.page($add((head + "\n\n"), self.fill_story((($T(gr) && $ge(self.level(), GLOSS)) ? $n.strip(gr) : $n.strip(en)))));
      return null;
    },
    fill_story: function (text) {
      const self = this;
      return self.fill($n.replace(text, "||", " "));
    },
    page: function (text, kind = "story") {
      const self = this;
      self.end_talk();
      self.overlay = kind;
      self.overlay_text = text;
      self.text_page = 0;
      self.paged_for = kind;
      self.sound.play("quest");
      self.render();
      return null;
    },
    overlay_key: function (k) {
      const self = this;
      let head, gr, en;
      if ((self.overlay === "lesson")) {
        self.lesson_key(k);
        return null;
      }
      if (((self.overlay === "story") && (k === "x" || k === "X") && $T($getattr(self, "story_pair", null)) && $T($get(self.story_pair, 1)))) {
        {
          const $388 = self.story_pair;
          const $389 = $u($388);
          head = $389[0];
          gr = $389[1];
          en = $389[2];
        }
        self.story_flip = !($T($getattr(self, "story_flip", false)));
        self.overlay_text = $add((head + "\n\n"), self.fill_story(($T(self.story_flip) ? en : gr)));
        self.text_page = 0;
        self.render();
        return null;
      }
      $super(Game, "overlay_key").call(self, k);
      return null;
    },
    close_overlay: function () {
      const self = this;
      let was;
      if ((self.overlay === "lesson")) {
        self.lesson_go();
        return null;
      }
      was = self.overlay;
      $super(Game, "close_overlay").call(self);
      if (((was === "story") && !$T(self.overlay))) {
        self.story_flip = false;
        self.show_goal_line();
      }
      return null;
    },
    show_goal_line: function () {
      const self = this;
      let todo;
      todo = self.todo();
      if ($T(todo)) {
        self.say($fmt("%s: %s", [self.ask("todo"), $n.lstrip($get(todo, 0), "- ")]), "quest");
      }
      return null;
    },
    start_step: function (i) {
      const self = this;
      let stp, done;
      stp = $get(self.steps(), i);
      done = () => {
        if ($T($get(stp, "hunt"))) {
          $set(self.st, "hunt", $d(["step", i, "k", 0, "n", 0]));
          self.next_goal();
        } else {
          self.finish_step(i);
        }
        return null;
      };
      self.begin_lesson($get(stp, "script"), ($ge(self.level(), GLOSS) ? $get(stp, "gr") : self.t(self.errand(stp), $get(stp, "gr"))), done);
      return null;
    },
    finish_step: function (i) {
      const self = this;
      let st, a;
      st = self.st;
      if (!$in(i, $get(st, "done"))) {
        $n.append($get(st, "done"), i);
      }
      $set(st, "hunt", null);
      $set(st, "moved", $d([]));
      for (const $390 of self.cache.values()) {
        a = $390;
        self.settle(a);
      }
      { const $391 = st, $392 = "euro"; $set($391, $392, ($get($391, $392) + 2)); }
      self.sound.play("level");
      self.say(self.t("Done! (And 2 euros for an ice cream.)", "Έτοιμο! (Και δύο ευρώ για παγωτό.)"), "good");
      if (($get(st, "phase") === "goodbye")) {
        self.the_end();
        return null;
      }
      if ($T(self.day_done())) {
        self.say(self.t("That's everything for today. When you're ready, go home to bed (the blue bed, behind the kitchen: just walk into it).", "Τέλος για σήμερα. Ώρα για ύπνο: το κρεβάτι σου είναι στο σπίτι."), "quest");
      } else {
        self.show_goal_line();
      }
      self.save();
      self.render();
      return null;
    },
    next_goal: function () {
      const self = this;
      let goal, gr, en, text, style, role, place, a;
      goal = self.goal();
      if ($T(goal.get("put"))) {
        {
          const $393 = $get(goal, "put");
          const $394 = $u($393);
          role = $394[0];
          place = $394[1];
        }
        $set($get(self.st, "moved"), role, place);
        for (const $395 of self.cache.values()) {
          a = $395;
          self.settle(a);
        }
      }
      {
        const $396 = $get(goal, "say");
        const $397 = $u($396);
        gr = $397[0];
        en = $397[1];
      }
      self.last = [null, self.fill(gr), self.fill_en(en)];
      self.say(("➤ " + self.fill(gr)), "quest");
      for (const $398 of self.help_lines(self.fill(gr), self.fill_en(en))) {
        const $399 = $u($398);
        text = $399[0];
        style = $399[1];
        if (((style === "en") || !($n.startswith(gr, "ΓΡΑΜΜΑ")))) {
          self.say(("    " + text), $get($d(["roman", "word", "say", "help", "en", "info"]), style));
        }
      }
      self.voice.speak(self.fill(gr));
      self.save();
      self.render();
      return null;
    },
    goal_met: function () {
      const self = this;
      let h, goal, on, i, stp, what, opts, ok, yes, no;
      h = $get(self.st, "hunt");
      goal = self.goal();
      if ($T(goal.get("back"))) {
        i = $get(h, "step");
        stp = $get(self.steps(), i);
        self.begin_lesson($or($get(stp, "end"), () => [["e", null, "Done."]]), self.t(self.errand(stp), $get(stp, "gr")), (() => self.finish_step(i)));
        return null;
      }
      self.sound.play("gold");
      self.flash($get(self.pos, 0), $get(self.pos, 1), "star");
      on = () => {
        { const $400 = h, $401 = "k"; $set($400, $401, ($get($400, $401) + 1)); }
        $set(h, "n", 0);
        self.next_goal();
        return null;
      };
      if ($T(goal.get("r"))) {
        {
          const $402 = $get(goal, "r");
          const $403 = $u($402);
          what = $403[0];
          opts = $403[1];
          ok = $403[2];
          yes = $403[3];
          no = $403[4];
        }
        self.begin_lesson([["r", what, opts, ok, $get(goal, "role"), yes, no]], self.fill($get($get(goal, "say"), 0)), on);
        return null;
      }
      if ($T(goal.get("re"))) {
        self.utter(goal.get("role"), ...$get(goal, "re"));
      }
      on();
      return null;
    },
    goal_tile: function (t) {
      const self = this;
      let goal;
      goal = self.goal();
      if ((!$T(goal) || !$in("tile", goal) || !($T(self.ready())))) {
        return false;
      }
      if (($in(t, $get(goal, "tile")) || ((t === "windmill_top") && $in("windmill", $get(goal, "tile"))))) {
        if ($T(goal.get("n"))) {
          self.pick_menu(goal);
        } else {
          $K(self.name_thing, self, [t], {quiet: true});
          self.goal_met();
        }
        return true;
      }
      return false;
    },
    pick_menu: function (goal) {
      const self = this;
      let h, n, more, enough;
      h = $get(self.st, "hunt");
      { const $405 = h, $406 = "n"; $set($405, $406, ($get($405, $406) + 1)); }
      self.sound.play("gold");
      n = $get(h, "n");
      self.say($fmt("%s... (%s)", [cap($get(COUNT, $min2(10, n))), ($lt(self.level(), GLOSS) ? n : $get(COUNT, $min2(10, n)))]), "talk");
      self.voice.speak($get(COUNT, $min2(10, n)));
      more = () => {
        if (($get(h, "n") >= 10)) {
          self.say("That's the whole plant!", "info");
          enough();
          return null;
        }
        self.pick_menu(goal);
        return null;
      };
      enough = () => {
        if ($eq($get(h, "n"), $get(goal, "n"))) {
          self.say(random.choice(PRAISE), "good");
          self.goal_met();
          return null;
        }
        self.say($fmt("%s %s", [random.choice(NEARLY), self.fill($get($get(goal, "say"), 0))]), "bad");
        $set(h, "n", 0);
        self.render();
        return null;
      };
      $K(self.open_menu, self, [$fmt1("%s", $get(COUNT, $min2(10, n))), [["Κι άλλο;  (Another?)", more], ["Φτάνει!  (That's enough!)", enough]]], {cancel: enough});
      return null;
    },
    get_area: function (key) {
      const self = this;
      let area;
      key = $b.tuple(key);
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      if (($get(key, 0) === "city")) {
        area = make_city(self.world);
      } else if ((($get(key, 0) === "bld") && $in($get(key, 1), ROOMS))) {
        area = make_interior(self.world, $get(key, 1));
      } else {
        throw $err("ValueError", "bad area");
      }
      $set(self.cache, key, area);
      self.settle(area);
      return area;
    },
    where: function (role) {
      const self = this;
      let st, place, d, where;
      st = $getattr(self, "st", null);
      if (!$T(st)) {
        return null;
      }
      if ($in(role, $get(st, "moved"))) {
        return $get($get(st, "moved"), role);
      }
      if (($get(st, "phase") === "goodbye")) {
        if ((role === "tourist")) {
          return null;
        }
        if ($in(role, VILLAGERS)) {
          return $fmt1("city:q%d", ($mod($n.index(VILLAGERS, role), 14) + 1));
        }
      }
      place = null;
      for (const $408 of $b.sorted($get(PLACES, role).items(), null, null)) {
        const $409 = $u($408);
        d = $409[0];
        where = $409[1];
        if ($le(d, $get(st, "ch"))) {
          place = where;
        }
      }
      return place;
    },
    settle: function (area) {
      const self = this;
      let site, m, role, w, spot, pos, person;
      site = ((area.kind === "city") ? "city" : area.site);
      for (const $410 of $b.list(area.mobs)) {
        m = $410;
        w = self.where(m.role);
        if ((!$T(w) || !$eq($get($n.split(w, ":"), 0), site))) {
          $n.remove(area.mobs, m);
        }
      }
      for (const $411 of ROLES) {
        role = $411;
        w = self.where(role);
        if ((!$T(w) || !$eq($get($n.split(w, ":"), 0), site))) {
          continue;
        }
        spot = $get($n.split(w, ":"), 1);
        pos = ((site === "city") ? $get(CITY_SPOTS, spot) : $get(area.spots, spot));
        m = (($412) => {
          let m;
          for (const $413 of $412) {
            m = $413;
            if (!$eq(m.role, role)) continue;
            return m;
          }
          return null;
        })(area.mobs);
        if (($T(m) && $eq(m.home, pos))) {
          continue;
        }
        if ($T(m)) {
          $n.remove(area.mobs, m);
        }
        if (($T(area.mob_at(...pos)) || ((area === $getattr(self, "area", null)) && $eq($b.list(pos), self.pos)))) {
          pos = $or(self.near_free(area, ...pos), () => pos);
        }
        person = make_person(role, ...pos);
        person.home = ((site === "city") ? $get(CITY_SPOTS, spot) : $get(area.spots, spot));
        $n.append(area.mobs, person);
      }
      return null;
    },
    near_free: function (a, x, y) {
      const self = this;
      let seen, q, cx, cy, dx, dy, n;
      { const $414 = new $S([[x, y]]), $415 = deque([[x, y]]);
        seen = $414;
        q = $415;
      }
      while (($T(q) && ($b.len(seen) < 300))) {
        {
          const $416 = q.popleft();
          const $417 = $u($416);
          cx = $417[0];
          cy = $417[1];
        }
        if ((!$eq([cx, cy], [x, y]) && !($T(a.mob_at(cx, cy))) && ($get($get(a.grid, cy), cx) !== "exit") && !$in([cx, cy], a.items) && !$in([cx, (cy - 1)], a.links) && ((a.kind === "city") || !$eq([cx, cy], a.start)) && !(((a === $getattr(self, "area", null)) && $eq([cx, cy], self.pos))))) {
          return [cx, cy];
        }
        for (const $418 of DIRS) {
          const $419 = $u($418);
          dx = $419[0];
          dy = $419[1];
          n = [$add(cx, dx), $add(cy, dy)];
          if ((!$in(n, seen) && $T(a.inside(...n)) && $in($get($get(a.grid, $get(n, 1)), $get(n, 0)), WALKABLE))) {
            seen.add(n);
            $n.append(q, n);
          }
        }
      }
      return null;
    },
    enter: function (area, pos, sound = "door") {
      const self = this;
      let old;
      old = $getattr(self, "area", null);
      if (((old != null) && (old.kind === "city") && (area !== old))) {
        self.city_pos = $b.list(self.pos);
      }
      self.area = area;
      self.pos = $b.list(pos);
      self.settle(area);
      self.sound.play(sound);
      self.layout();
      self.save();
      return null;
    },
    go_outside: function () {
      const self = this;
      let sid, _, front, dx;
      sid = self.area.site;
      {
        const $420 = $get(SITES, sid);
        const $421 = $u($420);
        _ = $421[0];
        _ = $421[1];
        _ = $421[2];
        _ = $421[3];
        front = $421[4];
        _ = $421[5];
        _ = $421[6];
        dx = $421[7];
        _ = $421[8];
      }
      self.enter(self.get_area(["city"]), [dx, (front + 1)]);
      return null;
    },
    enter_link: function (link, x, y) {
      const self = this;
      let sid, gr, en, first;
      sid = $get(link, 1);
      {
        const $422 = $slice($get(SITES, sid), null, 2);
        const $423 = $u($422);
        gr = $423[0];
        en = $423[1];
      }
      first = ($in(gr, WORDS) ? self.learn_word(gr, 0) : false);
      self.enter(self.get_area(["bld", sid]), self.get_area(["bld", sid]).start);
      if (($lt(self.level(), GLOSS) || $T(first))) {
        self.say($fmt("%s: %s", [gr, en]), "info");
      }
      return null;
    },
    day_no: function () {
      const self = this;
      return $sub(self.now(), $K(START.replace, START, [], {hour: 0, minute: 0})).days;
    },
    now: function () {
      const self = this;
      let m, d;
      if (($T($getattr(self, "st", null)) && ($get(self.st, "phase") !== "course"))) {
        return datetime.datetime(YEAR, 8, 16, 9, 0);
      }
      {
        const $425 = $get(self.chapter(), "date");
        const $426 = $u($425);
        m = $426[0];
        d = $426[1];
      }
      return datetime.datetime(YEAR, m, d, 10, 0);
    },
    date_text: function () {
      const self = this;
      let d, wd, mon;
      d = self.now();
      { const $427 = d.weekday(), $428 = $get(MONTHS, d.month);
        wd = $427;
        mon = $428;
      }
      if ($ge(self.level(), GLOSS)) {
        return $fmt("%s %d %s", [$get(WEEKDAYS_GR, wd), d.day, $get(mon, 1)]);
      }
      return $fmt("%s %d %s", [$get(WEEKDAYS, wd), d.day, $get(mon, 0)]);
    },
    end_turn: function (cost = 1) {
      const self = this;
      let mob;
      self.turn = (self.turn + 1);
      for (const $429 of self.area.mobs) {
        mob = $429;
        if ($T(mob.roam)) {
          self.wander(mob);
        }
      }
      self.render();
      return null;
    },
    wander: function (mob) {
      const self = this;
      let goal, dx, dy, x, y, a;
      goal = self.goal();
      if (($T(goal) && $eq(goal.get("role"), mob.role))) {
        return null;
      }
      if ((random.random() > 0.2)) {
        return null;
      }
      {
        const $430 = random.choice(DIRS);
        const $431 = $u($430);
        dx = $431[0];
        dy = $431[1];
      }
      { const $432 = $add(mob.x, dx), $433 = $add(mob.y, dy);
        x = $432;
        y = $433;
      }
      a = self.area;
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !$in([x, (y - 1)], a.links) && ((a.kind === "city") || !$eq([x, y], a.start)) && (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 4))) {
        { const $434 = x, $435 = y;
          mob.x = $434;
          mob.y = $435;
        }
      }
      return null;
    },
    wait: function () {
      const self = this;
      if ($T(self.ready())) {
        self.end_turn();
      }
      return null;
    },
    sleep: function () {
      const self = this;
      let st;
      st = self.st;
      if (($get(st, "phase") !== "course")) {
        self.say(self.t("You're not sleepy.", "Δεν νυστάζεις."), "info");
        return null;
      }
      if (!($T(self.day_done()))) {
        self.say(self.t("It's not bedtime. There's still something to do (J).", "Δεν είναι ώρα για ύπνο. Έχεις δουλειές! (J)"), "info");
        return null;
      }
      self.open_menu(self.t("Go to bed, and on to the next day?", "Καληνύχτα;"), [[("Ναι, καληνύχτα!" + self.t("  (Yes, good night!)", "")), $attr(self, "next_day")], [self.ask("practise"), $attr(self, "practise")], [("Όχι" + self.t("  (No)", "")), (() => null)]]);
      return null;
    },
    next_day: function () {
      const self = this;
      let st, was, home;
      st = self.st;
      if (($get(st, "ch") >= $b.len(CHAPTERS))) {
        $set(st, "phase", "goodbye");
        { const $436 = [], $437 = null, $438 = $d([]);
          $set(st, "done", $436);
          $set(st, "hunt", $437);
          $set(st, "moved", $438);
        }
        self.settle(self.get_area(["city"]));
        self.enter(self.get_area(["city"]), $get(CITY_SPOTS, "p3"), "quest");
        self.page($fmt("%s\n\n%s", [self.date_text(), self.fill("Ξυπνάς νωρίς. Η βαλίτσα είναι έτοιμη. Στην κουζίνα δεν είναι κανείς.\n\nΌλοι είναι κάτω, στο λιμάνι.")]));
        self.last = [null, "Όλοι είναι κάτω, στο λιμάνι.", "You wake early. The suitcase is ready. There's nobody in the kitchen. Everyone's down at the harbour."];
        self.save();
        return null;
      }
      was = self.level();
      { const $439 = st, $440 = "ch"; $set($439, $440, ($get($439, $440) + 1)); }
      self.begin_day();
      home = self.get_area(["bld", "home"]);
      self.enter(home, [10, 2], "quest");
      self.show_story();
      if ($gt(self.level(), was)) {
        self.say($fmt1("(From today: %s)", $get(LEVEL_TEXT, self.level())), "info");
      }
      self.save();
      return null;
    },
    can_stand: function (x, y) {
      const self = this;
      return $in($get($get(self.area.grid, y), x), WALKABLE);
    },
    move: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, keeper, m;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      { const $441 = $add($get(self.pos, 0), dx), $442 = $add($get(self.pos, 1), dy);
        x = $441;
        y = $442;
      }
      if (!($T(a.inside(x, y)))) {
        return null;
      }
      mob = a.mob_at(x, y);
      if ($T(mob)) {
        self.start_talk(mob);
        return null;
      }
      t = $get($get(a.grid, y), x);
      if ($in([x, y], a.links)) {
        self.enter_link($get(a.links, [x, y]), x, y);
        return null;
      }
      if ($T(self.goal_tile(t))) {
        return null;
      }
      if (((t === "counter") || (t === "case"))) {
        keeper = KEEPER.get(a.site);
        m = (($443) => {
          let m;
          for (const $444 of $443) {
            m = $444;
            if (!$eq(m.role, keeper)) continue;
            return m;
          }
          return null;
        })(a.mobs);
        if (($T(m) && (($b.abs($sub(m.x, x)) + $b.abs($sub(m.y, y))) <= 2))) {
          self.start_talk(m);
          return null;
        }
      }
      if (!($T(self.can_stand(x, y)))) {
        self.touch(t);
        return null;
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.go_outside();
        return null;
      }
      if ($in([x, y], a.items)) {
        $del(a.items, [x, y]);
        self.pebble($get(self.pebbles, [x, y]));
      }
      self.end_turn();
      return null;
    },
    touch: function (t) {
      const self = this;
      let goal, gr;
      if (((t === "bed") && (self.area.site === "home") && ($T(self.day_done()) || $T(self.strength("το κρεβάτι"))))) {
        self.sleep();
        return null;
      }
      if ($in(t, THINGS)) {
        goal = self.goal();
        if (($T(goal) && $in("tile", goal))) {
          gr = $get($get(THINGS, t), 0);
          $K(self.utter, self, [null, $fmt1("Όχι, αυτό είναι %s.", gr), $fmt1("No, this is %s.", $get($get(WORDS, gr), 0))], {quiet: true});
          self.sound.play("bump");
          self.say(("➤ " + self.fill($get($get(goal, "say"), 0))), "quest");
          return null;
        }
        self.name_thing(t);
        return null;
      }
      self.sound.play("bump");
      return null;
    },
    name_thing: $f(function (t, quiet = false) {
      const self = this;
      let gr, about, en, new$, line;
      t = ((t === "windmill_top") ? "windmill" : t);
      if (!$in(t, THINGS)) {
        return null;
      }
      {
        const $446 = $get(THINGS, t);
        const $447 = $u($446);
        gr = $447[0];
        about = $447[1];
      }
      en = $get($get(WORDS, gr), 0);
      new$ = !$in(gr, $get(self.st, "words"));
      self.learn_word(gr, ($T(new$) ? 1 : 0));
      self.last = [null, gr, en];
      line = (($T(new$) || $le(self.level(), SOUND)) ? $fmt("%s  [%s]  %s", [gr, sayit(gr), en]) : ($le(self.level(), MEANING) ? $fmt("%s: %s", [gr, en]) : gr));
      self.say(line, "word");
      if ($T(quiet)) {
        return null;
      }
      if ($lt(self.level(), GLOSS)) {
        self.say(("    " + about), "info");
      }
      if ($T(new$)) {
        self.sound.play("gold");
      }
      self.voice.speak(gr);
      self.render();
      return null;
    }, ["t", "quiet"]),
    pebble: function (i) {
      const self = this;
      let st, n, script;
      st = self.st;
      $n.append($get(st, "letters"), i);
      self.sound.play("gold");
      n = $b.len($get(st, "letters"));
      script = [["L1", $get($get(ALPHABET, i), 0)]];
      if ((n === $b.len(ALPHABET))) {
        $n.append(script, ["s", null, "Είκοσι τέσσερα βότσαλα! Όλο το αλφάβητο!", "Twenty-four pebbles! The whole alphabet!"]);
        $n.append(script, ["e", null, "That evening you lay them out on the doorstep, in order, with Pappous. He looks at them for a long while. 'Your mother found twenty-three,' he says."]);
      }
      self.begin_lesson(script, $fmt("%s %d/24", [self.ask("pebbles"), n]), $attr(self, "save"));
      return null;
    },
    search: function () {
      const self = this;
      let near;
      if (!($T(self.ready()))) {
        return null;
      }
      near = (($448) => {
        const $r = [];
        let m;
        for (const $449 of $448) {
          m = $449;
          if (!((($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 4))) continue;
          $r.push(cap(self.speaker(m.role)));
        }
        return $r;
      })(self.area.mobs);
      self.say(($add(self.t("Near you: ", "Κοντά σου: "), $or($n.join(", ", near), () => self.t("nobody", "κανείς"))) + "."), "info");
      return null;
    },
    talk_near: function () {
      const self = this;
      let near;
      if (!($T(self.ready()))) {
        return null;
      }
      near = (($450) => {
        const $r = [];
        let m;
        for (const $451 of $450) {
          m = $451;
          if (!((($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 1))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      if ($T(near)) {
        self.start_talk($get(near, 0));
      } else {
        self.say(self.t("There's nobody beside you.", "Δεν είναι κανείς εδώ."), "info");
      }
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      let role, goal, i, ch;
      role = mob.role;
      goal = self.goal();
      if (($T(goal) && $eq(goal.get("role"), role))) {
        self.goal_met();
        return null;
      }
      i = self.role_step(role);
      if ((i != null)) {
        self.start_step(i);
        return null;
      }
      if (($T(goal) && $in("role", goal) && !($T(goal.get("back"))) && !$in(role, ANIMALS))) {
        self.utter(role, ($n.startswith($get($get(goal, "say"), 0), ["ΓΡΑΜΜΑ", "Ένα ψάρι"]) ? random.choice(["Δεν είναι για μένα.", "Όχι εγώ!"]) : "Γεια σου, {Me}!"), (!($n.startswith($get($get(goal, "say"), 0), ["ΓΡΑΜΜΑ", "Ένα ψάρι"])) ? "" : "That's not for me."));
      } else {
        ch = $get(self.st, "ch");
        self.utter(role, ...$get($get(CHAT, role), ((ch < 4) ? 0 : ((ch < 8) ? 1 : 2))));
      }
      self.talk = $d(["role", role]);
      self.talk_menu();
      return null;
    },
    talk_menu: function () {
      const self = this;
      let role, items, gr, job, job_en, title;
      if (!$T(self.talk)) {
        return null;
      }
      role = $get(self.talk, "role");
      items = [];
      if (!$in(role, ANIMALS)) {
        $n.append(items, [self.ask("howare"), (() => self.how_are(role))]);
      }
      if (($in(role, SHOP) && (($get(self.st, "ch") > 4) || (($get(self.st, "ch") === 4) && $in(2, $get(self.st, "done")))))) {
        $n.append(items, [self.ask("buy"), (() => self.buy_menu(role))]);
      }
      if ($T($get(self.st, "bag"))) {
        $n.append(items, [self.ask("give"), (() => self.give_menu(role))]);
      }
      if (((role === "sofia") && ($b.len($get(self.st, "words")) >= 4))) {
        $n.append(items, [self.ask("practise"), $attr(self, "practise")]);
      }
      $n.append(items, [self.ask("bye"), $attr(self, "end_talk")]);
      { const $452 = $get($get(ROLES, role), 0), $453 = $get($get(ROLES, role), 2);
        gr = $452;
        const $454 = $u($453);
        job = $454[0];
        job_en = $454[1];
      }
      title = ($eq(job, $n.lower(gr)) ? cap(gr) : $fmt("%s, %s", [cap(gr), job]));
      if ($lt(self.level(), GLOSS)) {
        title = $iadd(title, $fmt1("  (%s)", job_en));
      }
      $K(self.open_menu, self, [title, items], {cancel: $attr(self, "end_talk")});
      return null;
    },
    how_are: function (role) {
      const self = this;
      self.utter(role, ...$get(HOW_REPLY, $modn((self.turn + $b.len(role)), $b.len(HOW_REPLY))));
      self.talk_menu();
      return null;
    },
    buy_menu: function (role) {
      const self = this;
      let items, kind, gr, en, price, label;
      items = [];
      for (const $456 of $get(SHOP, role)) {
        const $457 = $u($456);
        kind = $457[0];
        gr = $457[1];
        en = $457[2];
        price = $457[3];
        label = $fmt("%s  €%d", [gr, price]);
        if ($lt(self.level(), GLOSS)) {
          label = $iadd(label, $fmt1("  (%s)", en));
        }
        $n.append(items, [label, (($k, $g, $e, $n) => ((k = $k, g = $g, e = $e, n = $n) => self.buy(role, k, g, e, n)))(kind, gr, en, price)]);
      }
      $n.append(items, [self.ask("nothing"), $attr(self, "talk_menu")]);
      $K(self.open_menu, self, [$fmt1("Τι θέλεις;   (€%d)", $get(self.st, "euro")), items], {cancel: $attr(self, "talk_menu")});
      return null;
    },
    buy: function (role, kind, gr, en, price) {
      const self = this;
      let opts, paid;
      if ($lt($get(self.st, "euro"), price)) {
        self.utter(null, "Δεν έχω λεφτά!", "I haven't got any money!");
        self.talk_menu();
        return null;
      }
      self.end_talk();
      opts = $b.sorted($bits("|", new $S([price]), new $S(random.sample((() => {
        const $r = [];
        let n;
        for (let $460 = 1, $460e = 8; $460 < $460e; $460 += 1) {
          n = $460;
          if (!((n !== price))) continue;
          $r.push(n);
        }
        return $r;
      })(), 3))), null, null);
      paid = () => {
        { const $461 = self.st, $462 = "euro"; $set($461, $462, $sub($get($461, $462), price)); }
        $n.append($get(self.st, "bag"), kind);
        self.say(self.t($fmt1("In your bag: %s.", en), $fmt1("Στην τσάντα: %s.", gr)), "good");
        self.save();
        self.render();
        return null;
      };
      self.begin_lesson([["b", $fmt1("Θέλω %s παρακαλώ", gr), $fmt1("I'd like %s, please", en)], ["s", role, $fmt1("Ορίστε! Κάνει %s ευρώ.", $get(COUNT, price)), $fmt("Here you are! That's %d euro%s.", [price, ((price > 1) ? "s" : "")])], ["p", $fmt1("«%s ευρώ»", cap($get(COUNT, price))), (($463) => {
        const $r = [];
        let n;
        for (const $464 of $463) {
          n = $464;
          $r.push($fmt1("€%d", n));
        }
        return $r;
      })(opts), $n.index(opts, price), $fmt("%s: %d.", [$get(COUNT, price), price])]], ($T(self.area.site) ? cap($get($get(SITES, self.area.site), 0)) : ""), paid);
      return null;
    },
    give_menu: function (role) {
      const self = this;
      let items, kind, gr, en;
      items = [];
      for (const $465 of $b.sorted(new $S($get(self.st, "bag")), null, null)) {
        kind = $465;
        {
          const $466 = $get(TREAT, kind);
          const $467 = $u($466);
          gr = $467[0];
          en = $467[1];
        }
        $n.append(items, [$add(gr, ($lt(self.level(), GLOSS) ? $fmt1("  (%s)", en) : "")), (($k) => ((k = $k) => self.give(role, k)))(kind)]);
      }
      $n.append(items, [self.ask("nothing"), $attr(self, "talk_menu")]);
      $K(self.open_menu, self, [self.ask("give"), items], {cancel: $attr(self, "talk_menu")});
      return null;
    },
    give: function (role, kind) {
      const self = this;
      let st, fav, m;
      st = self.st;
      $n.remove($get(st, "bag"), kind);
      $set($get(st, "given"), role, ($get(st, "given").get(role, 0) + 1));
      fav = $eq($get(FAVOURITE, role), kind);
      if (($T(fav) && !$in(role, $get(st, "fans")))) {
        $n.append($get(st, "fans"), role);
      }
      if ($in(role, ANIMALS)) {
        self.utter(role, ...$get($get(CHAT, role), 0));
      } else if ($T(fav)) {
        self.utter(role, "Για μένα; Μου αρέσει πολύ! Ευχαριστώ, {Me}!", "For me? I like it very much! Thank you, {Me}!");
      } else {
        self.utter(role, "Ευχαριστώ, {Me}! Είσαι πολύ {καλός|καλή}.", "Thank you, {Me}! You're very kind.");
      }
      self.say(("♥ " + cap(self.speaker(role))), "heart");
      for (const $469 of self.area.mobs) {
        m = $469;
        if ($eq(m.role, role)) {
          self.flash(m.x, m.y, "heart");
        }
      }
      self.talk_menu();
      return null;
    },
    use_menu: function () {
      const self = this;
      let bag, eat, items, kind, gr, en, verb, verb_en, n;
      if (!($T(self.ready()))) {
        return null;
      }
      bag = $get(self.st, "bag");
      if (!$T(bag)) {
        self.say(self.t($fmt1("Your bag's empty. You've got €%d.", $get(self.st, "euro")), $fmt1("Η τσάντα σου είναι άδεια. Έχεις €%d.", $get(self.st, "euro"))), "info");
        return null;
      }
      eat = (kind) => {
        let drink;
        $n.remove(bag, kind);
        drink = (kind === "milk" || kind === "coffee" || kind === "lemonade");
        self.utter(null, "Νόστιμο!", "Delicious!");
        if ((kind === "coffee")) {
          self.say("(It isn't. It's mostly mud. You say it is.)", "info");
        }
        self.sound.play(($T(drink) ? "potion" : "gold"));
        self.render();
        return null;
      };
      items = [];
      for (const $470 of $b.sorted(new $S(bag), null, null)) {
        kind = $470;
        {
          const $471 = $get(TREAT, kind);
          const $472 = $u($471);
          gr = $472[0];
          en = $472[1];
        }
        {
          const $473 = ((kind === "milk" || kind === "coffee" || kind === "lemonade") ? ["Πίνω", "drink"] : ["Τρώω", "eat"]);
          const $474 = $u($473);
          verb = $474[0];
          verb_en = $474[1];
        }
        n = $n.count(bag, kind);
        $n.append(items, [$fmt("%s %s%s%s", [verb, gr, ((n > 1) ? $fmt1(" (x%d)", n) : ""), ($lt(self.level(), GLOSS) ? $fmt("  (%s %s)", [verb_en, en]) : "")]), (($k) => ((k = $k) => eat(k)))(kind)]);
      }
      $n.append(items, [self.ask("nothing"), (() => null)]);
      self.open_menu(self.t("Your bag", "Η τσάντα σου"), items);
      return null;
    },
    begin_lesson: function (script, title, done) {
      const self = this;
      let screens, s;
      self.end_talk();
      self.walking = null;
      screens = [];
      for (const $475 of script) {
        s = $475;
        screens = $iadd(screens, self.compile(s));
      }
      self.ls = $d(["q", screens, "i", -1, "title", self.fill(title), "done", done, "right", 0, "wrong", 0, "reveal", false]);
      self.overlay = "lesson";
      self.lesson_next();
      return null;
    },
    compile: function (s) {
      const self = this;
      let kind, fill, words, what, opts, ok, why, who, yes, no, q, gr, en, out;
      { const $476 = $get(s, 0), $477 = $attr(self, "fill");
        kind = $476;
        fill = $477;
      }
      if ((kind === "s")) {
        return [$d(["k", "say", "who", $get(s, 1), "gr", fill($get(s, 2)), "en", self.fill_en($get(s, 3))])];
      }
      if ((kind === "e")) {
        return [$d(["k", "eng", "who", $get(s, 1), "text", self.fill_en($get(s, 2))])];
      }
      if ((kind === "n")) {
        return [$d(["k", "note", "title", fill($get(s, 1)), "text", fill($get(s, 2))])];
      }
      if ((kind === "w")) {
        words = (($478) => {
          const $r = [];
          let g, e, p;
          for (const $479 of $478) {
            const $480 = $u($479);
            g = $480[0];
            e = $480[1];
            p = $480[2];
            $r.push([fill(g), self.fill_en(e), p]);
          }
          return $r;
        })($get(s, 1));
        return self.word_screens(words);
      }
      if ((kind === "L")) {
        return self.letter_screens($get(s, 1));
      }
      if ((kind === "L1")) {
        return [$d(["k", "letter", "ch", $get(s, 1)])];
      }
      if ((kind === "read")) {
        return self.read_screens($get(s, 1));
      }
      if ((kind === "p" || kind === "pic")) {
        {
          const $481 = $slice(s, -4);
          const $482 = $u($481);
          what = $482[0];
          opts = $482[1];
          ok = $482[2];
          why = $482[3];
        }
        return [$K(self.quiz, self, [((kind === "p") ? self.ask("gap") : fill(what)), (($484) => {
          const $r = [];
          let o;
          for (const $485 of $484) {
            o = $485;
            $r.push(fill(o));
          }
          return $r;
        })(opts), ok], {big: ((kind === "p") ? fill(what) : null), why: fill(why), pic: ((kind === "pic") ? $get(s, 1) : null), keep: ($in($get(opts, 0), "←€") || $n.startswith($get(opts, 0), "€"))})];
      }
      if ((kind === "b")) {
        return [self.build_screen(fill($get(s, 1)), self.fill_en($get(s, 2)))];
      }
      if ((kind === "r")) {
        {
          const $486 = $slice(s, 1);
          const $487 = $u($486);
          what = $487[0];
          opts = $487[1];
          ok = $487[2];
          who = $487[3];
          yes = $487[4];
          no = $487[5];
        }
        q = $K(self.quiz, self, [self.ask("reply"), (($489) => {
          const $r = [];
          let o;
          for (const $490 of $489) {
            o = $490;
            $r.push(fill($get(o, 0)));
          }
          return $r;
        })(opts), ok], {big: $or(fill(what), () => null)});
        q.update($d(["who", who, "en", (($491) => {
          const $r = [];
          let o;
          for (const $492 of $491) {
            o = $492;
            $r.push(self.fill_en($get(o, 1)));
          }
          return $r;
        })(opts), "reply", true, "yes", [fill($get(yes, 0)), self.fill_en($get(yes, 1))], "no", [fill($get(no, 0)), self.fill_en($get(no, 1))], "small", true]));
        return [q];
      }
      if ((kind === "t")) {
        { const $493 = fill($get(s, 1)), $494 = self.fill_en($get(s, 2));
          gr = $493;
          en = $494;
        }
        out = [$d(["k", "text", "gr", gr, "en", en])];
        for (const $495 of $get(s, 3)) {
          const $496 = $u($495);
          what = $496[0];
          opts = $496[1];
          ok = $496[2];
          q = self.quiz(fill(what), (($497) => {
            const $r = [];
            let o;
            for (const $498 of $497) {
              o = $498;
              $r.push(fill(o));
            }
            return $r;
          })(opts), ok);
          q.update($d(["passage", gr, "passage_en", en]));
          $n.append(out, q);
        }
        return out;
      }
      throw $err("ValueError", kind);
    },
    quiz: $f(function (ask, opts, ok, big = null, why = "", pic = null, word = null, keep = false) {
      const self = this;
      let order;
      order = $b.list($b.range($b.len(opts)));
      if (!$T(keep)) {
        random.shuffle(order);
      }
      return $d(["k", "quiz", "ask", ask, "big", big, "pic", pic, "why", why, "opts", (($499) => {
        const $r = [];
        let i;
        for (const $500 of $499) {
          i = $500;
          $r.push($get(opts, i));
        }
        return $r;
      })(order), "ok", $n.index(order, ok), "order", order, "word", word, "tries", 0]);
    }, ["ask", "opts", "ok", "big", "why", "pic", "word", "keep"]),
    build_screen: function (gr, en) {
      const self = this;
      let words, order, _;
      words = (($501) => {
        const $r = [];
        let w;
        for (const $502 of $501) {
          w = $502;
          if (!$T(w)) continue;
          $r.push(w);
        }
        return $r;
      })($n.split(gr));
      order = $b.list($b.range($b.len(words)));
      for (let $503 = 0, $503e = 9; $503 < $503e; $503 += 1) {
        _ = $503;
        random.shuffle(order);
        if ((!$eq((($504) => {
          const $r = [];
          let i;
          for (const $505 of $504) {
            i = $505;
            $r.push($get(words, i));
          }
          return $r;
        })(order), words) || ($b.len(words) < 2))) {
          break;
        }
      }
      return $d(["k", "build", "ask", self.ask("build"), "en", en, "words", words, "order", order, "gr", gr, "sep", " ", "tries", 0, "word", null]);
    },
    spell_screen: function (gr, en, pic) {
      const self = this;
      let art, word, m, order;
      art = "";
      word = gr;
      m = re.match("(ο|η|το) (.+)", gr);
      if ($T(m)) {
        { const $506 = (m.group(1) + " "), $507 = m.group(2);
          art = $506;
          word = $507;
        }
      }
      order = $b.list($b.range($b.len(word)));
      random.shuffle(order);
      return $d(["k", "build", "ask", self.ask("spell"), "en", en, "words", $b.list(word), "order", order, "gr", word, "sep", "", "lead", art, "tries", 0, "word", gr, "pic", pic]);
    },
    word_class: $static((gr) => {
      if ($T(re.match("(ο|η|το) ", gr))) {
        return "noun";
      }
      if ($n.endswith(gr, ";")) {
        return "question";
      }
      return ($in($slice(gr, -1), "ωώ") ? "verb" : "other");
    }),
    meaning: function (gr) {
      const self = this;
      let k, v;
      if ($in(gr, WORDS)) {
        return $get(WORDS, gr);
      }
      for (const $508 of WORDS.items()) {
        const $509 = $u($508);
        k = $509[0];
        v = $509[1];
        if (($in("{", k) && $eq(self.fill(k), gr))) {
          return [self.fill_en($get(v, 0)), $get(v, 1)];
        }
      }
      return null;
    },
    others: function (gr, en, pic, pool, n = 3) {
      const self = this;
      let mine, kind, more, g, out, seen, w, m;
      mine = (($510) => {
        const $r = [];
        let w;
        for (const $511 of $510) {
          w = $511;
          if (!((!$eq($get(w, 0), gr) && !$eq($get(w, 1), en)))) continue;
          $r.push(w);
        }
        return $r;
      })(pool);
      random.shuffle(mine);
      kind = self.word_class(gr);
      $n.sort(mine, ((w) => !$eq(self.word_class($get(w, 0)), kind)), null);
      more = [];
      for (const $512 of $get(self.st, "words")) {
        g = $512;
        m = self.meaning(g);
        if (($T(m) && $T($get(m, 0)) && !$eq(g, gr) && !$eq($get(m, 0), en) && (($513) => {
          let w;
          for (const $514 of $513) {
            w = $514;
            if (!(!$eq(g, $get(w, 0)))) return false;
          }
          return true;
        })(mine))) {
          $n.append(more, [g, $get(m, 0), $get(m, 1)]);
        }
      }
      random.shuffle(more);
      $n.sort(more, ((w) => !$eq(self.word_class($get(w, 0)), kind)), null);
      if (($b.len(more) < n)) {
        more = $iadd(more, (($515) => {
          const $r = [];
          let w, e, p;
          for (const $516 of $515) {
            const $517 = $u($516);
            w = $517[0];
            e = $517[1];
            p = $517[2];
            if (!((!$eq(w, gr) && !$eq(e, en)))) continue;
            $r.push([w, e, p]);
          }
          return $r;
        })([["Καλημέρα", "Good morning", "sun"], ["Ευχαριστώ", "Thank you", null], ["Καλά", "Well, fine", null], ["το παιδί", "the child", null]]));
      }
      { const $518 = [], $519 = new $S([en]);
        out = $518;
        seen = $519;
      }
      for (const $520 of (($b.len(mine) >= n) ? $add(mine, more) : $add(mine, more))) {
        w = $520;
        if ((!$in($get(w, 1), seen) && !$in($get(w, 0), (($521) => {
          const $r = [];
          let o;
          for (const $522 of $521) {
            o = $522;
            $r.push($get(o, 0));
          }
          return $r;
        })(out)))) {
          $n.append(out, w);
          seen.add($get(w, 1));
        }
        if (($b.len(out) === n)) {
          break;
        }
      }
      return out;
    },
    word_quiz: function (word, pool, how) {
      const self = this;
      let gr, en, pic, wrong, why, q;
      {
        const $523 = word;
        const $524 = $u($523);
        gr = $524[0];
        en = $524[1];
        pic = $524[2];
      }
      wrong = self.others(gr, en, pic, pool);
      why = $fmt("%s: %s", [gr, en]);
      if ((how === "pic")) {
        wrong = (($525) => {
          const $r = [];
          let w;
          for (const $526 of $525) {
            w = $526;
            if (!(!$eq($get(w, 2), pic))) continue;
            $r.push(w);
          }
          return $r;
        })(wrong);
        q = $K(self.quiz, self, [self.ask("pic"), $add([gr], (($528) => {
          const $r = [];
          let w;
          for (const $529 of $528) {
            w = $529;
            $r.push($get(w, 0));
          }
          return $r;
        })(wrong)), 0], {pic: pic, why: why, word: gr});
      } else if ((how === "listen")) {
        q = $K(self.quiz, self, [self.ask("listen"), $add([gr], (($531) => {
          const $r = [];
          let w;
          for (const $532 of $531) {
            w = $532;
            $r.push($get(w, 0));
          }
          return $r;
        })(wrong)), 0], {big: "♪", why: why, word: gr});
        $set(q, "listen", gr);
      } else if ((how === "greek")) {
        q = $K(self.quiz, self, [self.ask("greek"), $add([gr], (($534) => {
          const $r = [];
          let w;
          for (const $535 of $534) {
            w = $535;
            $r.push($get(w, 0));
          }
          return $r;
        })(wrong)), 0], {big: $fmt1("“%s”", en), why: why, word: gr});
      } else if ((how === "spell")) {
        return self.spell_screen(gr, en, pic);
      } else {
        q = $K(self.quiz, self, [self.ask("means"), $add([en], (($537) => {
          const $r = [];
          let w;
          for (const $538 of $537) {
            w = $538;
            $r.push($get(w, 1));
          }
          return $r;
        })(wrong)), 0], {big: gr, why: why, word: gr});
        $set(q, "speak", gr);
      }
      return q;
    },
    can_picture: $static((gr, pic) => {
      return ($T(pic) && (($get(pic, 0) === "#") || ($n.startswith(pic, ["clock:", "count:"]) || $and(re.match("(ο|η|το) ", gr), () => !(pic === "you" || pic === "nikos" || pic === "katerina" || pic === "note")))));
    }),
    ways: function (gr, pic) {
      const self = this;
      let out, bare;
      out = ["means", "greek"];
      if ($T(self.can_picture(gr, pic))) {
        $n.append(out, "pic");
      }
      bare = re.sub("^(ο|η|το) ", "", gr);
      if (((($539) => (3 <= $539) && ($539 <= 8))($b.len(bare)) && (($540) => {
        let c;
        for (const $541 of $540) {
          c = $541;
          if (!($T(is_greek(c)))) return false;
        }
        return true;
      })(bare) && ($get(self.st, "ch") > 1))) {
        $n.append(out, "spell");
      }
      if ($T(self.voice.ready())) {
        $n.append(out, "listen");
      }
      return out;
    },
    word_screens: function (words) {
      const self = this;
      let gr, en, pic, cards, first, hard, w, ways, cut, a;
      for (const $542 of words) {
        const $543 = $u($542);
        gr = $543[0];
        en = $543[1];
        pic = $543[2];
        self.learn_word(gr, 0);
      }
      cards = (($544) => {
        const $r = [];
        let g, e, p;
        for (const $545 of $544) {
          const $546 = $u($545);
          g = $546[0];
          e = $546[1];
          p = $546[2];
          $r.push($d(["k", "card", "gr", g, "en", e, "pic", p]));
        }
        return $r;
      })(words);
      first = (($547) => {
        const $r = [];
        let w;
        for (const $548 of $547) {
          w = $548;
          $r.push(self.word_quiz(w, words, (($T(self.can_picture($get(w, 0), $get(w, 2))) && (random.random() < 0.6)) ? "pic" : "means")));
        }
        return $r;
      })(words);
      random.shuffle(first);
      hard = [];
      for (const $549 of words) {
        w = $549;
        ways = (($550) => {
          const $r = [];
          let x;
          for (const $551 of $550) {
            x = $551;
            if (!((x !== "means"))) continue;
            $r.push(x);
          }
          return $r;
        })(self.ways($get(w, 0), $get(w, 2)));
        $n.append(hard, self.word_quiz(w, words, random.choice(ways)));
      }
      random.shuffle(hard);
      if (($b.len(cards) > 4)) {
        cut = Math.floor($b.len(cards) / 2);
        a = (($552) => {
          const $r = new $S();
          let w;
          for (const $553 of $552) {
            w = $553;
            $r.add($get(w, 0));
          }
          return $r;
        })($slice(words, null, cut));
        return $add($add($add($add($slice(cards, null, cut), (($554) => {
          const $r = [];
          let q;
          for (const $555 of $554) {
            q = $555;
            if (!($in($get(q, "word"), a))) continue;
            $r.push(q);
          }
          return $r;
        })(first)), $slice(cards, cut)), (($556) => {
          const $r = [];
          let q;
          for (const $557 of $556) {
            q = $557;
            if (!(!$in($get(q, "word"), a))) continue;
            $r.push(q);
          }
          return $r;
        })(first)), $slice(hard, null, Math.max(4, ($b.len(hard) - 1))));
      }
      return $add($add(cards, first), hard);
    },
    letter_screens: function (letters) {
      const self = this;
      let out, quizzes, ch, n, group, a, wrong, b, q;
      { const $558 = [], $559 = [];
        out = $558;
        quizzes = $559;
      }
      for (const $560 of letters) {
        ch = $560;
        if (!$in(ch, $get(self.st, "knows"))) {
          $n.append($get(self.st, "knows"), ch);
        }
      }
      for (let $561 = 0, $561e = $b.len(letters); $561 < $561e; $561 += 3) {
        n = $561;
        group = $slice(letters, n, (n + 3));
        out = $iadd(out, (($562) => {
          const $r = [];
          let ch;
          for (const $563 of $562) {
            ch = $563;
            $r.push($d(["k", "letter", "ch", ch]));
          }
          return $r;
        })(group));
        for (const $564 of group) {
          ch = $564;
          a = $get(LETTER, ch);
          wrong = [];
          for (const $565 of random.sample(ALPHABET, $b.len(ALPHABET))) {
            b = $565;
            if ((!$eq($slice($get($n.split($get(b, 3), ":"), 0), null, 4), $slice($get($n.split($get(a, 3), ":"), 0), null, 4)) && (($566) => {
              let w;
              for (const $567 of $566) {
                w = $567;
                if (!(!$eq($get(b, 3), w))) return false;
              }
              return true;
            })(wrong) && !$in("again", $get(b, 3)) && !$in("the same", $get(b, 3)) && !($T(self.same_sound($get(a, 0), $get(b, 0)))))) {
              $n.append(wrong, $get(b, 3));
            }
            if (($b.len(wrong) === 3)) {
              break;
            }
          }
          q = $K(self.quiz, self, [self.ask("letter"), $add([$get(a, 3)], wrong), 0], {big: $fmt1("%s  %s", $slice(a, null, 2)), why: $fmt("%s %s: %s", [$get(a, 0), $get(a, 1), $get(a, 3)])});
          $set(q, "mute", true);
          $n.append(quizzes, q);
        }
        random.shuffle(quizzes);
        out = $iadd(out, quizzes);
        quizzes = [];
      }
      return out;
    },
    same_sound: $static((a, b) => {
      return (($569) => {
        let s;
        for (const $570 of $569) {
          s = $570;
          if (($in(a, s) && $in(b, s))) return true;
        }
        return false;
      })(["ΗΙΥ", "ΟΩ"]);
    }),
    read_screens: function (rows) {
      const self = this;
      let out, says, caps, low, en, say, wrong, q;
      out = [];
      says = (($571) => {
        const $r = [];
        let _, low;
        for (const $572 of $571) {
          const $573 = $u($572);
          _ = $573[0];
          low = $573[1];
          _ = $573[2];
          $r.push(sayit(low));
        }
        return $r;
      })(rows);
      for (const $574 of $b.zip(rows, says)) {
        const $575 = $u($574);
        const $576 = $u($575[0]);
        caps = $576[0];
        low = $576[1];
        en = $576[2];
        say = $575[1];
        wrong = (($577) => {
          const $r = [];
          let s;
          for (const $578 of $577) {
            s = $578;
            if (!(!$eq(s, say))) continue;
            $r.push(s);
          }
          return $r;
        })(says);
        random.shuffle(wrong);
        q = $K(self.quiz, self, [self.ask("read"), $add([say], $slice(wrong, null, 3)), 0], {big: caps, why: $fmt("%s (%s): %s", [low, say, en])});
        $set(q, "after_say", low);
        $set(q, "mute", true);
        $n.append(out, q);
      }
      return out;
    },
    practise: function () {
      const self = this;
      let known, words, _, g, screens, en, pic;
      if ((!($T($getattr(self, "st", null))) || $T(self.busy) || $T(self.overlay) || ($T(self.menu) && !$T(self.talk)))) {
        return null;
      }
      self.end_talk();
      known = (($580) => {
        const $r = [];
        let g, n;
        for (const $581 of $580) {
          const $582 = $u($581);
          g = $582[0];
          n = $582[1];
          if (!(($T(self.meaning(g)) && $T($get(self.meaning(g), 0))))) continue;
          $r.push([n, random.random(), g]);
        }
        return $r;
      })($get(self.st, "words").items());
      if (($b.len(known) < 4)) {
        self.say("You need a few words first. Find the yellow !", "info");
        return null;
      }
      $n.sort(known, null, null);
      words = [];
      for (const $583 of $slice(known, null, 10)) {
        const $584 = $u($583);
        _ = $584[0];
        _ = $584[1];
        g = $584[2];
        {
          const $585 = self.meaning(g);
          const $586 = $u($585);
          en = $586[0];
          pic = $586[1];
        }
        $n.append(words, [g, en, pic]);
      }
      screens = (($587) => {
        const $r = [];
        let w;
        for (const $588 of $587) {
          w = $588;
          $r.push(self.word_quiz(w, words, random.choice(self.ways($get(w, 0), $get(w, 2)))));
        }
        return $r;
      })(words);
      random.shuffle(screens);
      self.begin_lesson([], self.ask("practise"), $attr(self, "save"));
      self.ls.update($d(["q", screens, "i", -1]));
      self.overlay = "lesson";
      self.lesson_next();
      return null;
    },
    lesson_next: function () {
      const self = this;
      let ls, sc, k, who;
      ls = self.ls;
      { const $589 = ls, $590 = "i"; $set($589, $590, ($get($589, $590) + 1)); }
      $set(ls, "reveal", false);
      if (($get(ls, "i") >= $b.len($get(ls, "q")))) {
        if ((!($T($get(ls, "q"))) && ($get(ls, "i") === 0))) {
          return null;
        }
        self.ls = null;
        self.overlay = null;
        self.voice.stop();
        if (($T($get(ls, "right")) && !($T($get(ls, "wrong"))) && ($get(ls, "right") >= 5))) {
          { const $591 = self.st, $592 = "perfect"; $set($591, $592, ($get($591, $592) + 1)); }
          self.say(self.t("Not one mistake! Άριστα!", "Χωρίς κανένα λάθος! Άριστα!"), "good");
        }
        self.render();
        $get(ls, "done")();
        return null;
      }
      sc = $get($get(ls, "q"), $get(ls, "i"));
      $set(sc, "sel", 0);
      $set(sc, "state", "ask");
      $set(sc, "out", []);
      $set(sc, "built", []);
      k = $get(sc, "k");
      if ((k === "say")) {
        self.last = [$get(sc, "who"), $get(sc, "gr"), $get(sc, "en")];
        who = self.speaker($get(sc, "who"));
        self.say($fmt("%s%s", [($T(who) ? (cap(who) + ": ") : ""), $get(sc, "gr")]), "talk");
        self.voice.speak($get(sc, "gr"));
      } else if ((k === "card")) {
        self.last = [null, $get(sc, "gr"), $get(sc, "en")];
        self.sound.play("gold");
        self.voice.speak($get(sc, "gr"));
      } else if ((k === "letter")) {
        self.voice.speak($get($get(LETTER, $get(sc, "ch")), 4));
      } else if ((k === "note")) {
        if (!$in($get(sc, "title"), (($593) => {
          const $r = [];
          let n;
          for (const $594 of $593) {
            n = $594;
            $r.push($get(n, 0));
          }
          return $r;
        })($get(self.st, "notes")))) {
          $n.append($get(self.st, "notes"), [$get(sc, "title"), $get(sc, "text")]);
        }
      } else if ((k === "text")) {
        self.last = [null, $get(sc, "gr"), $get(sc, "en")];
        self.voice.speak($get(sc, "gr"));
      } else if (((k === "quiz") && ($T(sc.get("listen")) || $T(sc.get("speak"))))) {
        self.voice.speak($or(sc.get("listen"), () => $get(sc, "speak")));
      }
      self.render();
      return null;
    },
    lesson_reveal: function () {
      const self = this;
      let ls;
      ls = self.ls;
      if (!($T($get(ls, "reveal")))) {
        { const $595 = self.st, $596 = "asked"; $set($595, $596, ($get($595, $596) + 1)); }
      }
      $set(ls, "reveal", !($T($get(ls, "reveal"))));
      self.render();
      return null;
    },
    lesson_again: function () {
      const self = this;
      let sc;
      sc = $get($get(self.ls, "q"), $get(self.ls, "i"));
      if (($get(sc, "k") === "letter")) {
        self.voice.speak($get($get(LETTER, $get(sc, "ch")), 4));
      } else if ((($get(sc, "k") === "quiz") && ($get(sc, "state") === "ask"))) {
        self.voice.speak($or(sc.get("listen"), () => $or(sc.get("speak"), () => $or($get(sc, "big"), () => ""))));
      } else if ($T(sc.get("gr"))) {
        if ((($get(sc, "k") !== "build") || ($get(sc, "state") !== "ask"))) {
          self.voice.speak($get(sc, "gr"));
        }
      } else if ($T(self.last)) {
        self.voice.speak($get(self.last, 1));
      }
      if (!$T(self.voice.cmd)) {
        self.toggle_voice();
      }
      return null;
    },
    lesson_go: function () {
      const self = this;
      let sc, left;
      if (!$T(self.ls)) {
        self.overlay = null;
        self.render();
        return null;
      }
      sc = $get($get(self.ls, "q"), $get(self.ls, "i"));
      if ((($get(sc, "k") === "quiz") && ($get(sc, "state") === "ask"))) {
        self.lesson_answer($get(sc, "sel"));
      } else if ((($get(sc, "k") === "build") && ($get(sc, "state") === "ask"))) {
        left = self.tiles_left(sc);
        if ($T(left)) {
          self.lesson_tile($get(left, $mod($get(sc, "sel"), $b.len(left))));
        }
      } else if ((($get(sc, "k") === "quiz") && ($get(sc, "state") === "wrong") && $T(sc.get("reply")))) {
        $set(sc, "state", "ask");
        $set(sc, "sel", (() => {
          let i;
          for (let $598 = 0, $598e = $b.len($get(sc, "opts")); $598 < $598e; $598 += 1) {
            i = $598;
            if (!(!$in(i, $get(sc, "out")))) continue;
            return i;
          }
          return $stop();
        })());
        self.render();
      } else {
        self.lesson_next();
      }
      return null;
    },
    tiles_left: $static((sc) => {
      return (($599) => {
        const $r = [];
        let i;
        for (const $600 of $599) {
          i = $600;
          if (!(!$in(i, $get(sc, "built")))) continue;
          $r.push(i);
        }
        return $r;
      })($get(sc, "order"));
    }),
    score: function (sc, right) {
      const self = this;
      let ls, st, again, at, order;
      { const $601 = self.ls, $602 = self.st;
        ls = $601;
        st = $602;
      }
      if ($T(right)) {
        if (!($T(sc.get("again")))) {
          { const $603 = ls, $604 = "right"; $set($603, $604, ($get($603, $604) + 1)); }
          { const $605 = st, $606 = "right"; $set($605, $606, ($get($605, $606) + 1)); }
        }
        if ($T(sc.get("word"))) {
          self.learn_word($get(sc, "word"), 1);
        }
        self.sound.play("gold");
        return null;
      }
      { const $607 = ls, $608 = "wrong"; $set($607, $608, ($get($607, $608) + 1)); }
      { const $609 = st, $610 = "wrong"; $set($609, $610, ($get($609, $610) + 1)); }
      if ($T(sc.get("word"))) {
        self.learn_word($get(sc, "word"), -1);
      }
      self.sound.play("bump");
      if ((!($T(sc.get("reply"))) && ($get(sc, "tries") < 2))) {
        again = $dict(sc, $d(["tries", ($get(sc, "tries") + 1), "again", true]));
        if (($get(sc, "k") === "quiz")) {
          order = $b.list($b.range($b.len($get(sc, "opts"))));
          if (!$in($slice($get($get(sc, "opts"), 0), null, 1), "←→↑↓€")) {
            random.shuffle(order);
          }
          again.update($d(["opts", (($611) => {
            const $r = [];
            let i;
            for (const $612 of $611) {
              i = $612;
              $r.push($get($get(sc, "opts"), i));
            }
            return $r;
          })(order), "ok", $n.index(order, $get(sc, "ok"))]));
        }
        at = Math.min($b.len($get(ls, "q")), ($get(ls, "i") + 4));
        $n.insert($get(ls, "q"), at, again);
      }
      return null;
    },
    lesson_answer: function (i) {
      const self = this;
      let sc, right, gr, en;
      sc = $get($get(self.ls, "q"), $get(self.ls, "i"));
      if ((($get(sc, "state") !== "ask") || $in(i, $get(sc, "out")) || !(((0 <= i) && (i < $b.len($get(sc, "opts"))))))) {
        return null;
      }
      $set(sc, "picked", i);
      right = $eq(i, $get(sc, "ok"));
      $set(sc, "state", ($T(right) ? "right" : "wrong"));
      $set(sc, "word_back", random.choice(($T(right) ? PRAISE : NEARLY)));
      self.score(sc, right);
      $set(self.ls, "reveal", false);
      if ($T(sc.get("reply"))) {
        {
          const $613 = $get(sc, ($T(right) ? "yes" : "no"));
          const $614 = $u($613);
          gr = $614[0];
          en = $614[1];
        }
        self.last = [$get(sc, "who"), gr, en];
        self.say(("> " + $get($get(sc, "opts"), i)), "you");
        self.say($fmt("%s: %s", [cap(self.speaker($get(sc, "who"))), gr]), "talk");
        if (!$T(right)) {
          $n.append($get(sc, "out"), i);
        }
        self.voice.speak(gr);
      } else if (($T(right) && $T(sc.get("after_say")))) {
        self.voice.speak($get(sc, "after_say"));
      } else if (($T(right) && $T($get(sc, "big")) && $in("___", $get(sc, "big")))) {
        self.voice.speak(self.filled_gap(sc));
      }
      self.render();
      return null;
    },
    filled_gap: $static((sc) => {
      let text, part;
      text = $get(sc, "big");
      for (const $615 of $n.split($get($get(sc, "opts"), $get(sc, "ok")), ", ")) {
        part = $615;
        text = $n.replace(text, "___", part, 1);
      }
      return text;
    }),
    lesson_tile: function (i) {
      const self = this;
      let sc, made, right, full;
      sc = $get($get(self.ls, "q"), $get(self.ls, "i"));
      if ((($get(sc, "state") !== "ask") || $in(i, $get(sc, "built")))) {
        return null;
      }
      $n.append($get(sc, "built"), i);
      $set(sc, "sel", 0);
      if (($b.len($get(sc, "built")) === $b.len($get(sc, "words")))) {
        made = (($616) => {
          const $r = [];
          let j;
          for (const $617 of $616) {
            j = $617;
            $r.push($get($get(sc, "words"), j));
          }
          return $r;
        })($get(sc, "built"));
        right = $eq(made, $get(sc, "words"));
        $set(sc, "state", ($T(right) ? "right" : "wrong"));
        $set(sc, "word_back", random.choice(($T(right) ? PRAISE : NEARLY)));
        self.score(sc, right);
        full = $add(sc.get("lead", ""), $get(sc, "gr"));
        self.last = [null, full, $get(sc, "en")];
        self.voice.speak(full);
      }
      self.render();
      return null;
    },
    lesson_back: function () {
      const self = this;
      let sc;
      sc = $get($get(self.ls, "q"), $get(self.ls, "i"));
      if ((($get(sc, "k") === "build") && ($get(sc, "state") === "ask") && $T($get(sc, "built")))) {
        $n.pop($get(sc, "built"));
        self.render();
      }
      return null;
    },
    lesson_leave: function () {
      const self = this;
      let leave;
      leave = () => {
        self.ls = null;
        self.overlay = null;
        self.voice.stop();
        self.render();
        return null;
      };
      self.open_menu(self.t("Leave the lesson? It starts from the beginning next time.", "Φεύγεις;"), [[self.t("No, stay", "Όχι"), (() => null)], [self.t("Yes, leave", "Ναι"), leave]]);
      return null;
    },
    lesson_choices: function (sc) {
      const self = this;
      if (($get(sc, "state") !== "ask")) {
        return 0;
      }
      if (($get(sc, "k") === "quiz")) {
        return $b.len($get(sc, "opts"));
      }
      if (($get(sc, "k") === "build")) {
        return $b.len(self.tiles_left(sc));
      }
      return 0;
    },
    lesson_key: function (k) {
      const self = this;
      let sc, n;
      if (!$T(self.ls)) {
        self.overlay = null;
        self.render();
        return null;
      }
      sc = $get($get(self.ls, "q"), $get(self.ls, "i"));
      k = ($n.startswith(k, "KP_") ? $slice(k, 3) : k);
      n = self.lesson_choices(sc);
      if ((k === "x" || k === "X" || k === "question" || k === "slash")) {
        self.lesson_reveal();
      } else if ((k === "l" || k === "L")) {
        self.lesson_again();
      } else if ((k === "Escape")) {
        self.lesson_leave();
      } else if ((k === "BackSpace" || k === "Delete")) {
        self.lesson_back();
      } else if (((k === "Up" || k === "Left" || k === "w" || k === "a") && $T(n))) {
        self.lesson_select(-1);
      } else if (((k === "Down" || k === "Right" || k === "s" || k === "d" || k === "Tab") && $T(n))) {
        self.lesson_select(1);
      } else if (($n.isdigit(k) && $T(n) && (($618) => (1 <= $618) && ($618 <= n))($b.int(k)))) {
        if (($get(sc, "k") === "quiz")) {
          self.lesson_answer(($b.int(k) - 1));
        } else {
          self.lesson_tile($get(self.tiles_left(sc), ($b.int(k) - 1)));
        }
      } else if (((k === "space" || k === "Return" || k === "Enter") || ((k === "Right" || k === "Down") && !$T(n)))) {
        self.lesson_go();
      }
      return null;
    },
    lesson_select: function (d) {
      const self = this;
      let sc, n, _;
      sc = $get($get(self.ls, "q"), $get(self.ls, "i"));
      n = self.lesson_choices(sc);
      for (let $619 = 0, $619e = n; $619 < $619e; $619 += 1) {
        _ = $619;
        $set(sc, "sel", $mod($add($get(sc, "sel"), d), n));
        if ((($get(sc, "k") !== "quiz") || !$in($get(sc, "sel"), $get(sc, "out")))) {
          break;
        }
      }
      self.render();
      return null;
    },
    on_tap: function (ev) {
      const self = this;
      let x0, y0, x1, y1, fn;
      if (((self.overlay === "lesson") && $T(self.ls) && !$T(self.menu))) {
        for (const $620 of self.ls_btns) {
          const $621 = $u($620);
          x0 = $621[0];
          y0 = $621[1];
          x1 = $621[2];
          y1 = $621[3];
          fn = $621[4];
          if ((($le(x0, ev.x) && $le(ev.x, x1)) && ($le(y0, ev.y) && $le(ev.y, y1)))) {
            fn();
            return null;
          }
        }
        if (!($T(self.lesson_choices($get($get(self.ls, "q"), $get(self.ls, "i")))))) {
          self.lesson_go();
        }
        return null;
      }
      $super(Game, "on_tap").call(self, ev);
      return null;
    },
    pad_direction: function (d) {
      const self = this;
      if (((self.overlay === "lesson") && $T(self.ls) && !$T(self.menu))) {
        self.lesson_key($get($d([[0, -1], "Up", [0, 1], "Down", [-1, 0], "Left", [1, 0], "Right"]), d));
        return null;
      }
      $super(Game, "pad_direction").call(self, d);
      return null;
    },
    pad_button: function (name) {
      const self = this;
      let k;
      if (((self.overlay === "lesson") && $T(self.ls) && !$T(self.menu))) {
        k = $d(["a", "Return", "b", "BackSpace", "x", "x", "y", "l", "start", "Escape"]).get(name);
        if ($T(k)) {
          self.lesson_key(k);
        }
        return null;
      }
      $super(Game, "pad_button").call(self, name);
      return null;
    },
    can_open_menu: function () {
      const self = this;
      return (self.overlay !== "lesson");
    },
    render: function () {
      const self = this;
      let m;
      if (((self.overlay === "lesson") && $T(self.ls) && $T(self.shown) && $T($getattr(self, "p", null)))) {
        { const $622 = self.menu, $623 = null;
          m = $622;
          self.menu = $623;
        }
        $super(Game, "render").call(self);
        self.menu = m;
        self.draw_lesson();
        if ($T(m)) {
          self.draw_menu();
        }
        return null;
      }
      $super(Game, "render").call(self);
      return null;
    },
    fold: function (text, font, width) {
      const self = this;
      let scr, out, para, cur, word, new$;
      { const $624 = self.screen, $625 = [];
        scr = $624;
        out = $625;
      }
      for (const $626 of $n.split(text, "\n")) {
        para = $626;
        if (($in("   ", para) || !($T($n.strip(para))))) {
          $n.append(out, para);
          continue;
        }
        cur = "";
        for (const $627 of $n.split(para)) {
          word = $627;
          new$ = ($T(cur) ? $add((cur + " "), word) : word);
          if (($T(cur) && $gt(scr.measure(font, new$), width))) {
            $n.append(out, cur);
            cur = word;
          } else {
            cur = new$;
          }
        }
        $n.append(out, cur);
      }
      return out;
    },
    para: function (x, y, text, font, colour, width, centre = false) {
      const self = this;
      let lh, line;
      lh = self.screen.linespace(font);
      for (const $628 of self.fold(text, font, width)) {
        line = $628;
        if ($T($n.strip(line))) {
          if ($T(centre)) {
            $K(self.screen.text, self.screen, [(x + (width / 2)), y, line, font, colour], {anchor: "n"});
          } else {
            $K(self.screen.text, self.screen, [x, y, line, font, colour], {anchor: "nw"});
          }
        }
        y = $iadd(y, lh);
      }
      return y;
    },
    high: function (text, font, width) {
      const self = this;
      return $mul($b.len(self.fold(text, font, width)), self.screen.linespace(font));
    },
    STYLES: $d(["roman", ["italic", ROMAN_C], "say", ["", SAY_C], "en", ["", INK_DIM]]),
    helps: function (x, y, lines, size, width, centre = false) {
      const self = this;
      let text, style, how, colour;
      for (const $631 of lines) {
        const $632 = $u($631);
        text = $632[0];
        style = $632[1];
        {
          const $633 = $get(self.STYLES, style);
          const $634 = $u($633);
          how = $634[0];
          colour = $634[1];
        }
        y = $add(self.para(x, y, text, F("Helvetica", size, how), colour, width, centre), S(3));
      }
      return y;
    },
    show_picture: function (name, x, y, size) {
      const self = this;
      let px, z, w, h, x0, y0;
      px = picture(name, self.p);
      z = Math.max(1, Math.min(Math.floor(size / $b.len($get(px, 0))), Math.floor(size / $b.len(px))));
      { const $635 = ($b.len($get(px, 0)) * z), $636 = ($b.len(px) * z);
        w = $635;
        h = $636;
      }
      { const $637 = (x + Math.floor((size - w) / 2)), $638 = (y + Math.floor((size - h) / 2));
        x0 = $637;
        y0 = $638;
      }
      self.screen.map_image(px, z, x0, y0);
      $K(self.screen.rect, self.screen, [(x0 - 2), (y0 - 2), ((x0 + w) + 2), ((y0 + h) + 2)], {outline: "#f8f8f4", width: 2});
      return (y0 + h);
    },
    draw_lesson: function () {
      const self = this;
      let ls, scr, W, H, sc, band, small, title, done, top, foot;
      { const $640 = self.ls, $641 = self.screen;
        ls = $640;
        scr = $641;
      }
      if (!((($642) => (0 <= $642) && ($642 < $b.len($get(ls, "q"))))($get(ls, "i")))) {
        return null;
      }
      {
        const $643 = scr.size();
        const $644 = $u($643);
        W = $644[0];
        H = $644[1];
      }
      sc = $get($get(ls, "q"), $get(ls, "i"));
      self.ls_btns = [];
      $K(scr.rect, scr, [0, 0, W, H], {fill: "#164a80"});
      band = S(26);
      $K(scr.rect, scr, [0, 0, W, band], {fill: PANEL});
      small = F("Helvetica", 11);
      title = $get(ls, "title");
      while ((($b.len(title) > 8) && $gt(scr.measure(small, title), $mul(W, 0.72)))) {
        title = ($n.rstrip($slice(title, null, -2)) + "…");
      }
      $K(scr.text, scr, [S(10), (band / 2), title, small, ACCENT], {anchor: "w"});
      $K(scr.text, scr, [$sub(W, S(10)), (band / 2), $fmt("%d / %d", [($get(ls, "i") + 1), $b.len($get(ls, "q"))]), small, INK_DIM], {anchor: "e"});
      done = ($mul(W, ($get(ls, "i") + 1)) / $b.len($get(ls, "q")));
      $K(scr.rect, scr, [0, band, W, $add(band, S(3))], {fill: "#0c2a4c"});
      $K(scr.rect, scr, [0, band, done, $add(band, S(3))], {fill: ACCENT});
      top = $add(band, S(14));
      foot = self.draw_foot(sc, W, H);
      $getattr(self, ("draw_" + $get(sc, "k")))(sc, S(16), top, $sub(W, S(32)), $sub(foot, S(8)));
      return null;
    },
    button: $f(function (x, y, label, fn, font, fill = "#1e5a96", outline = ACCENT, colour = INK, pad = 12) {
      const self = this;
      let scr, w, h;
      scr = self.screen;
      w = $add(scr.measure(font, label), $mul(S(pad), 2));
      h = $add(scr.linespace(font), S(10));
      $K(scr.rect, scr, [x, y, $add(x, w), $add(y, h)], {fill: fill, outline: outline, width: 1});
      scr.text((x + (w / 2)), (y + (h / 2)), label, font, colour);
      $n.append(self.ls_btns, [x, y, $add(x, w), $add(y, h), fn]);
      return $add(x, w);
    }, ["x", "y", "label", "fn", "font", "fill", "outline", "colour", "pad"]),
    draw_foot: function (sc, W, H) {
      const self = this;
      let f, h, y, x, label, w;
      f = F("Helvetica", 13);
      h = $add(self.screen.linespace(f), S(10));
      y = $sub($sub(H, h), S(8));
      x = $K(self.button, self, [S(12), y, "Τι;  X", $attr(self, "lesson_reveal"), f], {fill: ($T($get(self.ls, "reveal")) ? "#a85a20" : "#1e5a96")});
      if ($T(self.voice.ready())) {
        x = self.button($add(x, S(8)), y, "♪  L", $attr(self, "lesson_again"), f);
      }
      if ((($get(sc, "k") === "build") && ($get(sc, "state") === "ask"))) {
        x = self.button($add(x, S(8)), y, "←", $attr(self, "lesson_back"), f);
      }
      if (!($T(self.lesson_choices(sc)))) {
        label = ($get($n.split(self.ask("go"), "  ("), 0) + "  ➤");
        w = $add(self.screen.measure(f, label), S(24));
        $K(self.button, self, [$sub($sub(W, S(12)), w), y, label, $attr(self, "lesson_go"), f], {fill: "#2a8a5a"});
      }
      return y;
    },
    draw_say: function (sc, x, y, w, bottom) {
      const self = this;
      let size, tx, tw, lines, big, f, need;
      size = $min2(S(112), Math.floor(w / 4));
      { const $654 = x, $655 = w;
        tx = $654;
        tw = $655;
      }
      if ($T($get(sc, "who"))) {
        self.portrait($get(sc, "who"), x, y, size);
        { const $656 = $add($add(x, size), S(22)), $657 = $sub($sub(w, size), S(22));
          tx = $656;
          tw = $657;
        }
      }
      lines = self.help_lines($get(sc, "gr"), $get(sc, "en"), $get(self.ls, "reveal"));
      for (const $658 of [24, 20, 17, 14]) {
        big = $658;
        f = F("Helvetica", big, "bold");
        need = $add($add(self.high($get(sc, "gr"), f, tw), $b.sum((($659) => {
          const $r = [];
          let t, _;
          for (const $660 of $659) {
            const $661 = $u($660);
            t = $661[0];
            _ = $661[1];
            $r.push($add(self.high(t, F("Helvetica", Math.max(11, (big - 9))), tw), S(3)));
          }
          return $r;
        })(lines))), S(10));
        if ($le($add(y, need), bottom)) {
          break;
        }
      }
      y = $add(self.para(tx, $add(y, S(4)), $get(sc, "gr"), f, INK, tw), S(10));
      self.helps(tx, y, lines, Math.max(11, (big - 9)), tw);
      return null;
    },
    draw_eng: function (sc, x, y, w, bottom) {
      const self = this;
      let size;
      size = $min2(S(112), Math.floor(w / 4));
      if ($T($get(sc, "who"))) {
        self.portrait($get(sc, "who"), x, y, size);
        self.para($add($add(x, size), S(22)), $add(y, S(4)), $fmt1("“%s”", $get(sc, "text")), F("Helvetica", 16), INK, $sub($sub(w, size), S(22)));
      } else {
        self.para($add(x, $mul(w, 0.08)), $add(y, S(20)), $get(sc, "text"), F("Helvetica", 16, "italic"), INK, $mul(w, 0.84));
      }
      return null;
    },
    draw_note: function (sc, x, y, w, bottom) {
      const self = this;
      let scr, size, p, f, mono, tall, wide;
      scr = self.screen;
      $K(scr.rect, scr, [$sub(x, S(4)), $sub(y, S(4)), $add($add(x, w), S(4)), bottom], {fill: "#fbf6e6", outline: "#c8b890", width: 1});
      y = self.para($add(x, S(10)), $add(y, S(6)), $get(sc, "title"), F("Georgia", 17, "bold"), "#1e56a8", $sub(w, S(20)));
      for (const $663 of [14, 13, 12, 11, 10, 9, 8]) {
        size = $663;
        { const $664 = F("Helvetica", size), $665 = F("Menlo", size);
          f = $664;
          mono = $665;
        }
        tall = $b.sum((($666) => {
          const $r = [];
          let p;
          for (const $667 of $666) {
            p = $667;
            $r.push($mul(scr.linespace(($in("   ", p) ? mono : f)), Math.max(1, $b.len(self.fold(p, f, $sub(w, S(24)))))));
          }
          return $r;
        })($n.split($get(sc, "text"), "\n")));
        wide = $b.max($or((($668) => {
          const $r = [];
          let p;
          for (const $669 of $668) {
            p = $669;
            if (!$in("   ", p)) continue;
            $r.push(scr.measure(mono, p));
          }
          return $r;
        })($n.split($get(sc, "text"), "\n")), () => [0]));
        if (($le($add($add(y, S(8)), tall), bottom) && $le(wide, $sub(w, S(20))))) {
          break;
        }
      }
      y = $iadd(y, S(8));
      for (const $670 of $n.split($get(sc, "text"), "\n")) {
        p = $670;
        y = self.para($add(x, S(12)), y, p, ($in("   ", p) ? mono : f), "#2a2a3a", $sub(w, S(24)));
      }
      return null;
    },
    draw_card: function (sc, x, y, w, bottom) {
      const self = this;
      let scr, big, size;
      scr = self.screen;
      y = $add(self.para(x, y, self.ask("new"), F("Helvetica", 12), ACCENT, w, true), S(6));
      if ($T($get(sc, "pic"))) {
        size = $b.int($min2(S(130), $mul($sub(bottom, y), 0.42)));
        y = $add(self.show_picture($get(sc, "pic"), Math.trunc((x + ((w - size) / 2))), $b.int(y), size), S(14));
      } else {
        y = $iadd(y, S(34));
      }
      big = ($lt(scr.measure(F("Helvetica", 34, "bold"), $get(sc, "gr")), w) ? 34 : 24);
      y = $add(self.para(x, y, $get(sc, "gr"), F("Helvetica", big, "bold"), INK, w, true), S(6));
      self.helps(x, y, self.help_lines($get(sc, "gr"), $get(sc, "en"), $get(self.ls, "reveal"), true), 17, w, true);
      return null;
    },
    draw_letter: function (sc, x, y, w, bottom) {
      const self = this;
      let up, low, name, sound, ex, en;
      {
        const $671 = $get(LETTER, $get(sc, "ch"));
        const $672 = $u($671);
        up = $672[0];
        low = $672[1];
        name = $672[2];
        sound = $672[3];
        ex = $672[4];
        en = $672[5];
      }
      y = self.para(x, y, self.ask("newletter"), F("Helvetica", 12), ACCENT, w, true);
      y = self.para(x, y, $fmt("%s  %s", [up, low]), F("Helvetica", 72, "bold"), "#ffffff", w, true);
      y = $add(self.para(x, y, sound, F("Helvetica", 17), SAY_C, w, true), S(6));
      y = $add(self.para(x, y, $fmt("%s  (%s)", [name, sayit(name)]), F("Helvetica", 13), INK_DIM, w, true), S(12));
      y = self.para(x, y, ex, F("Helvetica", 24, "bold"), INK, w, true);
      self.para(x, $add(y, S(3)), $fmt("%s:  %s", [sayit(ex), en]), F("Helvetica", 14), INK_DIM, w, true);
      return null;
    },
    draw_text: function (sc, x, y, w, bottom) {
      const self = this;
      y = $add(self.para(x, y, self.ask("text"), F("Helvetica", 12), ACCENT, w), S(6));
      self.draw_passage($get(sc, "gr"), $get(sc, "en"), x, y, w, bottom, 19);
      return null;
    },
    draw_passage: function (gr, en, x, y, w, bottom, start) {
      const self = this;
      let show, size, f, g, need;
      show = $get(self.ls, "reveal");
      for (let $673 = start, $673e = 8; $673 > $673e; $673 += -1) {
        size = $673;
        { const $674 = F("Helvetica", size), $675 = F("Helvetica", Math.max(9, (size - 4)));
          f = $674;
          g = $675;
        }
        need = $add(self.high(gr, f, w), ($T(show) ? $add(self.high(en, g, w), S(8)) : 0));
        if ($le($add(y, need), bottom)) {
          break;
        }
      }
      y = self.para(x, y, gr, f, INK, w);
      if ($T(show)) {
        y = self.para(x, $add(y, S(8)), en, g, INK_DIM, w);
      }
      return y;
    },
    option_texts: function (sc) {
      const self = this;
      let out, lv, i, text, extra;
      out = [];
      lv = self.level();
      { let $676n = 0; for (const $676 of $get(sc, "opts")) {
        i = $676n++;
        text = $676;
        extra = "";
        if ($T(sc.get("reply"))) {
          if ($T($get(self.ls, "reveal"))) {
            extra = $get($get(sc, "en"), $get($get(sc, "order"), i));
          } else if ($le(lv, SOUND)) {
            extra = sayit(text);
          }
        } else if ((($eq(lv, FULL) || $T($get(self.ls, "reveal"))) && (($677) => {
          let c;
          for (const $678 of $677) {
            c = $678;
            if ($T(is_greek(c))) return true;
          }
          return false;
        })(text))) {
          extra = sayit(text);
        }
        $n.append(out, [text, extra]);
      } }
      return out;
    },
    draw_quiz: function (sc, x, y, w, bottom) {
      const self = this;
      let scr, texts, after, tail, size, i, text, extra, h, right, col, room, big, f, g, lh, gh, hs, fill, edge, ink, ty, gr, en, tx, tw, lines;
      scr = self.screen;
      texts = self.option_texts(sc);
      after = ($get(sc, "state") !== "ask");
      if ($T(sc.get("passage"))) {
        room = $add(y, $mul($sub(bottom, y), 0.42));
        y = $add(self.draw_passage($get(sc, "passage"), $get(sc, "passage_en"), x, y, w, room, 15), S(8));
      }
      y = $add(self.para(x, y, $get(sc, "ask"), F("Helvetica", 14, "bold"), ACCENT, w), S(6));
      if ($T(sc.get("pic"))) {
        size = $b.int($min2(S(120), $mul($sub(bottom, y), 0.36)));
        y = $add(self.show_picture($get(sc, "pic"), $b.int(x), $b.int(y), size), S(10));
      }
      if ($T(sc.get("big"))) {
        big = $get(sc, "big");
        if (($T(after) && $in("___", big) && !($T(sc.get("reply"))))) {
          big = self.filled_gap(sc);
        }
        size = ($T(sc.get("small")) ? 15 : 28);
        if ($gt(scr.measure(F("Helvetica", size, "bold"), big), w)) {
          size = $min2(size, 18);
        }
        y = $add(self.para(x, y, big, F("Helvetica", size, ((size > 15) ? "bold" : "")), INK, w), S(2));
        if ((($T($get(self.ls, "reveal")) || $eq(self.level(), FULL)) && ($T(after) || !($T(sc.get("mute")))) && (($679) => {
          let c;
          for (const $680 of $679) {
            c = $680;
            if ($T(is_greek(c))) return true;
          }
          return false;
        })(big) && !($T(sc.get("reply"))))) {
          y = self.para(x, y, sayit(big), F("Helvetica", 12), SAY_C, w);
        }
        y = $iadd(y, S(6));
      }
      tail = ($T(sc.get("reply")) ? S(92) : S(52));
      for (const $681 of [17, 15, 13, 12, 11, 10, 9]) {
        size = $681;
        { const $682 = F("Helvetica", size), $683 = F("Helvetica", Math.max(8, (size - 4)));
          f = $682;
          g = $683;
        }
        { const $684 = scr.linespace(f), $685 = scr.linespace(g);
          lh = $684;
          gh = $685;
        }
        hs = (($686) => {
          const $r = [];
          let t, e;
          for (const $687 of $686) {
            const $688 = $u($687);
            t = $688[0];
            e = $688[1];
            $r.push($add($add($mul($b.len(self.fold(("9  " + t), f, $sub(w, S(24)))), lh), ($T(e) ? $mul($b.len(self.fold(e, g, $sub(w, S(50)))), gh) : 0)), S(9)));
          }
          return $r;
        })(texts);
        if ($le($add($add($add(y, $b.sum(hs)), $mul(S(5), $b.len(hs))), tail), bottom)) {
          break;
        }
      }
      { let $689n = 0; for (const $689 of $b.zip(texts, hs)) {
        i = $689n++;
        const $690 = $u($689);
        const $691 = $u($690[0]);
        text = $691[0];
        extra = $691[1];
        h = $690[1];
        { const $692 = "#1e5a96", $693 = "#4a8ac8", $694 = INK;
          fill = $692;
          edge = $693;
          ink = $694;
        }
        if (($T(after) && (i === $get(sc, "ok")) && !(($T(sc.get("reply")) && ($get(sc, "state") === "wrong"))))) {
          { const $695 = "#2a8a5a", $696 = GOOD;
            fill = $695;
            edge = $696;
          }
        } else if (($in(i, $get(sc, "out")) || ($T(after) && (i === sc.get("picked"))))) {
          { const $697 = "#7a3a3a", $698 = BAD, $699 = "#f0d0c8";
            fill = $697;
            edge = $698;
            ink = $699;
          }
        } else if ((!$T(after) && (i === $get(sc, "sel")))) {
          { const $700 = "#2a72b8", $701 = ACCENT;
            fill = $700;
            edge = $701;
          }
        }
        $K(scr.rect, scr, [x, y, $add(x, w), $add(y, h)], {fill: fill, outline: edge, width: ($eq(edge, ACCENT) ? 2 : 1)});
        ty = self.para($add(x, S(10)), $add(y, S(4)), $fmt("%d  %s", [(i + 1), text]), f, ink, $sub(w, S(24)));
        if ($T(extra)) {
          self.para($add(x, S(32)), ty, extra, g, SAY_C, $sub(w, S(50)));
        }
        if (!$T(after)) {
          $n.append(self.ls_btns, [x, y, $add(x, w), $add(y, h), (($i) => ((i = $i) => self.lesson_answer(i)))(i)]);
        }
        y = $iadd(y, $add(h, S(5)));
      } }
      if (!$T(after)) {
        return null;
      }
      y = $iadd(y, S(4));
      right = ($get(sc, "state") === "right");
      col = ($T(right) ? GOOD : BAD);
      if ($T(sc.get("reply"))) {
        {
          const $703 = $get(sc, ($T(right) ? "yes" : "no"));
          const $704 = $u($703);
          gr = $704[0];
          en = $704[1];
        }
        size = $b.int($min2(S(64), $max2(16, $sub(bottom, y))));
        self.show_picture($get(sc, "who"), $b.int(x), $b.int(y), size);
        tx = $add($add(x, size), S(14));
        tw = $sub($sub(w, size), S(14));
        lines = self.help_lines(gr, en, $get(self.ls, "reveal"));
        lines = (($705) => {
          const $r = [];
          let ln;
          for (const $706 of $705) {
            ln = $706;
            if (!(($get(ln, 1) !== "roman"))) continue;
            $r.push(ln);
          }
          return $r;
        })(lines);
        f = F("Helvetica", 15, "bold");
        y = self.para(tx, y, gr, f, col, tw);
        self.helps(tx, y, lines, 11, tw);
      } else {
        text = $get(sc, "word_back");
        if ($T($get(sc, "why"))) {
          text = $iadd(text, ("  " + $get(sc, "why")));
        }
        self.para(x, y, text, F("Helvetica", 14, "bold"), col, w);
      }
      return null;
    },
    draw_build: function (sc, x, y, w, bottom) {
      const self = this;
      let scr, after, made, line, f, tall, col, full, size, tiles, tf, h, tx, n, i, word, tw;
      scr = self.screen;
      after = ($get(sc, "state") !== "ask");
      y = $add(self.para(x, y, $get(sc, "ask"), F("Helvetica", 14, "bold"), ACCENT, w), S(6));
      if ($T(sc.get("pic"))) {
        size = $b.int($min2(S(84), $mul($sub(bottom, y), 0.28)));
        y = $add(self.show_picture($get(sc, "pic"), $b.int(x), $b.int(y), size), S(8));
      }
      y = $add(self.para(x, y, $fmt1("“%s”", $get(sc, "en")), F("Helvetica", 16), INK, w), S(10));
      made = (($707) => {
        const $r = [];
        let i;
        for (const $708 of $707) {
          i = $708;
          $r.push($get($get(sc, "words"), i));
        }
        return $r;
      })($get(sc, "built"));
      line = $add(sc.get("lead", ""), $n.join($get(sc, "sep"), made));
      f = F("Helvetica", 21, "bold");
      tall = $max2(scr.linespace(f), self.high(($T(line) ? line : "Α"), f, $sub(w, S(20))));
      col = (!$T(after) ? INK : (($get(sc, "state") === "right") ? GOOD : BAD));
      $K(scr.rect, scr, [x, y, $add(x, w), $add($add(y, tall), S(14))], {fill: "#0c2a4c", outline: (!$T(after) ? "#4a8ac8" : col), width: 1});
      self.para($add(x, S(10)), $add(y, S(7)), ($T(line) ? line : "…"), f, col, $sub(w, S(20)));
      y = $iadd(y, $add(tall, S(24)));
      if (!$T(after)) {
        tiles = self.tiles_left(sc);
        if (($T($get(self.ls, "reveal")) && $T($get(sc, "words")))) {
          y = $add(self.para(x, y, sayit($add(sc.get("lead", ""), $get(sc, "gr"))), F("Helvetica", 13), SAY_C, w), S(6));
        }
        tf = F("Helvetica", 17);
        h = $add(scr.linespace(tf), S(10));
        tx = x;
        { let $710n = 0; for (const $710 of tiles) {
          n = $710n++;
          i = $710;
          word = $get($get(sc, "words"), i);
          tw = $add(scr.measure(tf, word), S(24));
          if (($gt($add(tx, tw), $add(x, w)) && $gt(tx, x))) {
            { const $711 = x, $712 = $add($add(y, h), S(8));
              tx = $711;
              y = $712;
            }
          }
          $K(self.button, self, [tx, y, word, (($i) => ((i = $i) => self.lesson_tile(i)))(i), tf], {fill: ((n === $get(sc, "sel")) ? "#2a72b8" : "#1e5a96"), outline: ((n === $get(sc, "sel")) ? ACCENT : "#4a8ac8")});
          tx = $iadd(tx, $add(tw, S(8)));
        } }
        return null;
      }
      full = $add(sc.get("lead", ""), $get(sc, "gr"));
      y = $add(self.para(x, y, $get(sc, "word_back"), F("Helvetica", 14, "bold"), col, w), S(4));
      if (($get(sc, "state") === "wrong")) {
        y = $add(self.para(x, y, full, F("Helvetica", 18, "bold"), GOOD, w), S(4));
      }
      if (($T($get(self.ls, "reveal")) || $le(self.level(), MEANING))) {
        self.para(x, y, sayit(full), F("Helvetica", 13), SAY_C, w);
      }
      return null;
    },
    todo: function () {
      const self = this;
      let st, out, goal, i, gr, en, s, lv;
      st = self.st;
      out = [];
      goal = self.goal();
      if ($T(goal)) {
        { const $714 = self.fill($get($get(goal, "say"), 0)), $715 = self.fill_en($get($get(goal, "say"), 1));
          gr = $714;
          en = $715;
        }
        $n.append(out, ("- " + ($ge(self.level(), GLOSS) ? gr : $fmt("%s  (%s)", [gr, en]))));
        return out;
      }
      for (const $716 of self.open_steps()) {
        i = $716;
        s = $get(self.steps(), i);
        lv = self.level();
        $n.append(out, ("- " + self.fill(($lt(lv, GLOSS) ? ($add(($get(s, "gr") + "  ("), self.errand(s)) + ")") : ((self.place_hint(s) == null) ? $fmt("%s: %s", [$get(s, "en"), $get(s, "gr")]) : $fmt("%s: %s %s", [cap(self.speaker($get(s, "who"))), $get(s, "gr"), self.place_hint(s)]))))));
      }
      if ((!$T(out) && ($get(st, "phase") === "course"))) {
        $n.append(out, ("- " + self.t("Go home to bed: walk into the blue bed.", "Ώρα για ύπνο: το κρεβάτι, στο σπίτι.")));
      } else if (!$T(out)) {
        $n.append(out, ("- " + self.t("Nothing at all. It's summer.", "Τίποτα. Είναι καλοκαίρι.")));
      }
      return out;
    },
    place_hint: function (s) {
      const self = this;
      let w, site, spot, gr, art, noun;
      w = self.where($get(s, "who"));
      if (!$T(w)) {
        return null;
      }
      {
        const $717 = $n.split(w, ":");
        const $718 = $u($717);
        site = $718[0];
        spot = $718[1];
      }
      if ((site === "city")) {
        return $fmt1("(%s)", $d(["pasture", "στο βουνό", "beach", "στην παραλία", "beach_e", "στην παραλία", "quay_boat", "στο λιμάνι", "school_yard", "έξω από το σχολείο", "church_door", "έξω από την εκκλησία", "home_bench", "έξω από το σπίτι", "garden", "στον κήπο", "pier", "στο λιμάνι"]).get(spot, (($get(spot, 0) === "q") ? "στο λιμάνι" : "στην πλατεία")));
      }
      gr = $get($get(SITES, site), 0);
      {
        const $719 = $n.split(gr, " ", 1);
        const $720 = $u($719);
        art = $720[0];
        noun = $720[1];
      }
      if ((art === "ο")) {
        return $fmt1("(στον %s)", $slice(noun, null, -1));
      }
      return $fmt("(%s %s)", [((art === "η") ? "στην" : "στο"), noun]);
    },
    journal: function () {
      const self = this;
      let c, st, lines, later;
      if (($T(self.busy) || $T(self.talk) || (self.overlay === "lesson") || !($T($getattr(self, "st", null))))) {
        return null;
      }
      { const $721 = self.chapter(), $722 = self.st;
        c = $721;
        st = $722;
      }
      lines = [self.date_text()];
      if (($get(st, "phase") === "course")) {
        $n.append(lines, $fmt("%s %d/12: %s", [self.t("Day", "Μέρα"), $get(st, "ch"), $add($get(c, "gr"), self.t($fmt1("  (%s)", $get(c, "en")), ""))]));
      }
      lines = $iadd(lines, $add(["", (self.ask("todo") + ":"), ""], self.todo()));
      if (!($T($get(st, "hunt")))) {
        later = (() => {
          const $r = [];
          let i;
          for (let $724 = 0, $724e = $b.len(self.steps()); $724 < $724e; $724 += 1) {
            i = $724;
            if (!((!$in(i, $get(st, "done")) && !$in(i, self.open_steps())))) continue;
            $r.push(i);
          }
          return $r;
        })();
        if (($T(later) && ($get(st, "phase") === "course"))) {
          lines = $iadd(lines, ["", self.t($fmt1("and after that, %d more.", $b.len(later)), $fmt1("και μετά: %s ακόμα.", $get(COUNT, $b.len(later))))]);
        }
      }
      lines = $iadd(lines, ["", $fmt("%s: %d     %s: %d/24     €%d", [self.ask("words"), $b.len($get(st, "words")), self.ask("pebbles"), $b.len($get(st, "letters")), $get(st, "euro")])]);
      lines = $iadd(lines, ["", $fmt("(K: %s   G: %s   P: %s)", [self.t("words", "λέξεις"), self.t("grammar", "γραμματική"), self.t("practise", "επανάληψη")])]);
      self.page($n.join("\n", lines), "journal");
      return null;
    },
    show_words: function () {
      const self = this;
      let rows, g, n, head, m;
      if (($T(self.busy) || $T(self.talk) || (self.overlay === "lesson") || !($T($getattr(self, "st", null))))) {
        return null;
      }
      rows = [];
      for (const $725 of $b.sorted($get(self.st, "words").items(), ((kv) => deaccent(re.sub("^(ο|η|το) ", "", $n.lower($get(kv, 0))))), null)) {
        const $726 = $u($725);
        g = $726[0];
        n = $726[1];
        m = self.meaning(g);
        if ($T(m)) {
          $n.append(rows, $fmt("%s%s %s", [$add($mul("●", Math.min(3, Math.floor((n + 1) / 2))), $mul("○", (3 - Math.min(3, Math.floor((n + 1) / 2))))), "", $fmt("%s = %s", [g, $get(m, 0)])]));
        }
      }
      head = $fmt("%s: %d", [self.ask("words"), $b.len(rows)]);
      self.page($n.join("\n", $add([head], ($T(rows) ? rows : ["-"]))), "words");
      return null;
    },
    show_notes: function () {
      const self = this;
      let notes, text;
      if (($T(self.busy) || $T(self.talk) || (self.overlay === "lesson") || !($T($getattr(self, "st", null))))) {
        return null;
      }
      notes = $get(self.st, "notes");
      text = $n.join("\n\n", (($727) => {
        const $r = [];
        let t, b;
        for (const $728 of $727) {
          const $729 = $u($728);
          t = $729[0];
          b = $729[1];
          $r.push($fmt("%s\n%s", [$n.upper(t), re.sub("\\n\\n", "\n", b)]));
        }
        return $r;
      })($b.reversed(notes)));
      self.page(($T(text) ? text : "No grammar notes yet. They come with the lessons."), "notes");
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, st, n, gr, en, tries, lines;
      if (($T(self.busy) || $T(self.talk) || (self.overlay === "lesson") || !($T($getattr(self, "st", null))))) {
        return null;
      }
      { const $730 = self.p, $731 = self.st, $732 = self.names();
        p = $730;
        st = $731;
        n = $732;
      }
      {
        const $733 = self.rank();
        const $734 = $u($733);
        gr = $734[0];
        en = $734[1];
      }
      tries = $add($get(st, "right"), $get(st, "wrong"));
      lines = [$fmt("%s  (%s)", [$get(n, "me"), sayit($get(n, "me"))]), (($get(p, "from") !== "somewhere else") ? $fmt("%s at home, in %s.", [$get(p, "name"), $get(p, "from")]) : $fmt1("%s at home.", $get(p, "name"))), "", $fmt("You're %s: %s.", [en, gr]), "", $fmt1("Words met: %d", $b.len($get(st, "words"))), $fmt1("Words known well: %d", $b.sum((($735) => {
        const $r = [];
        let v;
        for (const $736 of $735) {
          v = $736;
          if (!((v >= 3))) continue;
          $r.push(1);
        }
        return $r;
      })($get(st, "words").values()))), $fmt1("Letters learned: %d/24", $b.len($get(st, "knows"))), $fmt1("Pebbles found: %d/24", $b.len($get(st, "letters"))), $fmt1("Right first time: %s", ($T(tries) ? $fmt1("%d%%", Math.floor($mul(100, $get(st, "right")) / tries)) : "-")), $fmt1("Lessons without a mistake: %d", $get(st, "perfect")), $fmt1("Times you've said Τι;: %d", $get(st, "asked")), $fmt1("Euros: %d", $get(st, "euro"))];
      if ($T($get(st, "bag"))) {
        $n.append(lines, ("In your bag: " + $n.join(", ", (($737) => {
          const $r = [];
          let b;
          for (const $738 of $737) {
            b = $738;
            $r.push($get($get(TREAT, b), 0));
          }
          return $r;
        })($get(st, "bag")))));
      }
      if ($T($get(st, "fans"))) {
        lines = $iadd(lines, ["", (("You've found the favourite treat of: " + $n.join(", ", (($739) => {
          const $r = [];
          let r;
          for (const $740 of $739) {
            r = $740;
            $r.push(self.speaker(r));
          }
          return $r;
        })($get(st, "fans")))) + ".")]);
      }
      self.page($n.join("\n", lines), "you");
      return null;
    },
    text_pages: function (text) {
      const self = this;
      return $super(Game, "text_pages").call(self, self.fit_lines(text));
    },
    fit_lines: function (text) {
      const self = this;
      let W, em, width, out, line, hang, cur, word;
      W = $get(self.screen.size(), 0);
      em = $max2(1, self.screen.measure(F(...MONO), "M"));
      width = Math.max(26, Math.min(64, Math.trunc(((W - 80) / em))));
      out = [];
      for (const $741 of $n.split(text, "\n")) {
        line = $741;
        if (($b.len(line) <= width)) {
          $n.append(out, line);
          continue;
        }
        hang = ($in($slice(line, null, 2), ["- ", "  "]) ? "  " : ($in($slice(line, null, 1), "●○") ? "    " : ""));
        cur = "";
        for (const $742 of $n.split(line)) {
          word = $742;
          if (($T($n.strip(cur)) && ((($b.len(cur) + 1) + $b.len(word)) > width))) {
            $n.append(out, cur);
            cur = $add(hang, word);
          } else {
            cur = $iadd(cur, $add(($T($n.strip(cur)) ? " " : ""), word));
          }
        }
        $n.append(out, cur);
      }
      return $n.join("\n", out);
    },
    the_end: function () {
      const self = this;
      let st, n, gr, en, tries, pages;
      { const $743 = self.st, $744 = self.names();
        st = $743;
        n = $744;
      }
      $set(st, "phase", "after");
      $set(st, "done", []);
      {
        const $745 = self.rank();
        const $746 = $u($745);
        gr = $746[0];
        en = $746[1];
      }
      tries = $max2(1, $add($get(st, "right"), $get(st, "wrong")));
      pages = ["ΤΟ ΠΛΟΙΟ\n\nΤο νησί γίνεται μικρό. Ένα άσπρο χωριό, ένας μπλε τρούλος, ένας μύλος. Κάποιος στο λιμάνι κουνάει ένα καπέλο. Μια κατσίκα το τρώει.\n\nΧτυπάει το τηλέφωνο. Είναι η μαμά.\n\n- Ναι;\n- {Me}; How was it? Are you all right?\n- Μαμά. Καλημέρα. Είμαι πολύ καλά. Εσύ, τι κάνεις;\n\nΗ μαμά δεν λέει τίποτα για λίγο.\n\n- Καλά, αγάπη μου, λέει μετά. Πολύ καλά.\n\nΚαι μιλάτε ελληνικά μέχρι την Αθήνα.", "THE FERRY (for anyone who'd like it in English)\n\nThe island gets small. A white village, a blue dome, a windmill. Somebody at the harbour is waving a hat. A goat is eating it.\n\nThe phone rings. It's Mum.\n\n- Yes?\n- {Me}? How was it? Are you all right?\n- Mum. Good morning. I'm very well. And you, how are you?\n\nMum doesn't say anything for a little while.\n\n- Well, my love, she says then. Very well.\n\nAnd you talk Greek all the way to Athens.", $fmt("THE SUMMER, IN NUMBERS\n\nWords met: %d\nWords known well: %d\nPebbles found: %d of 24%s\nRight first time: %d%%\nTimes you said Τι;: %d\nHats eaten by Bemba: 3\n\nYou came %s.\nYou're leaving %s: %s.\n\nΤου χρόνου!", [$b.len($get(st, "words")), $b.sum((($747) => {
        const $r = [];
        let v;
        for (const $748 of $747) {
          v = $748;
          if (!((v >= 3))) continue;
          $r.push(1);
        }
        return $r;
      })($get(st, "words").values())), $b.len($get(st, "letters")), (($b.len($get(st, "letters")) === 24) ? " (the whole alphabet!)" : ""), Math.floor($mul(100, $get(st, "right")) / tries), $get(st, "asked"), $get($get(RANKS, 0), 3), en, gr])];
      self.overlay = "ending";
      self.overlay_text = $n.join("\f", (($749) => {
        const $r = [];
        let p;
        for (const $750 of $749) {
          p = $750;
          $r.push(self.fill(p));
        }
        return $r;
      })(pages));
      self.text_page = 0;
      self.paged_for = "ending";
      self.sound.play("quest");
      self.save();
      self.render();
      return null;
    },
    draw_paged: function (text) {
      const self = this;
      let keep;
      if (!$in("\f", text)) {
        $super(Game, "draw_paged").call(self, text);
        return null;
      }
      keep = $attr(self, "text_pages");
      self.text_pages = ((t) => (($751) => {
        const $r = [];
        let part, pg;
        for (const $752 of $751) {
          part = $752;
          for (const $753 of keep(part)) {
            pg = $753;
            $r.push(pg);
          }
        }
        return $r;
      })($n.split(t, "\f")));
      try {
        $super(Game, "draw_paged").call(self, text);
      } finally {
        delete self.text_pages;
      }
      return null;
    },
    next_page: function () {
      const self = this;
      if ((self.overlay === "ending")) {
        self.overlay = "won";
        self.overlay_text = $fmt1("ΚΑΛΟΚΑΙΡΙ\n\n%s\n\nΤέλος.\n\n(Space for the menu. You can stay on the island as long as you like.)", $get(self.names(), "me"));
        self.render();
        return true;
      }
      return false;
    },
    ask_new_game: function () {
      const self = this;
      if ($T(self.busy)) {
        return null;
      }
      if ((self.overlay === "won")) {
        self.new_game();
        return null;
      }
      self.open_menu("Start again, from the ferry? This summer's gone for good.", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    menu_items: function () {
      const self = this;
      let mode, choose;
      mode = (m) => {
        self.help_mode = m;
        self.say($fmt1("(Help: %s)", $get(LEVEL_TEXT, self.level())), "info");
        self.save();
        self.render();
        return null;
      };
      choose = () => {
        let now;
        now = self.help_mode;
        self.open_menu("How much help?", (($754) => {
          const $r = [];
          let m, label;
          for (const $755 of $754) {
            const $756 = $u($755);
            m = $756[0];
            label = $756[1];
            $r.push([$add(($eq(now, m) ? "● " : "    "), label), (($m) => ((m = $m) => mode(m)))(m)]);
          }
          return $r;
        })([["auto", "Less each few days, as the story goes"], ["full", "All of it, all summer"], ["greek", "None: just Greek"]]));
        return null;
      };
      return [["How to play", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["You", $attr(self, "show_sheet")], ["Grammar notes", $attr(self, "show_notes")], ["Help with the Greek...", choose], [$fmt1("Greek voice %s", (($T(self.voice.off) || !$T(self.voice.cmd)) ? "on" : "off")), $attr(self, "toggle_voice")]];
    },
    you_tile: function () {
      const self = this;
      return "you";
    },
    mob_tile: function (m) {
      const self = this;
      let goal, mark;
      goal = self.goal();
      mark = ((self.role_step(m.role) != null) || ($T(goal) ? $and(goal.get("back"), () => $eq($get(goal, "role"), m.role)) : goal));
      return ($T(mark) ? (m.role + "!") : m.role);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      if ($in([x, y], a.links)) {
        return "#ffd860";
      }
      return ((t === "roof" || t === "roof_edge") ? "#7890b0" : $get(self.avg, t));
    },
    map_title: function (a) {
      const self = this;
      return $fmt("%s   %s", [a.name, self.t("(yellow: doors; any key closes)", "")]);
    },
    light_radius: function () {
      const self = this;
      return null;
    },
    compute_visible: function () {
      const self = this;
      let px, py, cols, rows;
      { const $757 = self.pos, $758 = $slice(self.view, null, 2);
        const $759 = $u($757);
        px = $759[0];
        py = $759[1];
        const $760 = $u($758);
        cols = $760[0];
        rows = $760[1];
      }
      return (() => {
        const $r = new $S();
        let y, x;
        for (let $762 = (py - Math.floor(rows / 2)), $762e = ((py + Math.floor(rows / 2)) + 1); $762 < $762e; $762 += 1) {
          y = $762;
          for (let $763 = (px - Math.floor(cols / 2)), $763e = ((px + Math.floor(cols / 2)) + 1); $763 < $763e; $763 += 1) {
            x = $763;
            if (!($T(self.area.inside(x, y)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
    },
    where_text: function () {
      const self = this;
      let a, gr, en, x, y;
      a = self.area;
      if ((a.kind !== "city")) {
        {
          const $764 = $slice($get(SITES, a.site), null, 2);
          const $765 = $u($764);
          gr = $765[0];
          en = $765[1];
        }
      } else {
        {
          const $766 = self.pos;
          const $767 = $u($766);
          x = $767[0];
          y = $767[1];
        }
        {
          const $768 = ((y < 10) ? ["το βουνό", "the hill"] : ((y < 17) ? ["ο πάνω δρόμος", "the upper street"] : ((y < 21) ? ["ο κάτω δρόμος", "the lower street"] : (((x < 19) && (y > 26)) ? ["η παραλία", "the beach"] : ((y > 25) ? ["το λιμάνι", "the harbour"] : (((15 <= x) && (x < 34)) ? ["η πλατεία", "the square"] : ["ο κήπος", "the gardens"]))))));
          const $769 = $u($768);
          gr = $769[0];
          en = $769[1];
        }
      }
      return ($ge(self.level(), GLOSS) ? cap(gr) : $fmt("%s (%s)", [cap(gr), en]));
    },
    render_chrome: function () {
      const self = this;
      let st, n, gr, en, lines, tune;
      { const $770 = self.st, $771 = self.names();
        st = $770;
        n = $771;
      }
      self.shell.set_status(self.where_text());
      self.shell.set_clock(self.date_text());
      {
        const $772 = self.rank();
        const $773 = $u($772);
        gr = $773[0];
        en = $773[1];
      }
      lines = [$get(n, "me"), $add(gr, ($ge(self.level(), GLOSS) ? "" : $fmt1(" (%s)", en))), "", $fmt("%s: %d", [$get($n.split(self.ask("words"), "  ("), 0), $b.len($get(st, "words"))]), $fmt("%s: %d/24", [$get($n.split(self.ask("pebbles"), "  ("), 0), $b.len($get(st, "letters"))]), $fmt1("€%d", $get(st, "euro")), "", (self.ask("todo") + ":")];
      lines = $iadd(lines, $slice(self.todo(), null, 3));
      self.show_panel(lines);
      self.shell.set_condition("");
      if ((self.overlay === "lesson")) {
        tune = ((($get(st, "ch") === 12) && ($get(st, "phase") === "course")) ? "dance" : "lesson");
      } else if ((($get(st, "phase") !== "course") || $in(self.overlay, ["won", "ending"]))) {
        tune = "sea";
      } else if (($get(st, "ch") === 12)) {
        tune = "dance";
      } else if ((self.area.site === "home")) {
        tune = "home";
      } else if (((self.area.kind === "city") && ($get(self.pos, 1) > 25))) {
        tune = "sea";
      } else {
        tune = "village";
      }
      self.sound.tune = tune;
      return null;
    },
  });
  $M.Game = Game;
}
