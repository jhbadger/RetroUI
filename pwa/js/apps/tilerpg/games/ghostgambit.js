// Written by tools/port_tilerpg.py from the Python TileRPG game ghostgambit: change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $caught, $class, $d, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  $req("shell").use($M);
  let datetime, math, random, re, time, deque, tilerpg, blank, cap, DIRS, HOME_DIR, wrap, art_pixels, bookshelf, disc, grid_of, mix, planks, rect, roof, shade, speckle, stone_blocks, F, MONO, keys, SAVE_FILE, DAY, START, WEEKDAYS, T0, SCHOOL_OUT, CURFEW, LATE, BEDTIME, TOWN_DAY, REGION_DAY, NATION_DAY, SEASON_END, turn_at, CITY_GROUND, INSIDE_FLOOR, WALKABLE, WATER, OPAQUE, SPRITES, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING, MATE, INF, VALUES, PIECE_LETTERS, PIECE_NAMES, _steps, _rays, KNIGHT_MOVES, KING_MOVES, ORTHO, DIAG, CENTRE, mc_initial, mc_from_rows, attacked, in_check, gen_moves, move_from, move_to, make_move, unmake_move, legal_moves, after_move, evaluate, material, Timeout, Searcher, best_move, square_name, move_name, position_key, mates_in, gains, play_style, DOBROMIR_PLAYS, MANNERS, taste, rattled, choose_move, GLANCE, STARE, chances, worth, weigh, replay_line, why_bad, why_good, PUZZLES, LESSONS, BASICS, lone_path, BOOKS, ODDS, ODDS_STYLE, HAIR, STYLES, EYES, JACKETS, SKIN, SKINS, FAVOURITE, BOY_NAMES, GIRL_NAMES, PERSON_SHAPES, EYE, person, GHOST, PEOPLE, ANIMAL_SHAPES, ANIMAL_ART, kid_rows, player_art, PIECE_SHAPES, PIECE_COLOURS, LIGHT_SQ, DARK_SQ, BOARD_EDGE, piece_pixels, PIECE_PIXELS, board_picture, grass, gravel, window_in, papered, SIGNS, draw_sign, draw_terrain, TERRAIN, ANIMATED_TERRAIN, ART, FX, ITEMS_ON_MAP, all_tiles, Area, Mob, CITY_W, CITY_H, NORTH_ROOF, NORTH_FRONT, NORTH_WALK, ROAD, SOUTH_WALK, SOUTH_FRONT, SOUTH_ROOF, BACK, RIVER, RAILS, SITES, MAP_LABELS, CHURCH, CHURCHYARD, GRAVE, STATUE, PAVILION, PARK_TABLES, POND, CITY_SPOTS, make_city, ROOM_TILES, ROOMS, ROOM_NAMES, FLOOR_OF, KEEPER, STAIRS, AWAY, make_interior, ROLES, FIXED_NAMES, ROAMERS, ANIMALS, WEEK, SCHEDULE, SPECIAL, KIDS, CLUB_KIDS, FRIEND, ENEMY, SHOP, ITEM_TEXT, ITEM_NAMES, GIFTS, TOURS, TOUR_ORDER, FIRST, LAST, generate_world, fill, make_person, TALK, DOBROMIR_STORY, DOBROMIR_ON, GHOST_COMMENTS, INTRO, FOUND, KAZIMIR_MEETS, MUSEUM_PAGE, GRAVE_PAGE, BABICKA_STORY, KAZIMIR_CARD, MUSIC, TITLE, BANNER, BANNER_FONT, BUTTON_WIDTH, MENU_SELECT, BOXED, PANEL, LOG_BG, INK, INK_DIM, ACCENT, GOOD, BAD, TALK_C, GHOST_C, LOG_TAGS, PAGED, SCENES, FINAL_KEPT, FINAL_BROKE, FINAL_PLAIN, AFTERWARDS, HELP, Game;
  datetime = $req("datetime");
  $M.datetime = datetime;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  time = $req("time");
  $M.time = time;
  deque = $req("collections").deque;
  $M.deque = deque;
  tilerpg = $req("tilerpg");
  $M.tilerpg = tilerpg;
  blank = $req("core").blank;
  cap = $req("core").cap;
  DIRS = $req("core").DIRS;
  HOME_DIR = $req("shell").HOME_DIR;
  wrap = $req("core").wrap;
  $M.blank = blank;
  $M.cap = cap;
  $M.DIRS = DIRS;
  $M.HOME_DIR = HOME_DIR;
  $M.wrap = wrap;
  art_pixels = $req("art").art_pixels;
  bookshelf = $req("art").bookshelf;
  disc = $req("art").disc;
  grid_of = $req("art").grid_of;
  mix = $req("art").mix;
  planks = $req("art").planks;
  rect = $req("art").rect;
  roof = $req("art").roof;
  shade = $req("art").shade;
  speckle = $req("art").speckle;
  stone_blocks = $req("art").stone_blocks;
  $M.art_pixels = art_pixels;
  $M.bookshelf = bookshelf;
  $M.disc = disc;
  $M.grid_of = grid_of;
  $M.mix = mix;
  $M.planks = planks;
  $M.rect = rect;
  $M.roof = roof;
  $M.shade = shade;
  $M.speckle = speckle;
  $M.stone_blocks = stone_blocks;
  F = $req("ui").F;
  MONO = $req("ui").MONO;
  $M.F = F;
  $M.MONO = MONO;
  keys = $req("game").keys;
  $M.keys = keys;
  SAVE_FILE = "ghostgambit";
  $M.SAVE_FILE = SAVE_FILE;
  DAY = 1440;
  $M.DAY = DAY;
  START = datetime.datetime(2023, 10, 2, 14, 30);
  $M.START = START;
  WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  $M.WEEKDAYS = WEEKDAYS;
  T0 = ((14 * 60) + 30);
  $M.T0 = T0;
  SCHOOL_OUT = ((14 * 60) + 30);
  $M.SCHOOL_OUT = SCHOOL_OUT;
  CURFEW = (21 * 60);
  $M.CURFEW = CURFEW;
  LATE = ((21 * 60) + 30);
  $M.LATE = LATE;
  BEDTIME = (19 * 60);
  $M.BEDTIME = BEDTIME;
  { const $1 = 5, $2 = 12, $3 = 19;
    TOWN_DAY = $1;
    REGION_DAY = $2;
    NATION_DAY = $3;
  }
  $M.TOWN_DAY = TOWN_DAY;
  $M.REGION_DAY = REGION_DAY;
  $M.NATION_DAY = NATION_DAY;
  SEASON_END = 21;
  $M.SEASON_END = SEASON_END;
  turn_at = (day, minute) => {
    return ($add($mul(day, DAY), minute) - T0);
  };
  $M.turn_at = turn_at;
  CITY_GROUND = new $S(["road", "sidewalk", "grass", "path", "plaza", "flowers", "bridge", "rail_crossing", "pavilion", "leaves", "churchyard", "crossing", "gate"]);
  $M.CITY_GROUND = CITY_GROUND;
  INSIDE_FLOOR = new $S(["boards", "parquet", "lino", "tiles", "carpet", "rug", "stone_floor", "red_carpet"]);
  $M.INSIDE_FLOOR = INSIDE_FLOOR;
  WALKABLE = $bits("|", $bits("|", CITY_GROUND, INSIDE_FLOOR), new $S(["exit", "stairs_up", "stairs_down"]));
  $M.WALKABLE = WALKABLE;
  WATER = new $S(["water"]);
  $M.WATER = WATER;
  OPAQUE = $d(["city", $bits("|", new $S(["wall_log", "wall_yellow", "wall_kiosk", "wall_school", "wall_church", "wall_columns", "wall_pink", "wall_museum", "wall_panel", "wall_brick", "roof_red", "roof_green", "roof_tin", "roof_flat", "roof_church", "dome", "door", "tree", "birch", "fir", "hedge"]), (($4) => {
    const $r = new $S();
    let s;
    for (const $5 of $4) {
      s = $5;
      $r.add(("sign_" + s));
    }
    return $r;
  })(["bakery", "news", "school", "chess", "books", "museum", "train"])), "inside", new $S(["wall", "wall_grand", "window", "window_grand", "bookcase", "boxes", "trophies", "portrait", "noticeboard", "blackboard", "stove", "wardrobe", "timetable"])]);
  $M.OPAQUE = OPAQUE;
  SPRITES = new $S();
  $M.SPRITES = SPRITES;
  { const $6 = 1, $7 = 2, $8 = 3, $9 = 4, $10 = 5, $11 = 6;
    PAWN = $6;
    KNIGHT = $7;
    BISHOP = $8;
    ROOK = $9;
    QUEEN = $10;
    KING = $11;
  }
  $M.PAWN = PAWN;
  $M.KNIGHT = KNIGHT;
  $M.BISHOP = BISHOP;
  $M.ROOK = ROOK;
  $M.QUEEN = QUEEN;
  $M.KING = KING;
  MATE = 100000;
  $M.MATE = MATE;
  INF = 1000000;
  $M.INF = INF;
  VALUES = [0, 100, 300, 320, 500, 900, 0];
  $M.VALUES = VALUES;
  PIECE_LETTERS = " PNBRQK";
  $M.PIECE_LETTERS = PIECE_LETTERS;
  PIECE_NAMES = ["", "pawn", "knight", "bishop", "rook", "queen", "king"];
  $M.PIECE_NAMES = PIECE_NAMES;
  _steps = (sq, steps) => {
    let r, c;
    {
      const $12 = $b.divmod(sq, 5);
      const $13 = $u($12);
      r = $13[0];
      c = $13[1];
    }
    return $b.tuple((($14) => {
      const $r = [];
      let dr, dc;
      for (const $15 of $14) {
        const $16 = $u($15);
        dr = $16[0];
        dc = $16[1];
        if (!(((($17) => (0 <= $17) && ($17 <= 4))($add(r, dr)) && (($18) => (0 <= $18) && ($18 <= 4))($add(c, dc))))) continue;
        $r.push($add($add($mul($add(r, dr), 5), c), dc));
      }
      return $r;
    })(steps));
  };
  $M._steps = _steps;
  _rays = (sq, dirs) => {
    let r, c, out, dr, dc, ray, nr, nc;
    {
      const $19 = $b.divmod(sq, 5);
      const $20 = $u($19);
      r = $20[0];
      c = $20[1];
    }
    out = [];
    for (const $21 of dirs) {
      const $22 = $u($21);
      dr = $22[0];
      dc = $22[1];
      { const $23 = [], $24 = $add(r, dr), $25 = $add(c, dc);
        ray = $23;
        nr = $24;
        nc = $25;
      }
      while ((((0 <= nr) && (nr <= 4)) && ((0 <= nc) && (nc <= 4)))) {
        $n.append(ray, $add($mul(nr, 5), nc));
        { const $26 = $add(nr, dr), $27 = $add(nc, dc);
          nr = $26;
          nc = $27;
        }
      }
      if ($T(ray)) {
        $n.append(out, $b.tuple(ray));
      }
    }
    return $b.tuple(out);
  };
  $M._rays = _rays;
  KNIGHT_MOVES = $b.tuple((() => {
    const $r = [];
    let s;
    for (let $29 = 0, $29e = 25; $29 < $29e; $29 += 1) {
      s = $29;
      $r.push(_steps(s, [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]));
    }
    return $r;
  })());
  $M.KNIGHT_MOVES = KNIGHT_MOVES;
  KING_MOVES = $b.tuple((() => {
    const $r = [];
    let s;
    for (let $31 = 0, $31e = 25; $31 < $31e; $31 += 1) {
      s = $31;
      $r.push(_steps(s, [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]]));
    }
    return $r;
  })());
  $M.KING_MOVES = KING_MOVES;
  ORTHO = $b.tuple((() => {
    const $r = [];
    let s;
    for (let $33 = 0, $33e = 25; $33 < $33e; $33 += 1) {
      s = $33;
      $r.push(_rays(s, [[-1, 0], [1, 0], [0, -1], [0, 1]]));
    }
    return $r;
  })());
  $M.ORTHO = ORTHO;
  DIAG = $b.tuple((() => {
    const $r = [];
    let s;
    for (let $35 = 0, $35e = 25; $35 < $35e; $35 += 1) {
      s = $35;
      $r.push(_rays(s, [[-1, -1], [-1, 1], [1, -1], [1, 1]]));
    }
    return $r;
  })());
  $M.DIAG = DIAG;
  CENTRE = $b.tuple((() => {
    const $r = [];
    let s;
    for (let $37 = 0, $37e = 25; $37 < $37e; $37 += 1) {
      s = $37;
      $r.push(((4 - Math.abs((Math.floor(s / 5) - 2))) - Math.abs(($modn(s, 5) - 2))));
    }
    return $r;
  })());
  $M.CENTRE = CENTRE;
  mc_initial = (odds = 0) => {
    let back, b, c;
    back = [ROOK, KNIGHT, BISHOP, QUEEN, KING];
    b = $mul([0], 27);
    for (let $38 = 0, $38e = 5; $38 < $38e; $38 += 1) {
      c = $38;
      $set(b, c, -$get(back, c));
      $set(b, (5 + c), -PAWN);
      $set(b, (15 + c), PAWN);
      $set(b, (20 + c), $get(back, c));
    }
    { const $39 = 24, $40 = 4;
      $set(b, 25, $39);
      $set(b, 26, $40);
    }
    if ($T(odds)) {
      $set(b, $n.index(back, odds), 0);
    }
    return b;
  };
  $M.mc_initial = mc_initial;
  mc_from_rows = (rows) => {
    let b, r, row, s, c, ch, k;
    b = $mul([0], 27);
    { let $41n = 0; for (const $41 of rows) {
      r = $41n++;
      row = $41;
      { let $42n = 0; for (const $42 of row) {
        c = $42n++;
        ch = $42;
        if (($in($n.upper(ch), "PNBRQK") && (ch !== " "))) {
          k = $n.index(PIECE_LETTERS, $n.upper(ch));
          $set(b, ((r * 5) + c), ($T($n.isupper(ch)) ? k : -k));
        }
      } }
    } }
    for (let $43 = 0, $43e = 25; $43 < $43e; $43 += 1) {
      s = $43;
      if (($get(b, s) === KING)) {
        $set(b, 25, s);
      } else if (($get(b, s) === -KING)) {
        $set(b, 26, s);
      }
    }
    return b;
  };
  $M.mc_from_rows = mc_from_rows;
  attacked = (b, sq, s) => {
    let x, rook, queen, bishop, ray, r, c, pr, pawn, p;
    for (const $44 of $get(KNIGHT_MOVES, sq)) {
      x = $44;
      if ($eq($get(b, x), $mul(s, KNIGHT))) {
        return true;
      }
    }
    for (const $45 of $get(KING_MOVES, sq)) {
      x = $45;
      if ($eq($get(b, x), $mul(s, KING))) {
        return true;
      }
    }
    { const $46 = $mul(s, ROOK), $47 = $mul(s, QUEEN), $48 = $mul(s, BISHOP);
      rook = $46;
      queen = $47;
      bishop = $48;
    }
    for (const $49 of $get(ORTHO, sq)) {
      ray = $49;
      for (const $50 of ray) {
        x = $50;
        p = $get(b, x);
        if ($T(p)) {
          if (($eq(p, rook) || $eq(p, queen))) {
            return true;
          }
          break;
        }
      }
    }
    for (const $51 of $get(DIAG, sq)) {
      ray = $51;
      for (const $52 of ray) {
        x = $52;
        p = $get(b, x);
        if ($T(p)) {
          if (($eq(p, bishop) || $eq(p, queen))) {
            return true;
          }
          break;
        }
      }
    }
    {
      const $53 = $b.divmod(sq, 5);
      const $54 = $u($53);
      r = $54[0];
      c = $54[1];
    }
    pr = $add(r, s);
    if (((0 <= pr) && (pr <= 4))) {
      pawn = $mul(s, PAWN);
      if (((c > 0) && $eq($get(b, ($add($mul(pr, 5), c) - 1)), pawn))) {
        return true;
      }
      if (((c < 4) && $eq($get(b, ($add($mul(pr, 5), c) + 1)), pawn))) {
        return true;
      }
    }
    return false;
  };
  $M.attacked = attacked;
  in_check = (b, s) => {
    return attacked(b, $get(b, ((s > 0) ? 25 : 26)), -s);
  };
  $M.in_check = in_check;
  gen_moves = (b, s, captures = false) => {
    let out, add, sq, kind, r, c, nr, promo, to, rays, ray, q;
    out = [];
    add = $attr(out, "append");
    for (let $55 = 0, $55e = 25; $55 < $55e; $55 += 1) {
      sq = $55;
      kind = $mul($get(b, sq), s);
      if ((kind <= 0)) {
        continue;
      }
      if ((kind === PAWN)) {
        {
          const $56 = $b.divmod(sq, 5);
          const $57 = $u($56);
          r = $57[0];
          c = $57[1];
        }
        nr = $sub(r, s);
        if (!(((0 <= nr) && (nr <= 4)))) {
          continue;
        }
        promo = ((nr === 0 || nr === 4) ? 1024 : 0);
        to = $add($mul(nr, 5), c);
        if ((($get(b, to) === 0) && (!$T(captures) || promo))) {
          add(((sq + $mul(32, to)) + promo));
        }
        if (((c > 0) && ($mul($get(b, (to - 1)), s) < 0))) {
          add(((sq + (32 * (to - 1))) + promo));
        }
        if (((c < 4) && ($mul($get(b, (to + 1)), s) < 0))) {
          add(((sq + (32 * (to + 1))) + promo));
        }
      } else if (((kind === KNIGHT) || (kind === KING))) {
        for (const $58 of $get(((kind === KNIGHT) ? KNIGHT_MOVES : KING_MOVES), sq)) {
          to = $58;
          q = $mul($get(b, to), s);
          if (((q < 0) || ((q === 0) && !$T(captures)))) {
            add((sq + $mul(32, to)));
          }
        }
      } else {
        rays = [];
        if ((kind !== BISHOP)) {
          rays = $iadd(rays, $get(ORTHO, sq));
        }
        if ((kind !== ROOK)) {
          rays = $iadd(rays, $get(DIAG, sq));
        }
        for (const $59 of rays) {
          ray = $59;
          for (const $60 of ray) {
            to = $60;
            q = $mul($get(b, to), s);
            if ((q === 0)) {
              if (!$T(captures)) {
                add((sq + $mul(32, to)));
              }
            } else {
              if ((q < 0)) {
                add((sq + $mul(32, to)));
              }
              break;
            }
          }
        }
      }
    }
    return out;
  };
  $M.gen_moves = gen_moves;
  move_from = (m) => {
    return (m & 31);
  };
  $M.move_from = move_from;
  move_to = (m) => {
    return ((m >> 5) & 31);
  };
  $M.move_to = move_to;
  make_move = (b, m, s) => {
    let fr, to, p, captured;
    { const $61 = (m & 31), $62 = ((m >> 5) & 31);
      fr = $61;
      to = $62;
    }
    { const $63 = $get(b, fr), $64 = $get(b, to);
      p = $63;
      captured = $64;
    }
    $set(b, to, ((m >= 1024) ? $mul(s, QUEEN) : p));
    $set(b, fr, 0);
    if (($mul(p, s) === KING)) {
      $set(b, ((s > 0) ? 25 : 26), to);
    }
    return captured;
  };
  $M.make_move = make_move;
  unmake_move = (b, m, s, captured) => {
    let fr, to, p;
    { const $65 = (m & 31), $66 = ((m >> 5) & 31);
      fr = $65;
      to = $66;
    }
    p = ((m >= 1024) ? $mul(s, PAWN) : $get(b, to));
    { const $67 = p, $68 = captured;
      $set(b, fr, $67);
      $set(b, to, $68);
    }
    if (($mul(p, s) === KING)) {
      $set(b, ((s > 0) ? 25 : 26), fr);
    }
    return null;
  };
  $M.unmake_move = unmake_move;
  legal_moves = (b, s) => {
    let out, m, c;
    b = $b.list(b);
    out = [];
    for (const $69 of gen_moves(b, s)) {
      m = $69;
      c = make_move(b, m, s);
      if (!($T(in_check(b, s)))) {
        $n.append(out, m);
      }
      unmake_move(b, m, s, c);
    }
    return out;
  };
  $M.legal_moves = legal_moves;
  after_move = (b, m, s) => {
    let nb;
    nb = $b.list(b);
    make_move(nb, m, s);
    return nb;
  };
  $M.after_move = after_move;
  evaluate = (b, s) => {
    let v, sq, p, kind, x, r;
    v = 0;
    for (let $70 = 0, $70e = 25; $70 < $70e; $70 += 1) {
      sq = $70;
      p = $get(b, sq);
      if (!$T(p)) {
        continue;
      }
      kind = ((p > 0) ? p : -p);
      x = $get(VALUES, kind);
      if ((kind === PAWN)) {
        r = Math.floor(sq / 5);
        x = (x + (12 * ((p > 0) ? (3 - r) : (r - 1))));
      } else if (((kind === KNIGHT) || (kind === BISHOP))) {
        x = $iadd(x, $mul(6, $get(CENTRE, sq)));
      } else if ((kind === QUEEN)) {
        x = $iadd(x, $mul(2, $get(CENTRE, sq)));
      }
      v = (v + ((p > 0) ? x : -x));
    }
    return $mul(v, s);
  };
  $M.evaluate = evaluate;
  material = (b, s) => {
    let v, sq, p;
    v = 0;
    for (let $71 = 0, $71e = 25; $71 < $71e; $71 += 1) {
      sq = $71;
      p = $get(b, sq);
      if ($T(p)) {
        v = (v + (($mul(p, s) > 0) ? $get(VALUES, $b.abs(p)) : -($get(VALUES, $b.abs(p)))));
      }
    }
    return v;
  };
  $M.material = material;
  Timeout = (what = "") => $err("Timeout", what);
  $M.Timeout = Timeout;
  Searcher = $class("Searcher", null, {
    __init__: $f(function (deadline = null) {
      const self = this;
      self.deadline = deadline;
      self.nodes = 0;
      return null;
    }, ["deadline"]),
    tick: function () {
      const self = this;
      self.nodes = (self.nodes + 1);
      if (($T(self.deadline) && !((self.nodes & 255)) && $gt(time.monotonic(), self.deadline))) {
        throw Timeout();
      }
      return null;
    },
    order: $static((b, moves) => {
      let key;
      key = (m) => {
        let victim, v;
        victim = $get(b, ((m >> 5) & 31));
        v = ((m >= 1024) ? 2000 : 0);
        if ($T(victim)) {
          v = (v + ($mul(10, $get(VALUES, $b.abs(victim))) - $b.abs($get(b, (m & 31)))));
        }
        return -v;
      };
      $n.sort(moves, key, null);
      return moves;
    }),
    quiesce: function (b, s, alpha, beta, depth) {
      const self = this;
      let stand, m, c, v;
      self.tick();
      stand = evaluate(b, s);
      if (($ge(stand, beta) || (depth === 0))) {
        return stand;
      }
      if ($gt(stand, alpha)) {
        alpha = stand;
      }
      for (const $72 of self.order(b, gen_moves(b, s, true))) {
        m = $72;
        c = make_move(b, m, s);
        if ($T(in_check(b, s))) {
          unmake_move(b, m, s, c);
          continue;
        }
        v = -(self.quiesce(b, -s, -beta, -alpha, (depth - 1)));
        unmake_move(b, m, s, c);
        if ((v >= beta)) {
          return v;
        }
        if ((v > alpha)) {
          alpha = v;
        }
      }
      return alpha;
    },
    search: function (b, s, depth, alpha, beta, ply) {
      const self = this;
      let best, n, m, c, v;
      if ((depth <= 0)) {
        return self.quiesce(b, s, alpha, beta, 6);
      }
      self.tick();
      { const $73 = -INF, $74 = 0;
        best = $73;
        n = $74;
      }
      for (const $75 of self.order(b, gen_moves(b, s))) {
        m = $75;
        c = make_move(b, m, s);
        if ($T(in_check(b, s))) {
          unmake_move(b, m, s, c);
          continue;
        }
        v = -(self.search(b, -s, (depth - 1), -beta, -$max2(alpha, best), (ply + 1)));
        unmake_move(b, m, s, c);
        n = (n + 1);
        if ((v > best)) {
          best = v;
          if ((best >= beta)) {
            break;
          }
        }
      }
      if (n) {
        return best;
      }
      return ($T(in_check(b, s)) ? (ply - MATE) : 0);
    },
    root: function (b, s, moves, depth) {
      const self = this;
      let out, m, c, v;
      b = $b.list(b);
      out = [];
      for (const $76 of moves) {
        m = $76;
        c = make_move(b, m, s);
        v = -(self.search(b, -s, (depth - 1), -INF, INF, 1));
        unmake_move(b, m, s, c);
        $n.append(out, [v, m]);
      }
      $n.sort(out, ((e) => -$get(e, 0)), null);
      return out;
    },
  });
  $M.Searcher = Searcher;
  best_move = (b, s, depth = 4, ms = null, margin = 0, rng = random) => {
    let moves, srch, best, score, bb, scored, top, v, m, d, alpha, it, c;
    moves = legal_moves(b, s);
    if (!$T(moves)) {
      return [null, 0];
    }
    rng.shuffle(moves);
    if ((ms == null)) {
      scored = Searcher().root(b, s, moves, depth);
      top = $get($get(scored, 0), 0);
      if ((top > (MATE - 100))) {
        margin = 0;
      }
      {
        const $79 = rng.choice((($77) => {
        const $r = [];
        let e;
        for (const $78 of $77) {
          e = $78;
          if (!($ge($get(e, 0), $sub(top, margin)))) continue;
          $r.push(e);
        }
        return $r;
      })(scored));
        const $80 = $u($79);
        v = $80[0];
        m = $80[1];
      }
      return [m, v];
    }
    srch = Searcher((time.monotonic() + (ms / 1000.0)));
    { const $81 = $get(moves, 0), $82 = 0;
      best = $81;
      score = $82;
    }
    bb = $b.list(b);
    try {
      for (let $83 = 1, $83e = (depth + 1); $83 < $83e; $83 += 1) {
        d = $83;
        { const $84 = -INF, $85 = null;
          alpha = $84;
          it = $85;
        }
        for (const $86 of moves) {
          m = $86;
          c = make_move(bb, m, s);
          try {
            v = -(srch.search(bb, -s, (d - 1), -INF, -alpha, 1));
          } finally {
            unmake_move(bb, m, s, c);
          }
          if (((it == null) || $gt(v, alpha))) {
            { const $87 = v, $88 = m;
              alpha = $87;
              it = $88;
            }
          }
        }
        { const $89 = it, $90 = alpha;
          best = $89;
          score = $90;
        }
        $n.remove(moves, best);
        $n.insert(moves, 0, best);
        if (($b.abs(score) > (MATE - 100))) {
          break;
        }
      }
    } catch ($e) {
      if (!$caught($e, ["Timeout"])) throw $e;
    }
    return [best, score];
  };
  $M.best_move = best_move;
  square_name = (sq) => {
    return $add($get("abcde", $mod(sq, 5)), $b.str((5 - Math.floor(sq / 5))));
  };
  $M.square_name = square_name;
  move_name = (b, m, s) => {
    let fr, to, kind, after, check;
    { const $91 = move_from(m), $92 = move_to(m);
      fr = $91;
      to = $92;
    }
    kind = $b.abs($get(b, fr));
    after = after_move(b, m, s);
    check = in_check(after, -s);
    return $fmt("%s%s%s%s%s%s", [((kind === PAWN) ? "" : $get(PIECE_LETTERS, kind)), square_name(fr), ($T($get(b, to)) ? "x" : "-"), square_name(to), ((m >= 1024) ? "=Q" : ""), (!$T(check) ? "" : ($T(legal_moves(after, -s)) ? "+" : "#"))]);
  };
  $M.move_name = move_name;
  position_key = (b, s) => {
    return $add($n.join(",", (($93) => {
      const $r = [];
      let v;
      for (const $94 of $93) {
        v = $94;
        $r.push($b.str(v));
      }
      return $r;
    })($slice(b, null, 25))), $fmt1("/%d", s));
  };
  $M.position_key = position_key;
  mates_in = (b, s, n) => {
    let m, nb, replies;
    for (const $95 of legal_moves(b, s)) {
      m = $95;
      nb = after_move(b, m, s);
      replies = legal_moves(nb, -s);
      if (!$T(replies)) {
        if ($T(in_check(nb, -s))) {
          return true;
        }
        continue;
      }
      if (((n > 1) && (($96) => {
        let r;
        for (const $97 of $96) {
          r = $97;
          if (!($T(mates_in(after_move(nb, r, -s), s, (n - 1))))) return false;
        }
        return true;
      })(replies))) {
        return true;
      }
    }
    return false;
  };
  $M.mates_in = mates_in;
  gains = (b, s, n, start = null) => {
    let best, m, nb, replies, v;
    if ((start == null)) {
      start = material(b, s);
    }
    best = -INF;
    for (const $98 of legal_moves(b, s)) {
      m = $98;
      nb = after_move(b, m, s);
      replies = legal_moves(nb, -s);
      if (!$T(replies)) {
        v = ($T(in_check(nb, -s)) ? INF : $sub(material(nb, s), start));
      } else if ((n === 1)) {
        v = $sub(material(nb, s), start);
      } else {
        v = $b.min((($99) => {
          const $r = [];
          let r;
          for (const $100 of $99) {
            r = $100;
            $r.push(gains(after_move(nb, r, -s), s, (n - 1), start));
          }
          return $r;
        })(replies));
      }
      best = $max2(best, v);
    }
    return best;
  };
  $M.gains = gains;
  play_style = (rating) => {
    let top, depth, ms, margin, blunder;
    for (const $101 of [[950, 1, null, 150, 0.25], [1050, 2, null, 90, 0.15], [1150, 2, null, 50, 0.1], [1250, 3, null, 45, 0.07], [1350, 3, null, 25, 0.05], [1450, 4, null, 20, 0.03], [1550, 4, null, 10, 0.02], [1650, 6, 600, 0, 0.01]]) {
      const $102 = $u($101);
      top = $102[0];
      depth = $102[1];
      ms = $102[2];
      margin = $102[3];
      blunder = $102[4];
      if ($lt(rating, top)) {
        return $d(["depth", depth, "ms", ms, "margin", margin, "blunder", blunder]);
      }
    }
    return $d(["depth", 8, "ms", 1100, "margin", 0, "blunder", 0.0]);
  };
  $M.play_style = play_style;
  DOBROMIR_PLAYS = $d(["depth", 9, "ms", 1400, "margin", 0, "blunder", 0.0]);
  $M.DOBROMIR_PLAYS = DOBROMIR_PLAYS;
  MANNERS = $d(["milena", [90, "charges: knights forward, and any check she can give"], "boba", [110, "takes whatever he can take, and shoves his pawns at you"], "yara", [70, "knows her openings, then swaps pieces off, the more so when she's behind"], "nadia", [90, "brings her queen out early"], "teo", [90, "leaves things for you to take, with something behind them"], "kazimir", [0, "plays the best move, every time; but an early check rattles him"], "matvej", [0, "always plays the same opening"]]);
  $M.MANNERS = MANNERS;
  taste = (who, b, m, s, score, ply) => {
    let fr, to, kind, victim, nb, v, home, sq, c, after;
    { const $103 = move_from(m), $104 = move_to(m);
      fr = $103;
      to = $104;
    }
    { const $105 = $b.abs($get(b, fr)), $106 = $b.abs($get(b, to));
      kind = $105;
      victim = $106;
    }
    nb = after_move(b, m, s);
    v = 0;
    if ((who === "milena")) {
      v = (v + ($T(in_check(nb, -s)) ? 70 : 0));
      v = (v + ((kind === KNIGHT) ? 60 : 0));
      v = (v + ((kind !== PAWN) ? $mul($mul(12, s), (Math.floor(fr / 5) - Math.floor(to / 5))) : 0));
    } else if ((who === "boba")) {
      v = (v + (victim ? 90 : ((kind === PAWN) ? 60 : 0)));
      v = (v + ($T(in_check(nb, -s)) ? 20 : 0));
    } else if ((who === "yara")) {
      if ((victim && ($b.abs($sub($get(VALUES, victim), $get(VALUES, kind))) <= 30))) {
        v = (v + ((material(b, s) >= 0) ? 80 : 120));
      }
    } else if ((who === "nadia")) {
      home = ((s > 0) ? 4 : 0);
      for (let $107 = 0, $107e = 25; $107 < $107e; $107 += 1) {
        sq = $107;
        if ($eq($get(nb, sq), $mul(QUEEN, s))) {
          if (((ply < 14) && (Math.floor(sq / 5) !== home))) {
            v = (v + 90);
          }
          v = (v + $mul(8, $b.sum((($108) => {
            const $r = [];
            let q;
            for (const $109 of $108) {
              q = $109;
              if (!((move_from(q) === sq))) continue;
              $r.push(1);
            }
            return $r;
          })(gen_moves(nb, s)))));
        }
      }
    } else if ((who === "teo")) {
      for (const $110 of legal_moves(nb, -s)) {
        c = $110;
        if ($T($get(nb, move_to(c)))) {
          after = after_move(nb, c, -s);
          if ((Searcher().search(after, s, 2, -INF, INF, 2) >= (score + 100))) {
            v = (v + 110);
            break;
          }
        }
      }
    }
    return v;
  };
  $M.taste = taste;
  rattled = (moves) => {
    return (($b.len(moves) <= 20) && (($111) => {
      let n;
      for (const $112 of $111) {
        n = $112;
        if ((($b.len(moves) >= n) && $n.endswith($get(moves, -n), "+"))) return true;
      }
      return false;
    })([1, 3, 5]));
  };
  $M.rattled = rattled;
  choose_move = (b, s, style, rng = random, moves = []) => {
    let who, ply, window, m, _, scored, half, top;
    { const $113 = style.get("manner"), $114 = $b.len(moves);
      who = $113;
      ply = $114;
    }
    if (((who === "kazimir") && $T(rattled(moves)))) {
      style = $dict(style, $d(["depth", 3, "ms", null, "margin", 30]));
    } else if (((who === "yara") && (ply < 6))) {
      style = $dict(style, $d(["depth", ($get(style, "depth") + 1), "blunder", 0]));
    } else if (((who === "matvej") && (ply < 6))) {
      style = $dict(style, $d(["blunder", 0]));
      rng = random.Random(position_key(b, s));
    }
    if (($T($get(style, "blunder")) && $lt(rng.random(), $get(style, "blunder")))) {
      scored = Searcher().root(b, s, legal_moves(b, s), 1);
      if ($T(scored)) {
        half = $slice(scored, null, Math.max(1, Math.floor(($b.len(scored) + 1) / 2)));
        return $get(rng.choice(half), 1);
      }
    }
    window = ($in(who, MANNERS) ? $get($get(MANNERS, who), 0) : 0);
    if (($T(window) && ($get(style, "ms") == null))) {
      scored = Searcher().root(b, s, legal_moves(b, s), $get(style, "depth"));
      if (($T(scored) && ($b.abs($get($get(scored, 0), 0)) < (MATE - 100)))) {
        top = $get($get(scored, 0), 0);
        return $get($b.max((($115) => {
          const $r = [];
          let v, m;
          for (const $116 of $115) {
            const $117 = $u($116);
            v = $117[0];
            m = $117[1];
            if (!($ge(v, $sub(top, window)))) continue;
            $r.push([$add($add(v, taste(who, b, m, s, v, ply)), $mul($mul(rng.random(), 3), $get(style, "margin"))), m]);
          }
          return $r;
        })(scored)), 1);
      }
    }
    {
      const $118 = best_move(b, s, $get(style, "depth"), $get(style, "ms"), $get(style, "margin"), rng);
      const $119 = $u($118);
      m = $119[0];
      _ = $119[1];
    }
    return m;
  };
  $M.choose_move = choose_move;
  { const $120 = [4, 120], $121 = [7, 300];
    GLANCE = $120;
    STARE = $121;
  }
  $M.GLANCE = GLANCE;
  $M.STARE = STARE;
  chances = (v) => {
    return (1 / (1 + Math.pow(10, (-($max2(-2000, $min2(2000, v))) / 400.0))));
  };
  $M.chances = chances;
  worth = (b, s, m, depth, ms) => {
    let nb;
    nb = after_move(b, m, s);
    if (!($T(legal_moves(nb, -s)))) {
      return ($T(in_check(nb, -s)) ? (MATE - 1) : 0);
    }
    return -($get(best_move(nb, -s, Math.max(1, (depth - 1)), ms), 1));
  };
  $M.worth = worth;
  weigh = (b, s, m, depth, ms) => {
    let best, _, top;
    {
      const $122 = best_move(b, s, depth, ms);
      const $123 = $u($122);
      best = $123[0];
      _ = $123[1];
    }
    if ($eq(best, m)) {
      return [best, chances(worth(b, s, best, depth, ms)), 0.0];
    }
    top = chances(worth(b, s, best, depth, ms));
    return [best, top, $sub(top, chances(worth(b, s, m, depth, ms)))];
  };
  $M.weigh = weigh;
  replay_line = (start, line) => {
    let out, b, s, m;
    { const $124 = [], $125 = $b.list(start), $126 = 1;
      out = $124;
      b = $125;
      s = $126;
    }
    for (const $127 of line) {
      m = $127;
      $n.append(out, [b, s]);
      { const $128 = after_move(b, m, s), $129 = -s;
        b = $128;
        s = $129;
      }
    }
    return out;
  };
  $M.replay_line = replay_line;
  why_bad = (b, s, m, name) => {
    let nb, reply, v, text, victim, n;
    nb = after_move(b, m, s);
    if (!($T(legal_moves(nb, -s)))) {
      return "That's stalemate: only a draw.";
    }
    {
      const $130 = best_move(nb, -s, 6, 400);
      const $131 = $u($130);
      reply = $131[0];
      v = $131[1];
    }
    text = move_name(nb, reply, -s);
    if ((v > (MATE - 100))) {
      n = Math.floor(((MATE - v) + 1) / 2);
      return $fmt("%s has %s, mate%s.", [name, text, ((n === 1) ? "" : $fmt1(" in %d", n))]);
    }
    victim = $b.abs($get(nb, move_to(reply)));
    if ((victim && $T($get(b, move_to(m))) && $eq(move_to(reply), move_to(m)))) {
      return $fmt("%s takes back with %s, and it wasn't worth it.", [name, text]);
    }
    if (victim) {
      return $fmt("%s has %s, taking a %s%s.", [name, text, $get(PIECE_NAMES, victim), ((reply >= 1024) ? " and making a queen" : "")]);
    }
    if ((reply >= 1024)) {
      return $fmt("%s has %s, and a new queen.", [name, text]);
    }
    return $fmt("%s answers %s, and %s.", [name, text, ((v > 60) ? "stands better" : ((v > -60) ? "the game is level" : "you've let some of your lead go"))]);
  };
  $M.why_bad = why_bad;
  why_good = (b, s, m, name) => {
    let v, nb, reply, _, victim, after, mine, n;
    v = worth(b, s, m, 6, 400);
    if ((v > (MATE - 100))) {
      n = (Math.floor((MATE - v) / 2) + 1);
      return $fmt1("It's mate%s.", ((n === 1) ? "" : $fmt1(" in %d", n)));
    }
    if ((m >= 1024)) {
      return "It makes a queen.";
    }
    nb = after_move(b, m, s);
    {
      const $132 = best_move(nb, -s, 6, 400);
      const $133 = $u($132);
      reply = $133[0];
      _ = $133[1];
    }
    if ((reply == null)) {
      return "It saves you with a stalemate.";
    }
    victim = $get(PIECE_NAMES, $b.abs($get(b, move_to(m))));
    if (($T(victim) && !((($134) => {
      let c;
      for (const $135 of $134) {
        c = $135;
        if ($eq(move_to(c), move_to(m))) return true;
      }
      return false;
    })(legal_moves(nb, -s))))) {
      return $fmt1("It takes a %s, and nothing can take back.", victim);
    }
    after = after_move(nb, reply, -s);
    {
      const $136 = best_move(after, s, 5, 300);
      const $137 = $u($136);
      mine = $137[0];
      _ = $137[1];
    }
    if ((mine == null)) {
      return "It holds out longest.";
    }
    return $fmt("If %s answers %s, you have %s.", [name, move_name(nb, reply, -s), move_name(after, mine, s)]);
  };
  $M.why_good = why_good;
  PUZZLES = $d(["L1a", [["k....", ".....", "..r..", ".....", ".N..K"], ["win", 1, 400], "Black's rook is standing where your knight can reach it."], "L1b", [["....k", ".....", ".....", ".q...", "B...K"], ["win", 1, 800], "The bishop slides on the diagonals. Look along them."], "L2a", [["k....", "pp...", ".....", ".....", "..K.R"], ["mate", 1], "The king's own pawns are his prison walls."], "L2b", [["..R..", ".....", ".b...", ".....", "..K.k"], ["mate", 1], "Your king guards the squares beside him, too."], "L3a", [[".k.q.", ".....", ".....", "....N", "K...."], ["win", 2, 500], "One knight, two targets. Find the square that sees both."], "L3b", [[".k...", "q....", "...K.", "p..QN", "....."], ["win", 2, 500], "The same trick, in a crowd."], "L4a", [[".....", ".P...", "b.k..", ".....", "....K"], ["promote"], "One step, and the pawn becomes a queen."], "L4b", [["k....", "..P..", ".....", "....r", "..K.."], ["promote"], "Promote, and the new queen gives check at once."], "L5a", [[".....", "k..K.", "..R..", "qR.N.", "....."], ["mate", 2], "Take something, with check; then finish him."], "L5b", [["..N..", ".....", ".Kp..", ".Qrk.", "....."], ["mate", 2], "The queen can take with check. Then look at the knight."], "L6a", [["K....", ".....", "..k.q", ".....", "R...."], ["win", 2, 400], "Check the king along the line, and see what stands behind him."], "L6b", [["Q....", "p....", "r...k", ".....", ".K..."], ["win", 2, 400], "One queen move that attacks two things at once."], "T1", [["K.k.N", "....P", ".....", ".....", "n...r"], ["win", 2, 400], "A knight check that also hits a rook."], "T2", [["N....", "K....", "..p..", "N....", ".k.r."], ["win", 2, 400], "Take, with check, and see what else you're hitting."], "T3", [["...Q.", ".k.Pp", ".....", "..n..", ".K..n"], ["win", 2, 400], "The queen checks, and looks down at a knight."], "T4", [[".K.k.", ".....", "...p.", "r..NN", "n...."], ["win", 2, 400], "Which knight, and where?"], "T5", [["..Brk", "..q..", "R....", ".K...", "N...."], ["win", 2, 400], "A rook check along a rank. What's behind the king?"], "E1", [[".....", ".P..K", ".....", "p....", ".k..."], ["promote"], "Race to the top."], "E2", [[".....", "r.k.P", ".....", "....K", "....."], ["promote"], "Can Black's rook stop it? Look carefully."], "E3", [[".....", ".KP..", "....k", "r..p.", "....."], ["promote"], "Promote, with check."], "E4", [["..N.k", "..K..", ".p...", "...p.", "..N.."], ["mate", 1], "Two knights, a king in the corner."], "M1a", [["....k", ".....", "....K", "R....", ".NnN."], ["mate", 1], "The rook to the top rank."], "M1b", [["...N.", ".R..P", "...K.", "....r", "....k"], ["mate", 1], "The bottom rank this time."], "M2a", [[".n.Q.", "..p..", "r....", "..K.k", "....."], ["mate", 1], "The queen, close to the king, protected by your own."], "M2b", [["n....", "....R", ".....", "K....", ".rk.."], ["win", 2, 400], "A rook check from behind, along the bottom rank."], "M3a", [[".....", ".....", "k.n..", "..K.Q", "....."], ["mate", 2], "A quiet queen move. No check!"], "M3b", [["...k.", ".P...", "....p", "..K..", ".N..."], ["mate", 2], "The king himself must step up."], "S1", [["...k.", "..R..", "...N.", "...K.", "...b."], ["mate", 2], "Dobromir's note: 'The king walks; the knight waits.'"], "S2", [[".B...", "..Kb.", "b..Q.", ".....", "..k.."], ["mate", 2], "Dobromir's note: 'Let him have one square. Only one.'"], "S3", [["...b.", ".B...", "..N..", "..b..", "k.K.."], ["mate", 2], "Dobromir's note: 'The bishop goes to the corner of the world.'"]]);
  $M.PUZZLES = PUZZLES;
  LESSONS = [["What is offered", "'Dobro. We begin at the beginning. Each piece moves as it was born to: the rook in lines, the bishop on diagonals, the queen both, the knight in his little leap, two and one. The king one step, always carefully. The pawn one step forward, and takes one step diagonally. On this board there is no double step for the pawn, no castling, nothing clever. Five squares by five. Everything is close, and everything is dangerous. Now: take what is offered.'", ["L1a", "L1b"], "'Good. A piece left alone is a piece given away. Never forget it, and never let them forget it.'"], ["Check and mate", "'When the king is attacked it is check, and he must escape. When he cannot, it is mate, and the game is over, however many pieces anyone has. On five squares the king has very few places to run. Find the move that takes the last of them away.'", ["L2a", "L2b"], "'Ha! You see? The board is small; the king is small. Mate is never far away. That is why the Princess loved it.'"], ["The knight's fork", "'The knight is a strange animal. He jumps, and he attacks in a circle, so he can attack two things at once: a fork. If one of them is the king, the other is yours.'", ["L3a", "L3b"], "'Two at once. Remember the shape of it. On this board the knight forks everything.'"], ["The pawn's long walk", "'The pawn is slow and small, and when he reaches the far side he becomes a queen. On a board of five squares the far side is only three steps away. Never stop counting the pawns.'", ["L4a", "L4b"], "'You see why I watch the pawns. Every pawn is a queen asleep.'"], ["Mate in two", "'Now think two moves. Take something, or give check, so that he has only one answer, and then strike. A master sees the second move before he plays the first.'", ["L5a", "L5b"], "'Two moves. Next year, three. In the end, all of them.'"], ["Skewers and double attacks", "'A skewer: check the king along a line, and when he steps aside, take what stood behind him. A double attack: one move, two threats. He can only answer one.'", ["L6a", "L6b"], "'That is all I can tell you in words. The rest is in your hands, and in a great many games.'"]];
  $M.LESSONS = LESSONS;
  BASICS = $d(["B1", [["p...p", ".....", "R...p", ".....", "....."], ["take", 3], "The rook. He goes in straight lines, as far as he likes, until something's in the way. If it's an enemy, he takes it, and stands where it stood. Take all three pawns.", "'Dobro! Straight and honest. That is a rook.'"], "B2", [["..p..", ".....", "p...p", ".....", "..B.."], ["take", 3], "The bishop. He goes as far as he likes too, but only on the diagonals. So he stays on one colour all his life, poor man. Take the pawns.", "'All on the dark squares, you see? He will never in his life see a light one.'"], "B3", [["p..p.", ".....", ".p..p", ".....", "Q...."], ["take", 4], "The queen. Rook and bishop in one: lines and diagonals, as far as she likes. She is worth nearly everything else together. Take the pawns.", "'Magnificent. Never lose her for nothing.'"], "B4", [["..p..", "....p", "..p..", ".....", ".N..."], ["take", 3], "The knight. Two squares in a line and one to the side, like a letter L. He's the only one who jumps: nothing is ever in his way. Take the pawns.", "'My favourite. Nobody ever sees him coming.'"], "B5", [[".....", ".....", "...p.", "..p..", "..K.."], ["take", 2], "The king. One step, any way he likes. But he may never step where he could be taken, and a pawn takes one step diagonally forward. (These come down the board.) The near pawn is guarded by the far one, so go round.", "'Carefully, carefully. That is how a king walks.'"], "B6", [[".....", ".....", ".pp..", ".....", "..P.."], ["promote"], "The pawn. One step straight forward, never back. But he takes diagonally, so a man in front of him blocks him. If he reaches the far side he becomes a queen. Take him there.", "'From the smallest to the greatest, in four steps.'"], "B7", [["r...k", ".....", ".N...", ".....", "K.B.."], ["answer"], "Now all together. Black's rook attacks your king: that is check, and you must answer it at once. Move the king away, or put something in between, or take the rook.", null]]);
  $M.BASICS = BASICS;
  lone_path = (b, promote = false) => {
    let seen, line, rest, pos, path, m, nb;
    { const $138 = new $S([$b.tuple(b)]), $139 = [[b, []]];
      seen = $138;
      line = $139;
    }
    while ($T(line)) {
      rest = [];
      for (const $140 of line) {
        const $141 = $u($140);
        pos = $141[0];
        path = $141[1];
        for (const $142 of legal_moves(pos, 1)) {
          m = $142;
          nb = after_move(pos, m, 1);
          if ($T(($T(promote) ? (m >= 1024) : ($b.min($slice(nb, null, 25)) >= 0)))) {
            return $add(path, [m]);
          }
          if (!$in($b.tuple(nb), seen)) {
            seen.add($b.tuple(nb));
            $n.append(rest, [nb, $add(path, [m])]);
          }
        }
      }
      line = rest;
    }
    return null;
  };
  $M.lone_path = lone_path;
  BOOKS = $d(["tactics", ["Tactics of the Small Board", 25, ["T1", "T2", "T3", "T4", "T5"], "a thin green book with a knight on the cover, much thumbed by somebody before you"], "endings", ["Endings on Five Squares", 30, ["E1", "E2", "E3", "E4"], "a red book of pawn races and corner mates"], "magazine1", ["Šahovnik, no. 40", 4, ["M1a", "M1b"], "this week's Šahovnik, the chess magazine, with a puzzle page"], "magazine2", ["Šahovnik, no. 41", 4, ["M2a", "M2b"], "this week's Šahovnik, with a puzzle page and a photograph of Kazimir Orlov"], "magazine3", ["Šahovnik, no. 42", 4, ["M3a", "M3b"], "this week's Šahovnik: 'Who will be champion?' and two hard puzzles"], "notebook", ["Sokol's Notebook", 0, ["S1", "S2", "S3"], "a reprint of Dobromir Sokol's own notebook of problems, from the museum: his handwriting, his little drawings"]]);
  $M.BOOKS = BOOKS;
  ODDS = [[QUEEN, "without his queen"], [ROOK, "without a rook"], [KNIGHT, "without a knight"], [0, "on even terms"]];
  $M.ODDS = ODDS;
  ODDS_STYLE = [$d(["depth", 2, "ms", null, "margin", 40, "blunder", 0.08]), $d(["depth", 3, "ms", null, "margin", 30, "blunder", 0.05]), $d(["depth", 3, "ms", null, "margin", 15, "blunder", 0.03]), $d(["depth", 5, "ms", 700, "margin", 0, "blunder", 0.0])];
  $M.ODDS_STYLE = ODDS_STYLE;
  HAIR = $d(["Black", "#1e1a20", "Brown", "#5a3a24", "Chestnut", "#8a4a22", "Blond", "#e8c868", "Red", "#c8502a", "Ash", "#b8b4a8"]);
  $M.HAIR = HAIR;
  STYLES = ["Short", "Long", "Braids", "Curly"];
  $M.STYLES = STYLES;
  EYES = $d(["Brown", "#5a3418", "Blue", "#3a78d8", "Green", "#3a9a4a", "Grey", "#7a8a98", "Hazel", "#8a7a2a"]);
  $M.EYES = EYES;
  JACKETS = $d(["Red", "#c83a3a", "Blue", "#3a5ac8", "Green", "#3a8a4a", "Yellow", "#e0b830", "Purple", "#7a4ab0", "Orange", "#e07a2a"]);
  $M.JACKETS = JACKETS;
  SKIN = ["#f6dcc4", "#f0cca8", "#e0b48c", "#c89870", "#a87850"];
  $M.SKIN = SKIN;
  SKINS = ["fair", "light", "golden", "olive", "brown"];
  $M.SKINS = SKINS;
  FAVOURITE = $d(["Knight", "'The knight! A poet's piece. He never goes in a straight line, and neither, I think, do you.'", "Bishop", "'The bishop. Patient, sly, sees a long way. Good.'", "Rook", "'The rook. Honest and strong. Every endgame belongs to the rook.'", "Queen", "'The queen, of course. Everyone loves the queen until they lose her.'", "Pawn", "'The pawn! Ha! Nobody ever says the pawn. I like you already.'"]);
  $M.FAVOURITE = FAVOURITE;
  BOY_NAMES = ["Mirek", "Bohdan", "Taras", "Pavel", "Lukas", "Danilo", "Matej", "Oleg", "Stepan", "Vanya", "Jurek", "Radek"];
  $M.BOY_NAMES = BOY_NAMES;
  GIRL_NAMES = ["Zora", "Olena", "Ksenia", "Vesna", "Darina", "Mila", "Hana", "Lada", "Irina", "Sonja", "Katya", "Ljuba"];
  $M.GIRL_NAMES = GIRL_NAMES;
  PERSON_SHAPES = $d(["k", ["................", "................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....kekkek.....", ".....kkkkkk.....", "......kkkk......", ".....cwwwwc.....", "....ccccbccc....", "....kcccbcck....", ".....ccccbc.....", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "g", ["................", "................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....kekkek.....", ".....kkkkkk.....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "....kccccccck...", ".....cccccc.....", "....pppppppp....", "....pppppppp....", ".....kk..kk.....", ".....ss..ss....."], "M", ["................", "......hhhh......", ".....hhhhhh.....", ".....hkkkkh.....", ".....kekkek.....", ".....kkkkkk.....", "......kkkk......", ".....cwttwc.....", "....ccwttwcc....", "...cccctcccccc..", "...cccbccccccc..", "...kccbcccccck..", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "W", ["................", "......hhhh......", ".....hhhhhh.....", "....hhkkkkhh....", "....hkekkekh....", "....hkkkkkkh....", "......kkkk......", ".....cwwwwc.....", "....cccccccc....", "...kcccccccck...", "...kcccbccccck..", ".....cccccc.....", "....pppppppp....", "...pppppppppp...", "...pppppppppp...", "....ss....ss...."], "O", ["................", "................", ".....hhhhhh.....", "....hhhhhhhh....", ".....kkkkkk.....", ".....kekkek.....", ".....kwwwwk.....", "......wwww......", ".....cccccc.....", "....cccccccc....", "...kccbcccccc...", "....ccbcccccc...", ".....pppppp.....", ".....pp..pp.....", ".....pp..pp.....", "....sss..sss...."], "A", ["................", "................", ".....hhhhhh.....", "....hhhhhhhh....", "....hhkkkkhh....", "....hkekkekh....", "....hhkkkkhh....", ".....hhtthh.....", ".....cccccc.....", "....cccccccc....", "...kccccccccck..", "....wwwwwwww....", "....wwwwwwww....", "...pppppppppp...", "...pppppppppp...", "....ss....ss...."], "D", ["................", ".....hhhhhh.....", "....hhhhhhhh....", "....hkkkkkkh....", "...hhkekkekhh...", "...h.kkkkkk.h...", "...h..kkkk..h...", ".....cllllc.....", "....ccllllcc....", "...cccclccbccc..", "..kccccccccbcck.", "...cccccccbccc..", "...ccccccccccc..", "....mmmmmmmmm...", ".....m.mmm.m....", "......m...m....."]]);
  $M.PERSON_SHAPES = PERSON_SHAPES;
  EYE = "#1a1a2a";
  $M.EYE = EYE;
  person = $f((shape, hair, coat, legs = "#2a2a36", shoes = "#2a2220", skin = $get(SKIN, 0), scarf = null, collar = null, buttons = null, eyes = EYE) => {
    return [shape, $d(["h", hair, "k", skin, "e", eyes, "c", coat, "w", ($T(collar) ? collar : coat), "t", ($T(scarf) ? scarf : coat), "p", legs, "s", shoes, "b", ($T(buttons) ? buttons : shade(coat, 0.7)), "l", "#ffffff", "m", coat])];
  }, ["shape", "hair", "coat", "legs", "shoes", "skin", "scarf", "collar", "buttons", "eyes"]);
  $M.person = person;
  GHOST = $d(["h", "#eef4ff", "k", "#d4e4f8", "e", "#2a3a6a", "c", "#8ab0e8", "w", "#8ab0e8", "t", "#8ab0e8", "p", "#8ab0e8", "s", "#8ab0e8", "b", "#f0d890", "l", "#f4f8ff", "m", "#b8d0f4"]);
  $M.GHOST = GHOST;
  PEOPLE = $d(["dobromir", ["D", GHOST], "mama", $K(person, null, ["W", "#6a3a22", "#c86a8a", "#4a3a5a"], {skin: $get(SKIN, 1), collar: "#f4ece0"}), "tata", $K(person, null, ["M", "#3a2a1a", "#3a5a8a", "#2a2a3a"], {skin: $get(SKIN, 1), scarf: "#2a2a2a", collar: "#d8d8e0"}), "babicka", $K(person, null, ["A", "#c83a3a", "#5a3a6a", "#3a2a4a"], {skin: $get(SKIN, 2), scarf: "#f0d040", collar: "#f4ece0"}), "milena", $K(person, null, ["g", "#c8502a", "#3aa0d8", "#2a3a6a"], {skin: $get(SKIN, 0), collar: "#f4f4f4", eyes: "#3a9a4a"}), "boba", $K(person, null, ["k", "#2a1a10", "#5a5a3a", "#2a2a32", "#3a2a1a", $get(SKIN, 2)], {collar: "#3a3a2a", buttons: "#a0a090"}), "yara", $K(person, null, ["g", "#1e1a20", "#7a4ab0", "#2a2a3a"], {skin: $get(SKIN, 3), collar: "#e8e0f0", eyes: "#5a3418"}), "kazimir", $K(person, null, ["k", "#e8d8a0", "#1a1a2a", "#1a1a24", "#101010", $get(SKIN, 0)], {collar: "#f4f4f4", buttons: "#c0a040", eyes: "#5a7ab0"}), "nadia", $K(person, null, ["g", "#3a2418", "#d83a4a", "#3a2a2a"], {skin: $get(SKIN, 1), collar: "#f4f4f4"}), "teo", $K(person, null, ["k", "#d86a2a", "#e0b830", "#3a4a2a", "#3a2a1a", $get(SKIN, 1)], {collar: "#2a6a2a", buttons: "#3a3a3a"}), "petr", $K(person, null, ["k", "#5a3a24", "#4a8a4a", "#2a2a3a"], {skin: $get(SKIN, 0), collar: "#e0e0d0"}), "ana", $K(person, null, ["g", "#e8c868", "#e07ab0", "#4a3a6a"], {skin: $get(SKIN, 0), collar: "#f8f0f8"}), "lev", $K(person, null, ["k", "#1e1a20", "#c86a2a", "#2a3a5a"], {skin: $get(SKIN, 2), collar: "#f0e0c0"}), "kid", $K(person, null, ["k", "#8a4a22", "#3a6ab0", "#2a2a36"], {skin: $get(SKIN, 1)}), "kidg", $K(person, null, ["g", "#5a3a24", "#40a080", "#2a3a5a"], {skin: $get(SKIN, 2)}), "hruby", $K(person, null, ["O", "#4a4a4a", "#6a5a3a", "#3a3028"], {skin: $get(SKIN, 2), collar: "#d8d8d8", buttons: "#c0a040"}), "matvej", $K(person, null, ["O", "#2a3a5a", "#5a6a4a", "#3a3a32"], {skin: $get(SKIN, 3), collar: "#e8e8e8"}), "kostya", $K(person, null, ["O", "#6a3a2a", "#8a6a4a", "#3a3028"], {skin: $get(SKIN, 1), collar: "#c8c8c8"}), "vesna", $K(person, null, ["W", "#8a4a22", "#3a7a6a", "#2a3a3a"], {skin: $get(SKIN, 0), collar: "#f4f4f4"}), "olga", $K(person, null, ["W", "#d8d0c8", "#4a7ac8", "#3a3a4a"], {skin: $get(SKIN, 1), collar: "#f0f0f0"}), "irina", $K(person, null, ["W", "#f4f4f4", "#f4f0e8", "#c8a070"], {skin: $get(SKIN, 2), collar: "#ffffff"}), "fedor", $K(person, null, ["M", "#7a7a7a", "#5a4a3a", "#3a3a3a"], {skin: $get(SKIN, 1), scarf: "#8a2a2a", collar: "#e8e0d0"}), "vera", $K(person, null, ["W", "#2a2a2a", "#2a2a3a", "#2a2a3a"], {skin: $get(SKIN, 0), collar: "#e8d8a8"}), "ivo", $K(person, null, ["M", "#2a2a2a", "#2a3a6a", "#1a2a4a"], {skin: $get(SKIN, 3), scarf: "#c0a040", collar: "#2a3a6a", buttons: "#e0c050"}), "belic", $K(person, null, ["W", "#3a2418", "#2a2a2a", "#2a2a2a"], {skin: $get(SKIN, 1), scarf: "#c83a3a", collar: "#f4f4f4"}), "orlov", $K(person, null, ["M", "#c8c0a8", "#1a1a1a", "#1a1a1a"], {skin: $get(SKIN, 0), scarf: "#8a1a1a", collar: "#f4f4f4"}), "player", $K(person, null, ["k", "#3a2a1a", "#6a6a8a", "#2a2a36"], {skin: $get(SKIN, 1)}), "playerg", $K(person, null, ["g", "#6a3a22", "#8a6a8a", "#2a2a36"], {skin: $get(SKIN, 2)}), "grownup", $K(person, null, ["M", "#4a3a2a", "#6a6a6a", "#2a2a36"], {skin: $get(SKIN, 1)})]);
  $M.PEOPLE = PEOPLE;
  ANIMAL_SHAPES = $d(["cat", ["................", "................", "................", "................", "....f.....f.....", "....ff...ff.....", "....fffffff.....", "....fefffef.....", "....ffpnpff.....", ".....fffff......", "....ffllfff..f..", "...ffffllfff.f..", "...ffffffffff...", "...ffffffffff...", "....ff....ff....", "................"], "pigeon", ["................", "................", "................", "................", "................", "................", ".......ff.......", "......fffe......", "......ffffb.....", ".....llllf......", "....fffffff.....", "...ffddfff......", "....fffff.......", "......k.k.......", "................", "................"]]);
  $M.ANIMAL_SHAPES = ANIMAL_SHAPES;
  ANIMAL_ART = $d(["pesak", ["cat", $d(["f", "#3a3a3a", "e", "#e8d020", "p", "#f0a0a8", "n", "#1a1a1a", "l", "#f4f4f4"])], "pigeon", ["pigeon", $d(["f", "#8a8a98", "e", "#e05a2a", "b", "#d8c8a0", "l", "#6ab08a", "d", "#5a5a68", "k", "#d06a6a"])]]);
  $M.ANIMAL_ART = ANIMAL_ART;
  kid_rows = (sex, style) => {
    let rows, y, x;
    rows = (($143) => {
      const $r = [];
      let r;
      for (const $144 of $143) {
        r = $144;
        $r.push($b.list(r));
      }
      return $r;
    })($get(PERSON_SHAPES, ((sex === "F") ? "g" : "k")));
    if ((style === "Long")) {
      for (let $145 = 4, $145e = 11; $145 < $145e; $145 += 1) {
        y = $145;
        for (const $146 of [4, 11]) {
          x = $146;
          $set($get(rows, y), x, "h");
        }
      }
    } else if ((style === "Braids")) {
      for (let $147 = 4, $147e = 9; $147 < $147e; $147 += 1) {
        y = $147;
        for (const $148 of [4, 11]) {
          x = $148;
          $set($get(rows, y), x, "h");
        }
      }
      for (const $149 of [3, 12]) {
        x = $149;
        $set($get(rows, 9), x, "r");
        $set($get(rows, 10), x, "h");
        $set($get(rows, 11), x, "h");
      }
    } else if ((style === "Curly")) {
      $set(rows, 1, $b.list(".....hhhhhh....."));
      $set(rows, 2, $b.list("....hhhhhhhh...."));
      $set(rows, 3, $b.list("....hhhhhhhh...."));
      $set(rows, 4, $b.list("....hhkkkkhh...."));
    }
    return (($150) => {
      const $r = [];
      let r;
      for (const $151 of $150) {
        r = $151;
        $r.push($n.join("", r));
      }
      return $r;
    })(rows);
  };
  $M.kid_rows = kid_rows;
  player_art = (p) => {
    let _, pal;
    {
      const $152 = $K(person, null, [(($get(p, "sex") === "F") ? "g" : "k"), $get(HAIR, $get(p, "hair")), $get(JACKETS, $get(p, "jacket")), (($get(p, "sex") === "M") ? "#2a2a3a" : shade($get(JACKETS, $get(p, "jacket")), 0.55)), "#3a2a1a", $get(SKIN, $get(p, "skin"))], {collar: "#f4f4f4", buttons: "#f0f0f0", eyes: $get(EYES, $get(p, "eyes"))});
      const $153 = $u($152);
      _ = $153[0];
      pal = $153[1];
    }
    $set(pal, "r", "#f04a6a");
    return [pal, kid_rows($get(p, "sex"), $get(p, "style"))];
  };
  $M.player_art = player_art;
  PIECE_SHAPES = $d([PAWN, ["................", "................", "................", "................", "......oooo......", ".....o####o.....", ".....o####o.....", "......o##o......", ".....o####o.....", "......o##o......", "......o##o......", ".....o####o.....", "....o######o....", "....oooooooo....", "................", "................"], ROOK, ["................", "................", "...oo.oooo.oo...", "...o#oo##oo#o...", "...o########o...", "....o######o....", ".....o####o.....", ".....o####o.....", ".....o####o.....", ".....o####o.....", ".....o####o.....", "....o######o....", "...o########o...", "...oooooooooo...", "................", "................"], KNIGHT, ["................", "................", "......oo........", ".....o#oo.......", "....o####oo.....", "...o#x#####o....", "..o########o....", "..o##oo####o....", "...oo.o####o....", "......o###o.....", ".....o####o.....", "....o######o....", "...o########o...", "...oooooooooo...", "................", "................"], BISHOP, ["................", ".......oo.......", "......o##o......", ".......oo.......", "......o##o......", ".....o#x##o.....", ".....o##x#o.....", ".....o####o.....", "......o##o......", ".....o####o.....", "......o##o......", ".....o####o.....", "....o######o....", "....oooooooo....", "................", "................"], QUEEN, ["................", "..o....oo....o..", "..o#o.o##o.o#o..", "...o#o####o#o...", "...o########o...", "....o######o....", ".....o####o.....", "......o##o......", ".....o####o.....", "......o##o......", ".....o####o.....", "....o######o....", "...o########o...", "...oooooooooo...", "................", "................"], KING, [".......oo.......", ".....oo##oo.....", ".....o####o.....", ".....oo##oo.....", "...oooo##oooo...", "..o##########o..", "..o##########o..", "...o########o...", "....o######o....", ".....o####o.....", ".....o####o.....", "....o######o....", "...o########o...", "...oooooooooo...", "................", "................"]]);
  $M.PIECE_SHAPES = PIECE_SHAPES;
  PIECE_COLOURS = $d([1, $d(["#", "#f6f0e0", "o", "#2a2018", "x", "#2a2018"]), -1, $d(["#", "#3a3440", "o", "#0c0a10", "x", "#c8c0b0"])]);
  $M.PIECE_COLOURS = PIECE_COLOURS;
  { const $154 = "#ecd8b4", $155 = "#b07c58";
    LIGHT_SQ = $154;
    DARK_SQ = $155;
  }
  $M.LIGHT_SQ = LIGHT_SQ;
  $M.DARK_SQ = DARK_SQ;
  BOARD_EDGE = "#5a3a22";
  $M.BOARD_EDGE = BOARD_EDGE;
  piece_pixels = (p) => {
    let pal;
    pal = $get(PIECE_COLOURS, ((p > 0) ? 1 : -1));
    return (($156) => {
      const $r = [];
      let row;
      for (const $157 of $156) {
        row = $157;
        $r.push((($158) => {
          const $r = [];
          let ch;
          for (const $159 of $158) {
            ch = $159;
            $r.push(pal.get(ch));
          }
          return $r;
        })(row));
      }
      return $r;
    })($get(PIECE_SHAPES, $b.abs(p)));
  };
  $M.piece_pixels = piece_pixels;
  PIECE_PIXELS = $d([]);
  $M.PIECE_PIXELS = PIECE_PIXELS;
  board_picture = (b, flip, marks) => {
    let n, rows, dr, k, dc, sq, light, base, mk, fill, m, x0, y0, y, p, row, x, art, ar, i;
    if (!$T(PIECE_PIXELS)) {
      for (let $160 = 1, $160e = 7; $160 < $160e; $160 += 1) {
        k = $160;
        $set(PIECE_PIXELS, k, piece_pixels(k));
        $set(PIECE_PIXELS, -k, piece_pixels(-k));
      }
    }
    n = ((5 * 16) + 4);
    rows = (() => {
      const $r = [];
      let _;
      for (let $162 = 0, $162e = n; $162 < $162e; $162 += 1) {
        _ = $162;
        $r.push($mul([BOARD_EDGE], n));
      }
      return $r;
    })();
    for (let $163 = 0, $163e = 5; $163 < $163e; $163 += 1) {
      dr = $163;
      for (let $164 = 0, $164e = 5; $164 < $164e; $164 += 1) {
        dc = $164;
        sq = ($T(flip) ? (((4 - dr) * 5) + (4 - dc)) : ((dr * 5) + dc));
        light = ($modn((Math.floor(sq / 5) + $modn(sq, 5)), 2) === 0);
        base = ($T(light) ? LIGHT_SQ : DARK_SQ);
        mk = marks.get(sq, []);
        fill = base;
        for (const $165 of mk) {
          m = $165;
          if (($get(m, 1) === "fill")) {
            fill = mix(base, $get(m, 0), 0.55);
          }
        }
        { const $166 = (2 + (dc * 16)), $167 = (2 + (dr * 16));
          x0 = $166;
          y0 = $167;
        }
        for (let $168 = 0, $168e = 16; $168 < $168e; $168 += 1) {
          y = $168;
          row = $get(rows, (y0 + y));
          for (let $169 = 0, $169e = 16; $169 < $169e; $169 += 1) {
            x = $169;
            $set(row, (x0 + x), fill);
          }
        }
        for (const $170 of mk) {
          m = $170;
          if (($get(m, 1) === "dot")) {
            for (let $171 = 6, $171e = 10; $171 < $171e; $171 += 1) {
              y = $171;
              for (let $172 = 6, $172e = 10; $172 < $172e; $172 += 1) {
                x = $172;
                if (((Math.pow((x - 7.5), 2) + Math.pow((y - 7.5), 2)) <= 4.5)) {
                  $set($get(rows, (y0 + y)), (x0 + x), $get(m, 0));
                }
              }
            }
          }
        }
        p = $get(b, sq);
        if ($T(p)) {
          art = $get(PIECE_PIXELS, p);
          for (let $173 = 0, $173e = 16; $173 < $173e; $173 += 1) {
            y = $173;
            { const $174 = $get(rows, (y0 + y)), $175 = $get(art, y);
              row = $174;
              ar = $175;
            }
            for (let $176 = 0, $176e = 16; $176 < $176e; $176 += 1) {
              x = $176;
              if ($T($get(ar, x))) {
                $set(row, (x0 + x), $get(ar, x));
              }
            }
          }
        }
        for (const $177 of mk) {
          m = $177;
          if (($get(m, 1) === "frame")) {
            for (let $178 = 0, $178e = 16; $178 < $178e; $178 += 1) {
              i = $178;
              for (const $179 of [[i, 0], [i, 15], [0, i], [15, i]]) {
                const $180 = $u($179);
                x = $180[0];
                y = $180[1];
                $set($get(rows, (y0 + y)), (x0 + x), $get(m, 0));
              }
            }
          }
        }
      }
    }
    return rows;
  };
  $M.board_picture = board_picture;
  grass = (rng, base = "#5a9a3e") => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.85), shade(base, 1.12), "#6aa84a"], 0.4);
    return g;
  };
  $M.grass = grass;
  gravel = (rng, base = "#a8a49c", p = 0.35) => {
    let g;
    g = grid_of(base);
    speckle(g, rng, [shade(base, 0.92), shade(base, 1.06)], p);
    return g;
  };
  $M.gravel = gravel;
  window_in = (g, frame = 0, x0 = 3, y0 = 3, x1 = 12, y1 = 10, glass = "#8ac8f0", trim = "#4a3a2a") => {
    rect(g, (x0 - 1), (y0 - 1), (x1 + 1), (y1 + 1), trim);
    rect(g, x0, y0, x1, y1, (!$T(frame) ? glass : shade(glass, 1.08)));
    rect(g, Math.floor($add(x0, x1) / 2), y0, Math.floor($add(x0, x1) / 2), y1, trim);
    {
      const $181 = "#e0f4ff";
      $set($get(g, (y0 + 1)), (x0 + 1), $181);
      $set($get(g, (y0 + 2)), (x0 + 2), $181);
    }
    return g;
  };
  $M.window_in = window_in;
  papered = (rng, base = "#e8dcc0", stripe = "#dccfb0", dado = "#7a5a3a") => {
    let g, x, y;
    g = grid_of(base);
    for (let $182 = 1, $182e = 16; $182 < $182e; $182 += 4) {
      x = $182;
      for (let $183 = 0, $183e = 12; $183 < $183e; $183 += 3) {
        y = $183;
        $set($get(g, y), x, stripe);
        $set($get(g, (y + 1)), ((x < 15) ? (x + 1) : x), stripe);
      }
    }
    rect(g, 0, 12, 15, 12, shade(dado, 1.3));
    rect(g, 0, 13, 15, 15, dado);
    return g;
  };
  $M.papered = papered;
  SIGNS = $d(["bakery", ["#8a4a22", "pretzel"], "news", ["#2a4a8a", "paper"], "school", ["#2a5a3a", "book"], "chess", ["#1a1a1a", "knight"], "books", ["#6a2a2a", "book"], "museum", ["#5a4a2a", "columns"], "train", ["#2a3a6a", "train"]]);
  $M.SIGNS = SIGNS;
  draw_sign = (sid) => {
    let bg, glyph, g, ink, cx, cy, y, x, d, art, ch;
    {
      const $184 = $get(SIGNS, sid);
      const $185 = $u($184);
      bg = $185[0];
      glyph = $185[1];
    }
    g = grid_of("#8a6a4a");
    rect(g, 0, 0, 15, 15, "#6a4a2a");
    rect(g, 1, 2, 14, 12, "#d0b060");
    rect(g, 2, 3, 13, 11, bg);
    ink = "#f4ecd8";
    if ((glyph === "pretzel")) {
      for (const $186 of [[5.5, 6.5], [9.5, 6.5]]) {
        const $187 = $u($186);
        cx = $187[0];
        cy = $187[1];
        for (let $188 = 0, $188e = 16; $188 < $188e; $188 += 1) {
          y = $188;
          for (let $189 = 0, $189e = 16; $189 < $189e; $189 += 1) {
            x = $189;
            d = math.hypot($sub(x, cx), $sub(y, cy));
            if (((1.4 <= d) && (d <= 2.6))) {
              $set($get(g, y), x, "#e8b060");
            }
          }
        }
      }
      rect(g, 7, 9, 8, 10, "#e8b060");
    } else if ((glyph === "paper")) {
      rect(g, 4, 4, 11, 10, ink);
      for (const $190 of [5, 7, 9]) {
        y = $190;
        rect(g, 5, y, 10, y, "#4a4a4a");
      }
    } else if ((glyph === "book")) {
      rect(g, 4, 5, 11, 10, ink);
      rect(g, 7, 5, 8, 10, shade(bg, 1.6));
    } else if ((glyph === "knight")) {
      art = $get(PIECE_SHAPES, KNIGHT);
      for (let $191 = 3, $191e = 12; $191 < $191e; $191 += 1) {
        y = $191;
        for (let $192 = 3, $192e = 13; $192 < $192e; $192 += 1) {
          x = $192;
          ch = $get($get(art, (y + 1)), x);
          if ((ch === "#")) {
            $set($get(g, y), x, ink);
          } else if ((ch === "o")) {
            $set($get(g, y), x, "#c8a040");
          }
        }
      }
    } else if ((glyph === "columns")) {
      rect(g, 3, 4, 12, 4, ink);
      for (const $193 of [4, 7, 10]) {
        x = $193;
        rect(g, x, 5, (x + 1), 9, ink);
      }
      rect(g, 3, 10, 12, 10, ink);
    } else if ((glyph === "train")) {
      rect(g, 3, 5, 12, 9, "#c83a3a");
      rect(g, 4, 6, 6, 7, "#9ad0f0");
      rect(g, 8, 6, 10, 7, "#9ad0f0");
      {
        const $194 = "#1a1a1a";
        $set($get(g, 10), 5, $194);
        $set($get(g, 10), 10, $194);
      }
      rect(g, 11, 3, 12, 4, "#3a3a3a");
    }
    return g;
  };
  $M.draw_sign = draw_sign;
  draw_terrain = (name, frame = 0) => {
    let rng, g, x, _, base, y, art, x0, y0, i, cx, x1, c, half;
    rng = random.Random($add(name, $b.str(frame)));
    if ($n.startswith(name, "sign_")) {
      return draw_sign($slice(name, 5));
    }
    if ((name === "road")) {
      return gravel(rng, "#5e5a5a");
    }
    if ((name === "crossing")) {
      g = gravel(rng, "#5e5a5a");
      for (let $195 = 0, $195e = 16; $195 < $195e; $195 += 4) {
        x = $195;
        rect(g, x, 0, (x + 1), 15, "#e0e0d8");
      }
      return g;
    }
    if ((name === "sidewalk")) {
      g = gravel(rng, "#b8b0a4");
      rect(g, 0, 7, 15, 7, "#9a9288");
      rect(g, 7, 0, 7, 15, "#9a9288");
      return g;
    }
    if ((name === "grass")) {
      return grass(rng);
    }
    if ((name === "leaves")) {
      g = grass(rng, "#6a9a3a");
      for (let $196 = 0, $196e = 9; $196 < $196e; $196 += 1) {
        _ = $196;
        { const $197 = rng.choice(["#e0a030", "#c8502a", "#e8c040", "#a83a2a"]);
          $set($get(g, rng.randrange(16)), rng.randrange(16), $197);
        }
      }
      return g;
    }
    if ((name === "flowers")) {
      g = grass(rng);
      for (let $198 = 0, $198e = 7; $198 < $198e; $198 += 1) {
        _ = $198;
        { const $199 = rng.randrange(1, 15), $200 = rng.randrange(1, 15);
          x = $199;
          y = $200;
        }
        c = rng.choice(["#f0d040", "#f06a4a", "#f4f4f4", "#a060d0"]);
        $set($get(g, y), x, c);
        if (($T(frame) && (x < 15))) {
          $set($get(g, y), (x + 1), shade(c, 0.8));
        }
      }
      return g;
    }
    if ((name === "path")) {
      g = grid_of("#c8b490");
      speckle(g, rng, ["#b8a480", "#d8c4a0"], 0.4);
      return g;
    }
    if ((name === "plaza")) {
      return stone_blocks(rng, "#b8b0a0", "#8a8478", 4, 4);
    }
    if ((name === "pavilion")) {
      return planks(rng, "#b08a5a", "#7a5a38");
    }
    if ((name === "churchyard")) {
      g = grass(rng, "#4a8a3a");
      speckle(g, rng, ["#3a7a32"], 0.2);
      return g;
    }
    if ((name === "water")) {
      base = "#3a6aa8";
      g = grid_of(base);
      for (let $201 = (1 + frame), $201e = 16; $201 < $201e; $201 += 4) {
        y = $201;
        for (let $202 = $mod($mul(y, 3), 5), $202e = 16; $202 < $202e; $202 += 6) {
          x = $202;
          rect(g, x, y, (x + 2), y, shade(base, 1.35));
        }
      }
      return g;
    }
    if ((name === "bridge")) {
      g = $K(planks, null, [rng, "#9a7a5a", "#6a5038"], {vertical: true});
      rect(g, 0, 0, 0, 15, "#5a4028");
      rect(g, 15, 0, 15, 15, "#5a4028");
      return g;
    }
    if ((name === "tree")) {
      g = grass(rng);
      rect(g, 6, 10, 9, 15, "#6a4a2a");
      disc(g, 7.5, 6, 6, "#3a7a32");
      disc(g, 5.5, 5, 3, "#4a8a3a");
      for (let $203 = 0, $203e = 5; $203 < $203e; $203 += 1) {
        _ = $203;
        { const $204 = rng.choice(["#e0a030", "#c8502a"]);
          $set($get(g, rng.randrange(1, 11)), rng.randrange(2, 14), $204);
        }
      }
      return g;
    }
    if ((name === "birch")) {
      g = grass(rng);
      rect(g, 7, 6, 8, 15, "#f0ece0");
      for (const $205 of [8, 11, 14]) {
        y = $205;
        $set($get(g, y), 7, "#2a2a2a");
      }
      disc(g, 7.5, 4.5, 4.5, "#e8c040");
      disc(g, 6, 4, 2, "#f0d860");
      return g;
    }
    if ((name === "fir")) {
      g = grass(rng);
      for (let $206 = 1, $206e = 14; $206 < $206e; $206 += 1) {
        y = $206;
        half = Math.floor((y + 1) / 2);
        rect(g, (8 - half), y, (7 + half), y, ($T($mod(y, 4)) ? "#1e5a2e" : "#2a6a3a"));
      }
      rect(g, 7, 14, 8, 15, "#5a3a20");
      return g;
    }
    if ((name === "hedge")) {
      g = grid_of("#3a6a2a");
      speckle(g, rng, ["#4a7a32", "#2a5a22", "#5a8a3a"], 0.6);
      return g;
    }
    if ((name === "fence")) {
      g = draw_terrain("grass");
      rect(g, 0, 5, 15, 5, "#2a2a2a");
      rect(g, 0, 11, 15, 11, "#2a2a2a");
      for (let $207 = 1, $207e = 16; $207 < $207e; $207 += 3) {
        x = $207;
        rect(g, x, 2, x, 14, "#3a3a3a");
        $set($get(g, 1), x, "#5a5a5a");
      }
      return g;
    }
    if ((name === "gate")) {
      g = draw_terrain("churchyard");
      rect(g, 0, 2, 1, 15, "#3a3a3a");
      rect(g, 14, 2, 15, 15, "#3a3a3a");
      return g;
    }
    if ((name === "grave")) {
      g = draw_terrain("churchyard");
      rect(g, 5, 3, 10, 12, "#9a9a98");
      rect(g, 6, 2, 9, 2, "#9a9a98");
      rect(g, 7, 5, 8, 9, "#6a6a68");
      rect(g, 6, 6, 9, 6, "#6a6a68");
      return g;
    }
    if ((name === "grave_sokol")) {
      g = draw_terrain("churchyard");
      rect(g, 3, 2, 12, 13, "#b8b4a8");
      rect(g, 4, 1, 11, 1, "#b8b4a8");
      art = $get(PIECE_SHAPES, KNIGHT);
      for (let $208 = 3, $208e = 12; $208 < $208e; $208 += 1) {
        y = $208;
        for (let $209 = 4, $209e = 12; $209 < $209e; $209 += 1) {
          x = $209;
          if ($in($get($get(art, y), (x + 1)), "#o")) {
            $set($get(g, (y + 1)), x, "#5a5a58");
          }
        }
      }
      return g;
    }
    if ((name === "lamp")) {
      g = draw_terrain("sidewalk");
      rect(g, 7, 4, 8, 15, "#2a2a32");
      disc(g, 7.5, 3, 2.5, ($T(frame) ? "#f8f0a0" : "#f0e080"));
      return g;
    }
    if ((name === "bench")) {
      g = draw_terrain("path");
      rect(g, 1, 6, 14, 8, "#8a5a2a");
      rect(g, 1, 4, 14, 4, "#6a4a2a");
      rect(g, 2, 9, 2, 12, "#2a2a2a");
      rect(g, 13, 9, 13, 12, "#2a2a2a");
      return g;
    }
    if ((name === "parktable")) {
      g = draw_terrain("pavilion");
      rect(g, 1, 2, 14, 13, "#7a5a3a");
      rect(g, 3, 4, 12, 11, "#3a2a1a");
      for (let $210 = 0, $210e = 5; $210 < $210e; $210 += 1) {
        y = $210;
        for (let $211 = 0, $211e = 5; $211 < $211e; $211 += 1) {
          x = $211;
          c = (($mod($add(x, y), 2) === 0) ? "#ecd8b4" : "#8a5a3a");
          rect(g, (3 + $mul(x, 2)), (((4 + $mul(y, 2)) - ($T(y) ? 1 : 0)) + (y > 0)), (4 + $mul(x, 2)), (((5 + $mul(y, 2)) - ($T(y) ? 1 : 0)) + (y > 0)), c);
        }
      }
      return g;
    }
    if ((name === "statue")) {
      g = draw_terrain("plaza");
      rect(g, 3, 11, 12, 15, "#8a8478");
      rect(g, 4, 10, 11, 10, "#a8a090");
      rect(g, 6, 1, 9, 3, "#4a6a5a");
      rect(g, 5, 4, 10, 9, "#4a6a5a");
      rect(g, 6, 4, 9, 4, "#6a8a7a");
      {
        const $212 = "#4a6a5a";
        $set($get(g, 5), 3, $212);
        $set($get(g, 6), 4, $212);
      }
      return g;
    }
    if ((name === "rails")) {
      g = gravel(rng, "#7a7068", 0.5);
      rect(g, 3, 0, 4, 15, "#9a9aa0");
      rect(g, 11, 0, 12, 15, "#9a9aa0");
      for (let $213 = 1, $213e = 16; $213 < $213e; $213 += 4) {
        y = $213;
        rect(g, 1, y, 14, (y + 1), "#5a3a22");
        rect(g, 3, y, 4, (y + 1), "#9a9aa0");
        rect(g, 11, y, 12, (y + 1), "#9a9aa0");
      }
      return g;
    }
    if ((name === "rail_crossing")) {
      g = gravel(rng, "#5e5a5a");
      rect(g, 3, 0, 4, 15, "#9a9aa0");
      rect(g, 11, 0, 12, 15, "#9a9aa0");
      return g;
    }
    if ((name === "field")) {
      g = grid_of("#b8a058");
      for (let $214 = 0, $214e = 16; $214 < $214e; $214 += 3) {
        y = $214;
        rect(g, 0, y, 15, y, "#a08a48");
      }
      return g;
    }
    if ((name === "wall_log")) {
      g = grid_of("#8a5a32");
      for (let $215 = 0, $215e = 16; $215 < $215e; $215 += 3) {
        y = $215;
        rect(g, 0, y, 15, y, "#6a4222");
        $set($get(g, ((y < 15) ? (y + 1) : y)), rng.randrange(16), "#a06a3a");
      }
      window_in(g, frame, 4, 4, 11, 10, "#f8e0a0", "#e8e0d0");
      rect(g, 3, 2, 12, 2, "#3a7ac8");
      rect(g, 3, 12, 12, 12, "#3a7ac8");
      return g;
    }
    if ((name === "wall_yellow")) {
      g = grid_of("#e8c870");
      speckle(g, rng, ["#dcbc64", "#f0d07c"], 0.2);
      rect(g, 0, 14, 15, 15, "#b89848");
      return window_in(g, frame, 3, 4, 12, 10, "#f8e8b0");
    }
    if ((name === "wall_kiosk")) {
      g = grid_of("#3a6ab0");
      rect(g, 0, 0, 15, 1, "#f0f0f0");
      rect(g, 1, 4, 14, 13, "#e8f0f8");
      for (let $216 = 2, $216e = 14; $216 < $216e; $216 += 3) {
        x = $216;
        rect(g, x, 5, (x + 1), 8, rng.choice(["#f07a7a", "#7ab0f0", "#f0d060", "#80d080"]));
      }
      return g;
    }
    if ((name === "wall_school")) {
      g = grid_of("#d8d0c0");
      speckle(g, rng, ["#ccc4b4", "#e0d8c8"], 0.3);
      rect(g, 0, 13, 15, 15, "#8a8a80");
      return window_in(g, frame, 3, 3, 12, 10, "#9ad0f0", "#f4f4f4");
    }
    if ((name === "wall_church")) {
      g = grid_of("#f0ece4");
      rect(g, 0, 14, 15, 15, "#c8c0b0");
      rect(g, 6, 3, 9, 11, "#6a8ac0");
      disc(g, 7.5, 3, 1.8, "#6a8ac0");
      return g;
    }
    if ((name === "church_door")) {
      g = grid_of("#f0ece4");
      rect(g, 4, 3, 11, 15, "#6a3a1a");
      disc(g, 7.5, 4, 3.5, "#6a3a1a");
      rect(g, 7, 4, 8, 15, "#4a2a10");
      return g;
    }
    if ((name === "wall_columns")) {
      g = grid_of("#e8d090");
      for (const $217 of [1, 6, 11]) {
        x = $217;
        rect(g, x, 0, (x + 3), 15, "#f4f0e4");
        rect(g, (x + 3), 0, (x + 3), 15, "#d8d0c0");
      }
      rect(g, 0, 0, 15, 1, "#f4f0e4");
      rect(g, 0, 14, 15, 15, "#c8c0b0");
      return g;
    }
    if ((name === "wall_pink")) {
      g = grid_of("#e8b0b0");
      speckle(g, rng, ["#dca4a4", "#f0bcbc"], 0.2);
      return window_in(g, frame, 2, 4, 13, 13, "#f8e8c0");
    }
    if ((name === "wall_museum")) {
      g = stone_blocks(rng, "#c8c0b0", "#9a9284", 5, 4);
      rect(g, 4, 3, 11, 12, "#4a3a2a");
      rect(g, 5, 4, 10, 11, "#8ab0d0");
      return g;
    }
    if ((name === "wall_panel")) {
      g = grid_of("#b8b8b0");
      for (let $218 = 0, $218e = 16; $218 < $218e; $218 += 8) {
        y = $218;
        rect(g, 0, y, 15, y, "#8a8a84");
      }
      for (let $219 = 0, $219e = 16; $219 < $219e; $219 += 8) {
        x = $219;
        rect(g, x, 0, x, 15, "#8a8a84");
      }
      for (const $220 of [[2, 2], [10, 2], [2, 10], [10, 10]]) {
        const $221 = $u($220);
        x0 = $221[0];
        y0 = $221[1];
        rect(g, x0, y0, (x0 + 3), (y0 + 3), (($mod($add($add(x0, y0), frame), 3) === 0) ? "#f8e0a0" : "#7aa8d0"));
      }
      return g;
    }
    if ((name === "wall_brick")) {
      g = stone_blocks(rng, "#a85a3a", "#7a3a2a", 4, 2);
      return window_in(g, frame, 3, 3, 12, 11, "#9ad0f0", "#e8e0d0");
    }
    if ($n.startswith(name, "roof_")) {
      if ((name === "roof_flat")) {
        g = grid_of("#8a8a88");
        speckle(g, rng, ["#7e7e7c", "#989894"], 0.3);
        return g;
      }
      if ((name === "roof_tin")) {
        g = grid_of("#8a9aa0");
        for (let $222 = 0, $222e = 16; $222 < $222e; $222 += 3) {
          x = $222;
          rect(g, x, 0, x, 15, "#6a7a80");
        }
        return g;
      }
      if ((name === "roof_church")) {
        return roof(rng, "#3a6a8a");
      }
      return roof(rng, $get($d(["roof_red", "#a8483a", "roof_green", "#4a7a5a"]), name));
    }
    if ((name === "dome")) {
      g = roof(rng, "#3a6a8a");
      disc(g, 7.5, 9, 6, "#3a8ac8");
      disc(g, 7.5, 7, 4.5, "#5aa0d8");
      rect(g, 7, 0, 8, 3, "#e8c040");
      rect(g, 5, 1, 10, 1, "#e8c040");
      $set($get(g, 4), 6, "#f0f8ff");
      return g;
    }
    if ((name === "door")) {
      g = grid_of("#5a3a1a");
      rect(g, 2, 0, 13, 15, "#8a5a32");
      rect(g, 4, 2, 11, 7, "#9ad0f0");
      rect(g, 7, 2, 8, 15, "#5a3a1a");
      $set($get(g, 10), 10, "#e0c050");
      return g;
    }
    if ((name === "boards")) {
      return planks(rng, "#c89a6a", "#9a7048");
    }
    if ((name === "parquet")) {
      g = grid_of("#b07a48");
      for (let $223 = 0, $223e = 16; $223 < $223e; $223 += 1) {
        y = $223;
        for (let $224 = 0, $224e = 16; $224 < $224e; $224 += 1) {
          x = $224;
          if (($modn((Math.floor(x / 4) + Math.floor(y / 4)), 2) === 0)) {
            if (($mod(x, 4) === 3)) {
              $set($get(g, y), x, "#8a5a32");
            }
          } else if (($mod(y, 4) === 3)) {
            $set($get(g, y), x, "#8a5a32");
          }
        }
      }
      return g;
    }
    if ((name === "lino")) {
      g = grid_of("#c8ccc4");
      for (let $225 = 0, $225e = 16; $225 < $225e; $225 += 4) {
        y = $225;
        rect(g, 0, y, 15, y, "#b4b8b0");
      }
      return g;
    }
    if ((name === "tiles")) {
      g = grid_of("#eceae4");
      for (let $226 = 0, $226e = 16; $226 < $226e; $226 += 8) {
        i = $226;
        rect(g, i, 0, i, 15, "#d0cec8");
        rect(g, 0, i, 15, i, "#d0cec8");
      }
      return g;
    }
    if ((name === "stone_floor")) {
      return stone_blocks(rng, "#c8c4b8", "#a8a498", 8, 8);
    }
    if ((name === "carpet")) {
      g = grid_of("#7a3a3a");
      speckle(g, rng, ["#6a2a2a", "#8a4a4a"], 0.3);
      return g;
    }
    if ((name === "red_carpet")) {
      g = grid_of("#a82a2a");
      rect(g, 0, 0, 0, 15, "#e0c040");
      rect(g, 15, 0, 15, 15, "#e0c040");
      return g;
    }
    if ((name === "rug")) {
      g = grid_of("#a03a2a");
      rect(g, 1, 1, 14, 14, "#d8a040");
      rect(g, 3, 3, 12, 12, "#a03a2a");
      disc(g, 7.5, 7.5, 2.5, "#3a6aa0");
      return g;
    }
    if ((name === "wall")) {
      return papered(rng);
    }
    if ((name === "wall_grand")) {
      g = grid_of("#e8dcc0");
      for (const $227 of [0, 8]) {
        x = $227;
        rect(g, (x + 2), 0, (x + 5), 15, "#f4ecd8");
      }
      rect(g, 0, 0, 15, 1, "#c8a040");
      rect(g, 0, 13, 15, 15, "#8a3a2a");
      return g;
    }
    if ((name === "window" || name === "window_grand")) {
      g = ((name === "window") ? papered(rng) : draw_terrain("wall_grand"));
      rect(g, 2, 1, 13, 10, "#f4f4f4");
      rect(g, 3, 2, 12, 9, (!$T(frame) ? "#8ac8f0" : "#9ad0f4"));
      rect(g, 7, 2, 8, 9, "#f4f4f4");
      rect(g, 3, 5, 12, 5, "#f4f4f4");
      return g;
    }
    if ((name === "exit")) {
      g = draw_terrain("boards");
      rect(g, 2, 0, 13, 15, "#8a5a32");
      rect(g, 4, 2, 11, 8, "#9ad0f0");
      return g;
    }
    if ((name === "stairs_up" || name === "stairs_down")) {
      g = draw_terrain("boards");
      for (let $228 = 0, $228e = 4; $228 < $228e; $228 += 1) {
        i = $228;
        c = ((name === "stairs_up") ? shade("#8a6a4a", (1 + (i * 0.12))) : shade("#8a6a4a", (1 - (i * 0.15))));
        rect(g, (1 + i), (1 + (i * 4)), (14 - i), (3 + (i * 4)), c);
      }
      return g;
    }
    if ((name === "counter")) {
      g = grid_of("#7a4a2a");
      rect(g, 0, 0, 15, 4, "#d8c0a0");
      rect(g, 0, 5, 15, 5, "#4a2a1a");
      return g;
    }
    if ((name === "bakecase")) {
      g = grid_of("#7a4a2a");
      rect(g, 0, 0, 15, 9, "#d8ecf0");
      for (let $229 = 1, $229e = 15; $229 < $229e; $229 += 4) {
        x = $229;
        disc(g, (x + 1.5), 6, 1.8, rng.choice(["#d89040", "#c87030", "#e8c070", "#8a4a2a"]));
      }
      rect(g, 0, 10, 15, 10, "#4a2a1a");
      return g;
    }
    if ((name === "oven")) {
      g = grid_of("#8a7a6a");
      rect(g, 1, 1, 14, 14, "#c8b8a0");
      rect(g, 4, 6, 11, 12, "#2a1a10");
      rect(g, 5, 9, 10, 12, ($T(frame) ? "#f0a030" : "#e07020"));
      return g;
    }
    if ((name === "table")) {
      g = draw_terrain("boards");
      rect(g, 1, 3, 14, 12, "#8a5a3a");
      rect(g, 2, 4, 13, 11, "#f0e8d8");
      for (let $230 = 2, $230e = 14; $230 < $230e; $230 += 3) {
        x = $230;
        {
          const $231 = "#c83a3a";
          $set($get(g, 4), x, $231);
          $set($get(g, 11), x, $231);
        }
      }
      disc(g, 7.5, 7.5, 1.8, "#c8a040");
      return g;
    }
    if ((name === "chesstable")) {
      g = draw_terrain("parquet");
      rect(g, 1, 2, 14, 13, "#5a3a22");
      for (let $232 = 0, $232e = 5; $232 < $232e; $232 += 1) {
        y = $232;
        for (let $233 = 0, $233e = 5; $233 < $233e; $233 += 1) {
          x = $233;
          c = (($mod($add(x, y), 2) === 0) ? "#ecd8b4" : "#8a5a3a");
          rect(g, (3 + $mul(x, 2)), (3 + $mul(y, 2)), (4 + $mul(x, 2)), (4 + $mul(y, 2)), c);
        }
      }
      {
        const $234 = "#e0e0e0";
        $set($get(g, 12), 3, $234);
        $set($get(g, 12), 12, $234);
      }
      return g;
    }
    if ((name === "desk")) {
      g = draw_terrain("boards");
      rect(g, 1, 2, 14, 10, "#a87a4a");
      rect(g, 3, 4, 8, 8, "#f4f4f4");
      {
        const $235 = "#3a3a8a";
        $set($get(g, 5), 4, $235);
        $set($get(g, 6), 6, $235);
        $set($get(g, 7), 5, $235);
      }
      rect(g, 10, 3, 12, 8, "#c83a3a");
      rect(g, 2, 11, 2, 15, "#5a3a22");
      rect(g, 13, 11, 13, 15, "#5a3a22");
      return g;
    }
    if ((name === "schooldesk")) {
      g = draw_terrain("lino");
      rect(g, 1, 2, 14, 10, "#c8a070");
      rect(g, 1, 11, 14, 11, "#8a6a4a");
      rect(g, 2, 12, 2, 15, "#6a6a72");
      rect(g, 13, 12, 13, 15, "#6a6a72");
      return g;
    }
    if ((name === "blackboard")) {
      g = papered(rng, "#e0d8c4", "#d8d0bc");
      rect(g, 0, 1, 15, 11, "#2a4a3a");
      rect(g, 0, 12, 15, 12, "#8a6a4a");
      for (const $236 of [[2, 3], [3, 3], [5, 4], [8, 3], [9, 3], [10, 5], [3, 7], [4, 8], [12, 7]]) {
        const $237 = $u($236);
        x = $237[0];
        y = $237[1];
        $set($get(g, y), x, "#e8e8e0");
      }
      return g;
    }
    if ((name === "bed")) {
      g = draw_terrain("boards");
      rect(g, 1, 1, 14, 14, "#f4f4f4");
      rect(g, 1, 6, 14, 14, "#c84a4a");
      for (let $238 = 2, $238e = 14; $238 < $238e; $238 += 3) {
        x = $238;
        rect(g, x, 8, (x + 1), 9, "#f0d040");
      }
      rect(g, 2, 2, 7, 4, "#ffffff");
      return g;
    }
    if ((name === "bookcase")) {
      return bookshelf(rng);
    }
    if ((name === "stove")) {
      g = grid_of("#2a2a2e");
      rect(g, 1, 1, 14, 14, "#3a3a40");
      for (const $239 of [4.5, 11]) {
        cx = $239;
        disc(g, cx, 4.5, 2.5, "#1a1a1a");
        disc(g, cx, 4.5, 1, ($T(frame) ? "#e06020" : "#c04010"));
      }
      rect(g, 2, 9, 13, 13, "#5a5a60");
      return g;
    }
    if ((name === "sink")) {
      g = grid_of("#c8ccd4");
      rect(g, 2, 4, 13, 12, "#8a9aa8");
      rect(g, 7, 1, 8, 4, "#a0a4ac");
      return g;
    }
    if ((name === "samovar")) {
      g = draw_terrain("boards");
      rect(g, 3, 13, 12, 14, "#8a6a2a");
      rect(g, 5, 4, 10, 12, "#d8a040");
      rect(g, 6, 2, 9, 3, "#c89030");
      rect(g, 11, 8, 13, 8, "#c89030");
      {
        const $240 = "#f8e8a0";
        $set($get(g, 5), 6, $240);
        $set($get(g, 6), 6, $240);
      }
      return g;
    }
    if ((name === "sofa")) {
      g = draw_terrain("rug");
      rect(g, 1, 3, 14, 14, "#4a6a3a");
      rect(g, 3, 7, 12, 12, "#5a7a4a");
      return g;
    }
    if ((name === "armchair")) {
      g = draw_terrain("boards");
      rect(g, 2, 2, 13, 14, "#8a3a4a");
      rect(g, 4, 5, 11, 12, "#a04a5a");
      rect(g, 5, 7, 10, 10, "#f0e0c0");
      return g;
    }
    if ((name === "tv")) {
      g = draw_terrain("boards");
      rect(g, 1, 2, 14, 12, "#5a3a22");
      rect(g, 3, 4, 12, 10, ($T(frame) ? "#a0c8a0" : "#80b0a0"));
      rect(g, 5, 13, 10, 14, "#3a3a3a");
      return g;
    }
    if ((name === "icon_corner")) {
      g = papered(rng);
      rect(g, 4, 2, 11, 10, "#c8a040");
      rect(g, 5, 3, 10, 9, "#8a3a2a");
      disc(g, 7.5, 5.5, 1.8, "#f0d890");
      rect(g, 3, 11, 12, 11, "#6a4a2a");
      $set($get(g, 12), 7, ($T(frame) ? "#f0a030" : "#e06020"));
      return g;
    }
    if ((name === "wardrobe")) {
      g = grid_of("#6a4a2a");
      rect(g, 1, 0, 14, 15, "#8a5a32");
      rect(g, 7, 0, 8, 15, "#5a3a1a");
      {
        const $241 = "#e0c050";
        $set($get(g, 8), 6, $241);
        $set($get(g, 8), 9, $241);
      }
      return g;
    }
    if ((name === "boxes")) {
      g = draw_terrain("boards");
      rect(g, 1, 6, 8, 15, "#b08a5a");
      rect(g, 6, 1, 14, 9, "#c09a6a");
      rect(g, 9, 10, 15, 15, "#a07a4a");
      for (const $242 of [[1, 10, 8], [6, 5, 14], [9, 12, 15]]) {
        const $243 = $u($242);
        x0 = $243[0];
        y0 = $243[1];
        x1 = $243[2];
        rect(g, x0, y0, x1, y0, "#7a5a3a");
      }
      return g;
    }
    if ((name === "trunk" || name === "trunk_open")) {
      g = draw_terrain("boards");
      rect(g, 1, 4, 14, 14, "#5a3a22");
      rect(g, 2, 5, 13, 13, "#7a4a2a");
      rect(g, 1, 8, 14, 8, "#c8a040");
      rect(g, 7, 7, 8, 9, "#e0c050");
      if ((name === "trunk_open")) {
        rect(g, 1, 1, 14, 4, "#4a2a12");
        rect(g, 3, 5, 12, 7, "#2a1a10");
      }
      return g;
    }
    if ((name === "shelf")) {
      return bookshelf(rng, ["#f04a4a", "#f0c040", "#4a9af0", "#60c060", "#f4f4f4", "#f08a30"]);
    }
    if ((name === "plant")) {
      g = draw_terrain("boards");
      rect(g, 5, 10, 10, 15, "#a0603a");
      disc(g, 7.5, 6, 4.5, "#3a8a3a");
      disc(g, 6, 5, 2, "#5aaa4a");
      return g;
    }
    if ((name === "trophies")) {
      g = draw_terrain("wall_grand");
      rect(g, 1, 2, 14, 12, "#5a3a22");
      rect(g, 2, 3, 13, 11, "#2a1a10");
      for (const $244 of [[3, "#e0c040"], [7, "#c8c8d0"], [11, "#c08040"]]) {
        const $245 = $u($244);
        x = $245[0];
        c = $245[1];
        rect(g, x, 5, (x + 2), 7, c);
        rect(g, (x + 1), 8, (x + 1), 10, c);
        rect(g, x, 10, (x + 2), 10, c);
      }
      return g;
    }
    if ((name === "noticeboard")) {
      g = draw_terrain("wall_grand");
      rect(g, 1, 2, 14, 12, "#a87a48");
      for (const $246 of [[2, 3, "#f4f4f4"], [8, 3, "#f0e080"], [3, 8, "#f8d0d0"], [9, 8, "#f4f4f4"]]) {
        const $247 = $u($246);
        x0 = $247[0];
        y0 = $247[1];
        c = $247[2];
        rect(g, x0, y0, (x0 + 4), (y0 + 3), c);
        $set($get(g, y0), (x0 + 2), "#c83a3a");
      }
      return g;
    }
    if ((name === "portrait")) {
      g = draw_terrain("wall_grand");
      rect(g, 2, 1, 13, 13, "#c8a040");
      rect(g, 3, 2, 12, 12, "#2a3a5a");
      disc(g, 7.5, 5, 2.5, "#e0d0c0");
      rect(g, 5, 2, 10, 3, "#f0f0f0");
      rect(g, 4, 8, 11, 12, "#3a5aa0");
      rect(g, 7, 8, 8, 10, "#f4f4f4");
      return g;
    }
    if ((name === "glasscase")) {
      g = draw_terrain("stone_floor");
      rect(g, 1, 3, 14, 14, "#4a3020");
      rect(g, 2, 4, 13, 12, "#c8e0f0");
      for (let $248 = 0, $248e = 5; $248 < $248e; $248 += 1) {
        y = $248;
        for (let $249 = 0, $249e = 5; $249 < $249e; $249 += 1) {
          x = $249;
          c = (($mod($add(x, y), 2) === 0) ? "#ecd8b4" : "#8a5a3a");
          $set($get(g, (6 + y)), (5 + x), c);
        }
      }
      return g;
    }
    if ((name === "ticket")) {
      g = grid_of("#5a3a22");
      rect(g, 0, 0, 15, 9, "#c8b890");
      rect(g, 3, 2, 12, 8, "#2a2a2a");
      rect(g, 4, 3, 11, 7, "#9ad0f0");
      rect(g, 0, 10, 15, 10, "#3a2010");
      return g;
    }
    if ((name === "timetable")) {
      g = draw_terrain("wall");
      rect(g, 1, 1, 14, 11, "#1a1a2a");
      for (let $250 = 2, $250e = 11; $250 < $250e; $250 += 2) {
        y = $250;
        rect(g, 2, y, rng.randrange(7, 13), y, ($T($mod(y, 4)) ? "#f0d040" : "#f4f4f4"));
      }
      return g;
    }
    if ((name === "platform")) {
      g = stone_blocks(rng, "#a8a49c", "#8a867e", 8, 4);
      rect(g, 0, 14, 15, 15, "#e8d040");
      return g;
    }
    throw $err("KeyError", name);
  };
  $M.draw_terrain = draw_terrain;
  TERRAIN = $add(["road", "crossing", "sidewalk", "grass", "leaves", "flowers", "path", "plaza", "pavilion", "churchyard", "water", "bridge", "tree", "birch", "fir", "hedge", "fence", "gate", "grave", "grave_sokol", "lamp", "bench", "parktable", "statue", "rails", "rail_crossing", "field", "wall_log", "wall_yellow", "wall_kiosk", "wall_school", "wall_church", "church_door", "wall_columns", "wall_pink", "wall_museum", "wall_panel", "wall_brick", "roof_flat", "roof_tin", "roof_church", "roof_red", "roof_green", "dome", "door", "boards", "parquet", "lino", "tiles", "stone_floor", "carpet", "red_carpet", "rug", "wall", "wall_grand", "window", "window_grand", "exit", "stairs_up", "stairs_down", "counter", "bakecase", "oven", "table", "chesstable", "desk", "schooldesk", "blackboard", "bed", "bookcase", "stove", "sink", "samovar", "sofa", "armchair", "tv", "icon_corner", "wardrobe", "boxes", "trunk", "trunk_open", "shelf", "plant", "trophies", "noticeboard", "portrait", "glasscase", "ticket", "timetable", "platform"], (($251) => {
    const $r = [];
    let s;
    for (const $252 of $251) {
      s = $252;
      $r.push(("sign_" + s));
    }
    return $r;
  })(SIGNS));
  $M.TERRAIN = TERRAIN;
  ANIMATED_TERRAIN = new $S(["flowers", "water", "lamp", "wall_log", "wall_yellow", "wall_school", "wall_pink", "wall_panel", "wall_brick", "window", "window_grand", "oven", "stove", "tv", "icon_corner"]);
  $M.ANIMATED_TERRAIN = ANIMATED_TERRAIN;
  ART = $d(["hit", [$d(["y", "#fff080", "o", "#f0a020"]), ["................", "................", "................", ".......y........", "...y...y...y....", "....y..o..y.....", ".....yoooy......", "..yyyoooooyyy...", ".....yoooy......", "....y..o..y.....", "...y...y...y....", ".......y........", "................", "................", "................", "................"]], "heart", [$d(["r", "#ff5a7a", "w", "#ffd0e0"]), ["................", "................", "...rrr....rrr...", "..rwwrr..rrrrr..", ".rwwrrrrrrrrrrr.", ".rwrrrrrrrrrrrr.", ".rrrrrrrrrrrrrr.", "..rrrrrrrrrrrr..", "...rrrrrrrrrr...", "....rrrrrrrr....", ".....rrrrrr.....", "......rrrr......", ".......rr.......", "................", "................", "................"]], "wisp", [$d(["b", "#b8d0f4", "w", "#f4f8ff"]), ["................", "................", "......bbb.......", ".....bwwwb......", "....bwwwwwb.....", "....bwwwwwb.....", ".....bwwwb......", "......bbb.......", ".......b........", "........b.......", ".......b........", "......b.........", "................", "................", "................", "................"]], "chessset", [$d(["w", "#a87a4a", "d", "#6a4a2a", "l", "#ecd8b4", "k", "#8a5a3a"]), ["................", "................", "................", "................", "................", "...dddddddddd...", "...dlklklklkld..", "...dklklklkld...", "...dlklklklkld..", "...dklklklkld...", "...dlklklklkld..", "...dddddddddd...", "................", "................", "................", "................"]]]);
  $M.ART = ART;
  FX = new $S(["hit", "heart", "wisp"]);
  $M.FX = FX;
  ITEMS_ON_MAP = new $S(["chessset"]);
  $M.ITEMS_ON_MAP = ITEMS_ON_MAP;
  all_tiles = () => {
    let tiles, name, sprites, shape, pal, rows, px;
    tiles = $d([]);
    for (const $253 of TERRAIN) {
      name = $253;
      $set(tiles, name, draw_terrain(name));
      if ($in(name, ANIMATED_TERRAIN)) {
        $set(tiles, (name + "@1"), draw_terrain(name, 1));
      }
    }
    sprites = $d([]);
    for (const $254 of PEOPLE.items()) {
      const $255 = $u($254);
      name = $255[0];
      const $256 = $u($255[1]);
      shape = $256[0];
      pal = $256[1];
      $set(sprites, name, art_pixels(pal, $get(PERSON_SHAPES, shape)));
    }
    for (const $257 of ANIMAL_ART.items()) {
      const $258 = $u($257);
      name = $258[0];
      const $259 = $u($258[1]);
      shape = $259[0];
      pal = $259[1];
      $set(sprites, name, art_pixels(pal, $get(ANIMAL_SHAPES, shape)));
    }
    for (const $260 of ART.items()) {
      const $261 = $u($260);
      name = $261[0];
      const $262 = $u($261[1]);
      pal = $262[0];
      rows = $262[1];
      $set(sprites, name, art_pixels(pal, rows));
    }
    for (const $263 of sprites.items()) {
      const $264 = $u($263);
      name = $264[0];
      px = $264[1];
      $set(tiles, name, px);
      SPRITES.add(name);
      if (($in(name, FX) || $in(name, ITEMS_ON_MAP))) {
        continue;
      }
      if ((name === "dobromir")) {
        $set(tiles, (name + "@1"), $add([$mul([null], 16)], $slice(px, null, -1)));
      } else {
        $set(tiles, (name + "@1"), $add($slice(px, 1), [$mul([null], 16)]));
      }
    }
    return tiles;
  };
  $M.all_tiles = all_tiles;
  Area = $class("Area", null, {
    __init__: $f(function (kind, key, grid, name, edge = null) {
      const self = this;
      { const $265 = kind, $266 = key, $267 = grid, $268 = name;
        self.kind = $265;
        self.key = $266;
        self.grid = $267;
        self.name = $268;
      }
      { const $269 = $b.len(grid), $270 = $b.len($get(grid, 0));
        self.h = $269;
        self.w = $270;
      }
      self.edge = edge;
      self.dark = false;
      self.mobs = [];
      self.items = $d([]);
      self.links = $d([]);
      self.labels = $d([]);
      self.skin = $d([]);
      self.seen = $b.bytearray($mul(self.w, self.h));
      self.opaque = $get(OPAQUE, kind);
      self.start = [0, 0];
      self.site = null;
      self.spots = $d([]);
      self.tables = [];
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
      for (const $271 of self.mobs) {
        m = $271;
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
      { const $272 = tile, $273 = name, $274 = x, $275 = y;
        self.tile = $272;
        self.name = $273;
        self.x = $274;
        self.y = $275;
      }
      self.kind = null;
      self.hostile = false;
      self.boss = false;
      self.title = name;
      self.role = null;
      self.known = false;
      self.roam = null;
      self.home = null;
      self.ally = false;
      self.night_owl = false;
      return null;
    }, ["tile", "name", "x", "y"]),
  });
  $M.Mob = Mob;
  { const $276 = 52, $277 = 38;
    CITY_W = $276;
    CITY_H = $277;
  }
  $M.CITY_W = CITY_W;
  $M.CITY_H = CITY_H;
  { const $278 = [2, 5], $279 = 6, $280 = 7;
    NORTH_ROOF = $278;
    NORTH_FRONT = $279;
    NORTH_WALK = $280;
  }
  $M.NORTH_ROOF = NORTH_ROOF;
  $M.NORTH_FRONT = NORTH_FRONT;
  $M.NORTH_WALK = NORTH_WALK;
  ROAD = [8, 9];
  $M.ROAD = ROAD;
  { const $281 = 10, $282 = 11, $283 = [12, 15];
    SOUTH_WALK = $281;
    SOUTH_FRONT = $282;
    SOUTH_ROOF = $283;
  }
  $M.SOUTH_WALK = SOUTH_WALK;
  $M.SOUTH_FRONT = SOUTH_FRONT;
  $M.SOUTH_ROOF = SOUTH_ROOF;
  BACK = 16;
  $M.BACK = BACK;
  RIVER = [31, 33];
  $M.RIVER = RIVER;
  RAILS = [47, 48];
  $M.RAILS = RAILS;
  SITES = $d(["home", ["your house", 2, 8, "N", "wall_log", "roof_red", 5, null], "bakery", ["Irina's bakery", 10, 14, "N", "wall_yellow", "roof_green", 12, "bakery"], "kiosk", ["the kiosk", 16, 18, "N", "wall_kiosk", "roof_flat", 17, "news"], "school", ["School No. 3", 20, 31, "N", "wall_school", "roof_tin", 25, "school"], "domkultury", ["the House of Culture", 2, 12, "S", "wall_columns", "roof_tin", 7, "chess"], "bookshop", ["Fedor's bookshop", 14, 18, "S", "wall_pink", "roof_red", 16, "books"], "museum", ["the Town Museum", 20, 26, "S", "wall_museum", "roof_green", 23, "museum"], "station", ["Sosnovka Station", 37, 44, "S", "wall_brick", "roof_tin", 40, "train"]]);
  $M.SITES = SITES;
  MAP_LABELS = $d(["bakery", "bakery", "bookshop", "bookshop", "museum", "museum", "station", "station"]);
  $M.MAP_LABELS = MAP_LABELS;
  CHURCH = [33, 39];
  $M.CHURCH = CHURCH;
  CHURCHYARD = [41, 45];
  $M.CHURCHYARD = CHURCHYARD;
  GRAVE = [43, 2];
  $M.GRAVE = GRAVE;
  STATUE = [36, 19];
  $M.STATUE = STATUE;
  PAVILION = [4, 15, 19, 26];
  $M.PAVILION = PAVILION;
  PARK_TABLES = [[7, 21], [11, 21], [7, 24], [11, 24]];
  $M.PARK_TABLES = PARK_TABLES;
  POND = [27.5, 22.5, 4.2, 3.0];
  $M.POND = POND;
  CITY_SPOTS = $d(["matvej", [6, 21], "kostya", [12, 21], "kazimir_park", [8, 21], "orlov_park", [14, 23], "boba_park", [10, 25], "milena_park", [34, 21], "pigeons", [37, 21], "home_door", [5, 7], "school_door", [25, 7], "fisher", [24, 35], "statue_front", [36, 20]]);
  $M.CITY_SPOTS = CITY_SPOTS;
  make_city = (world) => {
    let g, rng, W, H, y, x, area, sid, name, x0, x1, side, wall, rf, dx, sign, px0, px1, py0, py1, cx, cy, rx, ry, front, roofs;
    g = blank(CITY_W, CITY_H, "grass");
    rng = random.Random($get(world, "seed"));
    { const $284 = CITY_W, $285 = CITY_H;
      W = $284;
      H = $285;
    }
    for (let $286 = 0, $286e = H; $286 < $286e; $286 += 1) {
      y = $286;
      for (let $287 = 0, $287e = W; $287 < $287e; $287 += 1) {
        x = $287;
        if ((rng.random() < 0.12)) {
          $set($get(g, y), x, "leaves");
        }
      }
    }
    for (let $288 = 0, $288e = W; $288 < $288e; $288 += 1) {
      x = $288;
      {
        const $289 = ($T($mod(x, 3)) ? "fir" : "birch");
        $set($get(g, 0), x, $289);
        $set($get(g, (H - 1)), x, $289);
      }
    }
    for (let $290 = 0, $290e = H; $290 < $290e; $290 += 1) {
      y = $290;
      {
        const $291 = "fir";
        $set($get(g, y), 0, $291);
        $set($get(g, y), (W - 1), $291);
      }
    }
    for (let $292 = 1, $292e = (W - 1); $292 < $292e; $292 += 1) {
      x = $292;
      $set($get(g, 1), x, (($mod(x, 5) === 0) ? "tree" : "grass"));
      {
        const $293 = "sidewalk";
        $set($get(g, NORTH_WALK), x, $293);
        $set($get(g, SOUTH_WALK), x, $293);
      }
      for (const $294 of ROAD) {
        y = $294;
        $set($get(g, y), x, "road");
      }
      $set($get(g, BACK), x, "path");
    }
    for (const $295 of [12, 25, 40]) {
      x = $295;
      for (const $296 of ROAD) {
        y = $296;
        $set($get(g, y), x, "crossing");
      }
    }
    area = $K(Area, null, ["city", ["city"], g, "Sosnovka"], {edge: "fir"});
    for (const $297 of SITES.items()) {
      const $298 = $u($297);
      sid = $298[0];
      const $299 = $u($298[1]);
      name = $299[0];
      x0 = $299[1];
      x1 = $299[2];
      side = $299[3];
      wall = $299[4];
      rf = $299[5];
      dx = $299[6];
      sign = $299[7];
      front = ((side === "N") ? NORTH_FRONT : SOUTH_FRONT);
      roofs = ((side === "N") ? $b.range($get(NORTH_ROOF, 0), ($get(NORTH_ROOF, 1) + 1)) : $b.range($get(SOUTH_ROOF, 0), ($get(SOUTH_ROOF, 1) + 1)));
      for (let $300 = x0, $300e = (x1 + 1); $300 < $300e; $300 += 1) {
        x = $300;
        for (const $301 of roofs) {
          y = $301;
          $set($get(g, y), x, rf);
        }
        $set($get(g, front), x, wall);
      }
      $set($get(g, front), dx, "door");
      if ($T(sign)) {
        $set($get(g, front), (dx + 1), ("sign_" + sign));
      }
      $set(area.links, [dx, front], ["bld", sid]);
      $set(area.labels, [dx, front], MAP_LABELS.get(sid, name));
    }
    for (let $302 = $get(CHURCH, 0), $302e = ($get(CHURCH, 1) + 1); $302 < $302e; $302 += 1) {
      x = $302;
      for (let $303 = $get(NORTH_ROOF, 0), $303e = ($get(NORTH_ROOF, 1) + 1); $303 < $303e; $303 += 1) {
        y = $303;
        $set($get(g, y), x, "roof_church");
      }
      $set($get(g, NORTH_FRONT), x, "wall_church");
    }
    {
      const $304 = "dome";
      $set($get(g, 2), 36, $304);
      $set($get(g, 3), 36, $304);
    }
    $set($get(g, NORTH_FRONT), 36, "church_door");
    $set(area.labels, [36, 6], "the church");
    {
      const $305 = CHURCHYARD;
      const $306 = $u($305);
      x0 = $306[0];
      x1 = $306[1];
    }
    for (let $307 = 1, $307e = (NORTH_FRONT + 1); $307 < $307e; $307 += 1) {
      y = $307;
      for (let $308 = x0, $308e = (x1 + 1); $308 < $308e; $308 += 1) {
        x = $308;
        $set($get(g, y), x, (($in(x, [x0, x1]) || $in(y, [1, NORTH_FRONT])) ? "fence" : "churchyard"));
      }
    }
    $set($get(g, NORTH_FRONT), 43, "gate");
    for (const $309 of [[42, 4], [44, 4], [42, 2], [44, 2]]) {
      const $310 = $u($309);
      x = $310[0];
      y = $310[1];
      $set($get(g, y), x, "grave");
    }
    $set($get(g, $get(GRAVE, 1)), $get(GRAVE, 0), "grave_sokol");
    $set(area.labels, [43, 1], "the churchyard");
    for (let $311 = 28, $311e = 36; $311 < $311e; $311 += 1) {
      x = $311;
      for (let $312 = $get(SOUTH_ROOF, 0), $312e = ($get(SOUTH_ROOF, 1) + 1); $312 < $312e; $312 += 1) {
        y = $312;
        $set($get(g, y), x, "roof_flat");
      }
      $set($get(g, SOUTH_FRONT), x, "wall_panel");
    }
    $set(area.labels, [31, 11], "the flats");
    for (let $313 = 1, $313e = (H - 1); $313 < $313e; $313 += 1) {
      y = $313;
      for (const $314 of RAILS) {
        x = $314;
        $set($get(g, y), x, ($in(y, ROAD) ? "rail_crossing" : "rails"));
      }
    }
    for (let $315 = 1, $315e = (H - 1); $315 < $315e; $315 += 1) {
      y = $315;
      for (const $316 of [49, 50]) {
        x = $316;
        $set($get(g, y), x, (!$in(y, ROAD) ? "field" : "road"));
      }
    }
    $set(area.labels, [47, 10], "the railway");
    {
      const $317 = PAVILION;
      const $318 = $u($317);
      px0 = $318[0];
      px1 = $318[1];
      py0 = $318[2];
      py1 = $318[3];
    }
    for (let $319 = (BACK + 1), $319e = $get(RIVER, 0); $319 < $319e; $319 += 1) {
      y = $319;
      for (let $320 = 1, $320e = $get(RAILS, 0); $320 < $320e; $320 += 1) {
        x = $320;
        if ((($get($get(g, y), x) === "grass") && (rng.random() < 0.08))) {
          $set($get(g, y), x, rng.choice(["tree", "birch", "tree", "fir"]));
        }
      }
    }
    for (let $321 = (BACK + 1), $321e = $get(RIVER, 0); $321 < $321e; $321 += 1) {
      y = $321;
      for (const $322 of [19, 41]) {
        x = $322;
        $set($get(g, y), x, "path");
      }
    }
    for (let $323 = 1, $323e = $get(RAILS, 0); $323 < $323e; $323 += 1) {
      x = $323;
      $set($get(g, 28), x, "path");
    }
    for (let $324 = py0, $324e = (py1 + 1); $324 < $324e; $324 += 1) {
      y = $324;
      for (let $325 = px0, $325e = (px1 + 1); $325 < $325e; $325 += 1) {
        x = $325;
        $set($get(g, y), x, "pavilion");
      }
    }
    for (const $326 of PARK_TABLES) {
      const $327 = $u($326);
      x = $327[0];
      y = $327[1];
      $set($get(g, y), x, "parktable");
    }
    for (const $328 of [px0, px1]) {
      x = $328;
      {
        const $329 = "hedge";
        $set($get(g, py0), x, $329);
        $set($get(g, py1), x, $329);
      }
    }
    $set(area.labels, [9, 19], "the chess pavilion");
    {
      const $330 = POND;
      const $331 = $u($330);
      cx = $331[0];
      cy = $331[1];
      rx = $331[2];
      ry = $331[3];
    }
    for (let $332 = (BACK + 1), $332e = $get(RIVER, 0); $332 < $332e; $332 += 1) {
      y = $332;
      for (let $333 = 1, $333e = $get(RAILS, 0); $333 < $333e; $333 += 1) {
        x = $333;
        if (((Math.pow(($sub(x, cx) / rx), 2) + Math.pow(($sub(y, cy) / ry), 2)) <= 1)) {
          $set($get(g, y), x, "water");
        }
      }
    }
    $set(area.labels, [27, 19], "the pond");
    for (let $334 = 18, $334e = 24; $334 < $334e; $334 += 1) {
      y = $334;
      for (let $335 = 32, $335e = 41; $335 < $335e; $335 += 1) {
        x = $335;
        $set($get(g, y), x, "plaza");
      }
    }
    for (const $336 of [32, 40]) {
      x = $336;
      {
        const $337 = "flowers";
        $set($get(g, 18), x, $337);
        $set($get(g, 23), x, $337);
      }
    }
    $set($get(g, $get(STATUE, 1)), $get(STATUE, 0), "statue");
    $set(area.labels, [36, 18], "the statue");
    for (const $338 of [8, 22, 33, 44]) {
      x = $338;
      $set($get(g, 27), x, "bench");
    }
    for (const $339 of [3, 15, 24, 35, 45]) {
      x = $339;
      $set($get(g, BACK), x, "lamp");
    }
    for (const $340 of [6, 30]) {
      x = $340;
      $set($get(g, 28), x, "lamp");
    }
    for (let $341 = $get(RIVER, 0), $341e = ($get(RIVER, 1) + 1); $341 < $341e; $341 += 1) {
      y = $341;
      for (let $342 = 1, $342e = $get(RAILS, 0); $342 < $342e; $342 += 1) {
        x = $342;
        $set($get(g, y), x, "water");
      }
      for (const $343 of [19, 20]) {
        x = $343;
        $set($get(g, y), x, "bridge");
      }
    }
    for (let $344 = ($get(RIVER, 1) + 1), $344e = (H - 1); $344 < $344e; $344 += 1) {
      y = $344;
      for (let $345 = 1, $345e = $get(RAILS, 0); $345 < $345e; $345 += 1) {
        x = $345;
        $set($get(g, y), x, (!$eq([x, y], $get(CITY_SPOTS, "fisher")) ? rng.choice(["grass", "grass", "leaves", "birch"]) : "grass"));
      }
      for (const $346 of [19, 20]) {
        x = $346;
        $set($get(g, y), x, "path");
      }
    }
    for (let $347 = 1, $347e = $get(RAILS, 0); $347 < $347e; $347 += 1) {
      x = $347;
      $set($get(g, ($get(RIVER, 1) + 1)), x, "path");
    }
    $set(area.labels, [20, 30], "the bridge");
    $set(area.labels, [10, 31], "the river");
    area.start = $get(CITY_SPOTS, "home_door");
    area.lit = (() => {
      const $r = new $S();
      let y, x, dx, dy;
      for (let $349 = 0, $349e = area.h; $349 < $349e; $349 += 1) {
        y = $349;
        for (let $350 = 0, $350e = area.w; $350 < $350e; $350 += 1) {
          x = $350;
          if (!(($get($get(g, y), x) === "lamp"))) continue;
          for (let $351 = -3, $351e = 4; $351 < $351e; $351 += 1) {
            dx = $351;
            for (let $352 = -3, $352e = 4; $352 < $352e; $352 += 1) {
              dy = $352;
              if (!(((Math.abs(dx) + Math.abs(dy)) <= 4))) continue;
              $r.add([(x + dx), (y + dy)]);
            }
          }
        }
      }
      return $r;
    })();
    for (const $353 of [NORTH_WALK, SOUTH_WALK]) {
      y = $353;
      for (let $354 = 4, $354e = (W - 4); $354 < $354e; $354 += 8) {
        x = $354;
        area.lit = $bits("|=", area.lit, (() => {
          const $r = new $S();
          let d;
          for (let $356 = -2, $356e = 3; $356 < $356e; $356 += 1) {
            d = $356;
            $r.add([(x + d), y]);
          }
          return $r;
        })());
      }
    }
    return area;
  };
  $M.make_city = make_city;
  ROOM_TILES = $d(["W", "wall", "w", "window", "V", "wall_grand", "M", "window_grand", "E", "exit", "U", "stairs_up", "u", "stairs_down", "B", "bed", "d", "desk", "k", "stove", "S", "sink", "s", "samovar", "T", "table", "a", "sofa", "A", "armchair", "v", "tv", "i", "icon_corner", "O", "wardrobe", "X", "boxes", "c", "trunk", "b", "bookcase", "=", "counter", "C", "bakecase", "o", "oven", "h", "shelf", "t", "chesstable", "x", "schooldesk", "K", "blackboard", "Y", "trophies", "N", "noticeboard", "P", "portrait", "G", "glasscase", "Q", "timetable", "p", "plant", "r", "rug", "R", "red_carpet", "n", "bench"]);
  $M.ROOM_TILES = ROOM_TILES;
  ROOMS = $d(["home", ["WWWWWWWWWWWWWWW", "Wks,S,WiBB,d,UW", "W,,1,,W,,,,,,,W", "W,,T,,W,,,,,,,W", "W,,,,,WWW,WWWWW", "Wa,,,,,,,,,,OAW", "Wv,2,,,,r,,3,,W", "WWWWWWWEWWWWWWW"], "attic", ["WWWWWWWWWWW", "WXX,,,c,,XW", "W,,,,,,,,,W", "WX,,,,,,,uW", "WWWWWWWWWWW"], "bakery", ["WWWWWWWWWWW", "Wo,,,@,,,oW", "WCCCC=CCCCW", "W,,,,,,,2,W", "W,T,,1,,T,W", "WWWWWEWWWWW"], "kiosk", ["WWWWWWW", "Whh@hhW", "W=====W", "W,,,,,W", "WWWEWWW"], "school", ["WWWWWWWWWWWWWWWWW", "WKKKKKKWbbNbbbbbW", "W,,,,,,W,,,,,,,,W", "Wx,x,x,W,t,,t,,tW", "W,,,,,,W,1,,2,,3W", "Wx,x,x,W,,,,,,@,W", "WWW,WWWWWWW,WWWWW", "W,,,,,,,,,,,,,,,W", "WWWWWWWWEWWWWWWWW"], "domkultury", ["VVVVVVVVVVVVVVVVVVVVV", "VY,N,,,M,,,,,M,,,,,YV", "V,,,,,,,,,,,,,,,,,,,V", "V,t,,t,,t,,t,,t,,t,,V", "V,1,,2,,3,,4,,5,,,,,V", "V,,,,,,,,,,,,,,,,,,,V", "V,t,,t,,t,,,,,,,,,@,V", "V,,,,,,,,,,,,,,,,,,,V", "V,p,,,,,,,RR,,,,,,p,V", "VVVVVVVVVVEVVVVVVVVVV"], "bookshop", ["WWWWWWWWWWW", "Wbbbb,bbbbW", "W,,,,,,,,,W", "Wbb,1,,=@,W", "W,,,,,,,,pW", "WWWWWEWWWWW"], "museum", ["VVPVVVVVVVPVV", "V,,,,,,,,,,,V", "V,,,,,G,,,,,V", "V,,,,,,,,1,,V", "Vb,,,,,,,=@,V", "V,,,,,,,,,,pV", "VVVVVVEVVVVVV"], "station", ["WQWWWWWWWWWEW", "W,,,,,,,,=@,W", "W,,,,,,,,=,,W", "Wn,n,,,,,,,,W", "W,,,,,,,,,,pW", "WWWWWEWWWWWWW"], "kamenec", ["VVVVVVVMVVVVMVVVVVV", "VY,,,,,,,,,,,,,,,NV", "V,,t,,,t,,,t,,,t,,V", "V,,,,,,,,,,,,,,,,,V", "V,,,,,,,,,,,,,,,,,V", "V,,t,,,t,,,t,,,t,,V", "V,,,,,,,,,,,,,,,,,V", "Vp,,,,,,,@,,,,,,,pV", "VVVVVVVVVEVVVVVVVVV"], "svetograd", ["VVVVVMVVVVVPVVVVVMVVVVV", "VY,,,,,,,,,,,,,,,,,,,YV", "V,,,t,,,t,,,t,,,t,,,t,V", "V,,,,,,,,,,,,,,,,,,,,,V", "V,,,,,,,,,,,,,,,,,,,,,V", "V,,,t,,,t,,,t,,,t,,,t,V", "V,,,,,,,,,,,,,,,,,,,,,V", "V,,,,,,,,,,RRR,,,,,,,,V", "Vp,,,,,,,,,R@R,,,,,,,pV", "VVVVVVVVVVVVEVVVVVVVVVV"], "hotel", ["WWWWWWWWW", "WBB,w,,OW", "W,,,,,,,W", "Wd,,,,,pW", "WWWWEWWWW"]]);
  $M.ROOMS = ROOMS;
  ROOM_NAMES = $d(["home", "home", "attic", "the attic", "kamenec", "the Palace of Youth, Kamenec", "svetograd", "the Hall of Columns, Svetograd", "hotel", "the Hotel Zarja, Svetograd"]);
  $M.ROOM_NAMES = ROOM_NAMES;
  FLOOR_OF = $d(["home", "boards", "attic", "boards", "bakery", "tiles", "kiosk", "lino", "school", "lino", "domkultury", "parquet", "bookshop", "boards", "museum", "stone_floor", "station", "tiles", "kamenec", "parquet", "svetograd", "parquet", "hotel", "carpet"]);
  $M.FLOOR_OF = FLOOR_OF;
  KEEPER = $d(["bakery", "irina", "kiosk", "olga", "bookshop", "fedor", "museum", "vera", "station", "ivo", "domkultury", "hruby", "school", "vesna"]);
  $M.KEEPER = KEEPER;
  STAIRS = $d([["home", [13, 1]], ["attic", [8, 3]], ["attic", [9, 3]], ["home", [12, 1]]]);
  $M.STAIRS = STAIRS;
  AWAY = new $S(["kamenec", "svetograd", "hotel"]);
  $M.AWAY = AWAY;
  make_interior = (world, sid) => {
    let rows, w, h, floor, g, name, area, y, row, x, ch, t;
    rows = $get(ROOMS, sid);
    { const $357 = $b.len($get(rows, 0)), $358 = $b.len(rows);
      w = $357;
      h = $358;
    }
    floor = $get(FLOOR_OF, sid);
    g = blank(w, h, floor);
    name = $or(ROOM_NAMES.get(sid), () => $get($get(SITES, sid), 0));
    area = Area("inside", ["bld", sid], g, name);
    area.site = sid;
    { let $359n = 0; for (const $359 of rows) {
      y = $359n++;
      row = $359;
      if (($b.len(row) !== w)) {
        throw $err("ValueError", $fmt("%s row %d", [sid, y]));
      }
      { let $360n = 0; for (const $360 of row) {
        x = $360n++;
        ch = $360;
        if (((ch === ",") || (ch === "@") || $n.isdigit(ch))) {
          t = floor;
          if ((ch !== ",")) {
            $set(area.spots, ch, [x, y]);
          }
        } else {
          t = $get(ROOM_TILES, ch);
        }
        $set($get(g, y), x, t);
        if (((ch === "E") && (y === (h - 1)))) {
          area.start = [x, (y - 1)];
        }
        if ((ch === "t")) {
          $n.append(area.tables, [x, y]);
        }
      } }
    } }
    if ((sid === "attic")) {
      area.start = [8, 3];
    }
    if ((sid === "hotel")) {
      area.start = [3, 2];
    }
    $n.sort(area.tables, ((p) => [$get(p, 1), $get(p, 0)]), null);
    return area;
  };
  $M.make_interior = make_interior;
  ROLES = $d(["dobromir", ["dobromir", "Dobromir Sokol, chess master, deceased", "M"], "mama", ["mama", "your mother, a nurse at the clinic", "F"], "tata", ["tata", "your father, who drives the Kamenec train", "M"], "babicka", ["babicka", "your grandmother", "F"], "milena", ["milena", "Milena Hrabová, the loudest girl in the chess club", "F"], "boba", ["boba", "Bohdan 'Boba' Kuzmenko, big, and a bully", "M"], "yara", ["yara", "Yara Kovač, who reads chess books like novels", "F"], "kazimir", ["kazimir", "Kazimir Orlov, the boy wonder of Svetograd", "M"], "nadia", ["nadia", "Nadia Sorokina, the champion of Kamenec", "F"], "teo", ["teo", "Teo Lisicyn, called the Fox, from Kamenec", "M"], "petr", ["petr", "Petr Novak, from the chess club", "M"], "ana", ["ana", "Ana Zelenko, from the chess club", "F"], "lev", ["lev", "Lev Bura, the youngest in the chess club", "M"], "hruby", ["hruby", "Pan Hrubý, who runs the chess club", "M"], "matvej", ["matvej", "Ded Matvej, the old man of the chess pavilion", "M"], "kostya", ["kostya", "Pan Kostya, who plays Ded Matvej every day and loses", "M"], "vesna", ["vesna", "Učiteljka Vesna, your teacher", "F"], "olga", ["olga", "Pani Olga at the kiosk", "F"], "irina", ["irina", "Pani Irina, the baker", "F"], "fedor", ["fedor", "Pan Fedor, the bookseller", "M"], "vera", ["vera", "Gospoja Vera, the curator of the museum", "F"], "ivo", ["ivo", "Pan Ivo, the stationmaster", "M"], "belic", ["belic", "Gospoja Belić, the chief arbiter", "F"], "orlov", ["orlov", "Grandmaster Orlov, Kazimir's father", "M"], "pesak", ["pesak", "Pešak, the bakery's cat", "M"], "pigeon", ["pigeon", "a pigeon", "M"]]);
  $M.ROLES = ROLES;
  FIXED_NAMES = $d(["dobromir", "Dobromir", "mama", "Mama", "tata", "Tata", "babicka", "Babička", "milena", "Milena", "boba", "Boba", "yara", "Yara", "kazimir", "Kazimir", "nadia", "Nadia", "teo", "Teo", "petr", "Petr", "ana", "Ana", "lev", "Lev", "hruby", "Pan Hrubý", "matvej", "Ded Matvej", "kostya", "Pan Kostya", "vesna", "Učiteljka Vesna", "olga", "Pani Olga", "irina", "Pani Irina", "fedor", "Pan Fedor", "vera", "Gospoja Vera", "ivo", "Pan Ivo", "belic", "Gospoja Belić", "orlov", "Grandmaster Orlov", "pesak", "Pešak", "pigeon", "the pigeon"]);
  $M.FIXED_NAMES = FIXED_NAMES;
  ROAMERS = $d(["pigeon", new $S(["plaza", "path", "grass", "leaves"]), "pesak", new $S(["tiles"])]);
  $M.ROAMERS = ROAMERS;
  ANIMALS = new $S(["pesak", "pigeon"]);
  $M.ANIMALS = ANIMALS;
  WEEK = "0123456";
  $M.WEEK = WEEK;
  SCHEDULE = $d(["mama", [["01234", 0, 470, "home:1"], ["01234", 960, 1440, "home:1"], ["56", 0, 1440, "home:1"]], "tata", [["01234", 0, 400, "home:2"], ["01234", 1080, 1440, "home:2"], ["56", 0, 1440, "home:2"]], "babicka", [[WEEK, 0, 1440, "home:3"]], "milena", [["024", 900, 1020, "school:1"], ["13", 960, 1110, "domkultury:1"], ["5", 660, 840, "city:milena_park"], ["6", 840, 960, "city:milena_park"]], "boba", [["024", 900, 1020, "school:2"], ["13", 930, 1080, "city:boba_park"], ["5", 600, 720, "bakery:1"], ["6", 780, 900, "city:boba_park"]], "yara", [["0134", 930, 1080, "bookshop:1"], ["2", 900, 1020, "school:3"], ["5", 600, 960, "bookshop:1"], ["6", 720, 900, "museum:1"]], "vesna", [["024", 870, 1050, "school:@"]], "hruby", [["012345", 900, 1200, "domkultury:@"]], "petr", [["13", 960, 1140, "domkultury:2"], ["5", 840, 1080, "domkultury:2"]], "ana", [["13", 960, 1140, "domkultury:3"], ["5", 840, 1080, "domkultury:3"]], "lev", [["13", 960, 1140, "domkultury:4"], ["5", 840, 1080, "domkultury:4"]], "matvej", [[WEEK, 600, 1080, "city:matvej"]], "kostya", [["012345", 840, 1020, "city:kostya"]], "olga", [[WEEK, 420, 1200, "kiosk:@"]], "irina", [["012345", 420, 1140, "bakery:@"], ["6", 480, 780, "bakery:@"]], "fedor", [["012345", 600, 1140, "bookshop:@"]], "vera", [["123456", 600, 1020, "museum:@"]], "ivo", [[WEEK, 360, 1350, "station:@"]], "pesak", [[WEEK, 0, 1440, "bakery:2"]], "pigeon", [[WEEK, 420, 1080, "city:pigeons"]]]);
  $M.SCHEDULE = SCHEDULE;
  SPECIAL = $d(["kazimir", [[1, 930, 1080, "city:kazimir_park"], [9, 960, 1080, "domkultury:5"]], "orlov", [[1, 930, 1080, "city:orlov_park"]]]);
  $M.SPECIAL = SPECIAL;
  KIDS = $d(["milena", $d(["rating", 1080, "aff", 10, "likes", $d(["krowki", 8, "medovik", 5, "pirozhok", 3]), "greet", ["Hey! {me}! Play me. Play me right now.", "Oh. It's you.", "What do YOU want?"], "chat", ["I'm going to be champion of Lesovia. Then the world. Then the moon, if they've got a club.", "Boba thinks he's good because he shouts CHECK really loud. Checks don't count extra for loudness.", "Pan Hrubý says I play too fast. I say he plays too slow. He's seventy, though. He's allowed.", "My brother says chess is for old men. I beat him in nine moves. He doesn't say it any more.", "Have you SEEN Kazimir Orlov's photo in Šahovnik? He looks like he's never smiled. Not once. Not even as a baby."], "nice", "Ha! You're all right, {me}. For a beginner.", "rude", "Wow. Okay. Fine. See you across the board, then.", "won", "YES! Ha! Good game, good game. Again?", "lost", "Ugh! How did you see that? Again. Right now.", "drew", "A draw? I hate draws. Draws are for grown-ups.", "friend", "Milena grins and punches your arm. 'Partners in crime. Chess crime.'", "tip", "Milena whispers: 'Pan Fedor has a book, Tactics of the Small Board. Forks, forks, forks. It's how I beat everyone.'", "cheer", "Milena, in the front row, is mouthing COME ON at you.", "jeer", "Milena, arms folded, looks away when you sit down."]), "boba", $d(["rating", 1000, "aff", -25, "likes", $d(["pirozhok", 8, "krowki", 4, "medovik", 6]), "greet", ["Oi, {me}. Want a game? Go on.", "What are you looking at?", "Get lost before I make you."], "chat", ["Chess is a war. Whoever's got more guys wins. Simple.", "Don't tell anyone, but my dad can't read. I read him the paper. The chess column too.", "Pani Irina gives me yesterday's pirozhki for free if I carry the flour. Best job in Sosnovka.", "Milena's all right. Don't tell her I said.", "I'm not stupid, you know. Everyone thinks I'm stupid because I'm big."], "nice", "Boba blinks at you. 'Huh. Nobody says that.'", "rude", "'Say that again,' says Boba, and steps closer. You don't.", "won", "Boba stands up. 'CRUSHED. Totally crushed. Say it.'", "lost", "Boba stares at the board a long time. 'Huh. Show me how you did that.'", "drew", "'Draw,' says Boba. 'That means I didn't lose.'", "friend", "Boba nods at you. In Boba, that's a hug.", "tip", "Boba mutters: 'You know what scares people? Pushing pawns. Push 'em up and they panic. Works every time.'", "cheer", "Boba stands at the back with his arms folded, glaring at your opponent on your behalf.", "jeer", "Boba cracks his knuckles at you from across the hall."]), "yara", $d(["rating", 1160, "aff", 0, "likes", $d(["magazine", 8, "medovik", 4, "krowki", 3]), "greet", ["Oh, hello, {me}. I was just reading about you. Well, not about you. About knights.", "Hello.", "..."], "chat", ["Did you know Gardner's minichess is a draw, with perfect play? Somebody proved it, with computers. I find that very calming.", "I've read every chess book in Pan Fedor's shop. Some of them twice. The endings one is the best.", "There's a portrait of Dobromir Sokol in the museum. He invented the small board, they say. For a princess.", "I don't like tournaments. Everyone breathes so loudly.", "My mother says I should play outside more. I tell her the pavilion IS outside."], "nice", "Yara goes pink. 'Oh. Thank you. Nobody notices.'", "rude", "Yara looks at her book and doesn't look up again.", "won", "'Sorry,' says Yara. 'It was in the book. Page forty.'", "lost", "'Oh! That was lovely. Can I write it down?'", "drew", "'A draw. Like it's meant to be,' says Yara, pleased.", "friend", "Yara lends you her bookmark. It has a knight on it.", "tip", "Yara says: 'If you're behind, don't give up. Trade pieces and run for a draw. On five squares, kings can hold a lot.'", "cheer", "Yara has brought a notebook to write your game down.", "jeer", "Yara pretends not to see you."]), "kazimir", $d(["rating", 1720, "aff", -10, "likes", $d([]), "greet", ["{me}. Good. I hoped you'd come.", "Hm.", "You. Again."], "chat", ["My father says the small board is a children's game. I am a child. So.", "I play four hours a day. Every day. Do you?", "In Svetograd nobody plays in parks. They play in schools, with coaches, and clocks. I think your old men are better.", "That game in the park. I've played it over a hundred times. I still don't understand your third move.", "I've never lost a game to anyone my age. I'd like to. Once. Just to know what it's like."], "nice", "Kazimir looks surprised. 'Thank you. I... thank you.'", "rude", "'Say it over the board,' says Kazimir coldly.", "won", "Kazimir nods. 'Thank you for the game.' He means it.", "lost", "Kazimir is very still. Then he holds out his hand. 'At last.'", "drew", "'Again,' says Kazimir. 'Some day, again.'", "friend", "Kazimir smiles, which nobody in Šahovnik has ever photographed.", "tip", "Kazimir says: 'You play too quickly in the endings. The endings are where the small board is decided. Count every move.'", "cheer", "Kazimir, between his own games, comes to watch yours.", "jeer", "Kazimir watches you with cold, pale eyes."]), "nadia", $d(["rating", 1430, "aff", 0, "likes", $d(["medovik", 8, "krowki", 4]), "greet", ["Sosnovka! Hello! I remember you.", "Hello.", "Hmph."], "chat", ["Kamenec has the best chess club in Lesovia. Everybody says so. Mostly me.", "Teo's not as clever as he thinks. He sets traps, and you just don't step in them.", "I came third at the National last year. Kazimir won. Of course Kazimir won.", "Do you have honey cake in Sosnovka? Real medovik? I'd play for medovik."], "nice", "'Ha! I like you,' says Nadia.", "rude", "'Sosnovka manners,' says Nadia, to nobody.", "won", "'Good fight,' says Nadia, shaking your hand hard.", "lost", "'Bozhe moj. Well played. Really.'", "drew", "'Fair,' says Nadia.", "friend", "Nadia writes her address on your hand, so you can write.", "tip", "Nadia says: 'Kazimir hates it when you attack early. He likes time to think. Don't give him any.'", "cheer", "Nadia shouts 'SOSNOVKA!' and gets shushed.", "jeer", "Nadia sniffs as you pass."]), "teo", $d(["rating", 1290, "aff", -5, "likes", $d(["krowki", 8, "pirozhok", 4]), "greet", ["Well, well. The new kid. Want to see a trick?", "Oh, hi.", "Oh, it's you."], "chat", ["They call me the Fox. I gave myself the name, but they call me it.", "Every position has a trap in it. You just have to want it enough.", "Nadia thinks she's going to win the National. Nadia thinks a lot of things.", "If you give me sweets I'll tell you a secret. Maybe."], "nice", "'Flattery. I like it. Keep going,' says Teo.", "rude", "'Oh, I'll remember that,' says Teo, smiling.", "won", "'Trap! Didn't see it, did you? Nobody does.'", "lost", "'Hm. You didn't fall for it. Annoying.'", "drew", "'Boring,' says Teo.", "friend", "Teo shows you how to make a coin disappear. He doesn't give it back.", "tip", "Teo whispers: 'Nadia always plays her queen out early. Chase it with pawns.'", "cheer", "Teo gives you a thumbs-up and a wink.", "jeer", "Teo whispers something to the boy next to him, and they both laugh."])]);
  $M.KIDS = KIDS;
  CLUB_KIDS = $d(["petr", 900, "ana", 960, "lev", 860]);
  $M.CLUB_KIDS = CLUB_KIDS;
  { const $361 = 40, $362 = -30;
    FRIEND = $361;
    ENEMY = $362;
  }
  $M.FRIEND = FRIEND;
  $M.ENEMY = ENEMY;
  SHOP = $d(["olga", [["krowki", 3], ["magazine", 4], ["carnation", 3]], "irina", [["pirozhok", 2], ["medovik", 6]], "fedor", [["tactics", 25], ["endings", 30]]]);
  $M.SHOP = SHOP;
  ITEM_TEXT = $d(["krowki", "a paper twist of krówki, the fudge sweets", "pirozhok", "a pirozhok, still warm, with cabbage inside", "medovik", "a slice of medovik, the honey cake of twelve layers", "carnation", "a red carnation", "magazine", "this week's Šahovnik", "tactics", "Tactics of the Small Board", "endings", "Endings on Five Squares", "notebook", "Sokol's Notebook", "permission_region", "a permission slip for Kamenec, signed", "permission_nation", "a permission slip for Svetograd, signed", "ticket_region", "a return ticket to Kamenec", "ticket_nation", "a return ticket to Svetograd", "trophy_town", "the cup of the Sosnovka Junior Open", "trophy_region", "the shield of the Kamenec Regional", "trophy_nation", "the Golden Knight of Lesovia"]);
  $M.ITEM_TEXT = ITEM_TEXT;
  ITEM_NAMES = $d(["krowki", "krówki", "pirozhok", "pirozhok", "medovik", "medovik", "carnation", "carnation", "magazine", "Šahovnik"]);
  $M.ITEM_NAMES = ITEM_NAMES;
  GIFTS = ["krowki", "pirozhok", "medovik", "carnation", "magazine"];
  $M.GIFTS = GIFTS;
  TOURS = $d(["town", $d(["name", "the Sosnovka Junior Open", "day", TOWN_DAY, "site", "domkultury", "rounds", [600, 690, 780], "field", ["milena", "boba", "yara", "petr", "ana"], "fill", 0, "fill_rating", [900, 1000], "qualify", 3, "prizes", [40, 20, 10], "arbiter", "hruby", "trophy", "trophy_town"]), "region", $d(["name", "the Kamenec Regional Championship", "day", REGION_DAY, "site", "kamenec", "rounds", [600, 690, 810, 900], "field", ["nadia", "teo"], "from_town", true, "fill", 8, "fill_rating", [1050, 1300], "qualify", 3, "prizes", [80, 40, 20], "arbiter", "belic", "train", [450, 570], "fare", 30, "home", 1260, "trophy", "trophy_region"]), "nation", $d(["name", "the National Youth Championship", "day", NATION_DAY, "site", "svetograd", "rounds", [660, 780, 900, (DAY + 600), (DAY + 720)], "field", ["kazimir", "nadia"], "from_region", true, "fill", 10, "fill_rating", [1250, 1550], "qualify", 0, "prizes", [200, 100, 50], "arbiter", "belic", "train", [420, 600], "fare", 90, "home", (DAY + 1230), "trophy", "trophy_nation"])]);
  $M.TOURS = TOURS;
  TOUR_ORDER = ["town", "region", "nation"];
  $M.TOUR_ORDER = TOUR_ORDER;
  FIRST = ["Andrej", "Bogdana", "Ciril", "Dana", "Emil", "Filip", "Galina", "Igor", "Jana", "Kiril", "Lada", "Marko", "Nina", "Oksana", "Pavlo", "Roksana", "Sava", "Tanja", "Vlado", "Zlata"];
  $M.FIRST = FIRST;
  LAST = ["Antonov", "Babić", "Cerny", "Dvořak", "Horvat", "Ivanenko", "Jelić", "Kral", "Lazar", "Marek", "Nemec", "Pavlenko", "Ruža", "Svoboda", "Tkač", "Vuković", "Zajac"];
  $M.LAST = LAST;
  generate_world = (seed) => {
    let rng, people, role, fillers, used, _, female, first, last;
    rng = random.Random(seed);
    people = $d([]);
    for (const $363 of ROLES) {
      role = $363;
      $set(people, role, $d(["name", $get(FIXED_NAMES, role), "job", $get($get(ROLES, role), 1)]));
    }
    fillers = [];
    used = new $S();
    for (let $364 = 0, $364e = 14; $364 < $364e; $364 += 1) {
      _ = $364;
      while (true) {
        { const $365 = rng.choice(FIRST), $366 = rng.choice(LAST);
          first = $365;
          last = $366;
        }
        if (!$in(first, used)) {
          break;
        }
      }
      used.add(first);
      female = ($get(first, -1) === "a");
      if (($T(female) && $n.endswith(last, "ov"))) {
        last = $iadd(last, "a");
      }
      $n.append(fillers, $d(["name", $fmt("%s %s", [first, last]), "short", first, "sex", ($T(female) ? "F" : "M"), "from", rng.choice(["Kamenec", "Dubrava", "Bela Voda", "Gorica", "Svetograd", "Lipno", "Novi Most"])]));
    }
    return $d(["seed", seed, "people", people, "fillers", fillers, "dnames", $d([])]);
  };
  $M.generate_world = generate_world;
  fill = (text, world, extra = null) => {
    let names, role, p;
    names = $dict(world.get("dnames", $d([])));
    for (const $367 of $get(world, "people").items()) {
      const $368 = $u($367);
      role = $368[0];
      p = $368[1];
      names.setdefault(role, $get(p, "name"));
    }
    if ($T(extra)) {
      names.update(extra);
    }
    return re.sub("\\{(\\w+)\\}", ((m) => $b.str(names.get(m.group(1), m.group(0)))), text);
  };
  $M.fill = fill;
  make_person = (world, role, x, y) => {
    let tile, job, sex, p, m;
    {
      const $369 = $get(ROLES, role);
      const $370 = $u($369);
      tile = $370[0];
      job = $370[1];
      sex = $370[2];
    }
    p = $get($get(world, "people"), role);
    m = Mob(tile, $get(p, "name"), x, y);
    m.role = role;
    m.title = job;
    m.home = [x, y];
    m.roam = ROAMERS.get(role);
    return m;
  };
  $M.make_person = make_person;
  TALK = $d(["mama", ["Dobry den, solnyshko. How was school?", [["About work", "The clinic was full of sneezing today. October. Everyone sneezes in October. Wash your hands."], ["About chess", "Chess? Your grandfather played. Badly, but loudly. I'm glad you've found something. Just don't forget your homework."]]], "tata", ["Ah, my favourite chess player.", [["About the trains", "Sosnovka to Kamenec, Kamenec to Sosnovka. Forty-two minutes each way, if the cows keep off the line. The Svetograd express is another matter: three hours, and a dining car."], ["About chess", "I played once. Your Babička beat me in four moves and laughed for a week."]]], "babicka", ["Come here, let me look at you. Too thin.", [["About the old days", "When I was a girl there was no television. There was chess, and church, and potatoes. The chess was the best of the three."], ["About Sosnovka", "Sosnovka was a coaching town before the railway. The Prince's people used to stop here on the way to the mountains. Some of them stayed."]]], "hruby", ["Ah. A new face. Do you play?", [["About the club", "The Sosnovka Chess Club has met in this hall since 1951. Tuesdays, Thursdays and Saturdays, the children come. I teach, they ignore me, they get better anyway."], ["About the small board", "Malý šah, the small board. Five by five. The Junior League plays nothing else until you're fourteen. An American wrote about it in 1962, but we had it first. Dobromir Sokol, they say, invented it here."], ["About tournaments", "Saturday the Sosnovka Junior Open, here, ten o'clock. Three rounds. The top three go to the Regional in Kamenec, and the top three there to the National in Svetograd."]]], "matvej", ["Sit, sit. You make the board nervous, standing.", [["About the pavilion", "Forty years I've played here. Summer, winter. In winter you play faster."], ["About Kostya", "Kostya's a good man. A terrible player. Forty years he's lost to me. Hope, that's what he has. Hope is not a chess skill."], ["About Dobromir Sokol", "The statue? My grandfather said Sokol's ghost played in this park at night. Ha! A ghost wouldn't lose to me. Kostya would."]]], "kostya", ["Hello, hello! Lovely day for losing.", [["About Matvej", "One day I'll beat him. I've been saying that since 1983. Somebody has to."]]], "vesna", ["Ah, {me}. Did you do your homework?", [["About school", "Homework, every evening, at your own desk. Otherwise I write to your mother. I like writing to your mother; she writes back."], ["About the club", "The school club is Mondays, Wednesdays and Fridays after lessons. Milena and Bohdan mostly argue. Sometimes they play."]]], "olga", ["Newspapers, sweets, Šahovnik. What'll it be?", [["About Šahovnik", "The chess magazine comes Mondays. Puzzles on the back page. The old men buy it, do the puzzles in pencil, rub them out and sell it back to me. Not any more!"]]], "irina", ["Dobry den! Hot from the oven, all of it.", [["About Pešak", "Pešak? He's the cat. A pawn, you know: small, slow, thinks he's going to be a queen one day."], ["About Boba", "Bohdan carries my flour sacks. He's a good boy, underneath. A long way underneath."]]], "fedor", ["Books, books. Chess, mostly. People, rarely.", [["About chess books", "Tactics of the Small Board is for beginners; Endings on Five Squares is for people who want to win. Nobody reads the Sokol notebook; the museum has the only copies."], ["About Yara", "Yara Kovač has read every book in the shop. She never buys any. I let her. Somebody should read them."]]], "vera", ["Welcome to the Town Museum. Please don't touch the glass.", [["About Dobromir Sokol", "Dobromir Sokol, master of chess to Prince Vyšeslav, born 1761, died 1798, here, in Sosnovka, of a fever, on the night before his great match. He is buried in our churchyard. The portrait is the only one."], ["About the Princess's board", "The board in the case belonged to Princess Ljuba, the Prince's daughter. Sokol made the small board for her, because she was ill and could not sit through a long game. There was a second board, his travelling board. It was never found."]]], "ivo", ["Tickets, timetables, complaints. In that order.", [["About the trains", "Kamenec: every Saturday at 7:30, back at 19:00. Svetograd: the express, Saturday at 7:00, back Sunday evening. Return fares: thirty groš and ninety."]]], "belic", ["Name and rating, please. No talking near the boards.", [["About the rules", "Touch a piece, move it. No talking, no phones, no help from anyone. Anyone, living or dead."]]], "orlov", ["Hm? Ah. You're the child who beat my son.", [["About Kazimir", "He's very good. He has been very good since he was five. He has never had a friend. Perhaps that is my fault."]]], "petr", ["Hi. Do you want to play? I'm not very good.", [["About the club", "I come because my mum makes me. But I like it now. Don't tell her."]]], "ana", ["Oh! Hello! Are you new?", [["About the club", "Pan Hrubý gives out sweets if you beat him. Nobody has, since the Olympics."]]], "lev", ["I'm eight. I can play. I can!", [["About the club", "I'm the youngest. Everyone lets me win. I know they do."]]]]);
  $M.TALK = TALK;
  DOBROMIR_STORY = [[0, "'I was master of chess to Prince Vyšeslav of Lesovia, in the days of powder and candles. I played for him against every master who came over the mountains, and I lost very rarely. You may say I was famous. Ha. Two hundred years, and now only a child can see me.'"], [20, "'The small board? I made it for the Princess Ljuba. She was nine, and ill, with a cough that never went away; she could not sit through a long game. Five squares by five, I said: a game for five fingers. She beat me on it before she was ten. I never told the Prince I let her. I did not let her.'"], [40, "'I died here, in Sosnovka, at the coaching inn, of a fever. The night before my match with the master from beyond the mountains. All Lesovia was coming. I never played it. I have been waiting, I think, in that box, for someone to play it with.'"], [60, "'Do you know what I want? I thought it was to win. I have been watching you play. I think now I want to see the small board played the way Ljuba played it: bravely, and for joy. By someone with warm hands.'"], [80, "'Whatever happens in Svetograd, you should know: I have not been so happy since 1798. Hvala, moj drug. Thank you, my friend.'"]];
  $M.DOBROMIR_STORY = DOBROMIR_STORY;
  DOBROMIR_ON = $d(["milena", "'Milena plays like a cavalry charge. Wonderful, until somebody stands still. Stand still.'", "boba", "'The big boy attacks because he is afraid. Defend calmly, and he will hurt himself.'", "yara", "'The quiet girl knows the books. Take her out of the books: play something odd.'", "kazimir", "'Orlov. He plays like a clock: perfect, and cold. He has never been surprised. Surprise him.'", "nadia", "'The Kamenec girl brings her queen out early. Make the queen run, with your little pawns.'", "teo", "'The Fox sets traps. When a gift is too generous, look for the string tied to it.'", "petr", "'A kind boy. He will give you his pieces. Take them, kindly.'", "ana", "'She thinks before she moves, but not after. Watch her blunder.'", "lev", "'The little one! I like him. Play gently. He will be good.'", "matvej", "'That old man has played the same opening for forty years. I like him enormously.'", "hruby", "'Your coach is a real player. He hides it, under a cardigan.'"]);
  $M.DOBROMIR_ON = DOBROMIR_ON;
  GHOST_COMMENTS = $d(["home", "Dobromir looks about the house. 'Small. Warm. It smells of bread and soup. In my day we had a great many rooms and they were all cold.'", "school", "'A school! With books for every child! Lesovia has come on.'", "domkultury", "Dobromir stops in the doorway and looks at all the small boards on all the tables. He doesn't say anything for a long time.", "bakery", "'Pirozhki. I would give a rook for a pirozhok. I would give two. I have no stomach.'", "kiosk", "'They print chess problems in a little paper, for pennies? Bože moj.'", "bookshop", "'Chess books. Hundreds. In my day there were three, and two of them were wrong.'", "museum", "Dobromir, very quietly: 'Oh. Oh, look.'", "station", "'The iron road. It goes to Svetograd in three hours? In my day it took four days and you arrived without your teeth.'", "kamenec", "'Kamenec! I played here, in the Bishop's palace. They gave me a dreadful wine.'", "svetograd", "Dobromir looks up at the chandeliers. 'The Hall of Columns. I was supposed to play here. In 1798.'", "park", "'They play in the open air, old men, on little boards. This is the best thing I have seen in two hundred years.'", "statue", "Dobromir stares at the bronze. 'They have made my nose too big. And I never stood like that, with my hand out. I looked like a waiter.'", "church", "Dobromir takes off his hat at the church door."]);
  $M.GHOST_COMMENTS = GHOST_COMMENTS;
  INTRO = "SOSNOVKA, MONDAY\n\nSosnovka is a small town on the railway, in the Republic of Lesovia:\none long street, a church with a blue dome, a park, a river, and a\nstation where the train to Kamenec stops twice a day if it remembers.\n\nYou are {me}, and you're eleven. School has just let out. It's\nOctober, and the birches along the river have gone gold.\n\nWhen you come in, Babička calls from her armchair: \"Solnyshko! Go up\nto the attic and find me my photograph album. The brown one. In the\nold trunk, I think. My knees won't do the ladder.\"\n\n(Walk into people to talk; into things to use them. The stairs to\nthe attic are in your room, at the top right of the house. Press ?\nfor help.)";
  $M.INTRO = INTRO;
  FOUND = "THE TRUNK\n\nUnder the album, under a moth-eaten shawl and a bundle of letters\ntied with ribbon, there's a flat wooden box with brass corners. It\nunfolds into a chessboard: five squares by five, pear wood and\nwalnut, the little pieces in a velvet tray.\n\nWhen you open it, the attic gets very cold.\n\nA gentleman sits up out of the board as if it were a bath. He has a\npowdered wig, a long blue coat with silver buttons, lace at his\nthroat and wrists, and no legs to speak of: below the knees he's a\nsort of mist. He looks at you. He looks at the attic. He looks at\nthe board.\n\n\"Dobry den,\" he says. \"What year is it?\"\n\nYou tell him.\n\n\"Ah,\" he says. \"Two hundred and twenty-five years. Bože moj. And\nthe board is still here.\" He pats it with a hand you can see through.\n\"Dobromir Sokol, master of chess to the Prince of Lesovia, at your\nservice. Do you play?\"\n\nYou say: not really.\n\nHe smiles. It's a very wide smile.\n\n\"You will,\" he says.";
  $M.FOUND = FOUND;
  KAZIMIR_MEETS = "THE PAVILION\n\nA tall man in a black coat is sitting on a bench by the pavilion, and\nbeside him, at Ded Matvej's table, is a boy of your age, pale, very\nstraight, with white-blond hair and a blazer with a crest on it. Ded\nMatvej is staring at the board in front of him. He's lost.\n\n\"Kazimir Orlov,\" Ded Matvej mutters to you, shaking his head. \"From\nSvetograd. Visiting his babushka. Beat me in eleven moves.\"\n\nThe boy looks up at you. \"Do you play?\" he says. It isn't friendly.\n\nDobromir has gone very still beside you. \"Let me,\" he whispers. \"Oh,\nlet me. Just this once. Just to see.\"";
  $M.KAZIMIR_MEETS = KAZIMIR_MEETS;
  MUSEUM_PAGE = "THE MUSEUM\n\nAt the end of the room, in a gilt frame, is a man in a powdered wig\nand a blue coat, looking down his nose. DOBROMIR SOKOL, 1761-1798,\nMASTER OF CHESS TO PRINCE VYŠESLAV.\n\nBeside you, the same man, two hundred years older, takes off his\nhat.\n\nIn the glass case in the middle of the room is a little board, five\nsquares by five, ivory and ebony, with a crack across one corner.\nThe card says: THE PRINCESS LJUBA'S BOARD. MADE FOR HER BY D. SOKOL,\n1790. A SECOND, TRAVELLING BOARD WAS LOST.\n\n\"Not lost,\" says Dobromir softly. \"Only waiting.\"";
  $M.MUSEUM_PAGE = MUSEUM_PAGE;
  GRAVE_PAGE = "THE CHURCHYARD\n\nThe stone is old and leaning, and the letters are nearly worn away,\nbut there's a knight carved at the top of it, and you can still\nread: DOBROMIR SOKOL. HE PLAYED.\n\nDobromir stands beside you and reads it twice.\n\n\"He played,\" he says. \"That's all? Two hundred years, and that's\nall?\" Then he laughs, a real laugh, the first you've heard from him.\n\"Well. It's true.\"";
  $M.GRAVE_PAGE = GRAVE_PAGE;
  BABICKA_STORY = "BABIČKA'S STORY\n\n\"That old board? It was my grandmother's grandmother's. She was a\nkitchen maid at the coaching inn, when it was an inn. A great\ngentleman died there of a fever, the story goes, and nobody came for\nhis things, and she kept the board because it was pretty. We've\nalways had it. Nobody plays on it. Your grandfather said it was\nhaunted.\"\n\nShe looks at you over her glasses.\n\n\"Is it?\"";
  $M.BABICKA_STORY = BABICKA_STORY;
  KAZIMIR_CARD = "A POSTCARD\n\nThere's a postcard on the kitchen table, addressed to you. On the\nfront, the Hall of Columns in Svetograd. On the back, in small,\nstraight handwriting:\n\n  I saw your name in Šahovnik. Sosnovka Junior Open.\n  Good. I'll be at the National, of course.\n  I have played our game over a hundred times.\n  Don't disappoint me.\n                                         K. O.\n\nDobromir reads it over your shoulder. \"The boy has good\nhandwriting,\" he says. \"And no friends.\"";
  $M.KAZIMIR_CARD = KAZIMIR_CARD;
  MUSIC = $d(["town", $d(["tempo", 140, "bar", 8, "chords", "Am Dm E Am  F C E Am", "lead", ["square", 0.25, 0.04], "melody", "\n            A4 - C5 - E5 - E5 - | F5 - E5 - D5 - - - |\n            E5 - D5 - C5 - B4 - | A4 - - - C5 - E5 - |\n            F5 - A5 - G5 - F5 - | E5 - C5 - G4 - C5 - |\n            B4 - G#4 - B4 - D5 - | A4 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R3 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k . h . s . h h"]), "home", $d(["tempo", 96, "bar", 8, "chords", "Dm Gm C F  Bb Gm A Dm", "lead", ["triangle", 0.5, 0.1], "melody", "\n            D5 - - - F5 - E5 - | D5 - - - B4 - - - |\n            C5 - E5 - G5 - F5 - | F5 - - - - - . . |\n            F5 - D5 - Bb4 - D5 - | G5 - F5 - E5 - D5 - |\n            C#5 - - - E5 - - - | D5 - - - - - . .", "voices", [["triangle", 0.5, 0.16, "R2 . . . F2 . . ."]], "drums", "k . . . . . . ."]), "spirit", $d(["tempo", 108, "bar", 6, "chords", "Em B7 Em Am  D G B7 Em", "lead", ["square", 0.125, 0.035], "melody", "\n            E5 - G5 - B5 - | A5 - F#5 - D#5 - |\n            E5 - - - B4 - | C5 - E5 - A5 - |\n            F#5 - E5 - D5 - | D5 - B4 - G4 - |\n            F#4 - A4 - D#5 - | E5 - - - . .", "voices", [["triangle", 0.5, 0.18, "R2 . F3 . S3 ."], ["square", 0.25, 0.015, ". . T5 . . T5"]], "drums", ". . . . . ."]), "chess", $d(["tempo", 88, "bar", 8, "chords", "Am Am F F  Dm Dm E E", "lead", ["triangle", 0.5, 0.08], "melody", "\n            E5 - - - . . A4 - | C5 - B4 - A4 - - - |\n            . . C5 - F5 - E5 - | D5 - C5 - A4 - - - |\n            D5 - - - F5 - A5 - | G5 - F5 - D5 - - - |\n            E5 - - - G#4 - B4 - | E5 - - - . . . .", "voices", [["triangle", 0.5, 0.14, "R2 . . . F2 . T3 ."], ["square", 0.125, 0.015, ". . S4 . . . S4 ."]], "drums", ". . . . h . . ."]), "tournament", $d(["tempo", 126, "bar", 8, "chords", "Cm Cm Ab Bb  Cm Fm G7 Cm", "lead", ["square", 0.25, 0.035], "melody", "\n            C5 - - G4 C5 - Eb5 - | D5 - C5 - G4 - - - |\n            Ab4 - C5 - Eb5 - Ab5 - | G5 - F5 - D5 - Bb4 - |\n            C5 - Eb5 - G5 - C6 - | Ab5 - G5 - F5 - Eb5 - |\n            D5 - F5 - B4 - D5 - | C5 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 R2 . R2 F2 . R2 ."], ["square", 0.125, 0.02, ". T4 . T4 . T4 . T4"]], "drums", "k h h h s h h h"]), "night", $d(["tempo", 76, "bar", 8, "chords", "Am F C G  Am F E Am", "lead", ["triangle", 0.5, 0.07], "melody", "\n            E5 - - - - - D5 - | C5 - - - - - . . |\n            G4 - C5 - E5 - G5 - | D5 - - - - - . . |\n            E5 - - - A5 - - - | F5 - E5 - D5 - C5 - |\n            B4 - - - G#4 - - - | A4 - - - - - . .", "voices", [["triangle", 0.5, 0.13, "R2 . . . T3 . . ."]], "drums", ". . . . . . . ."]), "happy", $d(["tempo", 150, "bar", 8, "chords", "C F G C  Am F G C", "lead", ["square", 0.25, 0.04], "melody", "\n            C5 - E5 - G5 - C6 - | A5 - - - F5 - A5 - |\n            G5 - - - D5 - B4 - | C5 - E5 - G5 - - - |\n            A5 - G5 - E5 - C5 - | F5 - A5 - C6 - A5 - |\n            G5 - F5 - D5 - B4 - | C6 - - - . . . .", "voices", [["triangle", 0.5, 0.2, "R2 . F2 . R3 . F2 ."], ["square", 0.125, 0.02, ". T4 . T4 . S4 . T4"]], "drums", "k . h . s . h k"]), "sad", $d(["tempo", 80, "bar", 8, "chords", "Dm A Dm Gm  Dm Bb A Dm", "lead", ["triangle", 0.5, 0.08], "melody", "\n            A4 - - - D5 - F5 - | E5 - - - C#5 - - - |\n            D5 - - - A4 - F4 - | G4 - - - Bb4 - D5 - |\n            F5 - E5 - D5 - A4 - | D5 - - - Bb4 - - - |\n            A4 - - - C#5 - E5 - | D5 - - - - - . .", "voices", [["triangle", 0.5, 0.14, "R2 . . . F2 . . ."]], "drums", ". . . . . . . ."])]);
  $M.MUSIC = MUSIC;
  TITLE = "Ghost Gambit";
  $M.TITLE = TITLE;
  BANNER = "GHOST GAMBIT";
  $M.BANNER = BANNER;
  BANNER_FONT = ["Georgia", 16, "bold"];
  $M.BANNER_FONT = BANNER_FONT;
  BUTTON_WIDTH = 6;
  $M.BUTTON_WIDTH = BUTTON_WIDTH;
  MENU_SELECT = "#2a3a5a";
  $M.MENU_SELECT = MENU_SELECT;
  BOXED = [];
  $M.BOXED = BOXED;
  PANEL = "#1c2030";
  $M.PANEL = PANEL;
  LOG_BG = "#141824";
  $M.LOG_BG = LOG_BG;
  INK = "#eef0f6";
  $M.INK = INK;
  INK_DIM = "#a8acbc";
  $M.INK_DIM = INK_DIM;
  ACCENT = "#e8c060";
  $M.ACCENT = ACCENT;
  GOOD = "#90e8b0";
  $M.GOOD = GOOD;
  BAD = "#ff7a7a";
  $M.BAD = BAD;
  TALK_C = "#a8d8ff";
  $M.TALK_C = TALK_C;
  GHOST_C = "#c8dcff";
  $M.GHOST_C = GHOST_C;
  LOG_TAGS = $d(["info", INK_DIM, "talk", TALK_C, "you", ACCENT, "bad", BAD, "good", GOOD, "quest", ACCENT, "ghost", GHOST_C, "move", "#d8c8a8", "heart", "#ff9ab8", "roll", INK_DIM]);
  $M.LOG_TAGS = LOG_TAGS;
  PAGED = ["help", "you", "journal", "story", "ending", "standings"];
  $M.PAGED = PAGED;
  SCENES = $d(["milena1", $d(["who", "milena", "when", ((g) => g.knows("milena")), "text", "TEN MINUTES\n\nMilena has the pieces set up before you've even sat down. Her hand is already over a pawn.\n\n'You want to know why I play fast?' she says, though you didn't ask. 'We've got one table at home. My brother has it for homework, and Mama has it for sewing. I get it while they wash up. Ten minutes. So I learned to play a whole game in ten minutes.'\n\nShe shrugs, as if it's funny. It isn't, quite.", "ask", "What do you say to Milena?", "choices", [["'Come and play at mine. There's a desk.'", "Milena opens her mouth, and for once nothing comes out. 'What, for as long as I like?' she says. 'Really?'", $d(["like", $d(["milena", 14])])], ["'Ten minutes? I'll race you.'", "'HA!' says Milena. 'You're on.' You both play so fast that the pieces end up in the wrong squares, and nobody wins.", $d(["like", $d(["milena", 9])])], ["'You'd be better if you were slower.'", "'Well, obviously,' says Milena, and sweeps the pieces up.", $d(["like", $d(["milena", -5])])]], "note", "Milena plays fast because at home she only gets the table for ten minutes."]), "milena2", $d(["who", "milena", "when", ((g) => $and(g.knows("milena"), () => (!$in("nation", $get(g.st, "results")) && (!$in("region", $get(g.st, "results")) && (($or(g.placed("town"), () => 9) <= 3) && ($or(g.placed("town", "milena"), () => 0) > 3)))))), "text", "THE BUTTON\n\nMilena didn't come in the top three. She's been telling everyone she doesn't care, quite loudly, since Saturday.\n\nShe takes hold of a button on her coat, a red one, and pulls until the thread snaps.\n\n'Here,' she says. 'Take it to Kamenec. Then a bit of me went.'", "ask", "Milena is holding out the button.", "choices", [["Put it in your pocket, carefully", "'Don't lose it,' says Milena. 'Mama'll kill me.' She does her coat up with a safety pin, and grins.", $d(["like", $d(["milena", 15]), "news", "Milena's red button goes to Kamenec with you."])], ["'It should have been you.'", "'Yes,' says Milena. 'It should.' Then she punches your arm. 'So WIN, stupid.'", $d(["like", $d(["milena", 9])])], ["'You should have played slower.'", "Milena puts the button in her own pocket, and walks off with her coat flapping.", $d(["like", $d(["milena", -14])])]], "note", "Milena didn't get to Kamenec, and minds more than she says."]), "milena3", $d(["who", "milena", "when", ((g) => $and(g.knows("milena"), () => (!$in("region", $get(g.st, "results")) && (($or(g.placed("town"), () => 9) <= 3) && ($or(g.placed("town", "milena"), () => 9) <= 3))))), "text", "THE SAME TRAIN\n\n'We're BOTH going!' says Milena. She's got the train times written on the back of her hand. 'I've never been on a train. Have you? Boba says you can stick your head out.'\n\nThen she stops hopping.\n\n'If we get paired,' she says, 'what do we do?'", "ask", "What if you have to play Milena in Kamenec?", "choices", [["'I'll try to beat you. You try to beat me.'", "'Good,' says Milena, very relieved. 'GOOD. I thought you'd say something soppy.'", $d(["like", $d(["milena", 13])])], ["'We could agree a draw.'", "Milena stares at you. 'Draws,' she says, 'are for grown-ups.'", $d(["like", $d(["milena", -6])])], ["'You'll lose, that's what.'", "'Oh, will I?' says Milena, and her eyes light up. 'WILL I?'", $d(["like", $d(["milena", 5])])]], "note", "Milena had never been on a train."]), "milena4", $d(["who", "milena", "when", ((g) => $and(g.knows("milena"), () => ($get(g.st, "season") === "out"))), "text", "THURSDAYS\n\n'So you're out,' says Milena. 'So what? So am I. Everybody's out except Kazimir Orlov, in the end. That's how it works.'\n\nShe's carrying the club's oldest chess set, the one with a cotton reel for a rook.\n\n'Thursdays,' she says. 'After school. You and me. Every week till next October. And then we flatten them.'", "ask", "Thursdays, till next October?", "choices", [["'Thursdays.' Shake on it", "Milena spits in her palm first. You wish she hadn't.", $d(["like", $d(["milena", 15]), "bond", 2, "news", "Thursdays, with Milena, till next October."])], ["'I think I'm done with chess.'", "'No you're not,' says Milena. She leaves you the cotton-reel rook, in case.", $d(["like", $d(["milena", 2])])]], "note", "Milena has a plan for next year, and you're in it."]), "boba1", $d(["who", "boba", "when", ((g) => g.knows("boba")), "text", "THE LETTER\n\nBoba looks up the street, and down the street, and then pulls you behind the bins.\n\n'You tell anyone about this,' he says, 'and you're dead.'\n\nIt's a letter, folded very small. It has the crest of the brickworks at the top, and a lot of long words. It's for his father.\n\n'He can't,' says Boba, and stops. 'And I can do most of it, but not that bit. Or that bit. He thinks he's getting the sack. He hasn't slept.'", "ask", "Boba is holding out the letter.", "choices", [["Read it out to him, quietly", "It isn't the sack. It's a class: reading and writing, free, Thursday evenings, at the House of Culture. Boba makes you read it twice. 'Huh,' he says, and wipes his nose on his sleeve, hard.", $d(["like", $d(["boba", 28])])], ["'You start. I'll help with the long ones.'", "It takes a quarter of an hour. It isn't the sack; it's a class: reading and writing, free, on Thursdays. 'I read that,' says Boba slowly. 'Most of that was me.'", $d(["like", $d(["boba", 32])])], ["'Can't he read it himself?'", "Boba folds the letter up very small again. 'No,' he says. 'That's what I said.' He doesn't hit you. It would be better if he did.", $d(["like", $d(["boba", -18])])]], "note", "Boba reads his father's letters to him."]), "boba2", $d(["who", "boba", "when", ((g) => $and(g.knows("boba"), () => $and(g.chose("boba1", 0, 1), () => (g.day_no() >= ($get($get($get(g.st, "chose"), "boba1"), 1) + 4))))), "text", "THE CHESS COLUMN\n\nBoba is sitting beside an enormous man with brick dust in his eyebrows. The man has Šahovnik open on his knees, and one finger under a word.\n\n'Sos,' says the man. 'Sos-nov. Sosnovka.' He looks up. 'It says Sosnovka!'\n\n'He's been to one class,' says Boba. 'ONE.' He's trying to look bored. He's never looked less bored in his life.", "ask", "Boba's father is looking at you.", "choices", [["Ask him to read you the next word", "It's 'junior'. It takes a while. Nobody minds. 'This one's all right,' Boba tells his father, pointing at you.", $d(["like", $d(["boba", 16])])], ["Shake hands", "Your hand disappears completely. 'You're the one with the letter,' says Boba's father. 'Hvala.' Boba studies the sky.", $d(["like", $d(["boba", 13])])], ["Leave them to it", "When you look back from the corner, the finger has moved on by two words.", $d(["like", $d(["boba", 6])])]], "note", "Boba's father is learning to read. The first word he read out was 'Sosnovka'."]), "yara1", $d(["who", "yara", "when", ((g) => $and(g.knows("yara"), () => (!$in("town", $get(g.st, "results")) && (g.day_no() < TOWN_DAY)))), "text", "EVERYONE BREATHES\n\nYara is holding a sign-up slip for the Junior Open. She's filled it in, rubbed it out, and filled it in again.\n\n'It isn't the chess,' she says. 'It's the hall. The clocks, and the chairs, and everyone breathing. Last year I was a rook up, and somebody ate an apple, and I had to go and stand outside.'\n\nShe folds the slip in half. 'Perhaps I'll just read about it.'", "ask", "What do you say to Yara?", "choices", [["'Look for me. I'll breathe quietly.'", "Yara laughs, which surprises both of you. 'All right,' she says. She unfolds the slip. 'All right.'", $d(["like", $d(["yara", 15])])], ["'What if you counted the squares?'", "'Twenty-five,' says Yara at once. She thinks about it. 'One for each breath. That might actually work. Can I write that down?'", $d(["like", $d(["yara", 13])])], ["'It's only an apple.'", "'Yes,' says Yara. 'I know it's only an apple.'", $d(["like", $d(["yara", -8])])]], "note", "Tournament halls are too loud for Yara. She goes anyway."]), "yara2", $d(["who", "yara", "when", ((g) => $and(g.knows("yara"), () => $and($get(g.st, "found"), () => (($get(g.st, "lessons") >= 2) && ((g.aff("yara") >= 12) && (g.day_no() >= 2)))))), "text", "PAGE ONE HUNDRED AND SIX\n\n'Can I ask you something odd?' says Yara. She has an old brown book open on her knees.\n\n'You look to one side before you move. Always the same side. And you say \"dobro\" when you take something, and nobody's said that since my great-grandmother. And there's this.' She turns the book round. 'It's a game of Dobromir Sokol's, from 1791. You've never read this book. Nobody has, the pages were still joined up. But you set up your knights just like him.'\n\nShe waits. She's very good at waiting.", "ask", "Yara is waiting.", "choices", [["Tell her about Dobromir", "Yara thinks for a long time. 'That's much the simplest explanation,' she says. Then, to the empty air on your left: 'The other master waited three days at the inn, Mr Sokol. It's on page a hundred and six. Then he laid his king down on the board, and went home.'", $d(["like", $d(["yara", 18]), "flag", "told:yara", "bond", 10, "ghost", "Dobromir has sat down, quite suddenly, on nothing. 'He laid down his king,' he says. 'For me? He laid down his king.'"])], ["'I had a good teacher.'", "'Yes,' says Yara. 'I think you did.' She marks the page, and doesn't ask again.", $d(["like", $d(["yara", 5])])], ["'You read too much.'", "Yara closes the book. 'That's what everyone says,' she says.", $d(["like", $d(["yara", -10])])]], "note", "Yara notices everything. She's found Dobromir in a book."]), "nadia1", $d(["who", "nadia", "when", ((g) => g.at_tour("region")), "text", "EVERYBODY SAYS SO\n\nThere's a poster of Nadia in the window of the hall. There's another by the stairs. KAMENEC'S OWN, it says.\n\n'My uncle printed them,' says Nadia. 'Forty. The baker's got one. The DENTIST'S got one.' She's shaking hands with people over your head as she says it, and smiling, and smiling.\n\n'Everybody in this building has told me I'm going to win,' she says, not moving her lips. 'Say something else. Quick. Anything.'", "ask", "Say something else, to Nadia. Quick!", "choices", [["'I'm going to beat you.'", "'Oh, THANK you,' says Nadia. It's the first real smile she's done all day.", $d(["like", $d(["nadia", 16])])], ["'Your uncle's spelled Kamenec wrong.'", "He hasn't. But Nadia looks, and by the time she's read it three times she's laughing too hard to shake anyone's hand.", $d(["like", $d(["nadia", 14])])], ["'You'll win. Everybody says so.'", "'Yes,' says Nadia. 'They do.' She goes back to smiling.", $d(["like", $d(["nadia", -5])])]], "note", "All of Kamenec has told Nadia she's going to win. She wishes they'd stop."]), "nadia2", $d(["who", "nadia", "when", ((g) => g.at_tour("nation")), "text", "OF COURSE KAZIMIR\n\nNadia's sitting on the marble stairs of the Hall of Columns, with her chin on her fists.\n\n'Last year,' she says, 'I was winning. Against him. Nobody knows that. I was a whole knight up, and I looked at him, and I thought: but he's KAZIMIR ORLOV. And I started playing as if I'd already lost. And then I had.'\n\nShe looks up at you. 'You won't do that, will you?'", "ask", "What do you say to Nadia?", "choices", [["'I'll look at the board, not at him.'", "'Good,' says Nadia. 'He's only ever got five pawns, like everyone else.' She writes it on her own hand, to remember.", $d(["like", $d(["nadia", 14])])], ["'You could beat him this year.'", "Nadia sits up. 'I could, couldn't I?' she says. 'I COULD.' An usher asks her to keep her voice down.", $d(["like", $d(["nadia", 15])])], ["'Nobody beats Kazimir.'", "'No,' says Nadia. 'That's what I thought, too.'", $d(["like", $d(["nadia", -4])])]], "note", "Nadia was a knight up on Kazimir once, and then she looked at him."]), "teo1", $d(["who", "teo", "when", ((g) => g.at_tour("region")), "text", "THE NOTEBOOK\n\nTeo is leaning on a radiator with his hands behind his back.\n\n'Want to see a trick?' he says, and brings out a green notebook. 'Somebody left it in the cloakroom. Somebody called Nadia. It's all in here. What she plays, what she's scared of, what she does when you push the pawn.'\n\nHe flicks the pages past your nose, too fast to read. 'One look each,' says the Fox. 'Who's going to know?'", "ask", "Teo is holding out Nadia's notebook.", "choices", [["Look", "You look. It's all there, in round blue handwriting, with a drawing of a cat. 'See?' says Teo. 'Partners.' He slips it back where he found it.", $d(["like", $d(["teo", 12]), "bond", -6, "ghost", "Dobromir has turned his back. 'I did not see that,' he says. 'I would very much like not to have seen that.'"])], ["Take it, and give it back to Nadia", "Nadia goes red, then white. 'Did you read it?' 'No.' She believes you. Across the hall Teo shrugs. 'Worth a try,' he calls. He doesn't look very sorry, or very surprised.", $d(["like", $d(["nadia", 15, "teo", -3]), "bond", 3])], ["'I know a better trick. Put it back.'", "'What trick?' says Teo. 'Beating her without it,' you say. Teo looks at the notebook for a bit. 'That IS harder,' he says, and strolls off towards the cloakroom.", $d(["like", $d(["teo", 10]), "bond", 3])]], "note", "Teo found Nadia's notebook in the cloakroom, and offered you a look."]), "teo2", $d(["who", "teo", "when", ((g) => g.at_tour("nation")), "text", "THE FOX\n\nTeo's come all the way to Svetograd, and he's eating his sandwiches by himself behind a column.\n\n'They used to call me the Rat,' he says, with his mouth full. 'At school. Because of my teeth. So I started saying it was the Fox, and I said it so much that they forgot.' He swallows. 'That's the best trap I ever set. I don't usually explain them.'", "ask", "What do you say to Teo?", "choices", [["'It suits you. Fox.'", "'It does, doesn't it?' says Teo, and gives you half a sandwich. You check it for tricks. It's cheese.", $d(["like", $d(["teo", 16])])], ["'Why tell me?'", "'You didn't laugh at me in Kamenec,' says Teo. 'I notice things like that. It's the ears.'", $d(["like", $d(["teo", 12])])], ["'Rat's funnier.'", "Teo smiles the whole time he's wrapping up his sandwiches. Only with his mouth, though.", $d(["like", $d(["teo", -20])])]], "note", "Teo made up the Fox himself, so people would stop calling him something else."]), "kaz2", $d(["who", "kazimir", "when", ((g) => $and(g.knows("kazimir"), () => (($get(g.st, "kazimir") === "ghost_win") && (g.day_no() > 1)))), "text", "THE THIRD MOVE\n\nKazimir is by himself. There's no father, and no coach. He has a board in front of him, and it's your game, the one in the park, stopped after the third move.\n\n'My father thinks I'm at the dentist,' he says. 'It's two hours on the train.'\n\nHe turns the board round to face you. 'I've looked in every book we have. Nobody plays this. Nobody's played like this for two hundred years. Who taught you?'", "ask", "'Who taught you?'", "choices", [["'A ghost. He died in 1798.'", "Kazimir doesn't laugh. He doesn't seem to know how. 'Is he here now?' he says. You point. Kazimir stands up, and bows, very correctly, a little to the left of where Dobromir is.", $d(["like", $d(["kazimir", 22]), "flag", "told:kazimir", "bond", 8, "ghost", "Dobromir sweeps off his hat and bows back, lower. 'Finally,' he says. 'Manners.'"])], ["'I can't tell you. I'm sorry.'", "'But there IS someone,' says Kazimir. He nods, slowly. 'Good. I thought I was going mad.'", $d(["like", $d(["kazimir", 10])])], ["'Nobody. I made it up.'", "'Then do it again,' says Kazimir, and sets up the pieces. You can't, of course. He watches you not be able to, and puts the board away.", $d(["like", $d(["kazimir", -8])])]], "note", "Kazimir told his father he was at the dentist, and came two hours on the train to ask you about one move."]), "kaz2b", $d(["who", "kazimir", "when", ((g) => $and(g.knows("kazimir"), () => ((g.day_no() > 1) && !$in($get(g.st, "kazimir"), [null, "ghost_win", "declined"])))), "text", "THE DENTIST\n\nKazimir is by himself, at the corner table, with his coat still on.\n\n'My father thinks I'm at the dentist,' he says. 'It's two hours on the train.'\n\nHe looks round at the club: the trophies in their case, the little ones shrieking over a blunder, Pan Hrubý asleep with his mouth open. 'In Svetograd,' he says, 'nobody makes any noise when they lose. I'd forgotten that they might.'", "ask", "What do you say to Kazimir?", "choices", [["'You came all this way to hear us lose?'", "'Yes,' says Kazimir. Then he sees you're smiling, and something happens at the corner of his mouth.", $d(["like", $d(["kazimir", 16])])], ["'Stay. Petr needs a partner.'", "Kazimir Orlov plays Petr for an hour, gravely, and shows him a fork. Petr will be telling people about it when he's ninety.", $d(["like", $d(["kazimir", 18])])], ["'You'd better not miss your train.'", "'No,' says Kazimir. 'I'd better not.'", $d(["like", $d(["kazimir", -3])])]], "note", "Kazimir told his father he was at the dentist, and came two hours on the train to sit in your chess club."]), "kaz2c", $d(["who", "kazimir", "when", ((g) => ((g.day_no() > 1) && !($T(g.st.get("tour"))) && $in($get(g.st, "kazimir"), [null, "declined"]))), "text", "THE DENTIST\n\nA pale boy in a good coat is sitting by himself at the corner table. You know him from the front of Šahovnik. It's Kazimir Orlov.\n\n'My father thinks I'm at the dentist,' he says. 'We were in your park last week. The old men said there was a child in this town who learned in a day and plays like a book nobody's got. And I went home without a game.' He frowns. 'I don't like not knowing things.'", "ask", "What do you say to Kazimir?", "choices", [["'I was scared to play you.'", "Kazimir thinks about this. 'Everyone is,' he says. 'Nobody ever says so.' He moves over, to make room.", $d(["like", $d(["kazimir", 16])])], ["'Then let's play.'", "'Yes,' says Kazimir, and holds out two closed fists, to see who'll be White. (Talk to him again for a game.)", $d(["like", $d(["kazimir", 9])])], ["'I'm not here for you to practise on.'", "'No,' says Kazimir, and goes slightly pink. 'I put that badly.'", $d(["like", $d(["kazimir", -4])])]], "note", "Kazimir told his father he was at the dentist, and came two hours on the train to find out who you were."]), "kaz3", $d(["who", "kazimir", "text", "THE OTHER SIDE\n\nThere's a blank postcard of the Town Museum in the kitchen drawer, and a stamp. You sit and look at them.\n\n'Write to him,' says Dobromir. 'I had a rival once. We wrote for eleven years. He was the only one who understood my jokes.'", "ask", "What do you write to Kazimir?", "choices", [["A chess position, and 'White to play?'", "You post it on the way to school. The answer comes by return: 'Knight. Harder next time, please.' He's underlined please.", $d(["like", $d(["kazimir", 12])])], ["'Do you ever do anything else?'", "The answer comes by return, in very small letters, as if he didn't want anyone to see: 'I used to have a kite.'", $d(["like", $d(["kazimir", 16])])], ["Nothing. Put it back in the drawer", "The drawer sticks. You have to push it twice.", $d(["like", $d(["kazimir", -2])])]], "note", "Kazimir wrote to you before the National."]), "kaz4", $d(["who", "kazimir", "text", "THE CORRIDOR\n\nOn the way back from brushing your teeth you nearly fall over somebody's feet. Kazimir Orlov is sitting on the hotel carpet in his pyjamas, with a travelling set on his knees.\n\nThrough the door behind him a man's voice is going on and on, low and level, saying squares. C three. C four. D three.\n\n'He's going over my games from today,' says Kazimir. 'He'll do it until about two. I won them all,' he adds. 'These are the ones I won.'", "ask", "What do you do?", "choices", [["Sit down. 'Play me. No clocks.'", "You play until the night porter comes, and neither of you counts who's winning. At one point you put a pawn on your nose. Kazimir tries it too. He's terrible at it.", $d(["like", $d(["kazimir", 18]), "news", "You played Kazimir on a hotel carpet. Nobody counted."])], ["'Does he ever ask if you like it?'", "'Like what?' says Kazimir. Then he doesn't say anything for quite a long time. 'No,' he says. 'I do, though. I'd forgotten that I do.'", $d(["like", $d(["kazimir", 16])])], ["'Go to bed. You'll need it.'", "'That's what they all hope,' says Kazimir, not unkindly, and goes back to his board.", $d(["like", $d(["kazimir", -3])])]], "note", "Kazimir's father goes over every game with him, even the ones he won."]), "kaz5", $d(["who", "kazimir", "text", "THE LAST ROUND\n\nThe last pairing is up, and it's you and Kazimir Orlov. People are already standing on chairs to see.\n\nHe finds you by the coats. 'Sometimes,' he says, 'you play like somebody who learned three weeks ago. And sometimes you play like somebody who's had two hundred years to think about it.'\n\nHe's gone a bit pink. 'The second one is better. But it's the first one I'd like to play. Just you. Would you promise?'", "ask", "'Just you. Would you promise?'", "choices", [["'Just me. I promise.'", "'Thank you,' says Kazimir. He shakes your hand, as if it's the end of the game and not the beginning.", $d(["like", $d(["kazimir", 10]), "flag", "promised", "bond", 4, "ghost", "'He's quite right,' says Dobromir. He goes and sits on the windowsill, with his back to the board. 'Call me if there's a fire.' (Asking him for a move in this game would break your promise.)"])], ["'I can't promise that.'", "'No,' says Kazimir. 'Well. Thank you for not lying.'", $d(["like", $d(["kazimir", 3])])], ["'I don't know what you mean.'", "Kazimir looks at you, and then a little to your left. 'Yes, you do,' he says.", $d(["like", $d(["kazimir", -6])])]], "note", "Kazimir asked you for one game with nobody but you."])]);
  $M.SCENES = SCENES;
  FINAL_KEPT = $d(["win", "KAZIMIR\n\nHe's still at the board when everyone's gone to look for their coats. Grandmaster Orlov is standing over him.\n\n'You lost,' says the Grandmaster.\n\n'Yes,' says Kazimir. He's looking at the last position as if it's a present. 'It was wonderful. Did you see it? Nobody helped. It was just two people.'\n\nHis father opens his mouth. He looks at the board, and at his son, and at his son's face; and then he does something you don't think he's done for years. He pulls out your chair, and sits down in it. 'Show me,' he says.", "draw", "KAZIMIR\n\n'A draw,' says Grandmaster Orlov, over the board. 'You had a better rook move.'\n\n'I know,' says Kazimir. 'I saw it afterwards. So did they.' He's talking about you. 'We've been arguing about it. It's the best game I've ever played.'\n\n'It's a draw,' says his father.\n\n'Yes,' says Kazimir happily. 'Next year we'll find out.'", "loss", "KAZIMIR\n\nYou lost. But he doesn't get up. He moves the pieces back, six moves, seven, and points.\n\n'Here,' he says. 'You had me worried here. You, not anybody else. I want you to know that it was a real one.'\n\nHis father is waiting, with his hat on. 'We'll be a few minutes, Papa,' says Kazimir, without looking round. You don't think he's ever said that before, either."]);
  $M.FINAL_KEPT = FINAL_KEPT;
  FINAL_BROKE = "KAZIMIR\n\nHe's waiting by the coats.\n\n'Around the middle,' says Kazimir, 'you stopped looking at the board, and you looked to the left. And after that it was a different person.' He isn't angry. It would be easier if he were.\n\n'You could have said no,' he says. 'I wouldn't have minded if you'd said no.'\n\nHe puts on his gloves, one finger at a time, and goes to find his father.";
  $M.FINAL_BROKE = FINAL_BROKE;
  FINAL_PLAIN = $d(["win", "KAZIMIR\n\nKazimir is putting the pieces back in their box, each one in its own place. His father is talking to him, low and level, over his head. C three. C four.\n\nHe looks up as you go by. 'I still don't know who I was playing,' he says. 'But whoever it was: well played.'", "draw", "KAZIMIR\n\n'Half a point each,' says Kazimir. He considers you, with his head on one side. 'I wonder which half was yours.'\n\nIt's possible that it's a joke. It might be his first.", "loss", "KAZIMIR\n\n'Thank you for the game,' says Kazimir, and shakes your hand. His father already has him by the elbow.\n\nAt the door he turns round. 'Next year,' he says, 'come by yourself.'"]);
  $M.FINAL_PLAIN = FINAL_PLAIN;
  AFTERWARDS = [["milena1", [0], "She does it at your desk, for as long as she likes. She's started winning the slow ones."], ["milena2", [0], "You gave her back the red button. She sewed it on herself, in a different place, so as to remember."], ["boba2", [], "His father reads the chess column out loud at breakfast now, all of it, whether anyone's listening or not."], ["yara1", [0, 1], "At the next tournament somebody ate an apple. She counted to twenty-five, and won."], ["yara2", [0], "She's never told anyone about page a hundred and six. She leaves an empty chair, though, when you play."], ["nadia1", [0, 1], "There's still a poster of her at the dentist's. Somebody has drawn a moustache on it. She says it was her."], ["teo1", [1, 2], "The green notebook is back with Nadia. There's a fox drawn in it, next to the cat."], ["kaz2", [0], "He always puts in a line for 'the gentleman on your left', too."], ["kaz3", [1], "He has a new kite. His father holds the string."]];
  $M.AFTERWARDS = AFTERWARDS;
  HELP = "GHOST GAMBIT\n\nArrow keys / WASD   move; walk into people to\n                    talk, into things to use\n                    them (your desk, your bed,\n                    a chess table, the trunk...)\nSpace  wait         Z  wait a while (to the\n                       evening, the morning...)\nT      talk to Dobromir (or whoever's beside you)\nL      ask Dobromir for a lesson (or how the pieces\n       move, if you've never played)\nU      use or give something\nI      you          J  your notebook: what's next\nE      who's near you\nM      map          V / B  sound / music on and off\n+ / -  zoom         N  new game\n\nAT THE BOARD\nClick a piece, then the square it goes to (or move\nthe blue frame with the arrow keys, and Return).\nWhen it's over, L goes over it with Dobromir: he finds\nthe moves that cost you most, and you look for better\nones, and can play on from there (P).\nH  Dobromir whispers a move (as often as you like\n   in practice; in a tournament, as often as he\n   trusts you)\nU  take a move back (in a tournament, only if your\n   friends are cheering you on)\nD  offer a draw     R  resign\nG  let Dobromir play for you. He's very good. But\n   whose game is it, then?\nEscape: the same, as a menu.\n\nTHE RULES (Gardner's minichess)\nFive squares by five. Pawns move one square, never\ntwo, and become queens on the far side. No\ncastling, no en passant. Stalemate is a draw; so\nare kings alone, a position three times, and\ntwenty moves each without a capture or a pawn\nmove.\n\nTHE SEASON\nSaturday: the Sosnovka Junior Open, the House of\nCulture, ten o'clock. The top three go to the\nRegional in Kamenec the next Saturday (by train:\nyou need a ticket, and a permission slip signed by\nMama), and the top three there to the National in\nSvetograd, the weekend after.\n\nAT HOME\nHome by nine. Homework at your desk on school\nnights. Help Mama, and she'll trust you; she\nsigns the slips only for a child she trusts.\n\nFRIENDS AND ENEMIES\nTalk to the chess children; play them; give them\nthings; be nice, or don't. Friends cheer for you\nat tournaments, and tell you things. Enemies play\nyou harder. Once you know them, they may have\nsomething to tell you: go back on another day, and\nlook for them between rounds at tournaments.\n\nGamepad: d-pad moves, A waits or chooses, B backs\nout, X a lesson, Y you, LB uses, RB talks, View\nmap, Start menu.\n\nEscape closes this; Space, Return or a tap turns\nthe page.\n";
  $M.HELP = HELP;
  Game = $class("Game", tilerpg.game.Game, {
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait_menu")], ["talk", "Talk", $attr(self, "talk_near")], ["lesson", "Lesson", $attr(self, "lesson_menu")], ["use", "Use", $attr(self, "use_menu")], ["you", "You", $attr(self, "show_sheet")], ["notes", "Notes", $attr(self, "journal")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      self.half = 0;
      self.prev_pos = null;
      self.cg = null;
      self.chess_btns = [];
      self.chess_board_at = null;
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $dict($super(Game, "pad_actions").call(self), $d(["x", $attr(self, "lesson_menu"), "y", $attr(self, "show_sheet"), "lb", $attr(self, "use_menu"), "rb", $attr(self, "talk_near")]));
    },
    key_actions: function () {
      const self = this;
      return $dict($super(Game, "key_actions").call(self), keys($d(["z Z", $attr(self, "wait_menu"), "t T", $attr(self, "talk_near"), "l L", $attr(self, "lesson_menu")])));
    },
    aimed: function (dx, dy) {
      const self = this;
      self.aim = null;
      return null;
    },
    make_you: $static((who) => {
      return $d(["name", $get(who, "name"), "sex", $get(who, "sex"), "hair", $get(who, "hair"), "style", $get(who, "style"), "eyes", $get(who, "eyes"), "jacket", $get(who, "jacket"), "skin", $get(who, "skin"), "piece", $get(who, "piece"), "grosh", 20, "items", [], "rating", 800, "games", 0, "held", 0, "out", 0]);
    }),
    random_who: $static((rng, sex = null) => {
      sex = ($T(sex) ? sex : rng.choice("MF"));
      return $d(["name", rng.choice(((sex === "F") ? GIRL_NAMES : BOY_NAMES)), "sex", sex, "hair", rng.choice($b.sorted(HAIR, null, null)), "style", rng.choice(((sex === "F") ? STYLES : ["Short", "Short", "Curly", "Long"])), "eyes", rng.choice($b.sorted(EYES, null, null)), "jacket", rng.choice($b.sorted(JACKETS, null, null)), "skin", rng.randrange($b.len(SKIN)), "piece", rng.choice($b.sorted(FAVOURITE, null, null))]);
    }),
    ask_you: function (done) {
      const self = this;
      let rng, start, read, preview, sheet, surprise, a_name, chosen;
      rng = random.Random();
      start = self.random_who(rng);
      read = (w) => {
        let sex, name;
        sex = $or(w.get("sex"), () => $get(start, "sex"));
        name = $or($slice($n.join(" ", $n.split($get(w, "name"))), null, 12), () => $get(start, "name"));
        return self.make_you($d(["name", name, "sex", sex, "hair", $get(w, "hair"), "style", $get(w, "style"), "eyes", $get(w, "eyes"), "jacket", $get(w, "jacket"), "skin", $n.index(SKINS, $get(w, "skin")), "piece", $get(w, "piece")]));
      };
      preview = (w) => {
        let pal, rows;
        {
          const $371 = player_art(read(w));
          const $372 = $u($371);
          pal = $372[0];
          rows = $372[1];
        }
        return art_pixels(pal, rows);
      };
      sheet = (w) => {
        let p;
        p = read(w);
        return [[$fmt1("%s, eleven, of Sosnovka.", $get(p, "name")), INK, F("Helvetica", 12, "bold")], [$fmt1("Favourite piece: the %s.", $n.lower($get(p, "piece"))), INK_DIM, F("Helvetica", 11)], ["Your grandmother has sent you up to the attic for her photograph album. In the bottom of the old trunk there's a chessboard, five squares by five, and somebody is waiting in it.", INK_DIM, F("Helvetica", 11, "italic")]];
      };
      surprise = (w) => {
        let fresh;
        fresh = self.random_who(rng, w.get("sex"));
        return $d(["hair", $get(fresh, "hair"), "style", $get(fresh, "style"), "eyes", $get(fresh, "eyes"), "jacket", $get(fresh, "jacket"), "skin", $get(SKINS, $get(fresh, "skin")), "piece", $get(fresh, "piece")]);
      };
      a_name = (w) => {
        return rng.choice(((w.get("sex") === "F") ? GIRL_NAMES : BOY_NAMES));
      };
      chosen = (w) => {
        done(((w == null) ? null : read(w)));
        return null;
      };
      self.shell.ask_form("You", $d(["heading", ["GHOST GAMBIT", F("Georgia", 15, "bold")], "subheading", "Sosnovka, Lesovia. October. A board of five squares, and a ghost in it.", "name", $get(start, "name"), "name_label", "Name:", "size", 11, "sexes", [["M", "Boy"], ["F", "Girl"]], "sex", $get(start, "sex"), "fields", [$d(["kind", "choice", "key", "hair", "label", "Hair", "values", $b.sorted(HAIR, null, null), "default", $get(start, "hair"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "style", "label", "Style", "values", $b.list(STYLES), "default", $get(start, "style"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "eyes", "label", "Eyes", "values", $b.sorted(EYES, null, null), "default", $get(start, "eyes"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "skin", "label", "Skin", "values", $b.list(SKINS), "default", $get(SKINS, $get(start, "skin")), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "jacket", "label", "Jacket", "values", $b.sorted(JACKETS, null, null), "default", $get(start, "jacket"), "menu", true, "label_width", 8]), $d(["kind", "choice", "key", "piece", "label", "Favourite", "values", $b.sorted(FAVOURITE, null, null), "default", $get(start, "piece"), "menu", true, "label_width", 8])], "preview", preview, "preview_column", 1, "preview_zoom", 7, "sheet", sheet, "sheet_wrap", 360, "actions", [["Surprise me", surprise], ["Another name", a_name]], "begin", "Begin", "cancel", true]), chosen);
      return null;
    },
    new_game: function (you = null) {
      const self = this;
      let home, got;
      if ((you == null)) {
        if ($T($getattr(self, "headless", false))) {
          you = self.make_you(self.random_who(random.Random(1)));
        } else {
          got = (y) => {
            if ((y == null)) {
              if ($T($getattr(self, "area", null))) {
                return null;
              }
              y = self.make_you(self.random_who(random.Random()));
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
      self.clues = [];
      self.st = $d(["trust", 50, "bond", 10, "aff", (($373) => {
        const $r = new $D();
        let k, v;
        for (const $374 of $373) {
          const $375 = $u($374);
          k = $375[0];
          v = $375[1];
          $r.set(k, $get(v, "aff"));
        }
        return $r;
      })(KIDS.items()), "met", [], "once", [], "today", [], "lessons", 0, "puzzles", [], "books", [], "odds", 0, "chores", -1, "hw", -1, "late", -1, "found", false, "kazimir", null, "signed", false, "permission", $d([]), "ticket", $d([]), "results", $d([]), "qualified", $d([]), "tour", null, "season", "on", "ended", null, "record", [0, 0, 0], "tour_record", [0, 0, 0], "ghost_games", 0, "ghost_wins", 0, "own_wins", 0, "news", [], "gifts", $d([]), "tips", [], "chats", $d([]), "pending", [], "beaten", [], "played_today", [], "lesson_day", [-1, 0], "trophies", [], "kid_rating", $d([]), "where_away", null, "postcard", false, "first_ghost", null]);
      self.turn = 0;
      self.half = 0;
      self.city_pos = null;
      self.prev_pos = null;
      self.cg = null;
      self.dnames();
      self.paint_you();
      self.reset_view();
      self.shell.log_clear();
      home = self.get_area(["bld", "home"]);
      { const $376 = home, $377 = [7, 6];
        self.area = $376;
        self.pos = $377;
      }
      self.say("Sosnovka. Monday, 14:30.", "quest");
      self.say("Walk into people to talk to them, and into things to use them. Press ? for help.", "info");
      self.settle(home);
      self.layout();
      self.story(INTRO);
      self.save();
      return null;
    },
    dnames: function () {
      const self = this;
      let p;
      p = $getattr(self, "p", null);
      $set(self.world, "dnames", $d(["me", ($T(p) ? $get(p, "name") : "you"), "child", (($T(p) && ($get(p, "sex") === "F")) ? "daughter" : "son"), "kid", (($T(p) && ($get(p, "sex") === "F")) ? "girl" : "boy")]));
      return $get(self.world, "dnames");
    },
    paint_you: function () {
      const self = this;
      let pal, rows, px, tiles;
      {
        const $378 = player_art(self.p);
        const $379 = $u($378);
        pal = $379[0];
        rows = $379[1];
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
      let p, city, k, v, area;
      self.setup_world($b.int($get(g, "seed")));
      p = $dict($get(g, "p"));
      if ((!$in(p.get("hair"), HAIR) || !$in(p.get("jacket"), JACKETS))) {
        throw $err("ValueError", "bad you");
      }
      self.p = p;
      {
        const $380 = 0;
        $set(self.p, "held", $380);
        $set(self.p, "out", $380);
      }
      self.clues = $b.list(g.get("clues", []));
      self.st = $dict($get(g, "st"));
      self.turn = $b.int(g.get("turn", 0));
      self.half = 0;
      self.prev_pos = null;
      self.cg = g.get("cg");
      self.dnames();
      self.reset_view();
      self.paint_you();
      city = self.get_area(["city"]);
      for (const $381 of g.get("items", [])) {
        const $382 = $u($381);
        k = $382[0];
        v = $382[1];
        area = self.get_area($b.tuple($get(k, 0)));
        $set(area.items, $b.tuple($get(k, 1)), v);
      }
      self.city_pos = g.get("city_pos");
      self.area = self.get_area($b.tuple($get(g, "key")));
      self.pos = (($383) => {
        const $r = [];
        let v;
        for (const $384 of $383) {
          v = $384;
          $r.push($b.int(v));
        }
        return $r;
      })($get(g, "pos"));
      if (!($T(self.area.inside(...self.pos)))) {
        throw $err("ValueError", "bad position");
      }
      self.say($fmt1("Sosnovka, %s.", self.date_text()), "quest");
      self.say("Back again. Press ? for help.", "info");
      self.layout();
      if ($T(self.st.get("ended"))) {
        self.show_ending();
      } else if ($T(self.cg)) {
        self.overlay = "chess";
        self.render();
        self.chess_next();
      }
      return null;
    },
    saved_game: function () {
      const self = this;
      let items, key, a, pos, what;
      items = [];
      for (const $385 of self.cache.items()) {
        const $386 = $u($385);
        key = $386[0];
        a = $386[1];
        for (const $387 of a.items.items()) {
          const $388 = $u($387);
          pos = $388[0];
          what = $388[1];
          $n.append(items, [[$b.list(key), $b.list(pos)], what]);
        }
      }
      return $d(["seed", $get(self.world, "seed"), "p", self.p, "clues", self.clues, "st", self.st, "turn", self.turn, "key", $b.list(self.area.key), "pos", self.pos, "city_pos", self.city_pos, "items", items, "cg", self.cg]);
    },
    can_save: function () {
      const self = this;
      return $T($getattr(self, "st", null));
    },
    once: function (key) {
      const self = this;
      if ($in(key, $get(self.st, "once"))) {
        return false;
      }
      $n.append($get(self.st, "once"), key);
      return true;
    },
    today: function (key) {
      const self = this;
      if ($in(key, $get(self.st, "today"))) {
        return false;
      }
      $n.append($get(self.st, "today"), key);
      return true;
    },
    gain: function (item) {
      const self = this;
      $n.append($get(self.p, "items"), item);
      self.sound.play("gold");
      return null;
    },
    has: function (item) {
      const self = this;
      return $in(item, $get(self.p, "items"));
    },
    lose: function (item) {
      const self = this;
      if ($in(item, $get(self.p, "items"))) {
        $n.remove($get(self.p, "items"), item);
      }
      return null;
    },
    spend: function (n) {
      const self = this;
      if ($lt($get(self.p, "grosh"), n)) {
        self.say($fmt("You haven't got %d groš. You've got %d.", [n, $get(self.p, "grosh")]), "bad");
        return false;
      }
      { const $389 = self.p, $390 = "grosh"; $set($389, $390, $sub($get($389, $390), n)); }
      return true;
    },
    trust: function (n, why = null) {
      const self = this;
      let st;
      if (!$T(n)) {
        return null;
      }
      st = self.st;
      $set(st, "trust", $max2(0, $min2(100, $add($get(st, "trust"), n))));
      self.say($fmt("(Your parents' trust %+d%s.)", [n, ($T(why) ? (": " + why) : "")]), ((n > 0) ? "good" : "bad"));
      return null;
    },
    bond: function (n, why = null) {
      const self = this;
      let before, need, text;
      if ((!$T(n) || !($T($get(self.st, "found"))))) {
        return null;
      }
      before = $get(self.st, "bond");
      $set(self.st, "bond", $max2(0, $min2(100, $add(before, n))));
      if ((n > 0)) {
        self.say($fmt("(Dobromir %+d%s.)", [n, ($T(why) ? (": " + why) : "")]), "ghost");
      }
      for (const $391 of DOBROMIR_STORY) {
        const $392 = $u($391);
        need = $392[0];
        text = $392[1];
        if ((($lt(before, need) && $le(need, $get(self.st, "bond"))) && $T(need))) {
          self.say("(Dobromir would tell you more about himself, now. T talks to him.)", "ghost");
          break;
        }
      }
      return null;
    },
    aff: function (role) {
      const self = this;
      return $get(self.st, "aff").get(role, 0);
    },
    like: function (role, n, why = null) {
      const self = this;
      let before, after, name, m;
      if ((!$in(role, $get(self.st, "aff")) || !$T(n))) {
        return null;
      }
      before = $get($get(self.st, "aff"), role);
      after = $max2(-100, $min2(100, $add(before, n)));
      $set($get(self.st, "aff"), role, after);
      name = $get(FIXED_NAMES, role);
      self.say($fmt("(%s %s %+d%s)", [((n > 0) ? "♥" : "♡"), name, n, ($T(why) ? (": " + why) : "")]), "heart");
      if (((before < FRIEND) && (FRIEND <= after))) {
        self.say(fill($get($get(KIDS, role), "friend"), self.world), "good");
        self.say($fmt1("(%s is your friend now.)", name), "good");
        self.sound.play("level");
      } else if (((before > ENEMY) && (ENEMY >= after))) {
        self.say($fmt1("(%s is your enemy now.)", name), "bad");
      } else if (((before <= ENEMY) && (ENEMY < after))) {
        self.say($fmt1("(%s isn't your enemy any more.)", name), "good");
      } else if (((before >= FRIEND) && (FRIEND > after))) {
        self.say($fmt1("(%s isn't sure you're friends any more.)", name), "bad");
      }
      if ((n > 0)) {
        m = (($393) => {
          let m;
          for (const $394 of $393) {
            m = $394;
            if (!$eq(m.role, role)) continue;
            return m;
          }
          return null;
        })(self.area.mobs);
        if (($T(m) && $in([m.x, m.y], self.visible))) {
          self.flash(m.x, m.y, "heart");
        }
      }
      return null;
    },
    standing: function (role) {
      const self = this;
      let a;
      a = self.aff(role);
      return ((a >= FRIEND) ? "friend" : ((a <= ENEMY) ? "enemy" : (((role === "kazimir") && $in(role, $get(self.st, "met"))) ? "rival" : "acquaintance")));
    },
    kid_rating: function (role) {
      const self = this;
      if ($in(role, KIDS)) {
        return $get(self.st, "kid_rating").get(role, $get($get(KIDS, role), "rating"));
      }
      return CLUB_KIDS.get(role, 1000);
    },
    bond_whispers: function () {
      const self = this;
      let b;
      b = $get(self.st, "bond");
      return ((b < 20) ? 0 : ((b < 45) ? 1 : ((b < 70) ? 2 : 3)));
    },
    day_no: function () {
      const self = this;
      return $sub(self.now(), $K(START.replace, START, [], {hour: 0, minute: 0})).days;
    },
    weekday: function () {
      const self = this;
      return $mod(self.day_no(), 7);
    },
    school_day: function (day = null) {
      const self = this;
      return ($mod(((day == null) ? self.day_no() : day), 7) < 5);
    },
    date_text: function () {
      const self = this;
      let t;
      t = self.now();
      return $fmt("%s %d October, %02d:%02d", [$get(WEEKDAYS, self.weekday()), (2 + self.day_no()), t.hour, t.minute]);
    },
    night: function () {
      const self = this;
      let m;
      m = self.clock();
      return ((m >= ((19 * 60) + 30)) || (m < ((6 * 60) + 30)));
    },
    news: function (text) {
      const self = this;
      $n.append($get(self.st, "news"), text);
      $set(self.st, "news", $slice($get(self.st, "news"), -10));
      return null;
    },
    story: function (text, then = null) {
      const self = this;
      if ($T(then)) {
        $n.append($get(self.st, "pending"), then);
      }
      self.end_talk();
      self.overlay = "story";
      self.overlay_text = re.sub("(?m)^(\\S.*)\\n(?=\\S)", "\\1 ", fill(text, self.world));
      self.text_page = 0;
      self.paged_for = "story";
      self.sound.play("quest");
      self.render();
      return null;
    },
    run_pending: function () {
      const self = this;
      let item;
      while (($T($get(self.st, "pending")) && !$T(self.overlay) && !$T(self.menu))) {
        item = $n.pop($get(self.st, "pending"), 0);
        $getattr(self, $get(item, 0))(...$slice(item, 1));
      }
      return null;
    },
    close_overlay: function () {
      const self = this;
      let was;
      if ((self.overlay === "chess")) {
        return null;
      }
      was = self.overlay;
      $super(Game, "close_overlay").call(self);
      if (((was === "story" || was === "standings") && !$T(self.overlay))) {
        self.run_pending();
      }
      return null;
    },
    ghost_say: function (text) {
      const self = this;
      if ($T($get(self.st, "found"))) {
        self.say(fill(text, self.world), "ghost");
      }
      return null;
    },
    get_area: function (key) {
      const self = this;
      let w, area;
      key = $b.tuple(key);
      if ($in(key, self.cache)) {
        return $get(self.cache, key);
      }
      w = self.world;
      if (($get(key, 0) === "city")) {
        area = make_city(w);
        area.seen = $b.bytearray($mul($bytes([1]), $mul(area.w, area.h)));
      } else if (($get(key, 0) === "bld")) {
        if (!$in($get(key, 1), ROOMS)) {
          throw $err("ValueError", "bad site");
        }
        area = make_interior(w, $get(key, 1));
        if ((($get(key, 1) === "attic") && $T($getattr(self, "st", null)) && $T($get(self.st, "found")))) {
          $set($get(area.grid, 1), 6, "trunk_open");
        }
      } else {
        throw $err("ValueError", "bad area");
      }
      $set(self.cache, key, area);
      self.settle(area);
      return area;
    },
    where: function (role) {
      const self = this;
      let st, day, m, tour, d, a, b, place, wd, days, tid, t, site, spot;
      st = $getattr(self, "st", null);
      if ((!$T(st) || (role === "dobromir"))) {
        return null;
      }
      { const $396 = self.day_no(), $397 = self.clock();
        day = $396;
        m = $397;
      }
      tour = st.get("tour");
      if (($T(tour) && (tour.get("state") !== "done"))) {
        if (((($398) => {
          let pl;
          for (const $399 of $398) {
            pl = $399;
            if ($eq($get(pl, "id"), role)) return true;
          }
          return false;
        })($get(tour, "players")) || $eq(role, $get($get(TOURS, $get(tour, "id")), "arbiter")) || ($in(role, KIDS) && (self.aff(role) >= FRIEND) && ($get($get(TOURS, $get(tour, "id")), "site") === "domkultury")))) {
          return [$get($get(TOURS, $get(tour, "id")), "site"), "tour"];
        }
      }
      if ($in(day, [TOWN_DAY, REGION_DAY, NATION_DAY, (NATION_DAY + 1)])) {
        for (const $400 of TOUR_ORDER) {
          tid = $400;
          t = $get(TOURS, tid);
          if (($in(day, [$get(t, "day"), ($get(t, "day") + 1)]) && ($in(role, $get(t, "field")) || $eq(role, $get(t, "arbiter")) || (($401) => {
            let pl;
            for (const $402 of $401) {
              pl = $402;
              if ($eq($get(pl, "id"), role)) return true;
            }
            return false;
          })($get(st, "results").get(tid, $d([])).get("players", []))))) {
            if (((tid === "town") && (m < 1080) && (role !== "hruby"))) {
              return null;
            }
            if ((tid !== "town")) {
              return null;
            }
          }
        }
      }
      for (const $403 of SPECIAL.get(role, [])) {
        const $404 = $u($403);
        d = $404[0];
        a = $404[1];
        b = $404[2];
        place = $404[3];
        if (($eq(d, day) && ($le(a, m) && $lt(m, b)))) {
          {
            const $405 = $n.split(place, ":");
            const $406 = $u($405);
            site = $406[0];
            spot = $406[1];
          }
          return [site, spot];
        }
      }
      wd = $b.str($mod(day, 7));
      for (const $407 of SCHEDULE.get(role, [])) {
        const $408 = $u($407);
        days = $408[0];
        a = $408[1];
        b = $408[2];
        place = $408[3];
        if (($in(wd, days) && ($le(a, m) && $lt(m, b)))) {
          {
            const $409 = $n.split(place, ":");
            const $410 = $u($409);
            site = $410[0];
            spot = $410[1];
          }
          return [site, spot];
        }
      }
      return null;
    },
    spot_pos: function (area, spot) {
      const self = this;
      if ((spot === "tour")) {
        return null;
      }
      if ((area.kind === "city")) {
        return CITY_SPOTS.get(spot);
      }
      return area.spots.get(spot);
    },
    settle: function (area) {
      const self = this;
      let site, keep, m, here, role, w, pos;
      site = ((area.kind === "city") ? "city" : area.site);
      keep = [];
      for (const $411 of area.mobs) {
        m = $411;
        if (($T(m.ally) || ($getattr(m, "filler", null) != null))) {
          $n.append(keep, m);
        } else if (($T(m.role) && $T(self.where(m.role)) && $eq($get(self.where(m.role), 0), site))) {
          $n.append(keep, m);
        }
      }
      area.mobs = keep;
      here = (($412) => {
        const $r = new $S();
        let m;
        for (const $413 of $412) {
          m = $413;
          $r.add(m.role);
        }
        return $r;
      })(area.mobs);
      for (const $414 of ROLES) {
        role = $414;
        if ($in(role, here)) {
          continue;
        }
        w = self.where(role);
        if ((!$T(w) || !$eq($get(w, 0), site) || ($get(w, 1) === "tour"))) {
          continue;
        }
        pos = self.spot_pos(area, $get(w, 1));
        if ((pos == null)) {
          continue;
        }
        if (($T(area.mob_at(...pos)) || ((area === $getattr(self, "area", null)) && $eq($b.list(pos), self.pos)))) {
          pos = self.near_free(area, ...pos);
          if ((pos == null)) {
            continue;
          }
        }
        $n.append(area.mobs, make_person(self.world, role, ...pos));
      }
      for (const $415 of area.mobs) {
        m = $415;
        if (($T(m.ally) || !$T(m.role) || $T(m.roam))) {
          continue;
        }
        w = self.where(m.role);
        pos = ($T(w) ? self.spot_pos(area, $get(w, 1)) : null);
        if (($T(pos) && !$eq([m.x, m.y], pos) && !($T(area.mob_at(...pos))) && !(((area === $getattr(self, "area", null)) && $eq($b.list(pos), self.pos))))) {
          {
            const $416 = pos;
            const $417 = $u($416);
            m.x = $417[0];
            m.y = $417[1];
          }
          m.home = pos;
        }
      }
      self.seat_tournament(area);
      return null;
    },
    near_free: $f(function (a, x, y, limit = 300, ok = null) {
      const self = this;
      let seen, q, cx, cy, dx, dy, n;
      ok = ($T(ok) ? ok : ((cx, cy) => $in($get($get(a.grid, cy), cx), WALKABLE)));
      seen = new $S([[x, y]]);
      q = deque([[x, y]]);
      while (($T(q) && ($b.len(seen) < limit))) {
        {
          const $418 = q.popleft();
          const $419 = $u($418);
          cx = $419[0];
          cy = $419[1];
        }
        if ((!$eq([cx, cy], [x, y]) && $T(ok(cx, cy)) && !($T(a.mob_at(cx, cy))) && !$in([cx, cy], a.links) && !$in($get($get(a.grid, cy), cx), ["exit", "stairs_up", "stairs_down"]) && !(((a === $getattr(self, "area", null)) && $eq([cx, cy], self.pos))))) {
          return [cx, cy];
        }
        for (const $420 of DIRS) {
          const $421 = $u($420);
          dx = $421[0];
          dy = $421[1];
          n = [$add(cx, dx), $add(cy, dy)];
          if ((!$in(n, seen) && $T(a.inside(...n)) && !$in($get($get(a.grid, $get(n, 1)), $get(n, 0)), a.opaque))) {
            seen.add(n);
            $n.append(q, n);
          }
        }
      }
      return null;
    }, ["a", "x", "y", "limit", "ok"]),
    refresh_people: function () {
      const self = this;
      let a, before, m;
      a = self.area;
      before = (($422) => {
        const $r = new $S();
        let m;
        for (const $423 of $422) {
          m = $423;
          if (!$T(m.role)) continue;
          $r.add(m.role);
        }
        return $r;
      })(a.mobs);
      self.settle(a);
      self.sync_ghost();
      if ((a.kind === "inside")) {
        for (const $424 of a.mobs) {
          m = $424;
          if (($T(m.role) && !$in(m.role, before) && !$T(m.ally) && $in([m.x, m.y], self.visible) && !$in(m.role, ANIMALS))) {
            self.say($fmt1("%s comes in.", self.speaker(m)), "info");
          }
        }
      }
      return null;
    },
    ghost_mob: function () {
      const self = this;
      let m;
      for (const $425 of ($T($getattr(self, "area", null)) ? $getattr(self, "area", null).mobs : [])) {
        m = $425;
        if ($T(m.ally)) {
          return m;
        }
      }
      return null;
    },
    sync_ghost: function () {
      const self = this;
      let a, pos, m;
      for (const $426 of self.cache.values()) {
        a = $426;
        if ((a !== self.area)) {
          a.mobs = (($427) => {
            const $r = [];
            let m;
            for (const $428 of $427) {
              m = $428;
              if (!(!$T(m.ally))) continue;
              $r.push(m);
            }
            return $r;
          })(a.mobs);
        }
      }
      if (!($T($get(self.st, "found")))) {
        return null;
      }
      a = self.area;
      if ($T(self.ghost_mob())) {
        return null;
      }
      pos = $K(self.near_free, self, [a, ...self.pos], {ok: self.ghost_ok(a)});
      if ($T(pos)) {
        m = make_person(self.world, "dobromir", ...pos);
        m.ally = true;
        m.known = true;
        $n.append(a.mobs, m);
      }
      return null;
    },
    ghost_ok: $static((a) => {
      return ((x, y) => ($in($get($get(a.grid, y), x), WALKABLE) || $in($get($get(a.grid, y), x), WATER)));
    }),
    place_companion: function () {
      const self = this;
      if (($T($getattr(self, "st", null)) && $T($getattr(self, "area", null)))) {
        self.sync_ghost();
      }
      return null;
    },
    ghost_follow: function (mob) {
      const self = this;
      let d, ok, prev, pos;
      d = ($b.abs($sub(mob.x, $get(self.pos, 0))) + $b.abs($sub(mob.y, $get(self.pos, 1))));
      if ((d <= 1)) {
        return null;
      }
      ok = self.ghost_ok(self.area);
      prev = self.prev_pos;
      if (($T(prev) && $T(ok(...prev)) && !($T(self.area.mob_at(...prev))) && !$eq($b.list(prev), self.pos) && (d <= 3) && !$in($b.tuple(prev), self.area.links))) {
        {
          const $430 = prev;
          const $431 = $u($430);
          mob.x = $431[0];
          mob.y = $431[1];
        }
        return null;
      }
      pos = $K(self.near_free, self, [self.area, ...self.pos], {ok: ok});
      if ($T(pos)) {
        {
          const $433 = pos;
          const $434 = $u($433);
          mob.x = $434[0];
          mob.y = $434[1];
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
      self.prev_pos = null;
      self.settle(area);
      self.sound.play(sound);
      self.layout();
      self.save();
      self.on_arrival();
      return null;
    },
    go_outside: function () {
      const self = this;
      let sid;
      sid = self.area.site;
      if ($in(sid, AWAY)) {
        self.say("You can't wander off in a strange city. Gospoja Belić would mark you absent, and Tata would have a heart attack.", "info");
        self.pos = $b.list(self.area.start);
        self.render();
        return null;
      }
      if ((sid === "attic")) {
        sid = "home";
      }
      self.enter(self.get_area(["city"]), self.front_of(sid));
      return null;
    },
    front_of: function (sid) {
      const self = this;
      let _, x0, x1, side, dx;
      {
        const $435 = $get(SITES, sid);
        const $436 = $u($435);
        _ = $436[0];
        x0 = $436[1];
        x1 = $436[2];
        side = $436[3];
        _ = $436[4];
        _ = $436[5];
        dx = $436[6];
        _ = $436[7];
      }
      return [dx, ((side === "N") ? NORTH_WALK : SOUTH_WALK)];
    },
    open_now: function (sid) {
      const self = this;
      let m, wd, keeper;
      { const $437 = self.clock(), $438 = self.weekday();
        m = $437;
        wd = $438;
      }
      if ((sid === "home")) {
        return [true, ""];
      }
      if ((sid === "school")) {
        if (((wd < 5) && ((420 <= m) && (m < 1080)))) {
          return [true, ""];
        }
        return [false, "School No. 3 is locked. The caretaker's bicycle is gone."];
      }
      if ((sid === "domkultury")) {
        if ((((wd < 6) && ((540 <= m) && (m < 1260))) || $T(self.st.get("tour")))) {
          return [true, ""];
        }
        return [false, "The House of Culture is shut. A notice on the door: CHESS CLUB TUESDAYS, THURSDAYS, SATURDAYS."];
      }
      if (((sid === "museum") && (wd === 0))) {
        return [false, "The museum is closed on Mondays."];
      }
      keeper = KEEPER.get(sid);
      if (($T(keeper) && !($T(self.where(keeper))))) {
        return [false, $fmt1("%s is closed.", cap($get($get(SITES, sid), 0)))];
      }
      return [true, ""];
    },
    enter_link: function (link, x, y) {
      const self = this;
      let sid, ok, why, area;
      sid = $get(link, 1);
      {
        const $439 = self.open_now(sid);
        const $440 = $u($439);
        ok = $440[0];
        why = $440[1];
      }
      if (!$T(ok)) {
        self.say(why, "info");
        self.sound.play("bump");
        return null;
      }
      area = self.get_area(["bld", sid]);
      self.enter(area, area.start);
      return null;
    },
    on_arrival: function () {
      const self = this;
      let a, sid;
      a = self.area;
      sid = a.site;
      if (($T(sid) && $in(sid, GHOST_COMMENTS) && $T($get(self.st, "found")) && $T(self.once(("ghost:" + sid))))) {
        self.ghost_say($get(GHOST_COMMENTS, sid));
        self.bond(1);
      }
      if ((sid === "home")) {
        self.home_arrival();
      }
      if (((sid === "museum") && $T($get(self.st, "found")) && $T(self.once("museum_page")))) {
        self.story(MUSEUM_PAGE);
        self.bond(10, "his portrait");
      }
      if (((sid === "domkultury") && $T(self.once("club_hint")))) {
        self.say("The House of Culture: a hall of little chess tables under a chandelier, and trophies in a glass case. Pan Hrubý runs the club; talk to him.", "info");
      }
      self.tour_arrival();
      return null;
    },
    home_arrival: function () {
      const self = this;
      let st, played;
      st = self.st;
      if ((($get(st, "postcard") === false) && $T($get(st, "qualified").get("nation")) && (self.day_no() >= (REGION_DAY + 2)))) {
        $set(st, "postcard", true);
        played = $n.startswith($or($get(st, "kazimir"), () => ""), ["ghost_", "self_"]);
        self.story(($T(played) ? KAZIMIR_CARD : $n.replace(KAZIMIR_CARD, "I have played our game over a hundred times.", "You and I have never played. I find I mind that.")), ["start_scene", "kaz3"]);
        self.like("kazimir", 5);
      }
      if (((self.clock() >= LATE) && !$eq($get(st, "late"), self.day_no()))) {
        $set(st, "late", self.day_no());
        self.say("Mama is waiting up, in her dressing gown. She doesn't say anything. That's worse.", "bad");
        self.trust(-6, "home late");
      }
      return null;
    },
    stairs: function (x, y) {
      const self = this;
      let dest, area;
      dest = STAIRS.get([self.area.site, [x, y]]);
      if (!$T(dest)) {
        return false;
      }
      area = self.get_area(["bld", $get(dest, 0)]);
      self.enter(area, $get(dest, 1), "stairs");
      return true;
    },
    pass_time: function (minutes, quiet = false) {
      const self = this;
      let _;
      for (let $441 = 0, $441e = $b.int(minutes); $441 < $441e; $441 += 1) {
        _ = $441;
        self.turn = (self.turn + 1);
        self.timers();
        if ($T(self.st.get("ended"))) {
          break;
        }
      }
      self.refresh_people();
      self.render();
      self.run_pending();
      return null;
    },
    end_turn: function (cost = 1) {
      const self = this;
      let a, mob;
      a = self.area;
      if ($T(self.st.get("ended"))) {
        return null;
      }
      self.half = $iadd(self.half, cost);
      while (($attr(self, "half") >= 1)) {
        self.half = (self.half - 1);
        self.turn = (self.turn + 1);
        self.timers();
        if ((($mod(self.turn, 10) === 0) && (self.area === a))) {
          self.refresh_people();
        }
      }
      if (($T(self.overlay) || (self.area !== a) || $T(self.st.get("ended")))) {
        self.render();
        self.run_pending();
        return null;
      }
      for (const $442 of $b.list(a.mobs)) {
        mob = $442;
        if (!$in(mob, a.mobs)) {
          continue;
        }
        if ($T(mob.ally)) {
          self.ghost_follow(mob);
        } else if ($T(mob.roam)) {
          self.wander(mob);
        }
      }
      self.render();
      self.run_pending();
      return null;
    },
    wander: function (mob) {
      const self = this;
      let dx, dy, x, y, a;
      if ((random.random() > 0.3)) {
        return null;
      }
      {
        const $443 = random.choice(DIRS);
        const $444 = $u($443);
        dx = $444[0];
        dy = $444[1];
      }
      { const $445 = $add(mob.x, dx), $446 = $add(mob.y, dy);
        x = $445;
        y = $446;
      }
      a = self.area;
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !$in([x, y], a.links) && (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 4))) {
        { const $447 = x, $448 = y;
          mob.x = $447;
          mob.y = $448;
        }
      }
      return null;
    },
    timers: function () {
      const self = this;
      let st, m, day;
      st = self.st;
      { const $449 = self.clock(), $450 = self.day_no();
        m = $449;
        day = $450;
      }
      if ((m === 0)) {
        $set(st, "today", []);
        $set(st, "played_today", []);
      }
      if (((m === LATE) && !$eq($get(st, "late"), day) && !$in(self.area.site, ["home", "attic"]) && !$in(self.area.site, AWAY) && !($T(st.get("tour"))))) {
        $set(st, "late", day);
        self.say("It's half past nine. You were meant to be home by nine. Somewhere, Mama is looking at the clock.", "bad");
        self.trust(-6, "out late");
      }
      if (((m === (23 * 60)) && !$in(self.area.site, AWAY) && !((self.overlay === "chess")))) {
        self.queue("fall_asleep");
      }
      self.tour_timers(m, day);
      if (((day >= SEASON_END) && !($T(st.get("ended"))))) {
        self.queue("the_end");
      }
      return null;
    },
    queue: function (name, ...args) {
      const self = this;
      let item;
      item = $add([name], $b.list(args));
      if (!$in(item, $get(self.st, "pending"))) {
        $n.append($get(self.st, "pending"), item);
      }
      return null;
    },
    fall_asleep: function () {
      const self = this;
      if (($T(self.st.get("ended")) || (self.overlay === "chess"))) {
        return null;
      }
      if (!$in(self.area.site, ["home", "attic"])) {
        self.say("It's eleven at night. Tata finds you, wraps you in his coat and carries you home without a word.", "bad");
        self.trust(-10, "out at eleven at night");
      }
      $K(self.sleep, self, [], {forced: true});
      return null;
    },
    wait_menu: function () {
      const self = this;
      let items, nxt;
      if (!($T(self.ready()))) {
        return null;
      }
      items = [["A few minutes", (() => self.wait_for_minutes(10))], ["An hour", (() => self.wait_for_minutes(60))]];
      nxt = self.next_round_time();
      if (((nxt != null) && $gt(nxt, self.turn))) {
        $n.append(items, ["Until the next round", (() => self.wait_for_minutes($sub(nxt, self.turn)))]);
      }
      if ((self.clock() < (18 * 60))) {
        $n.append(items, ["Until the evening", (() => self.wait_for_minutes(((18 * 60) - self.clock())))]);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Wait for how long?", items);
      return null;
    },
    wait_for_minutes: function (n) {
      const self = this;
      n = Math.max(1, $b.int(n));
      self.say("You wait.", "info");
      self.pass_time(n);
      if (!$T(self.overlay)) {
        self.say($fmt1("It's %s.", self.date_text()), "info");
      }
      return null;
    },
    wait: function () {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      self.end_turn();
      return null;
    },
    sleep: $f(function (forced = false) {
      const self = this;
      let st, day, nxt, wd, early, wake, home;
      st = self.st;
      if ((!$T(forced) && (self.clock() < BEDTIME) && (self.clock() > 300))) {
        self.say("It's not even seven. Mama would take your temperature.", "info");
        return null;
      }
      day = self.day_no();
      if (((day >= (SEASON_END - 1)) && ($get(st, "season") !== "on"))) {
        self.the_end();
        return null;
      }
      nxt = ((self.clock() >= 300) ? (day + 1) : day);
      $set(st, "today", []);
      $set(st, "played_today", []);
      self.say((!$T(forced) ? "You go to bed. Dobru noč." : "You fall asleep."), "info");
      if (($T($get(self.st, "found")) && (random.random() < 0.5))) {
        self.ghost_say("Dobromir sits at the end of your bed, setting up positions on a board of moonlight, all night.");
      }
      if ((nxt >= SEASON_END)) {
        self.turn = turn_at(nxt, (8 * 60));
        self.the_end();
        return null;
      }
      wd = $mod(nxt, 7);
      if ((wd === 6)) {
        if (($get(st, "trust") >= 30)) {
          { const $452 = self.p, $453 = "grosh"; $set($452, $453, ($get($452, $453) + 15)); }
          self.say("Sunday. Tata gives you your pocket money: 15 groš.", "good");
        } else {
          self.say("Sunday. No pocket money this week, says Tata, not looking at you.", "bad");
        }
      }
      if ($T(self.school_day(nxt))) {
        self.school_morning(day, nxt);
        return null;
      }
      early = (($454) => {
        let t;
        for (const $455 of $454) {
          t = $455;
          if (($eq($get($get(TOURS, t), "day"), nxt) && $in("train", $get(TOURS, t)) && $T($get(st, "qualified").get(t)))) return true;
        }
        return false;
      })(TOURS);
      wake = ($T(early) ? ((6 * 60) + 30) : (8 * 60));
      self.turn = turn_at(nxt, wake);
      home = self.get_area(["bld", "home"]);
      self.enter(home, [8, 2], "stairs");
      self.say($fmt("%s. You wake up%s.", [self.date_text(), ($T(early) ? " to Mama shaking you: 'The train! The TRAIN!'" : "")]), "quest");
      self.morning_events(nxt);
      return null;
    }, ["forced"]),
    school_morning: function (day, nxt) {
      const self = this;
      let st, lines, line, city;
      st = self.st;
      self.turn = turn_at(nxt, SCHOOL_OUT);
      lines = [$fmt1("%s. School.", $get(WEEKDAYS, $mod(nxt, 7)))];
      if ($eq($get(st, "hw"), day)) {
        $n.append(lines, "Učiteljka Vesna hands back yesterday's homework with a star on it.");
        self.trust(1, "homework done");
      } else {
        $n.append(lines, "No homework. Učiteljka Vesna sighs and writes a note for your mother.");
        self.trust(-5, "no homework");
      }
      if ($T($get(self.st, "found"))) {
        $n.append(lines, random.choice(["Dobromir spends the lessons reading over your shoulder, and is shocked by geography.", "Dobromir sits on the radiator all through maths, setting up positions you can't see.", "In history you learn about Prince Vyšeslav. Dobromir says the book has his beard wrong."]));
      }
      for (const $456 of lines) {
        line = $456;
        self.say(line, "info");
      }
      city = self.get_area(["city"]);
      self.enter(city, $get(CITY_SPOTS, "school_door"));
      self.say($fmt1("%s. School's out.", self.date_text()), "quest");
      self.morning_events(nxt);
      return null;
    },
    morning_events: function (day) {
      const self = this;
      let st, tid, t, missing;
      st = self.st;
      if ((($mod(day, 7) === 0) && (Math.floor(day / 7) < 3))) {
        self.say("(It's Monday: there's a new Šahovnik at the kiosk.)", "info");
      }
      if (((day === 9) && !($T(self.chose("kaz2"))))) {
        self.say("Pan Hrubý rang, says Mama. There's a boy from Svetograd asking after you. He'll be at the House of Culture this afternoon, from four.", "quest");
      }
      if (((day === TOWN_DAY) && $T($get(st, "signed")))) {
        self.say("Today's the Sosnovka Junior Open: the House of Culture, ten o'clock.", "quest");
      }
      for (const $457 of ["region", "nation"]) {
        tid = $457;
        t = $get(TOURS, tid);
        if (($eq(day, $get(t, "day")) && $T($get(st, "qualified").get(tid)))) {
          missing = self.trip_missing(tid);
          if ($T(missing)) {
            self.say($fmt("Today's %s. The train goes at %s, and you still need %s.", [$get(t, "name"), self.hm($get($get(t, "train"), 0)), $n.join(" and ", missing)]), "bad");
          } else {
            self.say($fmt("Today's %s. The train goes at %s from Sosnovka Station. You've got your ticket and your slip.", [$get(t, "name"), self.hm($get($get(t, "train"), 0))]), "quest");
          }
        } else if (((day === ($get(t, "day") - 1)) && $T($get(st, "qualified").get(tid)))) {
          missing = self.trip_missing(tid);
          if ($T(missing)) {
            self.say($fmt("Tomorrow's %s, and you still need %s.", [$get(t, "name"), $n.join(" and ", missing)]), "bad");
          }
        }
      }
      return null;
    },
    hm: $static((minute) => {
      minute = $mod(minute, DAY);
      return $fmt("%d:%02d", [Math.floor(minute / 60), $mod(minute, 60)]);
    }),
    can_stand: function (x, y) {
      const self = this;
      return $in($get($get(self.area.grid, y), x), WALKABLE);
    },
    move: function (dx, dy) {
      const self = this;
      let before, r;
      if (!($T(self.ready()))) {
        return null;
      }
      before = $b.list(self.pos);
      r = self.step(dx, dy);
      if ((r === "moved")) {
        self.prev_pos = before;
        self.end_turn(0.5);
      } else if ((r === "turn")) {
        self.end_turn();
      }
      return null;
    },
    step: function (dx, dy) {
      const self = this;
      let a, x, y, mob, t, link, keeper;
      a = self.area;
      { const $458 = $add($get(self.pos, 0), dx), $459 = $add($get(self.pos, 1), dy);
        x = $458;
        y = $459;
      }
      if (!($T(a.inside(x, y)))) {
        if ((a.kind === "inside")) {
          self.go_outside();
        } else {
          self.bump();
        }
        return "done";
      }
      mob = a.mob_at(x, y);
      if ($T(mob)) {
        return self.bump_mob(mob, x, y);
      }
      t = $get($get(a.grid, y), x);
      link = a.links.get([x, y]);
      if ($T(link)) {
        self.enter_link(link, x, y);
        return "done";
      }
      if ((t === "stairs_up" || t === "stairs_down")) {
        if ($T(self.stairs(x, y))) {
          return "done";
        }
      }
      if ((t === "counter")) {
        keeper = $or(a.mob_at($add(x, dx), $add(y, dy)), () => self.keeper_near());
        if (($T(keeper) && $T(keeper.role))) {
          self.start_talk(keeper);
          return "done";
        }
        self.say("Nobody's behind the counter.", "info");
        return "done";
      }
      if (!($T(self.can_stand(x, y)))) {
        self.touch(t, x, y);
        return "done";
      }
      if (((t === "exit") && (a.site === "station") && (y === 0))) {
        self.platform();
        return "done";
      }
      self.pos = [x, y];
      if ((t === "exit")) {
        self.go_outside();
        return "done";
      }
      if ((a.kind === "city")) {
        self.city_moments(x, y, t);
      }
      return "moved";
    },
    city_moments: function (x, y, t) {
      const self = this;
      let px0, px1, py0, py1;
      {
        const $460 = PAVILION;
        const $461 = $u($460);
        px0 = $461[0];
        px1 = $461[1];
        py0 = $461[2];
        py1 = $461[3];
      }
      if ((($le(px0, x) && $le(x, px1)) && ($le(py0, y) && $le(y, py1)))) {
        if (($T($get(self.st, "found")) && $T(self.once("ghost:park")))) {
          self.ghost_say($get(GHOST_COMMENTS, "park"));
        }
        if (((self.day_no() === 1) && $T(self.where("kazimir")) && $T($get(self.st, "found")) && $T(self.once("kazimir_meets")))) {
          self.story(KAZIMIR_MEETS);
          if (!$in("kazimir", $get(self.st, "met"))) {
            $n.append($get(self.st, "met"), "kazimir");
          }
        }
      }
      if (((($b.abs($sub(x, $get(STATUE, 0))) + $b.abs($sub(y, $get(STATUE, 1)))) <= 2) && $T($get(self.st, "found")) && $T(self.once("ghost:statue")))) {
        self.ghost_say($get(GHOST_COMMENTS, "statue"));
        self.bond(3);
      }
      return null;
    },
    keeper_near: function () {
      const self = this;
      let a, k, m;
      a = self.area;
      k = KEEPER.get(a.site);
      for (const $462 of a.mobs) {
        m = $462;
        if (($T(m.role) && $eq(m.role, k) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3))) {
          return m;
        }
      }
      return null;
    },
    bump_mob: function (mob, x, y) {
      const self = this;
      let a, here;
      if ($T(mob.ally)) {
        a = self.area;
        here = $get($get(a.grid, $get(self.pos, 1)), $get(self.pos, 0));
        if (($T(self.can_stand(x, y)) && $in(here, WALKABLE) && !(here === "exit" || here === "stairs_up" || here === "stairs_down"))) {
          { const $463 = $get(self.pos, 0), $464 = $get(self.pos, 1), $465 = [x, y];
            mob.x = $463;
            mob.y = $464;
            self.pos = $465;
          }
          return "moved";
        }
        self.start_talk(mob);
        return "done";
      }
      self.start_talk(mob);
      return "done";
    },
    bump: function () {
      const self = this;
      self.say("Blocked.", "info");
      self.sound.play("bump");
      return null;
    },
    search: function () {
      const self = this;
      let a, near;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      near = (($466) => {
        const $r = [];
        let m;
        for (const $467 of $466) {
          m = $467;
          if (!((($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 3))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if ($T(near)) {
        self.say($fmt1("Near you: %s.", $n.join(", ", (($468) => {
          const $r = [];
          let m;
          for (const $469 of $468) {
            m = $469;
            $r.push(self.speaker(m));
          }
          return $r;
        })(near))), "info");
      } else {
        self.say("Nobody's near you.", "info");
      }
      return null;
    },
    touch: function (t, x, y) {
      const self = this;
      let a, sid, st;
      a = self.area;
      sid = a.site;
      st = self.st;
      if ((t === "bed")) {
        if ((sid === "hotel")) {
          self.hotel_sleep();
        } else {
          self.sleep();
        }
      } else if ((t === "desk")) {
        self.homework();
      } else if ((t === "trunk" || t === "trunk_open")) {
        self.open_trunk();
      } else if ((t === "chesstable" || t === "parktable")) {
        self.table(x, y);
      } else if ((t === "portrait")) {
        if (((sid === "museum") && (x < Math.floor(a.w / 2)))) {
          self.say("DOBROMIR SOKOL, 1761-1798, MASTER OF CHESS TO PRINCE VYŠESLAV. He looks down his nose at you. The real one, beside you, does the same.", "info");
        } else if ((sid === "museum")) {
          self.say("PRINCESS LJUBA OF LESOVIA, 1781-1799. A thin girl in a white dress, with a small board on her knee, smiling as if she'd just won.", "info");
          if (($T($get(st, "found")) && $T(self.once("ljuba")))) {
            self.ghost_say("Dobromir stands in front of the portrait for a long time. 'She was eighteen,' he says at last. 'The fever came back. A year after me.'");
            self.bond(5);
          }
        } else {
          self.say("A portrait of a stern man with a beard and medals.", "info");
        }
      } else if ((t === "glasscase")) {
        self.say("The Princess Ljuba's board: ivory and ebony, five squares by five, with a crack across one corner.", "info");
      } else if ((t === "grave_sokol")) {
        self.grave();
      } else if ((t === "grave")) {
        self.say("An old grave: the name's worn away.", "info");
      } else if ((t === "statue")) {
        self.say("A bronze statue on a granite plinth: DOBROMIR SOKOL, MASTER OF THE SMALL BOARD. Somebody has put a pirozhok in his outstretched hand.", "info");
      } else if ((t === "church_door")) {
        self.say("The church door is open; inside it's dim and smells of candles. An old woman is lighting one. You don't go in.", "info");
        if ($T($get(st, "found"))) {
          self.ghost_say($get(GHOST_COMMENTS, "church"));
        }
      } else if ((t === "noticeboard")) {
        self.noticeboard();
      } else if ((t === "trophies")) {
        self.say($fmt1("The club's trophies: Sosnovka Junior Open, 1962 to last year, a little cup for each. The names on them go back sixty years.%s", ($in("trophy_town", $get(st, "trophies")) ? " Yours is there now." : "")), "info");
      } else if ((t === "samovar")) {
        self.say("You pour a glass of tea from the samovar and drink it with jam, the way Babička does.", "info");
        self.pass_time(10);
      } else if ((t === "tv")) {
        self.say("The television is showing the news: a dam, a minister, a weather map with a lot of rain on it.", "info");
      } else if ((t === "icon_corner")) {
        self.say("The icon corner: a saint with a gold halo, and a little red lamp burning in front of it.", "info");
      } else if ((t === "boxes")) {
        self.say("Boxes of old clothes, old letters, old Christmas decorations.", "info");
      } else if ((t === "bookcase" || t === "shelf")) {
        self.say("Books, mostly about chess, some about tractors.", "info");
      } else if ((t === "timetable")) {
        self.say("DEPARTURES. Kamenec: Saturdays 7:30. Svetograd express: Saturdays 7:00. Return trains in the evening.", "info");
      } else if ((t === "water")) {
        self.say("Water. It's October; you'd regret it.", "info");
      } else if ((t === "rails")) {
        self.say("Don't walk on the railway. Tata drives the train.", "info");
      } else {
        self.bump();
      }
      return null;
    },
    homework: function () {
      const self = this;
      let st, day;
      st = self.st;
      day = self.day_no();
      if ($eq($get(st, "hw"), day)) {
        self.say("You've done your homework.", "info");
        return null;
      }
      if (!($T(self.school_day((day + 1))))) {
        self.say("There's no school tomorrow. No homework!", "info");
        return null;
      }
      if ((self.clock() < (15 * 60))) {
        self.say("You'll do it later. After school.", "info");
        return null;
      }
      self.say("You sit at your desk and do your homework: fractions, and a page about the rivers of Lesovia.", "info");
      if ($T($get(st, "found"))) {
        self.ghost_say(random.choice(["Dobromir helps with the fractions. He's very good at fractions.", "Dobromir reads the page about rivers and says the Zlata used to run the other way.", "Dobromir watches, and hums a minuet."]));
      }
      $set(st, "hw", day);
      self.pass_time(45);
      self.trust(2, "homework");
      return null;
    },
    open_trunk: function () {
      const self = this;
      let st, a;
      st = self.st;
      if ($T($get(st, "found"))) {
        self.say("The old trunk. The shawl, the letters, Babička's album; the chessboard is in your pocket now.", "info");
        return null;
      }
      $set(st, "found", true);
      self.gain("album");
      a = self.area;
      $set($get(a.grid, 1), 6, "trunk_open");
      self.sound.play("spell");
      self.sync_ghost();
      self.layout();
      self.story(FOUND, ["after_found"]);
      return null;
    },
    after_found: function () {
      const self = this;
      self.ghost_say(("Dobromir looks at you. 'What is your favourite piece?' You tell him. " + $get(FAVOURITE, $get(self.p, "piece"))));
      self.say("(Dobromir follows you now. Nobody else can see him. Talk to him with T, or ask for a lesson with L.)", "quest");
      self.say("(Take the album down to Babička.)", "info");
      self.ghost_say("'Shall we begin? The lessons are under L.'");
      self.ask_beginner();
      return null;
    },
    grave: function () {
      const self = this;
      let st;
      st = self.st;
      if (!($T($get(st, "found")))) {
        self.say("An old leaning stone with a knight carved on it: DOBROMIR SOKOL. HE PLAYED.", "info");
        return null;
      }
      if ($T(self.once("grave_page"))) {
        self.story(GRAVE_PAGE);
        self.bond(10, "his grave");
        return null;
      }
      if ($T(self.has("carnation"))) {
        self.lose("carnation");
        self.say("You lay the red carnation on the grave.", "info");
        self.ghost_say("Dobromir says nothing, but he touches the flower with a finger you can see through.");
        self.bond(6, "a flower");
        return null;
      }
      self.say("DOBROMIR SOKOL. HE PLAYED.", "info");
      return null;
    },
    noticeboard: function () {
      const self = this;
      let st, lines, line;
      st = self.st;
      lines = ["THE NOTICEBOARD."];
      if ((self.day_no() <= TOWN_DAY)) {
        $n.append(lines, $fmt1("SOSNOVKA JUNIOR OPEN: SATURDAY 7 OCTOBER, 10:00. THREE ROUNDS. UNDER-14s. SIGN UP WITH PAN HRUBÝ.%s", ($T($get(st, "signed")) ? " (You've signed.)" : "")));
      }
      $n.append(lines, "KAMENEC REGIONAL: 14 OCTOBER. NATIONAL YOUTH CHAMPIONSHIP, SVETOGRAD: 21-22 OCTOBER.");
      $n.append(lines, "LOST: ONE GLOVE, GREEN. FOUND: ONE GLOVE, RED.");
      for (const $470 of lines) {
        line = $470;
        self.say(line, "info");
      }
      return null;
    },
    table: function (x, y) {
      const self = this;
      let tour, dx, dy, m;
      tour = self.st.get("tour");
      if (($T(tour) && $eq(self.area.site, $get($get(TOURS, $get(tour, "id")), "site")))) {
        self.ready_for_round();
        return null;
      }
      for (const $471 of $add(DIRS, [[1, 1], [-1, -1], [1, -1], [-1, 1]])) {
        const $472 = $u($471);
        dx = $472[0];
        dy = $472[1];
        m = self.area.mob_at($add(x, dx), $add(y, dy));
        if (($T(m) && $T(m.role) && $T(self.can_play(m.role)) && !$T(m.ally))) {
          self.start_talk(m);
          return null;
        }
      }
      if ($T($get(self.st, "found"))) {
        self.say("An empty board.", "info");
        self.ghost_say("'Shall we?' says Dobromir, sitting down opposite.");
        self.lesson_menu();
      } else {
        self.say("An empty chessboard, five squares by five. You don't really know how to play.", "info");
      }
      return null;
    },
    platform: function () {
      const self = this;
      let st, day, m, tid, t, missing;
      st = self.st;
      { const $473 = self.day_no(), $474 = self.clock();
        day = $473;
        m = $474;
      }
      for (const $475 of ["region", "nation"]) {
        tid = $475;
        t = $get(TOURS, tid);
        if (($eq(day, $get(t, "day")) && $T($get(st, "qualified").get(tid)) && (m < ($get($get(t, "train"), 0) + 10)) && !($T($get(st, "tour"))))) {
          missing = self.trip_missing(tid);
          if ($T(missing)) {
            self.say($fmt1("The train's in, steaming. The conductor looks at you. 'Ticket? And has a grown-up signed for you?' You still need %s.", $n.join(" and ", missing)), "bad");
            return null;
          }
          self.board_train(tid);
          return null;
        }
      }
      self.say("The platform is empty, and the rails go off into the birches both ways. No train now.", "info");
      return null;
    },
    speaker: function (mob) {
      const self = this;
      if (($getattr(mob, "filler", null) != null)) {
        return mob.name;
      }
      if ($in(mob.role, FIXED_NAMES)) {
        return fill($get(FIXED_NAMES, mob.role), self.world);
      }
      return mob.name;
    },
    npc_say: function (mob, text) {
      const self = this;
      self.say($fmt("%s: %s", [self.speaker(mob), fill(text, self.world)]), "talk");
      return null;
    },
    talk_near: function () {
      const self = this;
      let a, near, g;
      if (!($T(self.ready()))) {
        return null;
      }
      a = self.area;
      near = (($476) => {
        const $r = [];
        let m;
        for (const $477 of $476) {
          m = $477;
          if (!(((($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 1) && !$T(m.ally)))) continue;
          $r.push(m);
        }
        return $r;
      })(a.mobs);
      if ($T(near)) {
        self.start_talk($get(near, 0));
        return null;
      }
      g = self.ghost_mob();
      if ($T(g)) {
        self.start_talk(g);
      } else {
        self.say("There's nobody to talk to.", "info");
      }
      return null;
    },
    start_talk: function (mob) {
      const self = this;
      let role, f, s, g, hello;
      if (($in(mob.role, KIDS) && $T(self.meet(mob.role)))) {
        return null;
      }
      if ($in(mob.role, ANIMALS)) {
        if ((mob.role === "pesak")) {
          self.say("Pešak, the bakery cat, opens one yellow eye, considers you, and closes it again.", "info");
        } else {
          self.say("The pigeon walks away from you, unhurried, like a pawn.", "info");
        }
        return null;
      }
      self.talk = $d(["mob", mob]);
      role = mob.role;
      if (($getattr(mob, "filler", null) != null)) {
        f = $get($get(self.world, "fillers"), mob.filler);
        self.npc_say(mob, random.choice([$fmt1("Hi. I'm from %s.", $get(f, "from")), "Good luck.", "Shh, I'm concentrating.", "Is it true you've got a ghost? Ha. Joke."]));
        self.end_talk();
        return null;
      }
      if ((role === "dobromir")) {
        self.say("Dobromir: 'Da, moj drug?'", "ghost");
      } else if ($in(role, KIDS)) {
        if (!$in(role, $get(self.st, "met"))) {
          $n.append($get(self.st, "met"), role);
        }
        s = self.standing(role);
        g = $get($get(KIDS, role), "greet");
        self.npc_say(mob, ((s === "friend") ? $get(g, 0) : ((s === "enemy") ? $get(g, 2) : $get(g, 1))));
      } else if ($in(role, TALK)) {
        if (!$in(role, $get(self.st, "met"))) {
          $n.append($get(self.st, "met"), role);
        }
        hello = $get($get(TALK, role), 0);
        if (((role === "orlov") && !$in($get(self.st, "kazimir"), ["ghost_win", "self_win"]))) {
          hello = "Hm? My son is busy, child. He is always busy.";
        }
        self.npc_say(mob, hello);
      }
      self.talk_menu();
      return null;
    },
    talk_menu: function () {
      const self = this;
      let mob, role, items, title, who, label, text, job;
      if (!$T(self.talk)) {
        return null;
      }
      mob = $get(self.talk, "mob");
      role = mob.role;
      items = [];
      if ((role === "dobromir")) {
        items = self.ghost_items();
      } else {
        items = $iadd(items, self.role_items(mob));
        if (($in(role, KIDS) || $in(role, CLUB_KIDS))) {
          items = $iadd(items, self.kid_items(mob));
        }
        for (const $478 of $get(TALK.get(role, ["", []]), 1)) {
          const $479 = $u($478);
          label = $479[0];
          text = $479[1];
          $n.append(items, [label, (($t) => ((t = $t) => self.answer(mob, t)))(text)]);
        }
        if ($T(self.gift_items())) {
          $n.append(items, ["Give something", (() => self.give_menu(mob))]);
        }
      }
      $n.append(items, ["Bye", $attr(self, "end_talk")]);
      {
        const $480 = self.speaker(mob);
        title = $480;
        who = $480;
      }
      if ($in(role, ROLES)) {
        job = fill($get($get(ROLES, role), 1), self.world);
        title = ($in($get($n.split(who), -1), job) ? cap(job) : $fmt("%s, %s", [who, job]));
      }
      self.open_menu(title, items);
      return null;
    },
    answer: function (mob, text) {
      const self = this;
      self.npc_say(mob, text);
      self.talk_menu();
      return null;
    },
    again: function () {
      const self = this;
      if (($T(self.talk) && !$T(self.overlay))) {
        self.talk_menu();
      }
      return null;
    },
    gift_items: function () {
      const self = this;
      return (($481) => {
        const $r = [];
        let it;
        for (const $482 of $481) {
          it = $482;
          if (!($T(self.has(it)))) continue;
          $r.push(it);
        }
        return $r;
      })(GIFTS);
    },
    give_menu: function (mob) {
      const self = this;
      let items;
      items = (($483) => {
        const $r = [];
        let it;
        for (const $484 of $483) {
          it = $484;
          $r.push([ITEM_NAMES.get(it, it), (($it) => ((it = $it) => self.give(mob, it)))(it)]);
        }
        return $r;
      })(self.gift_items());
      $n.append(items, ["Nothing", $attr(self, "again")]);
      self.open_menu($fmt1("Give %s what?", self.speaker(mob)), items);
      return null;
    },
    give: function (mob, item) {
      const self = this;
      let role, given, first, n;
      role = mob.role;
      self.lose(item);
      given = $get(self.st, "gifts").setdefault(($T(role) ? role : "?"), []);
      first = !$in(item, given);
      $n.append(given, item);
      if ($in(role, KIDS)) {
        n = $get($get(KIDS, role), "likes").get(item, 1);
        if (!$T(first)) {
          n = Math.max(1, Math.floor(n / 2));
        }
        self.npc_say(mob, $fmt1("For me? %s", ((n >= 6) ? "Oh, I love these!" : ((n >= 3) ? "Thanks." : "Um. Thanks."))));
        self.like(role, n);
      } else if ((role === "babicka")) {
        self.npc_say(mob, "For me? Oh, solnyshko. I'll tell your mother what a good child you are.");
        self.trust(($T(first) ? 3 : 1), "Babička's good word");
      } else if ((role === "mama" || role === "tata")) {
        self.npc_say(mob, "Thank you, solnyshko.");
        self.trust(($T(first) ? 2 : 1));
      } else if ((role === "dobromir")) {
        self.say("Dobromir looks at it sadly. 'I can't, moj drug. I haven't eaten since 1798.'", "ghost");
        self.gain(item);
      } else {
        self.npc_say(mob, "Oh! Thank you.");
      }
      self.again();
      return null;
    },
    role_items: function (mob) {
      const self = this;
      let role, st, items, tid, place;
      { const $485 = mob.role, $486 = self.st;
        role = $485;
        st = $486;
      }
      items = [];
      if ($in(role, SHOP)) {
        $n.append(items, ["Buy something", (() => self.buy_menu(mob))]);
      }
      if ((role === "mama")) {
        if (!$eq($get(st, "chores"), self.day_no())) {
          $n.append(items, ["Help with the chores", (() => self.chores(mob))]);
        }
        for (const $487 of ["region", "nation"]) {
          tid = $487;
          if (($T($get(st, "qualified").get(tid)) && !($T(self.has(("permission_" + tid)))) && !($T($get(st, "results").get(tid))))) {
            $n.append(items, [$fmt1("Ask to go to %s", ((tid === "region") ? "Kamenec" : "Svetograd")), (($tid) => ((tid = $tid) => self.ask_permission(mob, tid)))(tid)]);
          }
        }
      }
      if ((role === "tata")) {
        for (const $488 of ["region", "nation"]) {
          tid = $488;
          if (($T($get(st, "qualified").get(tid)) && !($T(self.has(("ticket_" + tid)))) && !($T($get(st, "results").get(tid))))) {
            $n.append(items, [$fmt1("Ask about a train ticket to %s", ((tid === "region") ? "Kamenec" : "Svetograd")), (($tid) => ((tid = $tid) => self.ask_ticket(mob, tid)))(tid)]);
          }
        }
      }
      if ((role === "babicka")) {
        if ($T(self.has("album"))) {
          $n.append(items, ["Give her the album", (() => self.album(mob))]);
        }
        if (($T($get(st, "found")) && !$in("babicka_story", $get(st, "once")))) {
          $n.append(items, ["Ask about the old chessboard", (() => self.babicka_story(mob))]);
        }
        if ((($get(st, "trust") < 50) && !$in("babicka_word", $get(st, "once")))) {
          $n.append(items, ["Ask her to talk to Mama for you", (() => self.babicka_word(mob))]);
        }
      }
      if ((role === "hruby")) {
        if ((!($T($get(st, "signed"))) && (self.day_no() <= TOWN_DAY))) {
          $n.append(items, ["Sign up for the Junior Open", (() => self.sign_up(mob))]);
        }
        if (($T($get(st, "qualified").get("nation")) && !($T(self.has("ticket_nation"))) && !$in("club_fare", $get(st, "once")))) {
          $n.append(items, ["Ask about the fare to Svetograd", (() => self.club_fare(mob))]);
        }
      }
      if (((role === "hruby" || role === "matvej" || role === "kostya") && $T(self.can_play(role)))) {
        $n.append(items, ["Play a game", (() => self.challenge(mob))]);
      }
      if ((role === "ivo")) {
        for (const $489 of [["region", "Kamenec"], ["nation", "Svetograd"]]) {
          const $490 = $u($489);
          tid = $490[0];
          place = $490[1];
          if ((!($T(self.has(("ticket_" + tid)))) && !($T($get(st, "results").get(tid))))) {
            $n.append(items, [$fmt("Buy a return ticket to %s (%d groš)", [place, $get($get(TOURS, tid), "fare")]), (($tid) => ((tid = $tid) => self.buy_ticket(mob, tid)))(tid)]);
          }
        }
      }
      if (((role === "vera") && $T($get(st, "found")) && !($T(self.has("notebook"))) && !$in("notebook", $get(st, "books")))) {
        $n.append(items, ["Ask about Sokol's notebook", (() => self.ask_notebook(mob))]);
      }
      if ($T(($T(st.get("tour")) ? $eq(role, $get($get(TOURS, $get($get(st, "tour"), "id")), "arbiter")) : false))) {
        $n.append(items, ["I'm ready to play", $attr(self, "ready_for_round")]);
        $n.append(items, ["Show me the standings", $attr(self, "show_standings")]);
      }
      return items;
    },
    kid_items: function (mob) {
      const self = this;
      let role, st, items;
      { const $491 = mob.role, $492 = self.st;
        role = $491;
        st = $492;
      }
      items = [];
      if ($in(role, KIDS)) {
        $n.append(items, ["Chat", (() => self.chat(mob))]);
      }
      if ($T(self.can_play(role))) {
        $n.append(items, ["Play a game", (() => self.challenge(mob))]);
      }
      if ($in(role, KIDS)) {
        if (!$in(("nice:" + role), $get(st, "today"))) {
          $n.append(items, ["Say something nice", (() => self.be_nice(mob))]);
          $n.append(items, ["Say something rude", (() => self.be_rude(mob))]);
        }
        if (((self.standing(role) === "friend") && !$in(role, $get(st, "tips")))) {
          $n.append(items, ["Ask for advice", (() => self.tip(mob))]);
        }
      }
      return items;
    },
    chat: function (mob) {
      const self = this;
      let role, st, n, lines;
      role = mob.role;
      st = self.st;
      if ((self.standing(role) === "enemy")) {
        self.npc_say(mob, random.choice(["Go away.", "Not now.", "Whatever."]));
        self.again();
        return null;
      }
      n = $get(st, "chats").get(role, 0);
      lines = $get($get(KIDS, role), "chat");
      self.npc_say(mob, $get(lines, $mod(n, $b.len(lines))));
      $set($get(st, "chats"), role, (n + 1));
      if ($T(self.today(("chat:" + role)))) {
        self.like(role, 2);
      }
      self.pass_time(5);
      self.again();
      return null;
    },
    be_nice: function (mob) {
      const self = this;
      let role;
      role = mob.role;
      $n.append($get(self.st, "today"), ("nice:" + role));
      self.say($fmt("You tell %s %s.", [self.speaker(mob), random.choice(["you liked their last game", "they've got a good eye for a fork", "you'd like to play like them one day", "their jacket's nice"])]), "you");
      self.npc_say(mob, $get($get(KIDS, role), "nice"));
      self.like(role, 5);
      self.again();
      return null;
    },
    be_rude: function (mob) {
      const self = this;
      let role;
      role = mob.role;
      $n.append($get(self.st, "today"), ("nice:" + role));
      self.say($fmt("You tell %s %s.", [self.speaker(mob), random.choice(["they play like a potato", "they're going to lose on Saturday", "their openings are boring", "nobody likes a show-off"])]), "you");
      self.npc_say(mob, $get($get(KIDS, role), "rude"));
      self.like(role, -12);
      self.again();
      return null;
    },
    tip: function (mob) {
      const self = this;
      let role;
      role = mob.role;
      $n.append($get(self.st, "tips"), role);
      self.say(fill($get($get(KIDS, role), "tip"), self.world), "talk");
      $n.append(self.clues, ("tip:" + role));
      self.again();
      return null;
    },
    buy_menu: function (mob) {
      const self = this;
      let items, role, item, price, label, issue;
      items = [];
      role = mob.role;
      for (const $493 of $get(SHOP, role)) {
        const $494 = $u($493);
        item = $494[0];
        price = $494[1];
        if (($in(item, BOOKS) && ($T(self.has(item)) || $in(item, $get(self.st, "books"))))) {
          continue;
        }
        label = $or(ITEM_NAMES.get(item), () => $get(BOOKS.get(item, [item]), 0));
        if ((item === "magazine")) {
          issue = self.magazine_issue();
          if ((!$T(issue) || $in(issue, $get(self.st, "books")) || $T(self.has("magazine")))) {
            continue;
          }
        }
        $n.append(items, [$fmt("%s, %d groš", [label, price]), (($it, $pr) => ((it = $it, pr = $pr) => self.buy(mob, it, pr)))(item, price)]);
      }
      if (!$T(items)) {
        self.npc_say(mob, "That's everything, I'm afraid.");
        self.again();
        return null;
      }
      $n.append(items, ["Nothing", $attr(self, "again")]);
      self.open_menu($fmt1("You've got %d groš.", $get(self.p, "grosh")), items);
      return null;
    },
    magazine_issue: function () {
      const self = this;
      let week;
      week = Math.floor(self.day_no() / 7);
      return ((week < 3) ? $fmt1("magazine%d", (week + 1)) : null);
    },
    buy: function (mob, item, price) {
      const self = this;
      let issue;
      if (!($T(self.spend(price)))) {
        self.again();
        return null;
      }
      if ($in(item, BOOKS)) {
        $n.append($get(self.st, "books"), item);
        self.say($fmt1("You buy %s.", $get($get(BOOKS, item), 0)), "good");
        self.say("(Read it with L, or U: its puzzles are in the lesson menu.)", "info");
      } else if ((item === "magazine")) {
        issue = self.magazine_issue();
        $n.append($get(self.st, "books"), issue);
        self.say($fmt("You buy %s: %s.", [$get($get(BOOKS, issue), 0), $get($get(BOOKS, issue), 3)]), "good");
        self.say("(Its puzzles are in the lesson menu, L.)", "info");
      } else {
        self.gain(item);
        self.say($fmt1("You buy %s.", $get(ITEM_TEXT, item)), "good");
      }
      self.npc_say(mob, "Hvala!");
      self.again();
      return null;
    },
    buy_ticket: function (mob, tid) {
      const self = this;
      let fare;
      fare = $get($get(TOURS, tid), "fare");
      if (!($T(self.spend(fare)))) {
        self.npc_say(mob, "Save up, young one. Or ask your father: railwaymen's children travel cheap, they say.");
        self.again();
        return null;
      }
      self.gain(("ticket_" + tid));
      self.npc_say(mob, $fmt1("One return to %s. Don't lose it.", ((tid === "region") ? "Kamenec" : "Svetograd")));
      self.again();
      return null;
    },
    chores: function (mob) {
      const self = this;
      let st;
      st = self.st;
      $set(st, "chores", self.day_no());
      self.say($fmt1("You %s.", random.choice(["wash the dishes and dry them", "peel the potatoes for supper", "carry the coal in for the stove", "hang out the washing", "sweep the kitchen and the porch"])), "info");
      self.npc_say(mob, "Hvala, solnyshko. Here, for your trouble.");
      { const $495 = self.p, $496 = "grosh"; $set($495, $496, ($get($495, $496) + 5)); }
      self.say("(+5 groš.)", "good");
      self.pass_time(30);
      self.trust(3, "chores");
      self.again();
      return null;
    },
    ask_permission: function (mob, tid) {
      const self = this;
      let st, need, place;
      st = self.st;
      need = ((tid === "region") ? 40 : 50);
      place = ((tid === "region") ? "Kamenec" : "Svetograd");
      if (($get(st, "trust") >= need)) {
        self.npc_say(mob, $fmt1("%s? On the train? ...All right. You've been so good lately. But you call me from the station when you get there.", place));
        if ((tid === "nation")) {
          self.npc_say(mob, "Tata will go with you. Two days! Bože moj. Pack a clean shirt.");
        }
        self.gain(("permission_" + tid));
        self.say("(Mama signs the permission slip.)", "good");
      } else {
        self.npc_say(mob, $fmt1("%s? By yourself? With your homework the way it is, and coming home whenever you like? Ne. Show me you can be trusted, and ask me again.", place));
        self.say($fmt("(Mama needs to trust you more: %d of %d. Homework, chores, home by nine.)", [$get(st, "trust"), need]), "bad");
      }
      self.again();
      return null;
    },
    ask_ticket: function (mob, tid) {
      const self = this;
      let st, fare;
      st = self.st;
      if (($get(st, "trust") >= 65)) {
        self.npc_say(mob, "A ticket? I drive the train, solnyshko. Here: a railwayman's family pass. Don't tell Pan Ivo.");
        self.gain(("ticket_" + tid));
      } else if (!($T(self.has(("permission_" + tid))))) {
        self.npc_say(mob, "Ask your mother first. If she says yes, I say yes.");
      } else {
        fare = $get($get(TOURS, tid), "fare");
        self.npc_say(mob, $fmt1("Money's tight this month. Pan Ivo sells them at the station: %d groš. Save your pocket money, and help your mother; maybe I'll find a pass.", fare));
      }
      self.again();
      return null;
    },
    album: function (mob) {
      const self = this;
      self.lose("album");
      self.npc_say(mob, "My album! Hvala, solnyshko. Look, here's your Tata at your age. Those ears!");
      self.trust(3, "Babička's album");
      self.again();
      return null;
    },
    babicka_story: function (mob) {
      const self = this;
      $n.append($get(self.st, "once"), "babicka_story");
      self.end_talk();
      self.story(BABICKA_STORY);
      self.bond(5);
      return null;
    },
    babicka_word: function (mob) {
      const self = this;
      $n.append($get(self.st, "once"), "babicka_word");
      self.npc_say(mob, "Ljudmila! Come here. This child is a good child, and you worry too much. There.");
      self.trust(12, "Babička");
      self.again();
      return null;
    },
    sign_up: function (mob) {
      const self = this;
      $set(self.st, "signed", true);
      self.npc_say(mob, "The Junior Open: Saturday, ten o'clock, here. Three rounds. Don't be late, and don't eat sunflower seeds at the board.");
      self.say("(You're signed up for the Sosnovka Junior Open.)", "quest");
      self.sound.play("quest");
      self.again();
      return null;
    },
    club_fare: function (mob) {
      const self = this;
      $n.append($get(self.st, "once"), "club_fare");
      self.npc_say(mob, "The National! A child from Sosnovka! The club will pay, of course. The club has been saving since 1974 for exactly this.");
      self.gain("ticket_nation");
      self.again();
      return null;
    },
    ask_notebook: function (mob) {
      const self = this;
      if (($get(self.st, "bond") < 30)) {
        self.npc_say(mob, "Sokol's notebook? We have a few reprints, for scholars. Are you a scholar? Hm. Come back when you know more about him.");
        self.again();
        return null;
      }
      self.npc_say(mob, "You know a great deal about Sokol for a child. Here: a reprint of his notebook. His own problems. Nobody has ever solved the third.");
      $n.append($get(self.st, "books"), "notebook");
      self.ghost_say("Dobromir looks at the notebook and laughs. 'My handwriting! Awful. The third one is easy. You'll see.'");
      self.bond(4);
      self.again();
      return null;
    },
    trip_missing: function (tid) {
      const self = this;
      let out;
      out = [];
      if (!($T(self.has(("permission_" + tid))))) {
        $n.append(out, "Mama's signature");
      }
      if (!($T(self.has(("ticket_" + tid))))) {
        $n.append(out, "a ticket");
      }
      return out;
    },
    meet: function (role) {
      const self = this;
      let st, sid, sc;
      st = self.st;
      if (!$in(role, $get(st, "met"))) {
        self.today(("new:" + role));
      }
      if ((($T(st.get("tour")) && ($get($get(st, "tour"), "state") !== "between")) || $in(("scene:" + role), $get(st, "today")))) {
        return false;
      }
      for (const $497 of SCENES.items()) {
        const $498 = $u($497);
        sid = $498[0];
        sc = $498[1];
        if (($eq($get(sc, "who"), role) && $T(sc.get("when")) && !$in(sid, st.setdefault("chose", $d([]))) && $T($get(sc, "when")(self)))) {
          if (!$in(role, $get(st, "met"))) {
            $n.append($get(st, "met"), role);
          }
          self.start_scene(sid);
          return true;
        }
      }
      return false;
    },
    start_scene: function (sid) {
      const self = this;
      if ($in(sid, self.st.setdefault("chose", $d([])))) {
        return null;
      }
      self.story($get($get(SCENES, sid), "text"), ["scene_choice", sid]);
      return null;
    },
    scene_choice: function (sid) {
      const self = this;
      let sc;
      sc = $get(SCENES, sid);
      self.open_menu($get(sc, "ask"), (($499) => {
        const $r = [];
        let i, c;
        for (const $500 of $499) {
          const $501 = $u($500);
          i = $501[0];
          c = $501[1];
          $r.push([$get(c, 0), (($i) => ((i = $i) => self.scene_pick(sid, i)))(i)]);
        }
        return $r;
      })($b.enumerate($get(sc, "choices"))));
      $set(self.menu, "locked", true);
      return null;
    },
    scene_pick: function (sid, i) {
      const self = this;
      let sc, st, label, reply, does, role, other, n;
      { const $502 = $get(SCENES, sid), $503 = self.st;
        sc = $502;
        st = $503;
      }
      {
        const $504 = $get($get(sc, "choices"), i);
        const $505 = $u($504);
        label = $505[0];
        reply = $505[1];
        does = $505[2];
      }
      role = $get(sc, "who");
      $set($get(st, "chose"), sid, [i, self.day_no()]);
      self.today(("scene:" + role));
      self.say(fill(reply, self.world), "talk");
      for (const $506 of does.get("like", $d([])).items()) {
        const $507 = $u($506);
        other = $507[0];
        n = $507[1];
        self.like(other, n);
      }
      if ($T(does.get("ghost"))) {
        self.ghost_say($get(does, "ghost"));
      }
      if ($T(does.get("bond"))) {
        self.bond($get(does, "bond"));
      }
      if ($T(does.get("flag"))) {
        $n.append($get(st, "once"), $get(does, "flag"));
      }
      if ($T(does.get("news"))) {
        self.news($get(does, "news"));
      }
      if (!($T(st.get("tour")))) {
        self.pass_time(10);
      }
      self.render();
      self.run_pending();
      return null;
    },
    chose: function (sid, ...which) {
      const self = this;
      let c;
      c = self.st.get("chose", $d([])).get(sid);
      return ((c != null) && (!$T(which) || $in($get(c, 0), which)));
    },
    knows: function (role) {
      const self = this;
      let st;
      st = self.st;
      return ($in(role, $get(st, "met")) && !$in(("new:" + role), $get(st, "today")) && !($T(st.get("tour"))));
    },
    at_tour: function (tid) {
      const self = this;
      let tour;
      tour = self.st.get("tour");
      return ($T(tour) && $eq($get(tour, "id"), tid));
    },
    placed: function (tid, role = "you") {
      const self = this;
      let order;
      order = $get(self.st, "results").get(tid, $d([])).get("standings", []);
      return ($in(role, order) ? ($n.index(order, role) + 1) : null);
    },
    promise_stops: function () {
      const self = this;
      let cg, st;
      { const $508 = self.cg, $509 = self.st;
        cg = $508;
        st = $509;
      }
      if ((($get(cg, "kind") !== "tour") || ($get(cg, "opp") !== "kazimir") || !$in("promised", $get(st, "once")) || $in("broke", $get(st, "once")))) {
        return false;
      }
      if (!($T(cg.get("reminded")))) {
        $set(cg, "reminded", true);
        $set(cg, "msg", "You promised Kazimir: just you. (Again, if you mean it.)");
        self.ghost_say("Dobromir doesn't turn round. 'You gave him your word, moj drug.'");
        self.render();
        return true;
      }
      $n.append($get(st, "once"), "broke");
      self.bond(-5, "a broken promise");
      return false;
    },
    after_final: function () {
      const self = this;
      let how, result, ghost, once, kept, page;
      how = self.st.get("kaz_final");
      if (!$T(how)) {
        self.train_home("nation");
        return null;
      }
      {
        const $510 = how;
        const $511 = $u($510);
        result = $511[0];
        ghost = $511[1];
      }
      once = $get(self.st, "once");
      kept = ($in("promised", once) && !$in("broke", once) && !$T(ghost));
      if ($in("broke", once)) {
        page = FINAL_BROKE;
        self.like("kazimir", -20);
      } else if ($T(kept)) {
        page = $get(FINAL_KEPT, result);
        self.like("kazimir", 15);
      } else {
        page = $get(FINAL_PLAIN, result);
        self.like("kazimir", 3);
      }
      self.story(page, ["train_home", "nation"]);
      return null;
    },
    ghost_items: function () {
      const self = this;
      let st, items, met;
      st = self.st;
      items = [["A lesson, please", $attr(self, "lesson_menu")]];
      $n.append(items, ["Tell me about yourself", $attr(self, "ghost_story")]);
      met = (($512) => {
        const $r = [];
        let r;
        for (const $513 of $512) {
          r = $513;
          if (!$in(r, DOBROMIR_ON)) continue;
          $r.push(r);
        }
        return $r;
      })($get(st, "met"));
      if ($T(met)) {
        $n.append(items, ["What do you think of...", (() => self.ghost_on_menu(met))]);
      }
      $n.append(items, ["How am I doing?", $attr(self, "ghost_verdict")]);
      return items;
    },
    ghost_story: function () {
      const self = this;
      let st, told, n;
      st = self.st;
      told = (($514) => {
        const $r = [];
        let need, t;
        for (const $515 of $514) {
          const $516 = $u($515);
          need = $516[0];
          t = $516[1];
          if (!($ge($get(st, "bond"), need))) continue;
          $r.push(t);
        }
        return $r;
      })(DOBROMIR_STORY);
      n = st.get("told", 0);
      if ((n < $b.len(told))) {
        self.say($get(told, n), "ghost");
        $set(st, "told", (n + 1));
        self.bond(2);
      } else {
        self.say($get(told, -1), "ghost");
        if (($b.len(told) < $b.len(DOBROMIR_STORY))) {
          self.say("(He'll say more when he knows you better.)", "info");
        }
      }
      self.again();
      return null;
    },
    ghost_on_menu: function (met) {
      const self = this;
      let items;
      items = (($517) => {
        const $r = [];
        let r;
        for (const $518 of $517) {
          r = $518;
          $r.push([$get(FIXED_NAMES, r), (($r) => ((r = $r) => self.ghost_on(r)))(r)]);
        }
        return $r;
      })(met);
      $n.append(items, ["Never mind", $attr(self, "again")]);
      self.open_menu("What does Dobromir think of...", items);
      return null;
    },
    ghost_on: function (role) {
      const self = this;
      self.say($get(DOBROMIR_ON, role), "ghost");
      self.again();
      return null;
    },
    ghost_verdict: function () {
      const self = this;
      let st, r;
      st = self.st;
      r = $get(self.p, "rating");
      if (($get(st, "lessons") < $b.len(LESSONS))) {
        self.say($fmt("'You have had %d of my lessons. There are %d. Press L.'", [$get(st, "lessons"), $b.len(LESSONS)]), "ghost");
      }
      if ((r < 900)) {
        self.say($fmt1("'You are a beginner, rated %d. Play: old men, children, me. Lose a great many games. It is the only way.'", r), "ghost");
      } else if ((r < 1100)) {
        self.say($fmt1("'Rated %d. A club player. You see the tricks now; now see them coming for you.'", r), "ghost");
      } else if ((r < 1350)) {
        self.say($fmt1("'Rated %d! Strong. Stronger than the boy who shouts. Count, always count.'", r), "ghost");
      } else {
        self.say($fmt1("'Rated %d. Moj drug, you are good. Truly. I would have taken you to the Prince.'", r), "ghost");
      }
      if ($T($get(st, "ghost_games"))) {
        self.say($fmt1("'And I have played %d of your games for you. I enjoyed every one. But they were mine.'", $get(st, "ghost_games")), "ghost");
      }
      self.again();
      return null;
    },
    can_play: function (role) {
      const self = this;
      if ((!$in(role, KIDS) && !$in(role, CLUB_KIDS) && !(role === "hruby" || role === "matvej" || role === "kostya"))) {
        return false;
      }
      if ($T(self.st.get("tour"))) {
        return false;
      }
      return !$in(role, $get(self.st, "played_today"));
    },
    opponent_rating: function (role) {
      const self = this;
      return $or($d(["hruby", 1480, "matvej", 1240, "kostya", 880]).get(role), () => self.kid_rating(role));
    },
    challenge: function (mob) {
      const self = this;
      let role, st, style, you;
      role = mob.role;
      st = self.st;
      if (((role === "kazimir") && ($get(st, "kazimir") == null))) {
        self.kazimir_challenge(mob);
        return null;
      }
      if (($in(role, KIDS) && (self.standing(role) === "enemy"))) {
        self.npc_say(mob, "A game? Fine. I'll enjoy this.");
      } else {
        self.npc_say(mob, random.choice(["Sit down, sit down.", "Yes! White or black?", "All right. Don't cry if you lose.", "With pleasure."]));
      }
      self.end_talk();
      $n.append($get(st, "played_today"), role);
      style = $dict(play_style(self.opponent_rating(role)), $d(["manner", role]));
      if ($in(role, KIDS)) {
        if ((self.standing(role) === "friend")) {
          $set(style, "blunder", Math.min(0.5, ($get(style, "blunder") + 0.04)));
        } else if ((self.standing(role) === "enemy")) {
          { const $519 = style, $520 = "blunder"; $set($519, $520, ($get($519, $520) / 2)); }
        }
      }
      you = random.choice([1, -1]);
      $K(self.start_chess, self, ["practice", role, self.speaker(mob), self.opponent_rating(role), you, style], {rated: true});
      return null;
    },
    kazimir_challenge: function (mob) {
      const self = this;
      self.end_talk();
      self.open_menu("Kazimir Orlov wants a game. Dobromir is begging you to let him play.", [["Let Dobromir play", (() => self.kazimir_game(true))], ["Play him yourself", (() => self.kazimir_game(false))], ["Say no", $attr(self, "kazimir_no")]]);
      $set(self.menu, "locked", true);
      return null;
    },
    kazimir_no: function () {
      const self = this;
      $set(self.st, "kazimir", "declined");
      self.say("You say no. Kazimir shrugs, as if he expected nothing else. Dobromir sighs, enormously, for the rest of the afternoon.", "info");
      self.bond(-3);
      return null;
    },
    kazimir_game: function (ghost) {
      const self = this;
      $n.append($get(self.st, "played_today"), "kazimir");
      $K(self.start_chess, self, ["kazimir", "kazimir", "Kazimir Orlov", self.kid_rating("kazimir"), 1, $dict(play_style(self.kid_rating("kazimir")), $d(["manner", "kazimir"]))], {rated: false});
      if ($T(ghost)) {
        {
          const $523 = true;
          $set(self.cg, "ghost", $523);
          $set(self.cg, "ghost_used", $523);
        }
        $set(self.cg, "ghost_from", 0);
        self.ghost_say("Dobromir sits down IN you, which is a very strange feeling, like a cold bath, and your hand reaches for a pawn.");
        self.chess_next();
      }
      return null;
    },
    lesson_menu: function () {
      const self = this;
      let st, items, day, basics, new$, bid, title, ld, done, left;
      if (($T(self.busy) || ($T(self.talk) && ($get(self.talk, "mob").role !== "dobromir")))) {
        return null;
      }
      if (($T(self.overlay) || ($T(self.menu) && !$T(self.talk)))) {
        return null;
      }
      st = self.st;
      if (!($T($get(st, "found")))) {
        self.say("You don't know how to play. Yet.", "info");
        return null;
      }
      if ($T(st.get("tour"))) {
        self.say("Dobromir shakes his head. 'Not here. In a tournament a player is alone.'", "ghost");
        return null;
      }
      self.end_talk();
      items = [];
      day = self.day_no();
      basics = ["How the pieces move", $attr(self, "begin_basics")];
      new$ = (!($T($get(st, "lessons"))) && !$in("basics", $get(st, "once")));
      if ($T(new$)) {
        $n.append(items, basics);
      }
      if (($get(st, "lessons") < $b.len(LESSONS))) {
        title = $get($get(LESSONS, $get(st, "lessons")), 0);
        ld = $get(st, "lesson_day");
        if (($eq($get(ld, 0), day) && ($get(ld, 1) >= 2))) {
          $n.append(items, [$fmt1("(No more lessons today: '%s' tomorrow)", title), (() => self.ghost_say("'Enough for today. Play. Rest. Tomorrow.'"))]);
        } else {
          $n.append(items, [$fmt("Lesson %d: %s", [($get(st, "lessons") + 1), title]), (() => self.begin_lesson($get(st, "lessons")))]);
        }
      }
      if (($get(st, "lessons") >= 2)) {
        if (($get(st, "odds") < $b.len(ODDS))) {
          $n.append(items, [$fmt1("A game against Dobromir, %s", $get($get(ODDS, $get(st, "odds")), 1)), (() => self.odds_game($get(st, "odds")))]);
        } else {
          $n.append(items, ["A game against Dobromir, on even terms", (() => self.odds_game(($b.len(ODDS) - 1)))]);
        }
      }
      for (const $524 of ["tactics", "endings", "magazine1", "magazine2", "magazine3", "notebook"]) {
        bid = $524;
        if ($in(bid, $get(st, "books"))) {
          left = (($525) => {
            const $r = [];
            let p;
            for (const $526 of $525) {
              p = $526;
              if (!(!$in(p, $get(st, "puzzles")))) continue;
              $r.push(p);
            }
            return $r;
          })($get($get(BOOKS, bid), 2));
          if ($T(left)) {
            $n.append(items, [$fmt("%s (%d puzzle%s)", [$get($get(BOOKS, bid), 0), $b.len(left), (($b.len(left) === 1) ? "" : "s")]), (($bid) => ((bid = $bid) => self.book_puzzles(bid)))(bid)]);
          }
        }
      }
      if ($T(st.get("last_game"))) {
        $n.append(items, [$fmt1("Go over your last game, against %s", $get($get(st, "last_game"), "name")), $attr(self, "review_last")]);
      }
      if (($get(st, "lessons") >= $b.len(LESSONS))) {
        done = (($527) => {
          const $r = [];
          let le, p;
          for (const $528 of $527) {
            le = $528;
            for (const $529 of $get(le, 2)) {
              p = $529;
              $r.push(p);
            }
          }
          return $r;
        })(LESSONS);
        $n.append(items, ["Go over an old lesson", (() => self.puzzle_run([random.choice(done)], "review"))]);
      }
      if (!$T(new$)) {
        $n.append(items, basics);
      }
      $n.append(items, ["Never mind", (() => null)]);
      self.open_menu("Dobromir's lessons", items);
      return null;
    },
    begin_lesson: function (n) {
      const self = this;
      let st, title, intro, puzzles, after, day;
      st = self.st;
      {
        const $530 = $get(LESSONS, n);
        const $531 = $u($530);
        title = $531[0];
        intro = $531[1];
        puzzles = $531[2];
        after = $531[3];
      }
      day = self.day_no();
      if (!$eq($get($get(st, "lesson_day"), 0), day)) {
        $set(st, "lesson_day", [day, 0]);
      }
      self.say($fmt("LESSON %d: %s", [(n + 1), $n.upper(title)]), "quest");
      self.say(intro, "ghost");
      self.puzzle_run($b.list(puzzles), $fmt1("lesson:%d", n));
      return null;
    },
    book_puzzles: function (bid) {
      const self = this;
      let left;
      left = (($532) => {
        const $r = [];
        let p;
        for (const $533 of $532) {
          p = $533;
          if (!(!$in(p, $get(self.st, "puzzles")))) continue;
          $r.push(p);
        }
        return $r;
      })($get($get(BOOKS, bid), 2));
      self.say($fmt1("You open %s.", $get($get(BOOKS, bid), 0)), "info");
      self.puzzle_run(left, ("book:" + bid));
      return null;
    },
    puzzle_run: function (ids, source) {
      const self = this;
      $set(self.st, "puzzle_run", $d(["ids", ids, "source", source, "tries", 0]));
      self.next_puzzle();
      return null;
    },
    next_puzzle: function () {
      const self = this;
      let run, pid, solo, rows, goal, b;
      run = self.st.get("puzzle_run");
      if ((!$T(run) || !($T($get(run, "ids"))))) {
        $set(self.st, "puzzle_run", null);
        return null;
      }
      pid = $get($get(run, "ids"), 0);
      solo = $in(pid, BASICS);
      {
        const $534 = $slice($get(($T(solo) ? BASICS : PUZZLES), pid), null, 2);
        const $535 = $u($534);
        rows = $535[0];
        goal = $535[1];
      }
      b = mc_from_rows(rows);
      $K(self.start_chess, self, ["puzzle", null, "a puzzle", 0, 1, null], {rated: false, board: b});
      $set(self.cg, "puzzle", $d(["id", pid, "goal", $b.list(goal), "left", (($b.len(goal) > 1) ? $get(goal, 1) : 1), "start", material(b, 1), "tries", 0, "solo", solo]));
      if ($T(solo)) {
        self.ghost_say($fmt1("'%s'", $get($get(BASICS, pid), 2)));
      }
      self.say((self.goal_text(goal) + "."), "quest");
      self.render();
      return null;
    },
    goal_text: $static((goal) => {
      if (($get(goal, 0) === "take")) {
        return "Take all the black pawns";
      }
      if (($get(goal, 0) === "answer")) {
        return "Get your king out of check";
      }
      if (($get(goal, 0) === "mate")) {
        return (($get(goal, 1) > 1) ? $fmt1("White to play and mate in %d", $get(goal, 1)) : "White to play and mate in one move");
      }
      if (($get(goal, 0) === "win")) {
        return ("White to play and win material" + (($get(goal, 1) > 1) ? $fmt1(" in %d moves", $get(goal, 1)) : ""));
      }
      return "White to play: make a queen";
    }),
    puzzle_move_ok: function (b, m) {
      const self = this;
      let pz, goal, left, nb, replies;
      pz = $get(self.cg, "puzzle");
      { const $537 = $get(pz, "goal"), $538 = $get(pz, "left");
        goal = $537;
        left = $538;
      }
      if ($T(pz.get("solo"))) {
        return true;
      }
      nb = after_move(b, m, 1);
      replies = legal_moves(nb, -1);
      if (($get(goal, 0) === "mate")) {
        if (!$T(replies)) {
          return in_check(nb, -1);
        }
        return ((left > 1) && (($539) => {
          let r;
          for (const $540 of $539) {
            r = $540;
            if (!($T(mates_in(after_move(nb, r, -1), 1, (left - 1))))) return false;
          }
          return true;
        })(replies));
      }
      if (($get(goal, 0) === "win")) {
        if (!$T(replies)) {
          return in_check(nb, -1);
        }
        if ((left === 1)) {
          return $ge($sub(material(nb, 1), $get(pz, "start")), $get(goal, 2));
        }
        return $ge($b.min((($541) => {
          const $r = [];
          let r;
          for (const $542 of $541) {
            r = $542;
            $r.push(gains(after_move(nb, r, -1), 1, (left - 1), $get(pz, "start")));
          }
          return $r;
        })(replies)), $get(goal, 2));
      }
      return (m >= 1024);
    },
    puzzle_reply: function (b) {
      const self = this;
      let pz, goal, left, replies;
      pz = $get(self.cg, "puzzle");
      { const $543 = $get(pz, "goal"), $544 = $get(pz, "left");
        goal = $543;
        left = $544;
      }
      replies = legal_moves(b, -1);
      if (($get(goal, 0) === "win")) {
        return $b.min(replies, ((r) => [gains(after_move(b, r, -1), 1, left, $get(pz, "start")), random.random()]), null);
      }
      return $b.max(replies, ((r) => [$b.len(legal_moves(after_move(b, r, -1), 1)), random.random()]), null);
    },
    solo_move: function () {
      const self = this;
      let b, goal;
      { const $545 = $get(self.cg, "b"), $546 = $get($get(self.cg, "puzzle"), "goal");
        b = $545;
        goal = $546;
      }
      if (($get(goal, 0) === "answer")) {
        return $get(legal_moves(b, 1), 0);
      }
      return $get($or(lone_path(b, ($get(goal, 0) === "promote")), () => [null]), 0);
    },
    begin_basics: function () {
      const self = this;
      if ($T(self.once("basics_talk"))) {
        self.ghost_say("'Never? Not once? Wonderful! Then there is nothing to unlearn. One piece at a time, and nobody moves but you.'");
      }
      self.puzzle_run($b.list(BASICS), "basics");
      return null;
    },
    ask_beginner: function () {
      const self = this;
      if (($T($get(self.st, "lessons")) || $in("basics", $get(self.st, "once")))) {
        return null;
      }
      self.open_menu("'Have you ever moved a chessman?'", [["No. Show me how they move", $attr(self, "begin_basics")], ["Yes, I know how they move", (() => self.ghost_say("'Good. Then press L, when you're ready, for the first lesson.' (If you change your mind, how the pieces move is in there too.)"))]]);
      return null;
    },
    puzzle_done: function (solved, pid) {
      const self = this;
      let st, run;
      st = self.st;
      run = st.get("puzzle_run");
      if (($T(solved) && $in(pid, BASICS))) {
        if ($T($get($get(BASICS, pid), 3))) {
          self.ghost_say($get($get(BASICS, pid), 3));
        }
        $n.pop($get(run, "ids"), 0);
        if (!($T($get(run, "ids")))) {
          self.finish_run(run);
          return null;
        }
      } else if ($T(solved)) {
        if (!$in(pid, $get(st, "puzzles"))) {
          $n.append($get(st, "puzzles"), pid);
        }
        $n.pop($get(run, "ids"), 0);
        if (!($T($get(run, "ids")))) {
          self.finish_run(run);
          return null;
        }
        self.ghost_say(random.choice(["'Dobro! Next.'", "'Yes. Next.'", "'Bravo. Another.'"]));
      } else {
        $n.append($get(run, "ids"), $n.pop($get(run, "ids"), 0));
        $set(st, "puzzle_run", null);
        self.ghost_say("'We'll try that one another day.'");
        return null;
      }
      self.next_puzzle();
      return null;
    },
    finish_run: function (run) {
      const self = this;
      let st, src, n, day, bid;
      st = self.st;
      $set(st, "puzzle_run", null);
      src = $get(run, "source");
      if ($n.startswith(src, "lesson:")) {
        n = $b.int($get($n.split(src, ":"), 1));
        $set(st, "lessons", $max2($get(st, "lessons"), (n + 1)));
        day = self.day_no();
        if (!$eq($get($get(st, "lesson_day"), 0), day)) {
          $set(st, "lesson_day", [day, 0]);
        }
        { const $547 = $get(st, "lesson_day"), $548 = 1; $set($547, $548, ($get($547, $548) + 1)); }
        self.ghost_say($get($get(LESSONS, n), 3));
        self.bond(5, "a lesson learned");
        { const $549 = self.p, $550 = "rating"; $set($549, $550, ($get($549, $550) + 15)); }
        self.say($fmt("(Lesson %d done. Your rating goes up a little: %d.)", [(n + 1), $get(self.p, "rating")]), "good");
        if ((n === 1)) {
          self.say("(Now you can play Dobromir himself, at odds: L.)", "info");
        }
        self.pass_time(30);
      } else if ((src === "basics")) {
        self.ghost_say("'And that is all of them! A pawn is worth one, a knight or a bishop three, a rook five, the queen nine; and the king everything, for when he cannot escape, the game is over.'");
        if ($T(self.once("basics"))) {
          self.bond(3, "you learned how they move");
        }
        if (!($T($get(st, "lessons")))) {
          self.ghost_say("'Now we can begin. Press L, for the first real lesson.'");
        }
        self.pass_time(15);
      } else if ($n.startswith(src, "book:")) {
        bid = $get($n.split(src, ":"), 1);
        self.say($fmt1("You've solved every puzzle in %s.", $get($get(BOOKS, bid), 0)), "good");
        { const $551 = self.p, $552 = "rating"; $set($551, $552, ($get($551, $552) + 10)); }
        self.bond(((bid !== "notebook") ? 2 : 10));
        self.pass_time(20);
      } else {
        self.ghost_say("'You remember. Good.'");
      }
      return null;
    },
    odds_game: function (n) {
      const self = this;
      let piece, text;
      {
        const $553 = $get(ODDS, n);
        const $554 = $u($553);
        piece = $554[0];
        text = $554[1];
      }
      self.ghost_say($fmt1("'A game! I'll play %s. You are White.'", text));
      $K(self.start_chess, self, ["odds", "dobromir", $fmt1("Dobromir Sokol (%s)", text), 0, 1, $dict($get(ODDS_STYLE, n))], {rated: false, board: mc_initial(piece)});
      $set(self.cg, "odds", n);
      return null;
    },
    start_chess: $f(function (kind, opp, opp_name, rating, you, style, rated = false, board = null, turn = 1, state = "play") {
      const self = this;
      let b;
      b = ($T(board) ? board : mc_initial());
      self.cg = $d(["kind", kind, "opp", opp, "name", opp_name, "rating", rating, "you", you, "style", style, "rated", rated, "b", b, "turn", turn, "hist", [], "moves", [], "positions", [position_key(b, turn)], "sel", null, "targets", [], "cursor", ((you > 0) ? 17 : 7), "show_cursor", false, "last", null, "hint", null, "state", state, "result", null, "why", "", "ghost", false, "ghost_used", false, "quiet", 0, "whispers", null, "takebacks", null, "puzzle", null, "msg", null]);
      if ((kind === "tour")) {
        $set(self.cg, "whispers", self.bond_whispers());
        $set(self.cg, "takebacks", $get(self.st, "tour").get("cheers", 0));
      }
      self.overlay = "chess";
      self.end_talk();
      self.menu = null;
      self.chess_btns = [];
      self.sound.tune = ((kind === "tour") ? "tournament" : "chess");
      if ((kind === "review")) {
        return null;
      }
      self.render();
      self.chess_next();
      return null;
    }, ["kind", "opp", "opp_name", "rating", "you", "style", "rated", "board", "turn", "state"]),
    chess_next: function () {
      const self = this;
      let cg, b, s, moves, pieces, minors, mated;
      cg = self.cg;
      if ((!$T(cg) || ($get(cg, "state") === "over"))) {
        return null;
      }
      if (($get(cg, "kind") === "review")) {
        self.render();
        if (($get(cg, "state") === "scan")) {
          self.shell.after(30, $attr(self, "review_scan"));
        }
        return null;
      }
      { const $556 = $get(cg, "b"), $557 = $get(cg, "turn");
        b = $556;
        s = $557;
      }
      moves = legal_moves(b, s);
      pieces = $b.sum((() => {
        const $r = [];
        let sq;
        for (let $559 = 0, $559e = 25; $559 < $559e; $559 += 1) {
          sq = $559;
          if (!($T($get(b, sq)))) continue;
          $r.push(1);
        }
        return $r;
      })());
      minors = (() => {
        const $r = [];
        let sq;
        for (let $561 = 0, $561e = 25; $561 < $561e; $561 += 1) {
          sq = $561;
          if (!(($T($get(b, sq)) && ($b.abs($get(b, sq)) !== KING)))) continue;
          $r.push($b.abs($get(b, sq)));
        }
        return $r;
      })();
      if ($T($get(cg, "puzzle"))) {
        if (!$T(moves)) {
          mated = in_check(b, s);
          self.puzzle_over(($T(mated) ? (s === -1) : mated));
          return null;
        }
        if ((s !== 1)) {
          $set(cg, "state", "think");
          self.render();
          self.shell.after(400, $attr(self, "ai_turn"));
        } else {
          $set(cg, "state", "play");
          self.render();
        }
        return null;
      }
      if (!$T(moves)) {
        if ($T(in_check(b, s))) {
          self.chess_over((!$eq(s, $get(cg, "you")) ? "win" : "loss"), "Checkmate.");
        } else {
          self.chess_over("draw", "Stalemate: a draw.");
        }
        return null;
      }
      if (((pieces === 2) || ((pieces === 3) && $in($get(minors, 0), [KNIGHT, BISHOP])))) {
        self.chess_over("draw", "Not enough pieces left to mate: a draw.");
        return null;
      }
      if (($n.count($get(cg, "positions"), $get($get(cg, "positions"), -1)) >= 3)) {
        self.chess_over("draw", "The same position three times: a draw.");
        return null;
      }
      if (($get(cg, "quiet") >= 40)) {
        self.chess_over("draw", "Twenty moves each without a capture or a pawn move: a draw.");
        return null;
      }
      if ((!$eq(s, $get(cg, "you")) || $T($get(cg, "ghost")))) {
        $set(cg, "state", "think");
        self.render();
        self.shell.after(150, $attr(self, "ai_turn"));
      } else {
        $set(cg, "state", "play");
        self.render();
      }
      return null;
    },
    ai_turn: function () {
      const self = this;
      let cg, b, s, m;
      cg = self.cg;
      if ((!$T(cg) || ($get(cg, "state") !== "think"))) {
        return null;
      }
      { const $562 = $get(cg, "b"), $563 = $get(cg, "turn");
        b = $562;
        s = $563;
      }
      if ($T($get(cg, "puzzle"))) {
        m = self.puzzle_reply(b);
      } else if ($eq(s, $get(cg, "you"))) {
        m = choose_move(b, s, DOBROMIR_PLAYS);
      } else {
        m = choose_move(b, s, $get(cg, "style"), random, $get(cg, "moves"));
      }
      if ((m == null)) {
        self.chess_next();
        return null;
      }
      self.chess_play(m);
      return null;
    },
    chess_play: function (m) {
      const self = this;
      let cg, b, s, name, captured, pawn, who, nb, pz, goal, done;
      cg = self.cg;
      { const $564 = $get(cg, "b"), $565 = $get(cg, "turn");
        b = $564;
        s = $565;
      }
      name = move_name(b, m, s);
      $n.append($get(cg, "hist"), [$b.list(b), s, $get(cg, "last"), $get(cg, "quiet"), $b.len($get(cg, "moves")), $b.len($get(cg, "positions"))]);
      captured = $get(b, move_to(m));
      pawn = ($b.abs($get(b, move_from(m))) === PAWN);
      $set(cg, "b", after_move(b, m, s));
      $set(cg, "turn", -s);
      $n.append($get(cg, "moves"), name);
      $n.append($get(cg, "positions"), position_key($get(cg, "b"), -s));
      $set(cg, "last", m);
      $set(cg, "hint", null);
      $set(cg, "sel", null);
      $set(cg, "targets", []);
      $set(cg, "msg", null);
      $set(cg, "quiet", (($T(captured) || $T(pawn)) ? 0 : ($get(cg, "quiet") + 1)));
      who = (($eq(s, $get(cg, "you")) && !($T($get(cg, "ghost")))) ? "You" : ($eq(s, $get(cg, "you")) ? "Dobromir" : $get($n.split($get(cg, "name"), " ("), 0)));
      self.say($fmt("%s: %s", [who, name]), "move");
      self.sound.play(($T(captured) ? "hit" : "bump"));
      if (($T($get(cg, "puzzle")) && (s === 1))) {
        { const $566 = $get(cg, "puzzle"), $567 = "left"; $set($566, $567, ($get($566, $567) - 1)); }
        nb = $get(cg, "b");
        pz = $get(cg, "puzzle");
        goal = $get(pz, "goal");
        if ($T(pz.get("solo"))) {
          $set(cg, "turn", 1);
          if (($get(goal, 0) === "answer")) {
            self.ghost_say(($T(captured) ? "'You took him! The best answer of all. Or the king steps aside, or the bishop goes in between.'" : (($b.abs($get(nb, move_to(m))) === KING) ? "'The king steps aside. Good. You could have put the bishop in between, or taken the rook with the knight. Always look for that first.'" : "'In between! Good. The king could have stepped aside, or the knight could have taken the rook. Always look for that first.'")));
          }
          if ((($get(goal, 0) === "answer") || (m >= 1024) || (($get(goal, 0) === "take") && ($b.min($slice(nb, null, 25)) >= 0)))) {
            self.puzzle_over(true);
            return null;
          }
          self.chess_next();
          return null;
        }
        done = $or((($get(goal, 0) === "mate") && (!($T(legal_moves(nb, -1))) && in_check(nb, -1))), () => (($get(goal, 0) === "promote") || (($get(goal, 0) === "win") && ($get(pz, "left") <= 0))));
        if ($T(done)) {
          self.puzzle_over(true);
          return null;
        }
      }
      self.chess_next();
      return null;
    },
    puzzle_over: function (solved) {
      const self = this;
      let cg;
      cg = self.cg;
      $set(cg, "state", "over");
      $set(cg, "result", ($T(solved) ? "win" : "loss"));
      $set(cg, "why", ($T(solved) ? "Solved!" : "Not solved."));
      if ($T(solved)) {
        self.sound.play("gold");
      }
      self.render();
      return null;
    },
    chess_over: function (result, why) {
      const self = this;
      let cg;
      cg = self.cg;
      $set(cg, "state", "over");
      $set(cg, "result", result);
      $set(cg, "why", why);
      self.sound.play(((result === "win") ? "level" : ((result === "loss") ? "death" : "door")));
      self.say($add((why + " "), $get($d(["win", "You win!", "loss", "You lose.", "draw", ""]), result)), "quest");
      self.render();
      return null;
    },
    chess_click: function (sq) {
      const self = this;
      let cg, b, s, m;
      cg = self.cg;
      if (($get(cg, "state") === "over")) {
        self.finish_chess();
        return null;
      }
      if ((($get(cg, "state") !== "play") || !$eq($get(cg, "turn"), $get(cg, "you")))) {
        return null;
      }
      { const $568 = $get(cg, "b"), $569 = $get(cg, "turn");
        b = $568;
        s = $569;
      }
      $set(cg, "cursor", sq);
      $set(cg, "msg", null);
      if (($mul($get(b, sq), s) > 0)) {
        if ($eq($get(cg, "sel"), sq)) {
          { const $570 = null, $571 = [];
            $set(cg, "sel", $570);
            $set(cg, "targets", $571);
          }
        } else {
          $set(cg, "sel", sq);
          $set(cg, "targets", (($572) => {
            const $r = [];
            let m;
            for (const $573 of $572) {
              m = $573;
              if (!($eq(move_from(m), sq))) continue;
              $r.push(m);
            }
            return $r;
          })(legal_moves(b, s)));
          if (!($T($get(cg, "targets")))) {
            $set(cg, "msg", $fmt1("That %s can't move.", $get(PIECE_NAMES, $b.abs($get(b, sq)))));
          }
        }
        self.sound.play("bump");
        self.render();
        return null;
      }
      if (($get(cg, "sel") != null)) {
        m = (($574) => {
          let m;
          for (const $575 of $574) {
            m = $575;
            if (!($eq(move_to(m), sq))) continue;
            return m;
          }
          return null;
        })($get(cg, "targets"));
        if ((m == null)) {
          { const $576 = null, $577 = [];
            $set(cg, "sel", $576);
            $set(cg, "targets", $577);
          }
          $set(cg, "msg", "It can't go there.");
          self.render();
          return null;
        }
        if (($get(cg, "kind") === "review")) {
          self.review_try(m);
          return null;
        }
        if (($T($get(cg, "puzzle")) && !($T(self.puzzle_move_ok(b, m))))) {
          { const $578 = $get(cg, "puzzle"), $579 = "tries"; $set($578, $579, ($get($578, $579) + 1)); }
          { const $580 = null, $581 = [];
            $set(cg, "sel", $580);
            $set(cg, "targets", $581);
          }
          $set(cg, "msg", "Not that. Try again.");
          self.ghost_say(random.choice(["'Ne, ne. Look again.'", "'Hm. And then what does he do?'", "'Not that one. Think.'"]));
          if (($get($get(cg, "puzzle"), "tries") >= 2)) {
            self.ghost_say($fmt1("'A clue: %s'", $get($get(PUZZLES, $get($get(cg, "puzzle"), "id")), 2)));
          }
          self.sound.play("bump");
          self.render();
          return null;
        }
        self.chess_play(m);
      }
      return null;
    },
    whisper: function () {
      const self = this;
      let cg, m, _, ok;
      cg = self.cg;
      if ((!$T(cg) || ($get(cg, "state") !== "play") || !$eq($get(cg, "turn"), $get(cg, "you")))) {
        return null;
      }
      if (($get(cg, "kind") === "review")) {
        self.review_show(false);
        return null;
      }
      if ($T($get(cg, "puzzle"))) {
        if ($T($get(cg, "puzzle").get("solo"))) {
          m = self.solo_move();
          if ((m != null)) {
            $set(cg, "hint", m);
            $set(cg, "msg", $fmt1("Dobromir points: %s.", move_name($get(cg, "b"), m, 1)));
          }
          self.render();
          return null;
        }
        ok = (($582) => {
          const $r = [];
          let m;
          for (const $583 of $582) {
            m = $583;
            if (!($T(self.puzzle_move_ok($get(cg, "b"), m)))) continue;
            $r.push(m);
          }
          return $r;
        })(legal_moves($get(cg, "b"), 1));
        if ($T(ok)) {
          $set(cg, "hint", $get(ok, 0));
          self.ghost_say($fmt1("'%s,' says Dobromir. 'You see?'", move_name($get(cg, "b"), $get(ok, 0), 1)));
          { const $584 = $get(cg, "puzzle"), $585 = "tries"; $set($584, $585, ($get($584, $585) + 3)); }
        }
        self.render();
        return null;
      }
      if (((($get(cg, "whispers") == null) || ($get(cg, "whispers") > 0)) && $T(self.promise_stops()))) {
        return null;
      }
      if (($get(cg, "whispers") != null)) {
        if (($get(cg, "whispers") <= 0)) {
          self.ghost_say((($get(self.st, "bond") >= 20) ? "Dobromir folds his arms. 'Ne. Your game. Think.'" : "Dobromir says nothing. He doesn't know you well enough to cheat for you. Yet."));
          return null;
        }
        { const $586 = cg, $587 = "whispers"; $set($586, $587, ($get($586, $587) - 1)); }
      }
      {
        const $588 = best_move($get(cg, "b"), $get(cg, "turn"), 8, 700);
        const $589 = $u($588);
        m = $589[0];
        _ = $589[1];
      }
      $set(cg, "hint", m);
      if ((m != null)) {
        self.ghost_say($mod(random.choice(["Dobromir leans over your shoulder: '%s.'", "A cold breath in your ear: '%s.'", "'%s,' whispers Dobromir. 'Trust me.'"]), move_name($get(cg, "b"), m, $get(cg, "turn"))));
      }
      self.render();
      return null;
    },
    takeback: function () {
      const self = this;
      let cg, b, s, last, quiet, nm, npos;
      cg = self.cg;
      if ((!$T(cg) || !$in($get(cg, "state"), ["play", "over"]) || !($T($get(cg, "hist"))) || $T($get(cg, "puzzle")))) {
        return null;
      }
      if ((($get(cg, "state") === "over") && $in($get(cg, "kind"), ["tour", "kazimir"]))) {
        return null;
      }
      if (($get(cg, "takebacks") != null)) {
        if (($get(cg, "takebacks") <= 0)) {
          $set(cg, "msg", "Touch-move: no takebacks in a tournament.");
          self.render();
          return null;
        }
        { const $590 = cg, $591 = "takebacks"; $set($590, $591, ($get($590, $591) - 1)); }
        self.say("You take your move back; the arbiter, distracted by your friends' cheering, doesn't see.", "info");
      }
      while ($T($get(cg, "hist"))) {
        {
          const $592 = $n.pop($get(cg, "hist"));
          const $593 = $u($592);
          b = $593[0];
          s = $593[1];
          last = $593[2];
          quiet = $593[3];
          nm = $593[4];
          npos = $593[5];
        }
        { const $594 = b, $595 = s, $596 = last, $597 = quiet;
          $set(cg, "b", $594);
          $set(cg, "turn", $595);
          $set(cg, "last", $596);
          $set(cg, "quiet", $597);
        }
        $set(cg, "moves", $slice($get(cg, "moves"), null, nm));
        $set(cg, "positions", $slice($get(cg, "positions"), null, npos));
        if ($eq(s, $get(cg, "you"))) {
          break;
        }
      }
      $set(cg, "state", "play");
      $set(cg, "result", null);
      { const $598 = null, $599 = [], $600 = null;
        $set(cg, "sel", $598);
        $set(cg, "targets", $599);
        $set(cg, "hint", $600);
      }
      self.render();
      return null;
    },
    offer_draw: function () {
      const self = this;
      let cg, opp, _, score;
      cg = self.cg;
      if ((!$T(cg) || ($get(cg, "state") !== "play") || $T($get(cg, "puzzle")))) {
        return null;
      }
      if ((($b.len($get(cg, "moves")) - cg.get("offered", -10)) < 8)) {
        $set(cg, "msg", "You offered a draw a moment ago.");
        self.render();
        return null;
      }
      $set(cg, "offered", $b.len($get(cg, "moves")));
      opp = -$get(cg, "you");
      {
        const $601 = best_move($get(cg, "b"), opp, 3);
        const $602 = $u($601);
        _ = $602[0];
        score = $602[1];
      }
      if (((score < -60) || (($b.abs(score) <= 30) && ($b.len($get(cg, "moves")) >= 24)))) {
        self.say($fmt1("%s accepts the draw.", $get($n.split($get(cg, "name"), " ("), 0)), "info");
        self.chess_over("draw", "Agreed drawn.");
      } else {
        $set(cg, "msg", $fmt1("%s shakes their head: no draw.", $get($n.split($get(cg, "name"), " ("), 0)));
        self.render();
      }
      return null;
    },
    resign: function () {
      const self = this;
      let cg;
      cg = self.cg;
      if ((!$T(cg) || ($get(cg, "state") === "over"))) {
        return null;
      }
      if ($T($get(cg, "puzzle"))) {
        self.puzzle_over(false);
        return null;
      }
      self.chess_over("loss", "You resign.");
      return null;
    },
    let_ghost_play: function () {
      const self = this;
      let cg;
      cg = self.cg;
      if ((!$T(cg) || ($get(cg, "state") !== "play") || $T($get(cg, "puzzle")) || $in($get(cg, "kind"), ["odds", "replay"]))) {
        if (($T(cg) && ($get(cg, "kind") === "odds"))) {
          self.ghost_say("'Against myself? Ha! Ne.'");
        }
        return null;
      }
      if ($T(self.promise_stops())) {
        return null;
      }
      $set(cg, "ghost", true);
      $set(cg, "ghost_used", true);
      $set(cg, "ghost_from", $b.len($get(cg, "hist")));
      self.ghost_say(random.choice(["Dobromir slides into your chair, and into you. Your hand moves on its own.", "'Allow me,' says Dobromir, and cracks his knuckles, which make no sound."]));
      self.chess_next();
      return null;
    },
    chess_menu: function () {
      const self = this;
      let cg, items;
      cg = self.cg;
      if (($get(cg, "kind") === "review")) {
        self.review_end();
        return null;
      }
      if (($get(cg, "state") === "over")) {
        self.finish_chess();
        return null;
      }
      items = [];
      if ($T($get(cg, "puzzle"))) {
        items = [["Ask Dobromir (H)", $attr(self, "whisper")], ["Give up on this one", $attr(self, "resign")], ["Keep trying", (() => null)]];
      } else {
        if ((($get(cg, "whispers") == null) || ($get(cg, "whispers") > 0))) {
          $n.append(items, ["Ask Dobromir to whisper a move (H)", $attr(self, "whisper")]);
        }
        if ((($get(cg, "takebacks") == null) || ($get(cg, "takebacks") > 0))) {
          $n.append(items, ["Take back a move (U)", $attr(self, "takeback")]);
        }
        $n.append(items, ["Offer a draw (D)", $attr(self, "offer_draw")]);
        if ((!($T($get(cg, "ghost"))) && !$in($get(cg, "kind"), ["odds", "replay"]))) {
          $n.append(items, ["Let Dobromir play for you (G)", $attr(self, "let_ghost_play")]);
        }
        $n.append(items, ["Resign (R)", $attr(self, "resign")]);
        $n.append(items, ["Keep playing", (() => null)]);
      }
      self.open_menu("The game", items);
      return null;
    },
    chess_key: function (k) {
      const self = this;
      let cg, flip, dr, dc, r, c;
      cg = self.cg;
      if (!$T(cg)) {
        return null;
      }
      k = ($n.startswith(k, "KP_") ? $slice(k, 3) : k);
      if ((($get(cg, "kind") === "review") && (($get(cg, "state") !== "play") || (k === "Escape")))) {
        if ((k === "Escape")) {
          self.review_end();
        } else if (($get(cg, "state") === "shown")) {
          if ((k === "Return" || k === "space" || k === "Enter")) {
            self.review_next();
          } else if ((k === "p" || k === "P")) {
            self.review_replay();
          }
        }
        return null;
      }
      if (($get(cg, "state") === "over")) {
        if ((k === "Return" || k === "space" || k === "Enter" || k === "Escape")) {
          self.finish_chess();
        } else if (((k === "l" || k === "L") && $T(self.can_review(cg)))) {
          self.review_game();
        }
        return null;
      }
      if (($get(cg, "state") === "think")) {
        return null;
      }
      flip = ($get(cg, "you") < 0);
      if ((k === "Up" || k === "Down" || k === "Left" || k === "Right")) {
        {
          const $603 = $get($d(["Up", [-1, 0], "Down", [1, 0], "Left", [0, -1], "Right", [0, 1]]), k);
          const $604 = $u($603);
          dr = $604[0];
          dc = $604[1];
        }
        if ($T(flip)) {
          { const $605 = -dr, $606 = -dc;
            dr = $605;
            dc = $606;
          }
        }
        {
          const $607 = $b.divmod($get(cg, "cursor"), 5);
          const $608 = $u($607);
          r = $608[0];
          c = $608[1];
        }
        $set(cg, "cursor", $add($mul($max2(0, $min2(4, $add(r, dr))), 5), $max2(0, $min2(4, $add(c, dc)))));
        $set(cg, "show_cursor", true);
        self.render();
      } else if ((k === "Return" || k === "space" || k === "Enter")) {
        $set(cg, "show_cursor", true);
        self.chess_click($get(cg, "cursor"));
      } else if ((k === "Escape")) {
        self.chess_menu();
      } else if ((k === "h" || k === "H" || k === "question")) {
        self.whisper();
      } else if (($get(cg, "kind") === "review")) {
        return null;
      } else if ((k === "u" || k === "U" || k === "BackSpace")) {
        self.takeback();
      } else if ((k === "d" || k === "D")) {
        self.offer_draw();
      } else if ((k === "r" || k === "R")) {
        self.open_menu("Resign this game?", [["Yes, I resign", $attr(self, "resign")], ["No", (() => null)]]);
      } else if ((k === "g" || k === "G")) {
        self.let_ghost_play();
      }
      return null;
    },
    chess_tap: function (ev) {
      const self = this;
      let cg, x0, y0, x1, y1, fn, at, bx, by, z, col, row;
      cg = self.cg;
      for (const $609 of self.chess_btns) {
        const $610 = $u($609);
        x0 = $610[0];
        y0 = $610[1];
        x1 = $610[2];
        y1 = $610[3];
        fn = $610[4];
        if ((($le(x0, ev.x) && $le(ev.x, x1)) && ($le(y0, ev.y) && $le(ev.y, y1)))) {
          fn();
          return null;
        }
      }
      if (($get(cg, "state") === "over")) {
        self.finish_chess();
        return null;
      }
      if ($in($get(cg, "state"), ["scan", "shown"])) {
        return null;
      }
      at = self.chess_board_at;
      if (!$T(at)) {
        return null;
      }
      {
        const $611 = at;
        const $612 = $u($611);
        bx = $612[0];
        by = $612[1];
        z = $612[2];
      }
      col = Math.trunc(Math.floor($sub($sub(ev.x, bx), $mul(2, z)) / $mul(16, z)));
      row = Math.trunc(Math.floor($sub($sub(ev.y, by), $mul(2, z)) / $mul(16, z)));
      if ((((0 <= row) && (row < 5)) && ((0 <= col) && (col < 5)))) {
        if (($get(cg, "you") < 0)) {
          { const $613 = (4 - row), $614 = (4 - col);
            row = $613;
            col = $614;
          }
        }
        $set(cg, "show_cursor", false);
        self.chess_click(((row * 5) + col));
      }
      return null;
    },
    finish_chess: function () {
      const self = this;
      let cg, kind, result, opp, st, rec, plies, n, line;
      cg = self.cg;
      self.cg = null;
      self.overlay = null;
      self.chess_btns = [];
      self.chess_board_at = null;
      { const $615 = $get(cg, "kind"), $616 = $get(cg, "result"), $617 = $get(cg, "opp");
        kind = $615;
        result = $616;
        opp = $617;
      }
      st = self.st;
      if ((kind === "replay")) {
        self.replay_over(cg);
        return null;
      }
      if (((kind !== "puzzle") && $T(self.can_review(cg)))) {
        $set(st, "last_game", self.game_record(cg));
      }
      if (($T(opp) && (kind !== "puzzle") && !$in(opp, st.setdefault("played", [])))) {
        $n.append($get(st, "played"), opp);
      }
      if ((kind === "puzzle")) {
        self.render();
        self.puzzle_done((result === "win"), $get($get(cg, "puzzle"), "id"));
        return null;
      }
      if ($T($get(cg, "ghost_used"))) {
        { const $618 = st, $619 = "ghost_games"; $set($618, $619, ($get($618, $619) + 1)); }
        if (((result === "win") && (kind === "tour"))) {
          { const $620 = st, $621 = "ghost_wins"; $set($620, $621, ($get($620, $621) + 1)); }
        }
        self.bond(2, "he got to play");
        if (($get(st, "first_ghost") == null)) {
          $set(st, "first_ghost", kind);
        }
      }
      rec = $get(st, "record");
      { const $622 = rec, $623 = $get($d(["win", 0, "draw", 1, "loss", 2]), result); $set($622, $623, ($get($622, $623) + 1)); }
      { const $624 = self.p, $625 = "games"; $set($624, $625, ($get($624, $625) + 1)); }
      if ($T($get(cg, "rated"))) {
        self.rate($get(cg, "rating"), result);
      }
      plies = $b.len($get(cg, "moves"));
      if ((kind === "odds")) {
        n = $get(cg, "odds");
        if ((result === "win")) {
          self.ghost_say("Dobromir tips his king over with one finger. 'Bravo! Bravo!'");
          if ($ge(n, $get(st, "odds"))) {
            $set(st, "odds", Math.min($b.len(ODDS), (n + 1)));
            self.bond(8, $fmt1("you beat him, %s", $get($get(ODDS, n), 1)));
            { const $626 = self.p, $627 = "rating"; $set($626, $627, ($get($626, $627) + 20)); }
            if (((n + 1) < $b.len(ODDS))) {
              self.say($fmt1("(Next time he'll play %s.)", $get($get(ODDS, (n + 1)), 1)), "info");
            }
          }
        } else if ((result === "draw")) {
          self.ghost_say("'A draw! Not bad. Not bad at all.'");
          self.bond(2);
        } else {
          self.ghost_say($fmt1("'Again, when you're ready. Watch my %s.'", random.choice(["knight", "pawns", "king", "bishop"])));
          self.bond(1);
        }
        self.pass_time(Math.max(15, plies));
        return null;
      }
      if ((kind === "kazimir")) {
        self.kazimir_after(cg);
        return null;
      }
      if ((kind === "tour")) {
        self.tour_game_over(cg);
        return null;
      }
      self.pass_time(Math.max(20, plies));
      if (($in(opp, KIDS) || $in(opp, CLUB_KIDS))) {
        line = ($in(opp, KIDS) ? $get($get(KIDS, opp), $get($d(["win", "lost", "loss", "won", "draw", "drew"]), result)) : $get($d(["win", "Oh! Well played.", "loss", "I won! I won!", "draw", "A draw!"]), result));
        self.say($fmt("%s: %s", [$get(FIXED_NAMES, opp), fill(line, self.world)]), "talk");
        if ($in(opp, KIDS)) {
          self.after_game_menu(opp, result);
          return null;
        }
      } else {
        self.say($fmt("%s: %s", [FIXED_NAMES.get(opp, $get(cg, "name")), $get($d(["win", "Well, well. Well played.", "loss", "Better luck next time, young one.", "draw", "A draw. Fair enough."]), result)]), "talk");
        if (((opp === "matvej" || opp === "hruby") && (result === "win") && !$in(opp, $get(st, "beaten")))) {
          $n.append($get(st, "beaten"), opp);
          self.news($fmt1("You beat %s.", $get(FIXED_NAMES, opp)));
          if ((opp === "hruby")) {
            self.say("Pan Hrubý solemnly gives you a sweet from his cardigan pocket. 'The first since the Olympics.'", "good");
            self.gain("krowki");
          }
        }
      }
      if (((result === "win") && !($T($get(cg, "ghost_used"))))) {
        self.bond(1);
      }
      return null;
    },
    after_game_menu: function (role, result) {
      const self = this;
      let name, items;
      name = $get(FIXED_NAMES, role);
      if ((result === "win")) {
        items = [["'Good game!'", (() => self.react(role, 4))], ["'Too easy.'", (() => self.react(role, -8))]];
      } else if ((result === "loss")) {
        items = [["'Well played.'", (() => self.react(role, 4))], ["'You got lucky.'", (() => self.react(role, -8))]];
      } else {
        items = [["'Good game.'", (() => self.react(role, 3))], ["Shrug", (() => self.react(role, 0))]];
      }
      self.open_menu($fmt1("What do you say to %s?", name), items);
      $set(self.menu, "locked", true);
      return null;
    },
    react: function (role, n) {
      const self = this;
      if ($T(n)) {
        self.like(role, n);
      }
      if (((n > 0) && (self.aff(role) >= FRIEND) && (random.random() < 0.3))) {
        self.say(fill($get($get(KIDS, role), "friend"), self.world), "info");
      }
      return null;
    },
    rate: function (opp_rating, result) {
      const self = this;
      let p, k, expect, score, d;
      p = self.p;
      k = (($get(p, "games") <= 10) ? 40 : 28);
      expect = (1 / (1 + Math.pow(10, ($sub(opp_rating, $get(p, "rating")) / 400.0))));
      score = $get($d(["win", 1.0, "draw", 0.5, "loss", 0.0]), result);
      d = $b.round((k * (score - expect)));
      $set(p, "rating", Math.max(400, ($get(p, "rating") + d)));
      if (d) {
        self.say($fmt("(Rating %+d: %d.)", [d, $get(p, "rating")]), ((d > 0) ? "good" : "bad"));
      }
      return null;
    },
    kazimir_after: function (cg) {
      const self = this;
      let st, result, ghost;
      st = self.st;
      result = $get(cg, "result");
      ghost = $get(cg, "ghost_used");
      $set(st, "kazimir", $add(($T(ghost) ? "ghost_" : "self_"), result));
      self.pass_time(Math.max(20, $b.len($get(cg, "moves"))));
      if (($T(ghost) && (result === "win"))) {
        self.say("Kazimir stares at the board. He goes very white, then very red. 'Who taught you?' he says. 'Who TAUGHT you?' You can't exactly tell him.", "talk");
        self.say("His father, on the bench, has stood up. Ded Matvej has dropped his cigarette.", "info");
        self.ghost_say("Dobromir is laughing, silently, with his whole body. 'Oh, that was GOOD. Two hundred years! Oh, I'm sorry, moj drug. I shouldn't have. But oh, his FACE.'");
        self.bond(10, "he played Kazimir");
        self.like("kazimir", -5);
        self.news("You beat Kazimir Orlov in the park. Or Dobromir did.");
      } else if ($T(ghost)) {
        self.say("Kazimir nods. 'Interesting,' he says. 'Very old-fashioned. Like someone from a book.'", "talk");
        self.bond(5);
      } else if ((result === "win")) {
        self.say("Kazimir looks at you as if you've grown another head. 'You,' he says. 'Who ARE you?'", "talk");
        self.like("kazimir", 15);
        { const $628 = self.p, $629 = "rating"; $set($628, $629, ($get($628, $629) + 50)); }
        self.news("You beat Kazimir Orlov in the park, yourself.");
      } else {
        self.say("Kazimir stands up. 'You're not very good,' he says, not unkindly, as if it's the weather. 'Come back when you are.'", "talk");
        self.ghost_say("Dobromir watches him go. 'He's right. For now.'");
        self.like("kazimir", 2);
      }
      self.say("The Orlovs leave for the station. On the way out, Kazimir looks back at you, twice.", "info");
      $n.append(self.clues, "kazimir");
      return null;
    },
    can_review: function (cg) {
      const self = this;
      let own;
      if ((!($T($get(self.st, "found"))) || $T($get(cg, "puzzle")) || $in($get(cg, "kind"), ["review", "replay"]))) {
        return false;
      }
      own = $slice($get(cg, "hist"), null, cg.get("ghost_from", $b.len($get(cg, "hist"))));
      return (($630) => {
        let h;
        for (const $631 of $630) {
          h = $631;
          if ($eq($get(h, 1), $get(cg, "you"))) return true;
        }
        return false;
      })(own);
    },
    game_record: function (cg) {
      const self = this;
      return $d(["name", $get($n.split($get(cg, "name"), " ("), 0), "you", $get(cg, "you"), "start", $get($get($get(cg, "hist"), 0), 0), "line", $add((($632) => {
        const $r = [];
        let h;
        for (const $633 of $632) {
          h = $633;
          $r.push($get(h, 2));
        }
        return $r;
      })($slice($get(cg, "hist"), 1)), [$get(cg, "last")]), "own", cg.get("ghost_from", $b.len($get(cg, "hist"))), "rating", $get(cg, "rating"), "style", $get(cg, "style"), "opp", $get(cg, "opp"), "reviewed", cg.get("reviewed", false)]);
    },
    review_game: function () {
      const self = this;
      let cg;
      cg = self.cg;
      if (($T(cg) && ($get(cg, "state") === "over") && $T(self.can_review(cg)))) {
        self.begin_review(self.game_record(cg), cg);
      }
      return null;
    },
    review_last: function () {
      const self = this;
      self.begin_review($get(self.st, "last_game"), null);
      return null;
    },
    begin_review: function (rec, parent) {
      const self = this;
      $K(self.start_chess, self, ["review", $get(rec, "opp"), $get(rec, "name"), 0, $get(rec, "you"), $get(rec, "style")], {board: $b.list($get(rec, "start")), state: "scan"});
      self.cg.update($d(["rec", rec, "parent", parent, "ply", 0, "found", [], "items", [], "at", -1, "tries", 0, "bad", null, "msg", "Dobromir is going back over the game..."]));
      self.ghost_say(random.choice(["'Come,' says Dobromir. 'We set the pieces up again.'", "'Now the best part,' says Dobromir. 'The truth.'", "'A game is not finished until you know why,' says Dobromir."]));
      self.chess_next();
      return null;
    },
    review_scan: function () {
      const self = this;
      let cg, rec, before, i, b, s, best, _, cost;
      cg = self.cg;
      if ((!$T(cg) || ($get(cg, "kind") !== "review") || ($get(cg, "state") !== "scan"))) {
        return null;
      }
      rec = $get(cg, "rec");
      before = replay_line($get(rec, "start"), $get(rec, "line"));
      while (($lt($get(cg, "ply"), $get(rec, "own")) && !$eq($get($get(before, $get(cg, "ply")), 1), $get(rec, "you")))) {
        { const $635 = cg, $636 = "ply"; $set($635, $636, ($get($635, $636) + 1)); }
      }
      if ($ge($get(cg, "ply"), $get(rec, "own"))) {
        self.review_pick();
        return null;
      }
      i = $get(cg, "ply");
      {
        const $637 = $get(before, i);
        const $638 = $u($637);
        b = $638[0];
        s = $638[1];
      }
      {
        const $639 = weigh(b, s, $get($get(rec, "line"), i), ...GLANCE);
        const $640 = $u($639);
        best = $640[0];
        _ = $640[1];
        cost = $640[2];
      }
      if ((cost >= 0.1)) {
        $n.append($get(cg, "found"), [cost, i]);
      }
      { const $641 = cg, $642 = "ply"; $set($641, $642, ($get($641, $642) + 1)); }
      { const $643 = after_move(b, $get($get(rec, "line"), i), s), $644 = -s;
        $set(cg, "b", $643);
        $set(cg, "turn", $644);
      }
      $set(cg, "last", $get($get(rec, "line"), i));
      self.render();
      self.shell.after(15, $attr(self, "review_scan"));
      return null;
    },
    review_pick: function () {
      const self = this;
      let cg, rec, before, items, _, i, b, s, best, top, cost;
      cg = self.cg;
      rec = $get(cg, "rec");
      before = replay_line($get(rec, "start"), $get(rec, "line"));
      items = [];
      for (const $645 of $slice($b.sorted($get(cg, "found"), null, true), null, 6)) {
        const $646 = $u($645);
        _ = $646[0];
        i = $646[1];
        if ((($647) => {
          let it;
          for (const $648 of $647) {
            it = $648;
            if (($b.abs($sub(i, $get(it, "ply"))) < 4)) return true;
          }
          return false;
        })(items)) {
          continue;
        }
        {
          const $649 = $get(before, i);
          const $650 = $u($649);
          b = $650[0];
          s = $650[1];
        }
        {
          const $651 = weigh(b, s, $get($get(rec, "line"), i), ...STARE);
          const $652 = $u($651);
          best = $652[0];
          top = $652[1];
          cost = $652[2];
        }
        if ((cost >= 0.1)) {
          $n.append(items, $d(["ply", i, "best", best, "top", top]));
        }
        if (($b.len(items) === 2)) {
          break;
        }
      }
      $set(cg, "items", $b.sorted(items, ((it) => $get(it, "ply")), null));
      if (!$T(items)) {
        $set(cg, "state", "shown");
        $set(cg, "msg", "'I've looked at every move you made, and I wouldn't scold you for any of them. Dobro!'");
        self.ghost_say($get(cg, "msg"));
        self.review_reward();
        self.render();
        return null;
      }
      self.review_next();
      return null;
    },
    review_next: function () {
      const self = this;
      let cg;
      cg = self.cg;
      { const $653 = cg, $654 = "at"; $set($653, $654, ($get($653, $654) + 1)); }
      if (($get(cg, "at") >= $b.len($get(cg, "items")))) {
        if ($T($get(cg, "items"))) {
          self.review_reward();
          self.ghost_say(random.choice([(($b.len($get(cg, "items")) === 2) ? "'That is all. Two moves! A whole game, and it was two moves.'" : "'One move. Remember it, and it has paid for itself.'"), "'Good. Next time you will make new mistakes. Better ones.'"]));
        }
        self.review_end();
        return null;
      }
      self.review_set();
      return null;
    },
    review_set: function () {
      const self = this;
      let cg, rec, it, i, b, s, name;
      cg = self.cg;
      { const $655 = $get(cg, "rec"), $656 = $get($get(cg, "items"), $get(cg, "at"));
        rec = $655;
        it = $656;
      }
      i = $get(it, "ply");
      {
        const $657 = $get(replay_line($get(rec, "start"), $get(rec, "line")), i);
        const $658 = $u($657);
        b = $658[0];
        s = $658[1];
      }
      name = move_name(b, $get($get(rec, "line"), i), s);
      cg.update($d(["b", $b.list(b), "turn", s, "state", "play", "sel", null, "targets", [], "hint", null, "tries", 0, "bad", $get($get(rec, "line"), i), "last", ($T(i) ? $get($get(rec, "line"), (i - 1)) : null), "moves", self.line_names(rec, i)]));
      $set(cg, "msg", $fmt("Move %d: you played %s. Find something better.", [(Math.floor(i / 2) + 1), name]));
      self.ghost_say($fmt1("'Here. You played %s. What would have been better?'", name));
      self.render();
      return null;
    },
    line_names: $static((rec, n) => {
      return (($659) => {
        const $r = [];
        let b, s, m;
        for (const $660 of $659) {
          const $661 = $u($660);
          const $662 = $u($661[0]);
          b = $662[0];
          s = $662[1];
          m = $661[1];
          $r.push(move_name(b, m, s));
        }
        return $r;
      })($b.zip(replay_line($get(rec, "start"), $slice($get(rec, "line"), null, n)), $get(rec, "line")));
    }),
    review_try: function (m) {
      const self = this;
      let cg, it, b, s;
      cg = self.cg;
      it = $get($get(cg, "items"), $get(cg, "at"));
      { const $663 = $get(cg, "b"), $664 = $get(cg, "turn");
        b = $663;
        s = $664;
      }
      { const $665 = null, $666 = [];
        $set(cg, "sel", $665);
        $set(cg, "targets", $666);
      }
      if ($eq(m, $get(cg, "bad"))) {
        $set(cg, "msg", "That's the one you played. Something else.");
      } else if (($eq(m, $get(it, "best")) || ($sub($get(it, "top"), chances(worth(b, s, m, ...STARE))) <= 0.05))) {
        $set(it, "best", m);
        self.sound.play("gold");
        self.review_show(true);
        return null;
      } else {
        { const $667 = cg, $668 = "tries"; $set($667, $668, ($get($667, $668) + 1)); }
        if (($get(cg, "tries") >= 3)) {
          self.review_show(false);
          return null;
        }
        $set(cg, "msg", $fmt("%s? %s Try again.", [move_name(b, m, s), why_bad(b, s, m, $get(cg, "name"))]));
      }
      self.sound.play("bump");
      self.render();
      return null;
    },
    review_show: function (solved) {
      const self = this;
      let cg, b, s, m;
      cg = self.cg;
      { const $669 = $get(cg, "b"), $670 = $get(cg, "turn");
        b = $669;
        s = $670;
      }
      m = $get($get($get(cg, "items"), $get(cg, "at")), "best");
      cg.update($d(["state", "shown", "hint", m, "sel", null, "targets", []]));
      $set(cg, "msg", $fmt("%s %s! %s After %s, %s", [($T(solved) ? "Yes," : "Look:"), move_name(b, m, s), why_good(b, s, m, $get(cg, "name")), move_name(b, $get(cg, "bad"), s), $n.replace(why_bad(b, s, $get(cg, "bad"), $get(cg, "name")), "That's", "that's", 1)]));
      self.say($get(cg, "msg"), "ghost");
      self.render();
      return null;
    },
    review_reward: function () {
      const self = this;
      let rec;
      rec = $get(self.cg, "rec");
      if ($T(rec.get("reviewed"))) {
        return null;
      }
      $set(rec, "reviewed", true);
      $set(self.cg, "paid", true);
      self.bond(2, "going over your game");
      return null;
    },
    review_end: function () {
      const self = this;
      let cg;
      cg = self.cg;
      self.cg = $get(cg, "parent");
      if ($T(self.cg)) {
        if ($T(cg.get("paid"))) {
          $set(self.cg, "reviewed", true);
        }
        self.render();
        return null;
      }
      self.overlay = null;
      self.chess_btns = [];
      self.chess_board_at = null;
      if (!($T(self.st.get("tour")))) {
        self.pass_time(15);
      }
      self.render();
      return null;
    },
    review_replay: function () {
      const self = this;
      let cg, m;
      cg = self.cg;
      if ((($get(cg, "state") !== "shown") || !($T($get(cg, "items"))))) {
        return null;
      }
      m = $get($get($get(cg, "items"), $get(cg, "at")), "best");
      $K(self.start_chess, self, ["replay", $get(cg, "opp"), $get(cg, "name"), 0, $get(cg, "you"), $get(cg, "style")], {board: $b.list($get(cg, "b")), turn: $get(cg, "turn")});
      if (($get(self.cg, "state") === "play")) {
        $set(self.cg, "parent", cg);
        self.chess_play(m);
      }
      return null;
    },
    replay_over: function (cg) {
      const self = this;
      self.ghost_say($get($d(["win", "'You see? The game was there.'", "draw", "'Half a point you didn't have before.'", "loss", "'Hm. So there was more than one mistake in it. There usually is.'"]), $get(cg, "result")));
      self.cg = $get(cg, "parent");
      self.overlay = "chess";
      self.render();
      return null;
    },
    render: function () {
      const self = this;
      let m;
      if (((self.overlay === "chess") && $T(self.cg) && $T(self.shown) && $T($getattr(self, "p", null)))) {
        { const $672 = self.menu, $673 = null;
          m = $672;
          self.menu = $673;
        }
        $super(Game, "render").call(self);
        self.menu = m;
        self.draw_chess();
        if ($T(m)) {
          self.draw_menu();
        }
        return null;
      }
      $super(Game, "render").call(self);
      return null;
    },
    chess_marks: function () {
      const self = this;
      let cg, b, s, marks, add, last, m, to;
      cg = self.cg;
      { const $674 = $get(cg, "b"), $675 = $get(cg, "turn");
        b = $674;
        s = $675;
      }
      marks = $d([]);
      add = (sq, how) => {
        $n.append(marks.setdefault(sq, []), how);
        return null;
      };
      last = $get(cg, "last");
      if ((last != null)) {
        add(move_from(last), ["#e8d860", "fill"]);
        add(move_to(last), ["#e8d860", "fill"]);
      }
      if (($get(cg, "sel") != null)) {
        add($get(cg, "sel"), ["#70b050", "fill"]);
      }
      for (const $676 of $get(cg, "targets")) {
        m = $676;
        to = move_to(m);
        if ($T($get(b, to))) {
          add(to, ["#e07050", "fill"]);
        } else {
          add(to, ["#4a7a3a", "dot"]);
        }
      }
      if ((cg.get("bad") != null)) {
        add(move_from($get(cg, "bad")), ["#e07050", "fill"]);
        add(move_to($get(cg, "bad")), ["#e07050", "fill"]);
      }
      if (($get(cg, "hint") != null)) {
        add(move_from($get(cg, "hint")), ["#40b0f0", "fill"]);
        add(move_to($get(cg, "hint")), ["#40b0f0", "fill"]);
      }
      if ($T(in_check(b, s))) {
        add($get(b, ((s > 0) ? 25 : 26)), ["#e03030", "fill"]);
      }
      if (($T($get(cg, "show_cursor")) && ($get(cg, "state") === "play"))) {
        add($get(cg, "cursor"), ["#2a6af0", "frame"]);
      }
      return marks;
    },
    chess_status: function () {
      const self = this;
      let cg;
      cg = self.cg;
      if (($get(cg, "kind") === "review")) {
        return $or($get(cg, "msg"), () => "");
      }
      if (($get(cg, "state") === "over")) {
        if ($T($get(cg, "puzzle"))) {
          return ($get(cg, "why") + "  (Return or tap to go on.)");
        }
        return $fmt("%s %s  (Return or tap to go on.)", [$get(cg, "why"), $get($d(["win", "You win!", "loss", "You lose.", "draw", ""]), $get(cg, "result"))]);
      }
      if (($get(cg, "state") === "think")) {
        if ($eq($get(cg, "turn"), $get(cg, "you"))) {
          return "Dobromir is thinking...";
        }
        return (!($T($get(cg, "puzzle"))) ? $fmt1("%s is thinking...", $get($n.split($get(cg, "name"), " ("), 0)) : "Black replies...");
      }
      if ($T($get(cg, "msg"))) {
        return $get(cg, "msg");
      }
      if (($T($get(cg, "puzzle")) && $T($get(cg, "puzzle").get("solo")) && !($T($get(cg, "moves"))))) {
        return $get($get(BASICS, $get($get(cg, "puzzle"), "id")), 2);
      }
      if ($T(in_check($get(cg, "b"), $get(cg, "turn")))) {
        return "Check! Your move.";
      }
      if (($get(cg, "sel") != null)) {
        return "Where to?";
      }
      return "Your move.";
    },
    draw_chess: function () {
      const self = this;
      let cg, scr, W, H, wide, n, flip, rows, small, i, head, body, bold, lh, y, cw, line, you, status, col, extra, btn_h, x, label, fn, top, names, pairs, room, mono, row, z, bx, by, f, r, tx, ty, tw, title, solo, sub, labels, w;
      cg = self.cg;
      scr = self.screen;
      {
        const $677 = scr.size();
        const $678 = $u($677);
        W = $678[0];
        H = $678[1];
      }
      $K(scr.rect, scr, [0, 0, W, H], {fill: "#141824"});
      wide = $ge(W, $mul(H, 1.1));
      n = 84;
      if ($T(wide)) {
        z = Math.max(1, Math.min(Math.trunc(Math.floor((H - 30) / n)), Math.trunc(Math.floor($mul(W, 0.56) / n))));
        { const $680 = 16, $681 = Math.floor((H - (n * z)) / 2);
          bx = $680;
          by = $681;
        }
      } else {
        z = Math.max(1, Math.min(Math.trunc(Math.floor((W - 30) / n)), Math.trunc(Math.floor($mul(H, 0.55) / n))));
        { const $682 = Math.floor((W - (n * z)) / 2), $683 = 22;
          bx = $682;
          by = $683;
        }
      }
      flip = ($get(cg, "you") < 0);
      rows = board_picture($get(cg, "b"), flip, self.chess_marks());
      scr.map_image(rows, z, bx, by);
      self.chess_board_at = [bx, by, z];
      small = F("Helvetica", 10);
      for (let $684 = 0, $684e = 5; $684 < $684e; $684 += 1) {
        i = $684;
        f = $get("abcde", ($T(flip) ? (4 - i) : i));
        r = $b.str(($T(flip) ? (1 + i) : (5 - i)));
        scr.text((bx + (((2 + 8) + (16 * i)) * z)), ((by + (n * z)) + 7), f, small, INK_DIM);
        if ($T(wide)) {
          scr.text(((bx + (n * z)) + 8), (by + (((2 + 8) + (16 * i)) * z)), r, small, INK_DIM);
        }
      }
      if ($T(wide)) {
        { const $685 = ((bx + (n * z)) + 24), $686 = by, $687 = ((W - ((bx + (n * z)) + 24)) - 12);
          tx = $685;
          ty = $686;
          tw = $687;
        }
      } else {
        { const $688 = 14, $689 = ((by + (n * z)) + 22), $690 = (W - 28);
          tx = $688;
          ty = $689;
          tw = $690;
        }
      }
      head = F("Georgia", 14, "bold");
      body = F("Helvetica", 12);
      bold = F("Helvetica", 12, "bold");
      lh = (scr.linespace(body) + 3);
      y = ty;
      if ($T($get(cg, "puzzle"))) {
        title = self.goal_text($get($get(cg, "puzzle"), "goal"));
        solo = $get(cg, "puzzle").get("solo");
        sub = ($T(solo) ? "How the pieces move" : "A puzzle");
      } else {
        title = $get(cg, "name");
        sub = $d(["practice", "A friendly game", "tour", ($T(self.st.get("tour")) ? $fmt("Round %d of %s", [($get($get(self.st, "tour"), "round") + 1), $get($get(TOURS, $get($get(self.st, "tour"), "id")), "name")]) : "A tournament game"), "odds", "A lesson game", "kazimir", "In the park", "review", "Going over it with Dobromir", "replay", "Playing it again"]).get($get(cg, "kind"), "");
        if ($T($get(cg, "rating"))) {
          title = $iadd(title, $fmt1(" (%d)", $get(cg, "rating")));
        }
      }
      cw = Math.max(20, Math.trunc((tw / $max2(1, scr.measure(body, "m")))));
      for (const $691 of wrap(title, Math.max(18, (cw - 4)))) {
        line = $691;
        $K(scr.text, scr, [tx, y, line, head, ACCENT], {anchor: "nw"});
        y = (y + (lh + 2));
      }
      $K(scr.text, scr, [tx, y, sub, body, INK_DIM], {anchor: "nw"});
      y = (y + lh);
      you = (($get(cg, "you") > 0) ? "White" : "Black");
      $K(scr.text, scr, [tx, y, $fmt("You play %s.%s", [you, ($T($get(cg, "ghost")) ? "  Dobromir is playing for you." : "")]), body, INK], {anchor: "nw"});
      y = (y + (lh + 4));
      status = self.chess_status();
      col = (($get(cg, "result") === "win") ? GOOD : (($get(cg, "result") === "loss") ? BAD : ACCENT));
      for (const $695 of wrap(status, cw)) {
        line = $695;
        $K(scr.text, scr, [tx, y, line, bold, col], {anchor: "nw"});
        y = (y + lh);
      }
      y = (y + 4);
      extra = [];
      if ((($get(cg, "whispers") != null) && !($T($get(cg, "puzzle"))))) {
        $n.append(extra, $fmt1("Whispers left: %d", $get(cg, "whispers")));
      }
      if ((($get(cg, "takebacks") != null) && !($T($get(cg, "puzzle"))))) {
        $n.append(extra, $fmt1("Takebacks: %d", $get(cg, "takebacks")));
      }
      if ($T(extra)) {
        $K(scr.text, scr, [tx, y, $n.join("   ", extra), body, GHOST_C], {anchor: "nw"});
        y = (y + lh);
      }
      self.chess_btns = [];
      if (($get(cg, "kind") === "review")) {
        labels = $get($d(["scan", [], "play", [["Show me", $attr(self, "whisper")]], "shown", [["Next", $attr(self, "review_next")]]]), $get(cg, "state"));
        if ((($get(cg, "state") === "shown") && $T($get(cg, "items")))) {
          labels = $add(labels, [["Play it from here", $attr(self, "review_replay")]]);
        }
        labels = $add(labels, [["Done", $attr(self, "review_end")]]);
      } else if (($get(cg, "state") === "over")) {
        labels = [["Go on", $attr(self, "finish_chess")]];
        if ($T(self.can_review(cg))) {
          $n.append(labels, ["Go over it with Dobromir", $attr(self, "review_game")]);
        }
      } else if ($T($get(cg, "puzzle"))) {
        labels = [["Hint", $attr(self, "whisper")], ["Give up", $attr(self, "resign")]];
      } else {
        labels = [];
        if ((($get(cg, "whispers") == null) || ($get(cg, "whispers") > 0))) {
          $n.append(labels, ["Whisper", $attr(self, "whisper")]);
        }
        if ((($get(cg, "takebacks") == null) || ($get(cg, "takebacks") > 0))) {
          $n.append(labels, ["Undo", $attr(self, "takeback")]);
        }
        $n.append(labels, ["Draw?", $attr(self, "offer_draw")]);
        if ((!($T($get(cg, "ghost"))) && !$in($get(cg, "kind"), ["odds", "replay"]))) {
          $n.append(labels, ["Dobromir", $attr(self, "let_ghost_play")]);
        }
        $n.append(labels, ["Resign", (() => self.open_menu("Resign this game?", [["Yes, I resign", $attr(self, "resign")], ["No", (() => null)]]))]);
      }
      btn_h = (scr.linespace(body) + 12);
      { const $698 = [[]], $699 = tx;
        rows = $698;
        x = $699;
      }
      for (const $700 of labels) {
        const $701 = $u($700);
        label = $701[0];
        fn = $701[1];
        w = (scr.measure(body, label) + 20);
        if ((($add(x, w) > (W - 8)) && $T($get(rows, -1)))) {
          $n.append(rows, []);
          x = tx;
        }
        $n.append($get(rows, -1), [x, w, label, fn]);
        x = (x + (w + 8));
      }
      top = ((H - 12) - ($b.len(rows) * (btn_h + 4)));
      names = $get(cg, "moves");
      if ((($get(cg, "kind") === "replay") && $T($get(cg, "hist")) && ($get($get($get(cg, "hist"), 0), 1) < 0))) {
        names = $add(["..."], names);
      }
      pairs = [];
      for (let $702 = 0, $702e = $b.len(names); $702 < $702e; $702 += 2) {
        i = $702;
        $n.append(pairs, $fmt("%2d. %-9s %s", [(Math.floor(i / 2) + 1), $get(names, i), (((i + 1) < $b.len(names)) ? $get(names, (i + 1)) : "")]));
      }
      room = Math.max(0, Math.trunc(Math.floor(((top - y) - 6) / lh)));
      mono = F(...MONO);
      for (const $703 of (room ? $slice(pairs, -room) : [])) {
        line = $703;
        $K(scr.text, scr, [tx, y, line, mono, INK_DIM], {anchor: "nw"});
        y = (y + lh);
      }
      for (const $705 of rows) {
        row = $705;
        for (const $706 of row) {
          const $707 = $u($706);
          x = $707[0];
          w = $707[1];
          label = $707[2];
          fn = $707[3];
          $K(scr.rect, scr, [x, top, $add(x, w), (top + btn_h)], {fill: "#2a3048", outline: ACCENT, width: 1});
          scr.text((x + (w / 2)), (top + (btn_h / 2)), label, body, INK);
          $n.append(self.chess_btns, [x, top, $add(x, w), (top + btn_h), fn]);
        }
        top = (top + (btn_h + 4));
      }
      return null;
    },
    on_tap: function (ev) {
      const self = this;
      if (((self.overlay === "chess") && $T(self.cg) && !$T(self.menu))) {
        self.chess_tap(ev);
        return null;
      }
      if (($T(self.menu) && $T(self.menu.get("locked")) && !((($709) => {
        let x0, y0, x1, y1, i;
        for (const $710 of $709) {
          const $711 = $u($710);
          x0 = $711[0];
          y0 = $711[1];
          x1 = $711[2];
          y1 = $711[3];
          i = $711[4];
          if ((($le(x0, ev.x) && $le(ev.x, x1)) && ($le(y0, ev.y) && $le(ev.y, y1)))) return true;
        }
        return false;
      })(self.menu_rows)))) {
        return null;
      }
      $super(Game, "on_tap").call(self, ev);
      return null;
    },
    overlay_key: function (k) {
      const self = this;
      if (((self.overlay === "chess") && $T(self.cg))) {
        self.chess_key(k);
        return null;
      }
      $super(Game, "overlay_key").call(self, k);
      return null;
    },
    pad_direction: function (d) {
      const self = this;
      if (((self.overlay === "chess") && $T(self.cg) && !$T(self.menu))) {
        self.chess_key($get($d([[0, -1], "Up", [0, 1], "Down", [-1, 0], "Left", [1, 0], "Right"]), d));
        return null;
      }
      $super(Game, "pad_direction").call(self, d);
      return null;
    },
    pad_button: function (name) {
      const self = this;
      if (((self.overlay === "chess") && $T(self.cg) && !$T(self.menu))) {
        $d(["a", (() => self.chess_key("Return")), "b", $attr(self, "chess_menu"), "x", $attr(self, "whisper"), "start", $attr(self, "chess_menu")]).get(name, (() => null))();
        return null;
      }
      $super(Game, "pad_button").call(self, name);
      return null;
    },
    can_open_menu: function () {
      const self = this;
      return (self.overlay !== "chess");
    },
    tour_field: function (tid) {
      const self = this;
      let t, st, rng, players, ids, prev, role, used, fillers, lo, hi, pl, f, res;
      t = $get(TOURS, tid);
      st = self.st;
      rng = random.Random($add($mul($get(self.world, "seed"), 7), $n.index(TOUR_ORDER, tid)));
      players = [$d(["id", "you", "name", $get(self.p, "name"), "rating", $get(self.p, "rating")])];
      ids = $b.list($get(t, "field"));
      for (const $712 of TOUR_ORDER) {
        prev = $712;
        if ((($T(t.get("from_town")) && (prev === "town")) || ($T(t.get("from_region")) && (prev === "region")))) {
          res = $get(st, "results").get(prev, $d([]));
          for (const $713 of $slice(res.get("standings", []), null, $get($get(TOURS, prev), "qualify"))) {
            pl = $713;
            if ((!(pl === "you") && !$in(pl, ids) && $in(pl, ROLES))) {
              $n.append(ids, pl);
            }
          }
        }
      }
      for (const $714 of ids) {
        role = $714;
        $n.append(players, $d(["id", role, "name", (!$in(role, KIDS) ? $get($n.split($get($get(ROLES, role), 1), ","), 0) : $get($n.split($get($get(ROLES, role), 1), ","), 0)), "rating", self.kid_rating(role)]));
      }
      used = (($715) => {
        const $r = new $S();
        let res, pl;
        for (const $716 of $715) {
          res = $716;
          for (const $717 of res.get("players", [])) {
            pl = $717;
            $r.add($get(pl, "id"));
          }
        }
        return $r;
      })($get(st, "results").values());
      fillers = (() => {
        const $r = [];
        let f;
        for (let $719 = 0, $719e = $b.len($get(self.world, "fillers")); $719 < $719e; $719 += 1) {
          f = $719;
          if (!(!$in($fmt1("f%d", f), used))) continue;
          $r.push(f);
        }
        return $r;
      })();
      rng.shuffle(fillers);
      {
        const $720 = $get(t, "fill_rating");
        const $721 = $u($720);
        lo = $721[0];
        hi = $721[1];
      }
      while ((($b.len(players) < $get(t, "fill")) || $modn($b.len(players), 2))) {
        f = $n.pop(fillers);
        $n.append(players, $d(["id", $fmt1("f%d", f), "name", $get($get($get(self.world, "fillers"), f), "name"), "rating", rng.randrange(lo, hi, 10)]));
      }
      for (const $722 of players) {
        pl = $722;
        pl.update($d(["score", 0.0, "opps", [], "whites", 0, "got", []]));
      }
      return players;
    },
    tour_begin: function (tid) {
      const self = this;
      let st, cheers, t;
      st = self.st;
      cheers = (($723) => {
        const $r = [];
        let r;
        for (const $724 of $723) {
          r = $724;
          if (!(((self.aff(r) >= FRIEND) && $in(r, $get(st, "met"))))) continue;
          $r.push(r);
        }
        return $r;
      })(KIDS);
      $set(st, "tour", $d(["id", tid, "round", 0, "players", self.tour_field(tid), "pairs", [], "state", "between", "cheers", $b.len(cheers), "cheerers", cheers, "late", false]));
      t = $get(TOURS, tid);
      self.news($fmt1("You played in %s.", $get(t, "name")));
      self.say($fmt("%s begins! %d players, %d rounds.", [cap($get(t, "name")), $b.len($get($get(st, "tour"), "players")), $b.len($get(t, "rounds"))]), "quest");
      if ($T(cheers)) {
        self.say($fmt1("Your friends have come to cheer: %s. (Each lets you take back one move, once, while the arbiter isn't looking.)", $n.join(", ", (($725) => {
          const $r = [];
          let r;
          for (const $726 of $725) {
            r = $726;
            $r.push($get(FIXED_NAMES, r));
          }
          return $r;
        })(cheers))), "good");
      }
      self.say($fmt("Dobromir will whisper you %d move%s a game: he trusts you that much.", [self.bond_whispers(), ((self.bond_whispers() === 1) ? "" : "s")]), "ghost");
      self.pair_round();
      return null;
    },
    pair_round: function () {
      const self = this;
      let tour, ps, r, n, order, pairs, free, mine, k, bye, a, j, opp, col;
      tour = $get(self.st, "tour");
      ps = $get(tour, "players");
      r = $get(tour, "round");
      n = $b.len(ps);
      order = $b.sorted($b.range(n), ((i) => [-($get($get(ps, i), "score")), -($get($get(ps, i), "rating")), i]), null);
      pairs = [];
      free = $b.list(order);
      if ((($get(tour, "id") === "nation") && (r === ($b.len($get($get(TOURS, "nation"), "rounds")) - 1)))) {
        k = (($727) => {
          let i, p;
          for (const $728 of $727) {
            const $729 = $u($728);
            i = $729[0];
            p = $729[1];
            if (!(($get(p, "id") === "kazimir"))) continue;
            return i;
          }
          return null;
        })($b.enumerate(ps));
        if (((k != null) && !$in(k, $get($get(ps, 0), "opps")))) {
          $n.append(pairs, self.colours(0, k));
          $n.remove(free, 0);
          $n.remove(free, k);
        }
      }
      if ($modn($b.len(free), 2)) {
        bye = (($730) => {
          let i;
          for (const $731 of $730) {
            i = $731;
            if (!((!$in("bye", $get($get(ps, i), "opps")) && (i !== 0)))) continue;
            return i;
          }
          return $get(free, -1);
        })($b.reversed(free));
        $n.remove(free, bye);
        $n.append(pairs, [bye, null]);
      }
      while ($T(free)) {
        a = $n.pop(free, 0);
        j = (($732) => {
          let x;
          for (const $733 of $732) {
            x = $733;
            if (!(!$in(x, $get($get(ps, a), "opps")))) continue;
            return x;
          }
          return $get(free, 0);
        })(free);
        $n.remove(free, j);
        $n.append(pairs, self.colours(a, j));
      }
      $set(tour, "pairs", pairs);
      $set(tour, "state", "between");
      mine = self.my_pair();
      if (($T(mine) && ($get(mine, 1) == null))) {
        self.say($fmt1("Round %d: you have a bye (a free point).", (r + 1)), "info");
      } else if ($T(mine)) {
        opp = $get(ps, (($get(mine, 0) === 0) ? $get(mine, 1) : $get(mine, 0)));
        col = (($get(mine, 0) === 0) ? "White" : "Black");
        self.say($fmt("Round %d pairings are up: you play %s (%d), with %s, at %s.", [(r + 1), $get(opp, "name"), $get(opp, "rating"), col, self.hm(self.round_minute(r))]), "quest");
        if (($in($get(opp, "id"), KIDS) && (self.standing($get(opp, "id")) === "enemy"))) {
          self.say(fill($get($get(KIDS, $get(opp, "id")), "jeer"), self.world), "bad");
        }
      }
      self.refresh_people();
      return null;
    },
    colours: function (a, b) {
      const self = this;
      let ps;
      ps = $get($get(self.st, "tour"), "players");
      if ($lt($get($get(ps, a), "whites"), $get($get(ps, b), "whites"))) {
        return [a, b];
      }
      if ($lt($get($get(ps, b), "whites"), $get($get(ps, a), "whites"))) {
        return [b, a];
      }
      return ((random.random() < 0.5) ? [a, b] : [b, a]);
    },
    my_pair: function () {
      const self = this;
      let tour, pr;
      tour = self.st.get("tour");
      if (!$T(tour)) {
        return null;
      }
      for (const $734 of $get(tour, "pairs")) {
        pr = $734;
        if ($in(0, pr)) {
          return pr;
        }
      }
      return null;
    },
    round_minute: function (r) {
      const self = this;
      return $mod($get($get($get(TOURS, $get($get(self.st, "tour"), "id")), "rounds"), r), DAY);
    },
    round_turn: function (r) {
      const self = this;
      let tour, t;
      tour = $get(self.st, "tour");
      t = $get(TOURS, $get(tour, "id"));
      return $add(turn_at($get(t, "day"), 0), $get($get(t, "rounds"), r));
    },
    next_round_time: function () {
      const self = this;
      let tour;
      tour = self.st.get("tour");
      if ((!$T(tour) || ($get(tour, "state") !== "between") || ($get(tour, "round") >= $b.len($get($get(TOURS, $get(tour, "id")), "rounds"))))) {
        return null;
      }
      return self.round_turn($get(tour, "round"));
    },
    tour_timers: function (m, day) {
      const self = this;
      let st, tour, tid, t, r;
      st = self.st;
      tour = st.get("tour");
      if (((day === TOWN_DAY) && $T($get(st, "signed")) && !$T(tour) && !$in("town", $get(st, "results")) && (m === 540))) {
        self.say("The Junior Open starts at ten, at the House of Culture.", "quest");
      }
      if (((day === TOWN_DAY) && !$T(tour) && !$in("town", $get(st, "results")) && (m === 640) && ($get(st, "season") === "on"))) {
        if ($T($get(st, "signed"))) {
          self.queue("missed", "town");
        } else {
          self.queue("missed", "town_unsigned");
        }
      }
      for (const $735 of ["region", "nation"]) {
        tid = $735;
        t = $get(TOURS, tid);
        if (($eq(day, $get(t, "day")) && $T($get(st, "qualified").get(tid)) && !$T(tour) && (m === ($get($get(t, "train"), 0) + 10)) && !$in(tid, $get(st, "results")))) {
          self.queue("missed", tid);
        }
      }
      if (($T(tour) && ($get(tour, "state") === "between"))) {
        r = $get(tour, "round");
        if (((r < $b.len($get($get(TOURS, $get(tour, "id")), "rounds"))) && (self.turn === (self.round_turn(r) + 20)))) {
          self.queue("round_due");
        }
      }
      return null;
    },
    tour_arrival: function () {
      const self = this;
      let st;
      st = self.st;
      if (((self.area.site === "domkultury") && (self.day_no() === TOWN_DAY) && !($T(st.get("tour"))) && !$in("town", $get(st, "results")) && $T($get(st, "signed")) && (self.clock() < 640))) {
        self.tour_begin("town");
        self.say("Pan Hrubý, in a tie, is arbiter. 'Take your seats when the round is called. Walk into your table, or tell me you're ready.'", "talk");
      }
      return null;
    },
    seat_tournament: function (area) {
      const self = this;
      let st, tour, ps, tables, placed, seats, k, tx, ty, order, a, b, i, seat, arb, r, pl, pos, f, info, mob;
      st = $getattr(self, "st", null);
      tour = ($T(st) ? st.get("tour") : null);
      if ((!$T(tour) || (area.kind !== "inside") || !$eq(area.site, $get($get(TOURS, $get(tour, "id")), "site")))) {
        return null;
      }
      ps = $get(tour, "players");
      tables = area.tables;
      area.mobs = (($736) => {
        const $r = [];
        let m;
        for (const $737 of $736) {
          m = $737;
          if (!(($T(m.ally) || ($getattr(m, "filler", null) == null)))) continue;
          $r.push(m);
        }
        return $r;
      })(area.mobs);
      placed = new $S();
      seats = [];
      { let $738n = 0; for (const $738 of tables) {
        k = $738n++;
        const $739 = $u($738);
        tx = $739[0];
        ty = $739[1];
        $n.append(seats, [tx, (ty - 1)]);
        $n.append(seats, [tx, (ty + 1)]);
      } }
      order = [];
      for (const $740 of $get(tour, "pairs")) {
        const $741 = $u($740);
        a = $741[0];
        b = $741[1];
        order = $iadd(order, [a, b]);
      }
      order = $iadd(order, (() => {
        const $r = [];
        let i;
        for (let $743 = 0, $743e = $b.len(ps); $743 < $743e; $743 += 1) {
          i = $743;
          if (!(!$in(i, order))) continue;
          $r.push(i);
        }
        return $r;
      })());
      for (const $744 of $b.zip((($745) => {
        const $r = [];
        let i;
        for (const $746 of $745) {
          i = $746;
          if (!((i != null))) continue;
          $r.push(i);
        }
        return $r;
      })(order), seats)) {
        const $747 = $u($744);
        i = $747[0];
        seat = $747[1];
        if ((i === 0)) {
          continue;
        }
        pl = $get(ps, i);
        if (($T(area.mob_at(...seat)) || ((area === $getattr(self, "area", null)) && $eq($b.list(seat), self.pos)))) {
          seat = self.near_free(area, ...seat);
          if (!$T(seat)) {
            continue;
          }
        }
        if ($n.startswith($get(pl, "id"), "f")) {
          f = $b.int($slice($get(pl, "id"), 1));
          info = $get($get(self.world, "fillers"), f);
          mob = Mob((($get(info, "sex") === "F") ? "kidg" : "kid"), $get(info, "name"), ...seat);
          mob.filler = f;
        } else {
          mob = (($748) => {
            let m;
            for (const $749 of $748) {
              m = $749;
              if (!($eq(m.role, $get(pl, "id")))) continue;
              return m;
            }
            return null;
          })(area.mobs);
          if ($T(mob)) {
            {
              const $750 = seat;
              const $751 = $u($750);
              mob.x = $751[0];
              mob.y = $751[1];
            }
          } else {
            mob = make_person(self.world, $get(pl, "id"), ...seat);
          }
        }
        if (!$in(mob, area.mobs)) {
          $n.append(area.mobs, mob);
        }
        placed.add($get(pl, "id"));
      }
      arb = $get($get(TOURS, $get(tour, "id")), "arbiter");
      if (!$in(arb, (($752) => {
        const $r = [];
        let m;
        for (const $753 of $752) {
          m = $753;
          $r.push(m.role);
        }
        return $r;
      })(area.mobs))) {
        pos = $or(area.spots.get("@"), () => self.near_free(area, ...area.start));
        if (($T(pos) && !($T(area.mob_at(...pos))))) {
          $n.append(area.mobs, make_person(self.world, arb, ...pos));
        }
      }
      for (const $754 of tour.get("cheerers", [])) {
        r = $754;
        if (($in(r, placed) || $in(r, (($755) => {
          const $r = [];
          let m;
          for (const $756 of $755) {
            m = $756;
            $r.push(m.role);
          }
          return $r;
        })(area.mobs)))) {
          continue;
        }
        pos = self.near_free(area, Math.floor(area.w / 2), (area.h - 2));
        if ($T(pos)) {
          $n.append(area.mobs, make_person(self.world, r, ...pos));
        }
      }
      return null;
    },
    ready_for_round: function () {
      const self = this;
      let tour, r, start;
      self.end_talk();
      tour = self.st.get("tour");
      if (!$T(tour)) {
        return null;
      }
      if (($get(tour, "state") === "done")) {
        self.say("The tournament's over.", "info");
        return null;
      }
      r = $get(tour, "round");
      start = self.round_turn(r);
      if ($lt(self.turn, start)) {
        self.say($fmt("Round %d starts at %s. You sit at your board and wait.", [(r + 1), self.hm(self.round_minute(r))]), "info");
        self.pass_time($sub(start, self.turn));
      }
      self.play_round();
      return null;
    },
    round_due: function () {
      const self = this;
      let tour, site;
      tour = self.st.get("tour");
      if ((!$T(tour) || ($get(tour, "state") !== "between") || (self.overlay === "chess"))) {
        return null;
      }
      site = $get($get(TOURS, $get(tour, "id")), "site");
      if (!$eq(self.area.site, site)) {
        self.say($fmt1("Round %d has started without you. You lose by forfeit.", ($get(tour, "round") + 1)), "bad");
        self.forfeit_round();
        return null;
      }
      self.say((($get($get(TOURS, $get(tour, "id")), "arbiter") === "belic") ? $fmt1("The arbiter claps her hands. '%s! Your clock is running!'", $get(self.p, "name")) : $fmt1("Pan Hrubý taps his watch. '%s! Your clock is running!'", $get(self.p, "name"))), "talk");
      self.play_round();
      return null;
    },
    play_round: function () {
      const self = this;
      let tour, mine, ps, opp, o, you, style;
      tour = $get(self.st, "tour");
      mine = self.my_pair();
      ps = $get(tour, "players");
      if (((mine == null) || ($get(mine, 1) == null))) {
        { const $757 = $get(ps, 0), $758 = "score"; $set($757, $758, ($get($757, $758) + 1)); }
        $n.append($get($get(ps, 0), "opps"), "bye");
        self.say("A bye: a free point. You watch the others play.", "info");
        self.end_round(null);
        return null;
      }
      opp = (($get(mine, 0) === 0) ? $get(mine, 1) : $get(mine, 0));
      o = $get(ps, opp);
      you = (($get(mine, 0) === 0) ? 1 : -1);
      $set(tour, "state", "playing");
      $set(tour, "opp", opp);
      style = $dict(play_style($get(o, "rating")), $d(["manner", $get(o, "id")]));
      if (($in($get(o, "id"), KIDS) && (self.standing($get(o, "id")) === "enemy"))) {
        { const $759 = style, $760 = "blunder"; $set($759, $760, ($get($759, $760) / 2)); }
      }
      if ((($get(o, "id") === "nadia") && $T(self.chose("teo1", 0)))) {
        { const $761 = style, $762 = "blunder"; $set($761, $762, ($get($761, $762) + 0.06)); }
        self.say("You know what she's going to play: it was in her notebook. You can't quite look at her.", "info");
      }
      self.say($fmt("Round %d: you sit down opposite %s. You shake hands.", [($get(tour, "round") + 1), $get(o, "name")]), "quest");
      $K(self.start_chess, self, ["tour", (!($n.startswith($get(o, "id"), "f")) ? $get(o, "id") : null), $get(o, "name"), $get(o, "rating"), you, style], {rated: true});
      return null;
    },
    forfeit_round: function () {
      const self = this;
      let tour, mine, ps, opp;
      tour = $get(self.st, "tour");
      mine = self.my_pair();
      ps = $get(tour, "players");
      if (($T(mine) && ($get(mine, 1) != null))) {
        opp = (($get(mine, 0) === 0) ? $get(mine, 1) : $get(mine, 0));
        { const $764 = $get(ps, opp), $765 = "score"; $set($764, $765, ($get($764, $765) + 1)); }
        $n.append($get($get(ps, 0), "opps"), $get($get(ps, opp), "id"));
        $n.append($get($get(ps, opp), "opps"), "you");
      }
      { const $766 = $get(self.st, "tour_record"), $767 = 2; $set($766, $767, ($get($766, $767) + 1)); }
      self.end_round(null);
      return null;
    },
    tour_game_over: function (cg) {
      const self = this;
      let st, tour, ps, opp, result, pts, tr, oid, line;
      st = self.st;
      tour = $get(st, "tour");
      ps = $get(tour, "players");
      opp = $get(tour, "opp");
      result = $get(cg, "result");
      pts = $get($d(["win", 1.0, "draw", 0.5, "loss", 0.0]), result);
      { const $768 = $get(ps, 0), $769 = "score"; $set($768, $769, $iadd($get($768, $769), pts)); }
      { const $770 = $get(ps, opp), $771 = "score"; $set($770, $771, ($get($770, $771) + (1 - pts))); }
      $n.append($get($get(ps, 0), "opps"), $get($get(ps, opp), "id"));
      $n.append($get($get(ps, opp), "opps"), "you");
      if (($get(cg, "you") > 0)) {
        { const $772 = $get(ps, 0), $773 = "whites"; $set($772, $773, ($get($772, $773) + 1)); }
      } else {
        { const $774 = $get(ps, opp), $775 = "whites"; $set($774, $775, ($get($774, $775) + 1)); }
      }
      tr = $get(st, "tour_record");
      { const $776 = tr, $777 = $get($d(["win", 0, "draw", 1, "loss", 2]), result); $set($776, $777, ($get($776, $777) + 1)); }
      if (((result === "win") && !($T($get(cg, "ghost_used"))))) {
        { const $778 = st, $779 = "own_wins"; $set($778, $779, ($get($778, $779) + 1)); }
        self.bond(2, "your own win");
      }
      oid = $get($get(ps, opp), "id");
      if ((($get(tour, "id") === "nation") && (oid === "kazimir"))) {
        $set(st, "kaz_final", [result, $get(cg, "ghost_used")]);
      }
      if ($in(oid, KIDS)) {
        line = $get($get(KIDS, oid), $get($d(["win", "lost", "loss", "won", "draw", "drew"]), result));
        self.say($fmt("%s: %s", [$get(FIXED_NAMES, oid), fill(line, self.world)]), "talk");
        if (((result === "win") && (self.standing(oid) === "enemy"))) {
          self.like(oid, 3, "respect");
        }
      }
      self.end_round(cg);
      return null;
    },
    end_round: function (cg) {
      const self = this;
      let st, tour, ps, a, b, plies, t, last, spend, mine, ra, rb, e, x, sa;
      st = self.st;
      tour = $get(st, "tour");
      ps = $get(tour, "players");
      for (const $780 of $get(tour, "pairs")) {
        const $781 = $u($780);
        a = $781[0];
        b = $781[1];
        if ($in(0, [a, b])) {
          continue;
        }
        if ((b == null)) {
          { const $782 = $get(ps, a), $783 = "score"; $set($782, $783, ($get($782, $783) + 1)); }
          $n.append($get($get(ps, a), "opps"), "bye");
          continue;
        }
        { const $784 = $get($get(ps, a), "rating"), $785 = $get($get(ps, b), "rating");
          ra = $784;
          rb = $785;
        }
        e = (1 / (1 + Math.pow(10, ($sub(rb, ra) / 400.0))));
        x = random.random();
        sa = ((x < (e - 0.1)) ? 1.0 : ((x < (e + 0.1)) ? 0.5 : 0.0));
        { const $786 = $get(ps, a), $787 = "score"; $set($786, $787, ($get($786, $787) + sa)); }
        { const $788 = $get(ps, b), $789 = "score"; $set($788, $789, ($get($788, $789) + (1 - sa))); }
        $n.append($get($get(ps, a), "opps"), $get($get(ps, b), "id"));
        $n.append($get($get(ps, b), "opps"), $get($get(ps, a), "id"));
        { const $790 = $get(ps, a), $791 = "whites"; $set($790, $791, ($get($790, $791) + 1)); }
      }
      { const $792 = tour, $793 = "round"; $set($792, $793, ($get($792, $793) + 1)); }
      plies = ($T(cg) ? $b.len($get(cg, "moves")) : 0);
      t = $get(TOURS, $get(tour, "id"));
      last = ($get(tour, "round") >= $b.len($get(t, "rounds")));
      spend = Math.max(25, (plies * 2));
      if (!$T(last)) {
        spend = Math.min(spend, Math.max(5, ($sub(self.round_turn($get(tour, "round")), self.turn) - 5)));
      }
      self.pass_time(spend);
      $set(tour, "state", "between");
      if ($T(last)) {
        self.tour_finish();
        return null;
      }
      if ((($get(tour, "id") === "nation") && ($get(tour, "round") === 3))) {
        self.show_standings("Saturday's play is over.");
        self.queue("hotel_night");
        return null;
      }
      self.pair_round();
      self.show_standings();
      mine = self.my_pair();
      if ((($get(tour, "id") === "nation") && ($get(tour, "round") === ($b.len($get(t, "rounds")) - 1)) && $T(mine) && $in("kazimir", (($794) => {
        const $r = [];
        let i;
        for (const $795 of $794) {
          i = $795;
          if (!((i != null))) continue;
          $r.push($get($get(ps, i), "id"));
        }
        return $r;
      })(mine)))) {
        self.queue("start_scene", "kaz5");
      }
      return null;
    },
    standings: function () {
      const self = this;
      let tour, ps, score, buch;
      tour = $get(self.st, "tour");
      ps = $get(tour, "players");
      score = (($796) => {
        const $r = new $D();
        let p;
        for (const $797 of $796) {
          p = $797;
          $r.set($get(p, "id"), $get(p, "score"));
        }
        return $r;
      })(ps);
      buch = (p) => {
        return $b.sum((($798) => {
          const $r = [];
          let o;
          for (const $799 of $798) {
            o = $799;
            $r.push(score.get(o, 0));
          }
          return $r;
        })($get(p, "opps")));
      };
      return $b.sorted($b.range($b.len(ps)), ((i) => [-($get($get(ps, i), "score")), -(buch($get(ps, i))), -($get($get(ps, i), "rating"))]), null);
    },
    show_standings: function (head = null) {
      const self = this;
      let tour, t, lines, n, i, p, mine, o;
      self.end_talk();
      tour = self.st.get("tour");
      if (!$T(tour)) {
        return null;
      }
      t = $get(TOURS, $get(tour, "id"));
      lines = [$n.upper($get(t, "name")), ""];
      if ($T(head)) {
        lines = $iadd(lines, [head, ""]);
      }
      $n.append(lines, $fmt("After round %d of %d:", [$get(tour, "round"), $b.len($get(t, "rounds"))]));
      $n.append(lines, "");
      { let $800n = 0; for (const $800 of self.standings()) {
        n = $800n++;
        i = $800;
        p = $get($get(tour, "players"), i);
        $n.append(lines, $fmt("%2d. %-22s %4d  %s", [(n + 1), $slice(($T(i) ? $get(p, "name") : ($get(p, "name") + " (you)")), null, 22), $get(p, "rating"), $n.rjust($fmt1("%g", $get(p, "score")), 3)]));
      } }
      if ((($get(tour, "state") === "between") && ($get(tour, "round") < $b.len($get(t, "rounds"))))) {
        mine = self.my_pair();
        if (($T(mine) && ($get(mine, 1) != null))) {
          o = $get($get(tour, "players"), (($get(mine, 0) === 0) ? $get(mine, 1) : $get(mine, 0)));
          lines = $iadd(lines, ["", $fmt("Next: round %d at %s, against %s.", [($get(tour, "round") + 1), self.hm(self.round_minute($get(tour, "round"))), $get(o, "name")])]);
        }
      }
      self.overlay = "standings";
      self.overlay_text = $n.join("\n", lines);
      self.text_page = 0;
      self.paged_for = "standings";
      self.render();
      return null;
    },
    tour_finish: function () {
      const self = this;
      let st, tour, tid, t, ps, order, place, lines, n, i, ordinal, prize, nxt, p;
      st = self.st;
      tour = $get(st, "tour");
      tid = $get(tour, "id");
      t = $get(TOURS, tid);
      ps = $get(tour, "players");
      order = self.standings();
      place = ($n.index(order, 0) + 1);
      $set(tour, "state", "done");
      $set($get(st, "results"), tid, $d(["place", place, "standings", (($801) => {
        const $r = [];
        let i;
        for (const $802 of $801) {
          i = $802;
          $r.push($get($get(ps, i), "id"));
        }
        return $r;
      })(order), "score", $get($get(ps, 0), "score"), "players", (($803) => {
        const $r = [];
        let p;
        for (const $804 of $803) {
          p = $804;
          $r.push($d(["id", $get(p, "id")]));
        }
        return $r;
      })(ps)]));
      lines = [$n.upper($get(t, "name")), "", "FINAL STANDINGS", ""];
      { let $805n = 0; for (const $805 of order) {
        n = $805n++;
        i = $805;
        p = $get(ps, i);
        $n.append(lines, $fmt("%2d. %-22s %s", [(n + 1), $slice(($T(i) ? $get(p, "name") : ($get(p, "name") + " (you)")), null, 22), $n.rjust($fmt1("%g", $get(p, "score")), 3)]));
      } }
      $n.append(lines, "");
      ordinal = $d([1, "first", 2, "second", 3, "third"]).get(place, $fmt1("%dth", place));
      $n.append(lines, $fmt("You came %s, with %g points out of %d.", [ordinal, $get($get(ps, 0), "score"), $b.len($get(t, "rounds"))]));
      prize = ((place <= $b.len($get(t, "prizes"))) ? $get($get(t, "prizes"), (place - 1)) : 0);
      if ($T(prize)) {
        { const $806 = self.p, $807 = "grosh"; $set($806, $807, $iadd($get($806, $807), prize)); }
        $n.append(lines, $fmt1("Prize: %d groš.", prize));
      }
      if ((place === 1)) {
        $n.append($get(st, "trophies"), $get(t, "trophy"));
        self.gain($get(t, "trophy"));
        $n.append(lines, $fmt1("And %s!", $get(ITEM_TEXT, $get(t, "trophy"))));
        self.news($fmt1("You won %s!", $get(t, "name")));
      }
      nxt = $d(["town", "region", "region", "nation"]).get(tid);
      if ($T(nxt)) {
        if ((place <= $get(t, "qualify"))) {
          $set($get(st, "qualified"), nxt, true);
          $n.append(lines, "");
          $n.append(lines, $fmt1("You've qualified for %s!", $get($get(TOURS, nxt), "name")));
          self.sound.tune = "happy";
        } else {
          $set(st, "season", "out");
          $n.append(lines, "");
          $n.append(lines, $fmt("Only the top %d go on to %s. Your season is over.", [$get(t, "qualify"), $get($get(TOURS, nxt), "name")]));
          self.sound.tune = "sad";
        }
      }
      if ((tid === "nation")) {
        $set(st, "season", "done");
        $set(st, "champion", (place === 1));
      }
      self.overlay = "standings";
      self.overlay_text = fill($n.join("\n", lines), self.world);
      self.text_page = 0;
      self.paged_for = "standings";
      self.render();
      self.queue("after_tour", tid);
      return null;
    },
    after_tour: function (tid) {
      const self = this;
      let st, place;
      st = self.st;
      place = $get($get($get(st, "results"), tid), "place");
      $set(st, "tour", null);
      if ((tid === "town")) {
        if ((place <= 3)) {
          self.ghost_say("Dobromir is beaming. 'Kamenec! Next Saturday! We need a ticket, and your mother's signature.'");
          self.say("(For Kamenec you need a permission slip from Mama and a train ticket: Tata, or Pan Ivo at the station.)", "quest");
          if ((place === 1)) {
            self.bond(5, "the Junior Open");
          }
        } else {
          self.ghost_say("Dobromir puts a cold hand on your shoulder. 'Next year, moj drug. I have waited two hundred years. I can wait one more.'");
          self.out_of_season();
        }
        self.settle(self.area);
        self.render();
        return null;
      }
      if ((tid === "region")) {
        if ((place <= 3)) {
          self.ghost_say("'Svetograd!' Dobromir spins round in the aisle of the train. 'The Hall of Columns! At last, at last.'");
          self.say("(For Svetograd: Mama's signature again, and a ticket. Pan Hrubý may help with the fare.)", "quest");
        } else {
          self.ghost_say("'Third was the line, and we were not on it. Next year.'");
          self.out_of_season();
        }
        self.train_home(tid);
        return null;
      }
      self.after_final();
      return null;
    },
    out_of_season: function () {
      const self = this;
      self.say("(Your season is over. You can play on, in Sosnovka, until the National is done; or skip to the end, from the menu.)", "info");
      return null;
    },
    missed: function (what) {
      const self = this;
      let st;
      st = self.st;
      if (($get(st, "season") !== "on")) {
        return null;
      }
      if ((what === "town_unsigned")) {
        self.say("The Sosnovka Junior Open has started without you: you never signed up.", "bad");
        $set($get(st, "results"), "town", $d(["place", 0, "standings", [], "players", []]));
      } else if ((what === "town")) {
        self.say("The Sosnovka Junior Open has started without you.", "bad");
        $set($get(st, "results"), "town", $d(["place", 0, "standings", [], "players", []]));
      } else {
        self.say($fmt1("The train to %s has gone without you.", ((what === "region") ? "Kamenec" : "Svetograd")), "bad");
        $set($get(st, "results"), what, $d(["place", 0, "standings", [], "players", []]));
      }
      $set(st, "season", "out");
      self.ghost_say("Dobromir sits down on the kerb and puts his head in his hands.");
      self.out_of_season();
      return null;
    },
    board_train: function (tid) {
      const self = this;
      let st, t, place, text, hall;
      st = self.st;
      t = $get(TOURS, tid);
      place = ((tid === "region") ? "Kamenec" : "Svetograd");
      text = $get($d(["region", "THE TRAIN TO KAMENEC\n\nTata is driving. He toots the whistle twice for you as you pull out, and the whole carriage looks round. Birches, fields, cows, a river, more birches. Dobromir rides on the roof, and says he's never been so fast in his life or his death.\n\nKamenec is grey and grand, with trams. The Palace of Youth is a pink building with columns and a smell of floor polish. Gospoja Belić, the chief arbiter, writes your name in a big book.", "nation", "THE EXPRESS TO SVETOGRAD\n\nTata comes with you, in his good suit, carrying the bag with your clean shirt. Three hours: birches, then hills, then the river Zlata, wide as a lake, and then the capital, towers and domes and a thousand chimneys.\n\nThe Hall of Columns has chandeliers like upside-down Christmas trees. Kazimir Orlov is standing under one of them, in his blazer, as if he'd been waiting there all his life.\n\nHe sees you, and nods, once."]), tid);
      self.turn = turn_at($get(t, "day"), $get($get(t, "train"), 1));
      hall = self.get_area(["bld", $get(t, "site")]);
      $set(st, "where_away", tid);
      self.enter(hall, [$get(hall.start, 0), ($get(hall.start, 1) - 1)]);
      self.tour_begin(tid);
      if ((tid === "nation")) {
        if (!$in("kazimir", $get(st, "met"))) {
          $n.append($get(st, "met"), "kazimir");
        }
      }
      self.story(text);
      self.say($fmt1("You arrive in %s.", place), "quest");
      return null;
    },
    hotel_night: function () {
      const self = this;
      let hotel;
      hotel = self.get_area(["bld", "hotel"]);
      self.turn = $max2(self.turn, turn_at(NATION_DAY, (19 * 60)));
      self.enter(hotel, hotel.start);
      self.story("THE HOTEL ZARJA\n\nThe hotel is old and tall, and your room looks out over the river. Tata snores in the next room like a goods train.\n\nDobromir stands at the window, looking at the lights of the capital. 'I was supposed to be here,' he says, 'in 1798. And now I am.'\n\n(Walk into the bed to sleep. Tomorrow: the last two rounds.)", ["start_scene", "kaz4"]);
      return null;
    },
    hotel_sleep: function () {
      const self = this;
      let st, hall;
      st = self.st;
      if (((self.clock() < BEDTIME) && (self.day_no() === NATION_DAY))) {
        self.say("It's too early to sleep. You look out of the window at Svetograd.", "info");
        return null;
      }
      self.turn = turn_at((NATION_DAY + 1), (9 * 60));
      $set(st, "today", []);
      hall = self.get_area(["bld", "svetograd"]);
      self.enter(hall, [$get(hall.start, 0), ($get(hall.start, 1) - 1)]);
      self.say("Sunday. Breakfast, the tram, the Hall of Columns again.", "quest");
      self.pair_round();
      self.show_standings("Sunday: the last two rounds.");
      return null;
    },
    train_home: function (tid) {
      const self = this;
      let st, t, home;
      st = self.st;
      t = $get(TOURS, tid);
      self.turn = $max2(self.turn, $add(turn_at($get(t, "day"), 0), $get(t, "home")));
      $set(st, "where_away", null);
      home = self.get_area(["bld", "home"]);
      self.enter(home, [7, 6]);
      if ((tid === "nation")) {
        self.the_end();
        return null;
      }
      self.story("HOME\n\nThe evening train home. You fall asleep against the window, and wake up in Sosnovka, with the station lamps on and Mama on the platform in her coat.\n\nBabička has kept supper warm.");
      return null;
    },
    use_menu: function () {
      const self = this;
      let st, items, near, it;
      if (!($T(self.ready()))) {
        return null;
      }
      st = self.st;
      items = [];
      near = (($808) => {
        const $r = [];
        let m;
        for (const $809 of $808) {
          m = $809;
          if (!(((($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 1) && !$T(m.ally) && $T(m.role) && !$in(m.role, ANIMALS)))) continue;
          $r.push(m);
        }
        return $r;
      })(self.area.mobs);
      for (const $810 of self.gift_items()) {
        it = $810;
        if ($T(near)) {
          $n.append(items, [$fmt("Give %s to %s", [$get(ITEM_NAMES, it), self.speaker($get(near, 0))]), (($it) => ((it = $it) => self.give_now($get(near, 0), it)))(it)]);
        } else if ((it === "krowki" || it === "pirozhok" || it === "medovik")) {
          $n.append(items, [$fmt1("Eat the %s", $get(ITEM_NAMES, it)), (($it) => ((it = $it) => self.eat(it)))(it)]);
        }
      }
      if ($T($get(st, "found"))) {
        $n.append(items, ["Read your chess books (L)", $attr(self, "lesson_menu")]);
      }
      if (!$T(items)) {
        self.say("You've nothing to use.", "info");
        return null;
      }
      $n.append(items, ["Nothing", (() => null)]);
      self.open_menu("Use what?", items);
      return null;
    },
    give_now: function (mob, item) {
      const self = this;
      self.talk = $d(["mob", mob]);
      self.give(mob, item);
      self.end_talk();
      return null;
    },
    eat: function (item) {
      const self = this;
      self.lose(item);
      self.say($fmt("You eat the %s. %s", [$get(ITEM_NAMES, item), $get($d(["krowki", "Fudge, sticky and wonderful.", "pirozhok", "Cabbage, warm, perfect.", "medovik", "Twelve layers of honey and cream."]), item)]), "info");
      self.ghost_say("Dobromir watches every mouthful, wistfully.");
      return null;
    },
    menu_items: function () {
      const self = this;
      let items;
      items = [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")], ["You", $attr(self, "show_sheet")], ["Notebook", $attr(self, "journal")], ["Wait", $attr(self, "wait_menu")]];
      if (((self.st.get("season") === "out") && !($T(self.st.get("ended"))))) {
        $n.append(items, ["Skip to the end of the season", $attr(self, "the_end")]);
      }
      return items;
    },
    ask_new_game: function () {
      const self = this;
      if ($T(self.busy)) {
        return null;
      }
      if ($in(self.overlay, ["won", "doom", "ending"])) {
        self.new_game();
        return null;
      }
      self.open_menu("Start again, a new child in Sosnovka? This game's gone for good.", [["Yes, start again", $attr(self, "new_game")], ["No, keep playing", (() => null)]]);
      return null;
    },
    show_sheet: function () {
      const self = this;
      let p, st, lines, kids, books, r, seen, it, a, n;
      if (($T(self.busy) || $T(self.talk) || !($T($getattr(self, "p", null))) || (self.overlay === "chess"))) {
        return null;
      }
      { const $811 = self.p, $812 = self.st;
        p = $811;
        st = $812;
      }
      lines = [$fmt1("%s, eleven, of Sosnovka", $get(p, "name")), ""];
      $n.append(lines, $fmt("Rating: %d   Games: %d (won %d, drawn %d, lost %d)", [$get(p, "rating"), $get(p, "games"), ...$get(st, "record")]));
      $n.append(lines, $fmt1("Groš: %d", $get(p, "grosh")));
      $n.append(lines, $fmt1("Your parents' trust: %d", $get(st, "trust")));
      if ($T($get(st, "found"))) {
        $n.append(lines, $fmt("Dobromir: %d (whispers you %d move%s a tournament game)", [$get(st, "bond"), self.bond_whispers(), ((self.bond_whispers() === 1) ? "" : "s")]));
        $n.append(lines, $fmt("Lessons: %d of %d. Puzzles solved: %d. Dobromir beaten at odds: %d of %d.", [$get(st, "lessons"), $b.len(LESSONS), $b.len($get(st, "puzzles")), $get(st, "odds"), $b.len(ODDS)]));
        if ($T($get(st, "ghost_games"))) {
          $n.append(lines, $fmt1("Games Dobromir played for you: %d.", $get(st, "ghost_games")));
        }
      }
      kids = (($813) => {
        const $r = [];
        let r;
        for (const $814 of $813) {
          r = $814;
          if (!($in(r, $get(st, "met")))) continue;
          $r.push(r);
        }
        return $r;
      })(KIDS);
      if ($T(kids)) {
        lines = $iadd(lines, ["", "The chess children:"]);
        for (const $815 of kids) {
          r = $815;
          a = self.aff(r);
          $n.append(lines, $fmt("  %-9s %-12s %4d   (rated %d)", [$get(FIXED_NAMES, r), self.standing(r), a, self.kid_rating(r)]));
        }
      }
      if ($T($get(p, "items"))) {
        lines = $iadd(lines, ["", "You're carrying:"]);
        seen = [];
        for (const $816 of $get(p, "items")) {
          it = $816;
          if ($in(it, seen)) {
            continue;
          }
          $n.append(seen, it);
          n = $n.count($get(p, "items"), it);
          $n.append(lines, $fmt("  - %s%s", [ITEM_TEXT.get(it, it), ((n > 1) ? $fmt1(" (x%d)", n) : "")]));
        }
      }
      books = (($817) => {
        const $r = [];
        let b;
        for (const $818 of $817) {
          b = $818;
          if (!$in(b, BOOKS)) continue;
          $r.push($get($get(BOOKS, b), 0));
        }
        return $r;
      })($get(st, "books"));
      if ($T(books)) {
        lines = $iadd(lines, ["", (("Your chess books: " + $n.join(", ", books)) + ".")]);
      }
      self.overlay = "you";
      self.overlay_text = $n.join("\n", lines);
      self.render();
      return null;
    },
    todo: function () {
      const self = this;
      let st, out, day, tid, date, t, miss;
      st = self.st;
      out = [];
      day = self.day_no();
      if (!($T($get(st, "found")))) {
        $n.append(out, "- Babička wants her photograph album, from the trunk in the attic.");
        return out;
      }
      if ($T(self.has("album"))) {
        $n.append(out, "- Take Babička her album.");
      }
      if (($get(st, "lessons") < $b.len(LESSONS))) {
        $n.append(out, $fmt("- Dobromir's lessons: %d of %d done (L).", [$get(st, "lessons"), $b.len(LESSONS)]));
      }
      if (($get(st, "season") === "on")) {
        if (!$in("town", $get(st, "results"))) {
          if (!($T($get(st, "signed")))) {
            $n.append(out, "- Sign up for the Sosnovka Junior Open with Pan Hrubý, at the House of Culture.");
          }
          $n.append(out, "- The Sosnovka Junior Open: Saturday 7 October, 10:00, at the House of Culture.");
        }
        for (const $819 of [["region", "Saturday 14 October"], ["nation", "Saturday 21 October"]]) {
          const $820 = $u($819);
          tid = $820[0];
          date = $820[1];
          if (($T($get(st, "qualified").get(tid)) && !$in(tid, $get(st, "results")))) {
            t = $get(TOURS, tid);
            $n.append(out, $fmt("- %s: %s; the train goes at %s.", [cap($get(t, "name")), date, self.hm($get($get(t, "train"), 0))]));
            for (const $821 of self.trip_missing(tid)) {
              miss = $821;
              $n.append(out, $fmt1("    you still need %s", miss));
            }
          }
        }
      } else if (($get(st, "season") === "out")) {
        $n.append(out, "- Your season is over. Play on, or skip to the end from the menu.");
      }
      if (($T(self.school_day((day + 1))) && !$eq($get(st, "hw"), day))) {
        $n.append(out, "- Homework, at your desk, tonight.");
      }
      $n.append(out, "- Home by nine.");
      return out;
    },
    journal: function () {
      const self = this;
      let lines, tips, known, told, res, news, tid, pl;
      if (($T(self.busy) || $T(self.talk) || !($T($getattr(self, "st", null))) || (self.overlay === "chess"))) {
        return null;
      }
      lines = $add(["YOUR NOTEBOOK", "", "To do:", ""], (($822) => {
        const $r = [];
        let x;
        for (const $823 of $822) {
          x = $823;
          $r.push(("  " + x));
        }
        return $r;
      })(self.todo()));
      tips = (($824) => {
        const $r = [];
        let c;
        for (const $825 of $824) {
          c = $825;
          if (!($n.startswith(c, "tip:"))) continue;
          $r.push($get($get(KIDS, $slice(c, 4)), "tip"));
        }
        return $r;
      })(self.clues);
      if ($T(tips)) {
        lines = $iadd(lines, $add(["", "Advice from friends:", ""], (($826) => {
          const $r = [];
          let t;
          for (const $827 of $826) {
            t = $827;
            $r.push(("  - " + fill(t, self.world)));
          }
          return $r;
        })(tips)));
      }
      known = (($828) => {
        const $r = [];
        let r;
        for (const $829 of $828) {
          r = $829;
          if (!$in(r, MANNERS)) continue;
          $r.push(r);
        }
        return $r;
      })(self.st.get("played", []));
      if ($T(known)) {
        lines = $iadd(lines, $add(["", "How they play:", ""], (($830) => {
          const $r = [];
          let r;
          for (const $831 of $830) {
            r = $831;
            $r.push($fmt("  - %s %s.", [$get(FIXED_NAMES, r), $get($get(MANNERS, r), 1)]));
          }
          return $r;
        })(known)));
      }
      told = (($832) => {
        const $r = [];
        let c;
        for (const $833 of $832) {
          c = $833;
          if (!($T($get(SCENES, c).get("note")))) continue;
          $r.push($get($get(SCENES, c), "note"));
        }
        return $r;
      })(self.st.get("chose", $d([])));
      if ($T(told)) {
        lines = $iadd(lines, $add(["", "What you know about them:", ""], (($834) => {
          const $r = [];
          let n;
          for (const $835 of $834) {
            n = $835;
            $r.push(("  - " + n));
          }
          return $r;
        })(told)));
      }
      res = $get(self.st, "results");
      if ($T(res)) {
        lines = $iadd(lines, ["", "Tournaments:", ""]);
        for (const $836 of TOUR_ORDER) {
          tid = $836;
          if ($in(tid, res)) {
            pl = $get($get(res, tid), "place");
            $n.append(lines, $fmt("  - %s: %s", [cap($get($get(TOURS, tid), "name")), (!$T(pl) ? "missed" : $fmt("came %d of %d", [pl, $b.len($get($get(res, tid), "players"))]))]));
          }
        }
      }
      news = self.st.get("news", []);
      if ($T(news)) {
        lines = $iadd(lines, $add(["", "This month:", ""], (($837) => {
          const $r = [];
          let n;
          for (const $838 of $837) {
            n = $838;
            $r.push(("  - " + n));
          }
          return $r;
        })(news)));
      }
      self.overlay = "journal";
      self.overlay_text = fill($n.join("\n", lines), self.world);
      self.render();
      return null;
    },
    text_pages: function (text) {
      const self = this;
      let out, page;
      if ((self.overlay === "ending")) {
        out = [];
        for (const $839 of $get(self.ending_pages(), 0)) {
          page = $839;
          out = $iadd(out, $super(Game, "text_pages").call(self, self.fit_lines(page)));
        }
        return out;
      }
      return $super(Game, "text_pages").call(self, self.fit_lines(text));
    },
    fit_lines: function (text) {
      const self = this;
      let W, em, width, out, line, body, lead, hang, cur, word;
      W = $get(self.screen.size(), 0);
      em = $max2(1, self.screen.measure(F(...MONO), "M"));
      width = Math.max(28, Math.min(66, Math.trunc(((W - 80) / em))));
      out = [];
      for (const $840 of $n.split(text, "\n")) {
        line = $840;
        if (($b.len(line) <= width)) {
          $n.append(out, line);
          continue;
        }
        body = $n.lstrip(line, " ");
        lead = $slice(line, null, ($b.len(line) - $b.len(body)));
        hang = $add(lead, ($in($slice(body, null, 2), ["- ", "> "]) ? "  " : ""));
        cur = lead;
        for (const $841 of $n.split(body)) {
          word = $841;
          if (($T($n.strip(cur)) && ((($b.len(cur) + 1) + $b.len(word)) > width))) {
            $n.append(out, cur);
            cur = $add(hang, word);
          } else {
            cur = $add($add(cur, ($T($n.strip(cur)) ? " " : "")), word);
          }
        }
        $n.append(out, cur);
      }
      return $n.join("\n", out);
    },
    the_end: function () {
      const self = this;
      let st;
      st = self.st;
      if ($T(st.get("ended"))) {
        return null;
      }
      self.cg = null;
      $set(st, "pending", []);
      self.end_talk();
      $set(st, "ended", ($T(st.get("champion")) ? "won" : "done"));
      self.show_ending();
      return null;
    },
    ending_pages: function () {
      const self = this;
      let st, p, res, nat, champion, ghosty, pages, lines, r, rec, s, got, last;
      { const $842 = self.st, $843 = self.p;
        st = $842;
        p = $843;
      }
      res = $get(st, "results");
      nat = res.get("nation");
      champion = $T(st.get("champion"));
      ghosty = (($get(st, "ghost_games") > 0) && $ge($get(st, "ghost_wins"), $max2(1, $get(st, "own_wins"))));
      pages = [];
      if (($T(champion) && !$T(ghosty))) {
        $n.append(pages, "THE GOLDEN KNIGHT\n\n{me} of Sosnovka, eleven years old, is youth champion of Lesovia.\n\nThey give you a gold knight on a marble stand, and a sash, and a photographer from Šahovnik makes you stand on a chair. Tata cries. Kazimir Orlov shakes your hand, and holds on to it a moment too long, and then, for the first time anyone can remember, he smiles.");
      } else if ($T(champion)) {
        $n.append(pages, "THE GOLDEN KNIGHT\n\n{me} of Sosnovka is youth champion of Lesovia.\n\nThey give you a gold knight on a marble stand, and a photographer makes you stand on a chair. Everybody claps. You smile for the camera, and look at the knight, and think about how many of those games you really played.");
      } else if (($T(nat) && $T($get(nat, "place")))) {
        $n.append(pages, $fmt("THE HALL OF COLUMNS\n\n{me} of Sosnovka came %s of %d at the National Youth Championship of Lesovia, in Svetograd, at the age of eleven, three weeks after learning how the knight moves.\n\nŠahovnik prints your photograph, small, at the bottom of page four: 'ONE TO WATCH.'", [self.ordinal($get(nat, "place")), $b.len($get(nat, "players"))]));
      } else {
        got = (($844) => {
          const $r = [];
          let t;
          for (const $845 of $844) {
            t = $845;
            if (!($T(res.get(t, $d([])).get("place")))) continue;
            $r.push(t);
          }
          return $r;
        })(TOUR_ORDER);
        if ($T(got)) {
          last = $get(got, -1);
          $n.append(pages, $fmt("THE END OF THE SEASON\n\n{me}'s season ended at %s, where you came %s.\n\nThe National is won by Kazimir Orlov, of course; Šahovnik prints his photograph, not smiling. But at the Sosnovka chess club Pan Hrubý pins your name on the noticeboard, and writes NEXT YEAR under it, and underlines it twice.", [$get($get(TOURS, last), "name"), self.ordinal($get($get(res, last), "place"))]));
        } else {
          $n.append(pages, "THE END OF THE SEASON\n\nThe National is won by Kazimir Orlov, of course.\n\nYou didn't play in it. But the old board is on your desk now, and you play on it every evening, and every evening it's a little harder for the gentleman in the blue coat to win.");
        }
      }
      if (($T(champion) && !$T(ghosty))) {
        $n.append(pages, (($get(p, "sex") === "F") ? "DOBROMIR\n\nThat night, at home, he sits at the end of your bed for the last time. He's fainter; you can see the wallpaper through him.\n\n'I thought I wanted to play my match,' he says. 'Two hundred years, I thought that. But I wanted to see this. A child, playing the small board, bravely, and for joy, and winning with her own hands." : "DOBROMIR\n\nThat night, at home, he sits at the end of your bed for the last time. He's fainter; you can see the wallpaper through him.\n\n'I thought I wanted to play my match,' he says. 'Two hundred years, I thought that. But I wanted to see this. A child, playing the small board, bravely, and for joy, and winning with his own hands."));
        { const $846 = pages, $847 = -1; $set($846, $847, $iadd($get($846, $847), " Ljuba would have liked you.'\n\n'Hvala, moj drug.'\n\nIn the morning the board is on your desk, closed, and the attic is warm, and he's gone. But sometimes, when you're stuck in an ending, you feel a cold breath in your ear, and you know exactly what to do.")); }
      } else if ($T(champion)) {
        $n.append(pages, "DOBROMIR\n\n'We won,' says Dobromir, turning the gold knight over and over in hands that can't hold it. 'I won. You let me. Thank you.'\n\nHe doesn't fade. He sits at the end of your bed and sets up positions on a board of moonlight, all night, every night.\n\n'Next year,' he says, 'you play. Your own games, moj drug. I want to watch.'");
      } else if ($T($get(st, "found"))) {
        $n.append(pages, "DOBROMIR\n\n'Do you know,' says Dobromir, on the train home, 'I have not enjoyed anything so much since 1798. Not winning. This. The trains, the halls, the old men in the park, your Babička's soup that I can only smell.'\n\n'Next year,' he says. 'And the year after. I'm in no hurry. I'm dead.'");
      }
      lines = ["FRIENDS AND RIVALS", ""];
      for (const $848 of KIDS) {
        r = $848;
        if (!$in(r, $get(st, "met"))) {
          continue;
        }
        s = self.standing(r);
        $n.append(lines, fill($get($d(["milena", $d(["friend", "Milena calls round every Saturday for a game, and loses most of them loudly.", "enemy", "Milena still won't look at you. She's practising, though. Four hours a day."]).get(s, "Milena waves at you in the corridor, sometimes."), "boba", $d(["friend", "Boba walks you home from the club, and nobody in Sosnovka bothers you ever again.", "enemy", "Boba still trips you up in the corridor. But he plays better chess than he used to."]).get(s, "Boba nods at you in the street. In Boba, that's a lot."), "yara", $d(["friend", "Yara writes down every game you play, in a notebook with a knight on the cover. She says she's writing a book.", "enemy", "Yara reads in the library, alone."]).get(s, "Yara lends you a book, and you give it back, and that's that."), "kazimir", $d(["friend", "Kazimir writes to you every week, in small straight handwriting, with a position at the end of each letter. He signs them 'your friend'.", "enemy", "Kazimir Orlov practises five hours a day now, with your photograph pinned above his board."]).get(s, "Kazimir sends you a postcard at New Year: a position, and 'Next time.'"), "nadia", $d(["friend", "Nadia sends a parcel from Kamenec: a medovik, slightly squashed."]).get(s, "Nadia wins the Kamenec club championship again."), "teo", $d(["friend", "Teo teaches you three card tricks and one chess trap. The trap works.", "enemy", "Teo tells everyone in Kamenec you cheat. Nobody believes him. Mostly."]).get(s, "Teo the Fox sets traps for new victims.")]), r), self.world));
        lines = $iadd(lines, (($849) => {
          const $r = [];
          let sid, which, text;
          for (const $850 of $849) {
            const $851 = $u($850);
            sid = $851[0];
            which = $851[1];
            text = $851[2];
            if (!(($eq($get($get(SCENES, sid), "who"), r) && $T(self.chose(sid, ...which))))) continue;
            $r.push(text);
          }
          return $r;
        })(AFTERWARDS));
        $n.append(lines, "");
      }
      if (($b.len(lines) > 2)) {
        $n.append(pages, $n.join("\n", lines));
      }
      rec = $get(st, "record");
      $n.append(pages, $fmt("YOUR SEASON\n\nRating: %d\nGames: %d (won %d, drawn %d, lost %d)\nTournament games: won %d, drawn %d, lost %d\nGames Dobromir played for you: %d\nLessons: %d of %d\nPuzzles solved: %d of %d\nDobromir beaten at odds: %d of %d\nTrophies: %s\nYour parents' trust: %d\n\nThank you for playing Ghost Gambit.", [$get(p, "rating"), $get(p, "games"), $get(rec, 0), $get(rec, 1), $get(rec, 2), ...$get(st, "tour_record"), $get(st, "ghost_games"), $get(st, "lessons"), $b.len(LESSONS), $b.len($get(st, "puzzles")), $b.len(PUZZLES), $get(st, "odds"), $b.len(ODDS), $or($n.join(", ", (($852) => {
        const $r = [];
        let t;
        for (const $853 of $852) {
          t = $853;
          $r.push($get(ITEM_TEXT, t));
        }
        return $r;
      })($get(st, "trophies"))), () => "none yet"), $get(st, "trust")]));
      return [(($854) => {
        const $r = [];
        let pg;
        for (const $855 of $854) {
          pg = $855;
          $r.push(fill(pg, self.world));
        }
        return $r;
      })(pages), champion];
    },
    ordinal: $static((n) => {
      return $d([1, "first", 2, "second", 3, "third", 4, "fourth", 5, "fifth", 6, "sixth", 7, "seventh", 8, "eighth", 9, "ninth", 10, "tenth"]).get(n, $fmt1("%dth", n));
    }),
    show_ending: function () {
      const self = this;
      let pages, won;
      {
        const $856 = self.ending_pages();
        const $857 = $u($856);
        pages = $857[0];
        won = $857[1];
      }
      self.ending_won = won;
      self.overlay = "ending";
      self.overlay_text = $n.join("\n\n", pages);
      self.text_page = 0;
      self.paged_for = "ending";
      self.sound.tune = ($T(won) ? "happy" : "spirit");
      self.render();
      return null;
    },
    next_page: function () {
      const self = this;
      if ((self.overlay === "ending")) {
        self.overlay = ($T($getattr(self, "ending_won", false)) ? "won" : "doom");
        self.overlay_text = $fmt1("GHOST GAMBIT\n\n%s\n\n(Space for the menu; N to start again.)", ($T(self.ending_won) ? "Champion of Lesovia." : "The season is over."));
        self.render();
        return true;
      }
      return false;
    },
    ending_colour: function () {
      const self = this;
      return ((self.overlay === "won") ? ACCENT : GHOST_C);
    },
    map_area: function () {
      const self = this;
      return self.get_area(["city"]);
    },
    map_you: function (a) {
      const self = this;
      if ((self.area === a)) {
        return self.pos;
      }
      return $or(self.city_pos, () => a.start);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return ($in([x, y], a.links) ? "#f0d040" : $get(self.avg, t));
    },
    map_title: function (a) {
      const self = this;
      return $fmt1("%s   (yellow: doors; any key closes)", a.name);
    },
    toggle_map: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk) || (self.overlay === "chess"))) {
        return null;
      }
      $super(Game, "toggle_map").call(self);
      return null;
    },
    show_help: function () {
      const self = this;
      if ((self.overlay === "chess")) {
        return null;
      }
      $super(Game, "show_help").call(self);
      return null;
    },
    light_radius: function () {
      const self = this;
      if (((self.area.kind !== "city") || !($T(self.night())))) {
        return null;
      }
      return 6;
    },
    compute_visible: function () {
      const self = this;
      let px, py, cols, rows;
      if (((self.area.kind !== "city") || $T(self.night()))) {
        return $super(Game, "compute_visible").call(self);
      }
      { const $858 = self.pos, $859 = $slice(self.view, null, 2);
        const $860 = $u($858);
        px = $860[0];
        py = $860[1];
        const $861 = $u($859);
        cols = $861[0];
        rows = $861[1];
      }
      return (() => {
        const $r = new $S();
        let y, x;
        for (let $863 = (py - Math.floor(rows / 2)), $863e = ((py + Math.floor(rows / 2)) + 1); $863 < $863e; $863 += 1) {
          y = $863;
          for (let $864 = (px - Math.floor(cols / 2)), $864e = ((px + Math.floor(cols / 2)) + 1); $864 < $864e; $864 += 1) {
            x = $864;
            if (!($T(self.area.inside(x, y)))) continue;
            $r.add([x, y]);
          }
        }
        return $r;
      })();
    },
    where_text: function () {
      const self = this;
      let a, x, y, px0, px1, py0, py1;
      a = self.area;
      if ((a.kind !== "city")) {
        return a.name;
      }
      {
        const $865 = self.pos;
        const $866 = $u($865);
        x = $866[0];
        y = $866[1];
      }
      if (((y <= NORTH_WALK) && ($le($get(CHURCHYARD, 0), x) && $le(x, $get(CHURCHYARD, 1))))) {
        return "the churchyard";
      }
      if ((y <= SOUTH_WALK)) {
        return "Sokol Street";
      }
      {
        const $867 = PAVILION;
        const $868 = $u($867);
        px0 = $868[0];
        px1 = $868[1];
        py0 = $868[2];
        py1 = $868[3];
      }
      if ((($le(px0, x) && $le(x, px1)) && ($le(py0, y) && $le(y, py1)))) {
        return "the chess pavilion";
      }
      if (($le($get(RIVER, 0), y) && $le(y, $get(RIVER, 1)))) {
        return "the bridge";
      }
      if ($gt(y, $get(RIVER, 1))) {
        return "the far bank";
      }
      if ($ge(x, $get(RAILS, 0))) {
        return "the railway";
      }
      return "the park";
    },
    render_chrome: function () {
      const self = this;
      let p, st, clock, nxt, lines, kids, tour, cond, r, s, mark;
      { const $869 = self.p, $870 = self.st;
        p = $869;
        st = $870;
      }
      self.shell.set_status(cap(self.where_text()));
      clock = self.date_text();
      nxt = self.next_event();
      if ($T(nxt)) {
        clock = $iadd(clock, ("   " + nxt));
      }
      self.shell.set_clock(clock);
      lines = [$get(p, "name"), $fmt1("Rating %d", $get(p, "rating")), $fmt1("%d groš", $get(p, "grosh")), ""];
      $n.append(lines, $fmt1("Trust  %s", self.bar($get(st, "trust"))));
      if ($T($get(st, "found"))) {
        $n.append(lines, $fmt1("Ghost  %s", self.bar($get(st, "bond"))));
      }
      kids = (($871) => {
        const $r = [];
        let r;
        for (const $872 of $871) {
          r = $872;
          if (!($in(r, $get(st, "met")))) continue;
          $r.push(r);
        }
        return $r;
      })(KIDS);
      if ($T(kids)) {
        $n.append(lines, "");
        for (const $873 of kids) {
          r = $873;
          s = self.standing(r);
          mark = $d(["friend", "♥", "enemy", "✗", "rival", "♞"]).get(s, "·");
          $n.append(lines, $fmt("%s %s", [mark, $get(FIXED_NAMES, r)]));
        }
      }
      tour = st.get("tour");
      if ($T(tour)) {
        lines = $iadd(lines, ["", $fmt("Round %d/%d", [Math.min(($get(tour, "round") + 1), $b.len($get($get(TOURS, $get(tour, "id")), "rounds"))), $b.len($get($get(TOURS, $get(tour, "id")), "rounds"))]), $fmt1("Score %g", $get($get($get(tour, "players"), 0), "score"))]);
      }
      self.show_panel(lines);
      cond = [];
      if (($T(self.cg) && (self.overlay === "chess"))) {
        $n.append(cond, "AT THE BOARD");
      }
      if (((self.clock() >= CURFEW) && !$in(self.area.site, ["home", "attic"]) && !$in(self.area.site, AWAY))) {
        $n.append(cond, "PAST NINE: GO HOME");
      }
      if ($T(st.get("tour"))) {
        $n.append(cond, $n.upper($get($get(TOURS, $get($get(st, "tour"), "id")), "name")));
      }
      self.shell.set_condition($n.join("\n", cond));
      if ($T(st.get("ended"))) {
        self.sound.tune = (($get(st, "ended") === "won") ? "happy" : "spirit");
      } else if (((self.overlay === "chess") && $T(self.cg))) {
        self.sound.tune = (($get(self.cg, "kind") === "tour") ? "tournament" : "chess");
      } else if ($T(st.get("tour"))) {
        self.sound.tune = "tournament";
      } else if ($T(self.night())) {
        self.sound.tune = "night";
      } else if ($in(self.area.site, ["home", "attic"])) {
        self.sound.tune = (((self.area.site === "attic") && $T($get(st, "found"))) ? "spirit" : "home");
      } else if ((self.area.site === "museum")) {
        self.sound.tune = "spirit";
      } else {
        self.sound.tune = "town";
      }
      return null;
    },
    bar: $static((v) => {
      let n;
      n = Math.max(0, Math.min(5, Math.floor((v + 10) / 20)));
      return $add($mul("●", n), $mul("○", (5 - n)));
    }),
    next_event: function () {
      const self = this;
      let st, tour, day, tid, nt, t, left;
      st = self.st;
      tour = st.get("tour");
      if (($T(tour) && ($get(tour, "state") === "between"))) {
        nt = self.next_round_time();
        if ((nt != null)) {
          return $fmt("Round %d at %s", [($get(tour, "round") + 1), self.hm(self.round_minute($get(tour, "round")))]);
        }
      }
      if (($get(st, "season") !== "on")) {
        return "";
      }
      day = self.day_no();
      for (const $874 of TOUR_ORDER) {
        tid = $874;
        t = $get(TOURS, tid);
        if ($in(tid, $get(st, "results"))) {
          continue;
        }
        if (((tid !== "town") && !($T($get(st, "qualified").get(tid))))) {
          continue;
        }
        left = $sub(turn_at($get(t, "day"), ((tid === "town") ? $get($get(t, "rounds"), 0) : $get($get(t, "train"), 0))), self.turn);
        if ((left > 0)) {
          return $fmt("%s in %dd %dh", [$get($d(["town", "Junior Open", "region", "Kamenec train", "nation", "Svetograd train"]), tid), Math.floor(left / DAY), Math.floor($mod(left, DAY) / 60)]);
        }
      }
      return "";
    },
  });
  $M.Game = Game;
}
