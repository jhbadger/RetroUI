// Written by tools/port_tilerpg.py from the Python TileRPG's engine (tilerpg/): change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $caught, $class, $d, $eq, $err, $f, $fmt, $fmt1, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $or, $set, $slice, $static, $sub, $u } from "../grognard/py.js";
export const modules = {
core($req, $M) {
  let ANDROID, HOME_DIR, load_saved, pack_bits, unpack_bits, G, DIRS, MAX_ZOOM, blank, cap, wrap, compass, where, inside_poly;
  ANDROID = $req("shell").ANDROID;
  HOME_DIR = $req("shell").HOME_DIR;
  load_saved = $req("shell").load_saved;
  pack_bits = $req("shell").pack_bits;
  unpack_bits = $req("shell").unpack_bits;
  $M.ANDROID = ANDROID;
  $M.HOME_DIR = HOME_DIR;
  $M.load_saved = load_saved;
  $M.pack_bits = pack_bits;
  $M.unpack_bits = unpack_bits;
  G = $req("shell").G;
  $M.G = G;
  DIRS = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  $M.DIRS = DIRS;
  MAX_ZOOM = 6;
  $M.MAX_ZOOM = MAX_ZOOM;
  blank = (w, h, tile) => {
    return (() => {
      const $r = [];
      let _;
      for (let $2 = 0, $2e = h; $2 < $2e; $2 += 1) {
        _ = $2;
        $r.push($mul([tile], w));
      }
      return $r;
    })();
  };
  $M.blank = blank;
  cap = (s) => {
    return $add($n.upper($slice(s, null, 1)), $slice(s, 1));
  };
  $M.cap = cap;
  wrap = $f((text, width) => {
    let out, line, word;
    { const $3 = [], $4 = "";
      out = $3;
      line = $4;
    }
    for (const $5 of $n.split(text)) {
      word = $5;
      if (($T(line) && ((($b.len(line) + 1) + $b.len(word)) > width))) {
        $n.append(out, line);
        line = ($n.startswith(text, "  ") ? ("  " + word) : word);
      } else {
        line = ($T(line) ? $add((line + " "), word) : word);
      }
    }
    if ($T(line)) {
      $n.append(out, line);
    }
    return out;
  }, ["text", "width"]);
  $M.wrap = wrap;
  compass = (dx, dy) => {
    let ns, ew;
    ns = ((dy < 0) ? "north" : ((dy > 0) ? "south" : ""));
    ew = ((dx < 0) ? "west" : ((dx > 0) ? "east" : ""));
    if (($b.abs(dy) > (2 * $b.abs(dx)))) {
      ew = "";
    } else if (($b.abs(dx) > (2 * $b.abs(dy)))) {
      ns = "";
    }
    return $or($n.join("-", (($6) => {
      const $r = [];
      let s;
      for (const $7 of $6) {
        s = $7;
        if (!$T(s)) continue;
        $r.push(s);
      }
      return $r;
    })([ns, ew])), () => "here");
  };
  $M.compass = compass;
  where = (frm, to) => {
    return ("to the " + compass($sub($get(to, 0), $get(frm, 0)), $sub($get(to, 1), $get(frm, 1))));
  };
  $M.where = where;
  inside_poly = (x, y, pts) => {
    let n, inside, i, x0, y0, x1, y1;
    { const $8 = $b.len(pts), $9 = false;
      n = $8;
      inside = $9;
    }
    for (let $10 = 0, $10e = n; $10 < $10e; $10 += 1) {
      i = $10;
      {
        const $11 = $get(pts, i);
        const $12 = $u($11);
        x0 = $12[0];
        y0 = $12[1];
      }
      {
        const $13 = $get(pts, $modn((i + 1), n));
        const $14 = $u($13);
        x1 = $14[0];
        y1 = $14[1];
      }
      if ((!$eq($gt(y0, y), $gt(y1, y)) && (x < (x0 + ($mul($sub(y, y0), $sub(x1, x0)) / $sub(y1, y0)))))) {
        inside = !$T(inside);
      }
    }
    return inside;
  };
  $M.inside_poly = inside_poly;
},
art($req, $M) {
  let math, art_pixels, shade, mix, grid_of, speckle, rect, disc, stone_blocks, planks, roof, speckle_within, bookshelf;
  math = $req("math");
  $M.math = math;
  art_pixels = (palette, rows) => {
    if ((($b.len(rows) !== 16) || (($1) => {
      let r;
      for (const $2 of $1) {
        r = $2;
        if (($b.len(r) !== 16)) return true;
      }
      return false;
    })(rows))) {
      throw $err("ValueError", "tile art must be 16 x 16");
    }
    return (($3) => {
      const $r = [];
      let r;
      for (const $4 of $3) {
        r = $4;
        $r.push((($5) => {
          const $r = [];
          let ch;
          for (const $6 of $5) {
            ch = $6;
            $r.push(((ch === ".") ? null : $get(palette, ch)));
          }
          return $r;
        })(r));
      }
      return $r;
    })(rows);
  };
  $M.art_pixels = art_pixels;
  shade = (c, f) => {
    let r, g, b;
    {
      const $9 = (($7) => {
      const $r = [];
      let i;
      for (const $8 of $7) {
        i = $8;
        $r.push($b.int($slice(c, i, (i + 2)), 16));
      }
      return $r;
    })([1, 3, 5]);
      const $10 = $u($9);
      r = $10[0];
      g = $10[1];
      b = $10[2];
    }
    return $fmt1("#%02x%02x%02x", $b.tuple((($11) => {
      const $r = [];
      let v;
      for (const $12 of $11) {
        v = $12;
        $r.push(Math.max(0, Math.min(255, $b.int($mul(v, f)))));
      }
      return $r;
    })([r, g, b])));
  };
  $M.shade = shade;
  mix = (a, b, t) => {
    let ra, ga, ba, rb, gb, bb;
    {
      const $15 = (($13) => {
      const $r = [];
      let i;
      for (const $14 of $13) {
        i = $14;
        $r.push($b.int($slice(a, i, (i + 2)), 16));
      }
      return $r;
    })([1, 3, 5]);
      const $16 = $u($15);
      ra = $16[0];
      ga = $16[1];
      ba = $16[2];
    }
    {
      const $19 = (($17) => {
      const $r = [];
      let i;
      for (const $18 of $17) {
        i = $18;
        $r.push($b.int($slice(b, i, (i + 2)), 16));
      }
      return $r;
    })([1, 3, 5]);
      const $20 = $u($19);
      rb = $20[0];
      gb = $20[1];
      bb = $20[2];
    }
    return $fmt("#%02x%02x%02x", [$b.round($add(ra, $mul($sub(rb, ra), t))), $b.round($add(ga, $mul($sub(gb, ga), t))), $b.round($add(ba, $mul($sub(bb, ba), t)))]);
  };
  $M.mix = mix;
  grid_of = (c) => {
    return (() => {
      const $r = [];
      let _;
      for (let $22 = 0, $22e = 16; $22 < $22e; $22 += 1) {
        _ = $22;
        $r.push($mul([c], 16));
      }
      return $r;
    })();
  };
  $M.grid_of = grid_of;
  speckle = (g, rng, colors, p) => {
    let y, x;
    for (let $23 = 0, $23e = 16; $23 < $23e; $23 += 1) {
      y = $23;
      for (let $24 = 0, $24e = 16; $24 < $24e; $24 += 1) {
        x = $24;
        if ($lt(rng.random(), p)) {
          $set($get(g, y), x, rng.choice(colors));
        }
      }
    }
    return null;
  };
  $M.speckle = speckle;
  rect = $f((g, x0, y0, x1, y1, c) => {
    let y, x;
    for (let $25 = $max2(0, y0), $25e = Math.min(16, (y1 + 1)); $25 < $25e; $25 += 1) {
      y = $25;
      for (let $26 = $max2(0, x0), $26e = Math.min(16, (x1 + 1)); $26 < $26e; $26 += 1) {
        x = $26;
        $set($get(g, y), x, c);
      }
    }
    return null;
  }, ["g", "x0", "y0", "x1", "y1", "c"]);
  $M.rect = rect;
  disc = (g, cx, cy, r, c, rng = null, jitter = 0.0) => {
    let y, x, d;
    for (let $27 = 0, $27e = 16; $27 < $27e; $27 += 1) {
      y = $27;
      for (let $28 = 0, $28e = 16; $28 < $28e; $28 += 1) {
        x = $28;
        d = math.hypot((x - cx), (y - cy));
        if ((d <= $add(r, ($T(rng) ? rng.uniform(-jitter, jitter) : 0)))) {
          $set($get(g, y), x, c);
        }
      }
    }
    return null;
  };
  $M.disc = disc;
  stone_blocks = (rng, base, mortar, bw = 6, bh = 4) => {
    let g, row, off, x, c;
    g = grid_of(mortar);
    for (let $29 = 0, $29e = Math.floor(16 / bh); $29 < $29e; $29 += 1) {
      row = $29;
      off = ($modn(row, 2) * Math.floor(bw / 2));
      for (const $30 of $b.range(-bw, 16, bw)) {
        x = $30;
        c = shade(base, rng.uniform(0.88, 1.1));
        rect(g, (x + off), $mul(row, bh), (((x + off) + bw) - 2), ($add($mul(row, bh), bh) - 2), c);
      }
    }
    return g;
  };
  $M.stone_blocks = stone_blocks;
  planks = $f((rng, base, seam, vertical = false, width = 4) => {
    let g, y, i, x, a, b;
    g = grid_of(base);
    for (let $31 = 0, $31e = 16; $31 < $31e; $31 += 1) {
      y = $31;
      for (let $32 = 0, $32e = 16; $32 < $32e; $32 += 1) {
        x = $32;
        {
          const $33 = ($T(vertical) ? [x, y] : [y, x]);
          const $34 = $u($33);
          a = $34[0];
          b = $34[1];
        }
        if (($mod(a, width) === (width - 1))) {
          $set($get(g, y), x, seam);
        } else if ((rng.random() < 0.08)) {
          $set($get(g, y), x, shade(base, 0.9));
        }
      }
    }
    for (let $35 = 0, $35e = 4; $35 < $35e; $35 += 1) {
      i = $35;
      a = rng.randrange(16);
      b = $add($mul(i, width), rng.randrange((width - 1)));
      if ($T(vertical)) {
        $set($get(g, a), $min2(15, b), seam);
      } else {
        $set($get(g, $min2(15, b)), a, seam);
      }
    }
    return g;
  }, ["rng", "base", "seam", "vertical", "width"]);
  $M.planks = planks;
  roof = (rng, base) => {
    let g, dark, y, x;
    g = grid_of(base);
    dark = shade(base, 0.72);
    for (let $36 = 0, $36e = 16; $36 < $36e; $36 += 1) {
      y = $36;
      if (($modn(y, 4) === 3)) {
        for (let $37 = 0, $37e = 16; $37 < $37e; $37 += 1) {
          x = $37;
          $set($get(g, y), x, dark);
        }
      } else {
        for (let $38 = $modn((Math.floor(y / 4) * 2), 4), $38e = 16; $38 < $38e; $38 += 4) {
          x = $38;
          $set($get(g, y), x, shade(base, 0.85));
        }
      }
    }
    speckle(g, rng, [shade(base, 1.12)], 0.06);
    return g;
  };
  $M.roof = roof;
  speckle_within = (g, rng, inside, colours, p) => {
    let y, x;
    for (let $39 = 0, $39e = 16; $39 < $39e; $39 += 1) {
      y = $39;
      for (let $40 = 0, $40e = 16; $40 < $40e; $40 += 1) {
        x = $40;
        if (($eq($get($get(g, y), x), inside) && $lt(rng.random(), p))) {
          $set($get(g, y), x, rng.choice(colours));
        }
      }
    }
    return null;
  };
  $M.speckle_within = speckle_within;
  bookshelf = (rng, colours = ["#7a1e1e", "#1e3a6a", "#2e5a2e", "#6a5a1e", "#3a2a4a", "#8a6a3a", "#1a1a1a"]) => {
    let g, shelf, x, w, c, top;
    g = grid_of("#4a3020");
    for (const $41 of [1, 6, 11]) {
      shelf = $41;
      x = 1;
      while ((x < 15)) {
        w = rng.choice([1, 1, 2]);
        c = rng.choice(colours);
        top = $add(shelf, rng.choice([0, 0, 1]));
        rect(g, x, top, Math.min(14, ((x + w) - 1)), (shelf + 3), c);
        x = (x + w);
      }
      rect(g, 0, (shelf + 4), 15, (shelf + 4), "#2e1c10");
    }
    return g;
  };
  $M.bookshelf = bookshelf;
},
ui($req, $M) {
  let Gamepad, time, namedtuple, ANDROID, PAD_BUTTONS, PAD_STICK, PAD_HAT, PAD_DEADZONE, MONO, UI, PT, TEXT_SIZES, S, font_px, F, MOVE_KEYS, Key, Tap;
  Gamepad = $req("shell").Gamepad;
  $M.Gamepad = Gamepad;
  time = $req("time");
  $M.time = time;
  namedtuple = $req("collections").namedtuple;
  $M.namedtuple = namedtuple;
  ANDROID = $req("shell").ANDROID;
  $M.ANDROID = ANDROID;
  PAD_BUTTONS = $d([0, "a", 1, "b", 2, "x", 3, "y", 4, "lb", 5, "rb", 6, "view", 7, "start", 11, "left", 12, "right", 13, "up", 14, "down"]);
  $M.PAD_BUTTONS = PAD_BUTTONS;
  PAD_STICK = [0, 1];
  $M.PAD_STICK = PAD_STICK;
  PAD_HAT = [6, 7];
  $M.PAD_HAT = PAD_HAT;
  PAD_DEADZONE = 16000;
  $M.PAD_DEADZONE = PAD_DEADZONE;
  MONO = ["Menlo", 12];
  $M.MONO = MONO;
  UI = [1.0];
  $M.UI = UI;
  PT = [1.0];
  $M.PT = PT;
  TEXT_SIZES = [0.8, 0.9, 1.0, 1.15, 1.3, 1.5, 1.75];
  $M.TEXT_SIZES = TEXT_SIZES;
  S = (n) => {
    return Math.max(1, $b.round($mul(n, $get(UI, 0))));
  };
  $M.S = S;
  font_px = (size) => {
    return -(Math.max(6, $b.round($mul($mul(size, $get(UI, 0)), $get(PT, 0)))));
  };
  $M.font_px = font_px;
  F = (family, size, style = "") => {
    return [family, size, ($T(style) ? style : "")];
  };
  $M.F = F;
  MOVE_KEYS = $d(["Up", [0, -1], "w", [0, -1], "KP_Up", [0, -1], "KP_8", [0, -1], "Down", [0, 1], "s", [0, 1], "KP_Down", [0, 1], "KP_2", [0, 1], "Left", [-1, 0], "a", [-1, 0], "KP_Left", [-1, 0], "KP_4", [-1, 0], "Right", [1, 0], "d", [1, 0], "KP_Right", [1, 0], "KP_6", [1, 0]]);
  $M.MOVE_KEYS = MOVE_KEYS;
  Key = namedtuple("Key", "keysym state");
  $M.Key = Key;
  Tap = namedtuple("Tap", "x y");
  $M.Tap = Tap;
},
doll($req, $M) {
  let shade, DIRS, DW, OUTLINE, TORSOS, ellipse, flare, legs, mirror, Figure, composite, on_background;
  shade = $req("art").shade;
  $M.shade = shade;
  DIRS = $req("core").DIRS;
  $M.DIRS = DIRS;
  DW = 40;
  $M.DW = DW;
  OUTLINE = "#2a1e2e";
  $M.OUTLINE = OUTLINE;
  TORSOS = $d([["F", "Petite"], [5, 7, 6, 5, 5, 6], ["F", "Athletic"], [6, 8, 7, 6, 6, 7], ["F", "Curvy"], [6, 8, 8, 5, 7, 8], ["F", "Statuesque"], [6, 8, 7, 5, 6, 7], ["M", "Petite"], [6, 7, 7, 6, 6, 6], ["M", "Athletic"], [6, 8, 8, 7, 6, 6], ["M", "Curvy"], [6, 8, 8, 7, 7, 7], ["M", "Statuesque"], [7, 8, 8, 7, 7, 7]]);
  $M.TORSOS = TORSOS;
  ellipse = $f((cx, cy, rx, ry) => {
    return (() => {
      const $r = new $S();
      let y, x;
      for (let $2 = ($b.int($sub(cy, ry)) - 1), $2e = ($b.int($add(cy, ry)) + 2); $2 < $2e; $2 += 1) {
        y = $2;
        for (let $3 = ($b.int($sub(cx, rx)) - 1), $3e = ($b.int($add(cx, rx)) + 2); $3 < $3e; $3 += 1) {
          x = $3;
          if (!(((Math.pow((((x + 0.5) - cx) / rx), 2) + Math.pow((((y + 0.5) - cy) / ry), 2)) <= 1))) continue;
          $r.add([x, y]);
        }
      }
      return $r;
    })();
  }, ["cx", "cy", "rx", "ry"]);
  $M.ellipse = ellipse;
  flare = (y0, y1, w0, w1, cx = 20) => {
    let out, y, t, w, x;
    out = new $S();
    for (let $4 = y0, $4e = (y1 + 1); $4 < $4e; $4 += 1) {
      y = $4;
      t = ((y - y0) / $max2(1, $sub(y1, y0)));
      w = $b.round($add(w0, $mul($sub(w1, w0), t)));
      for (let $5 = (cx - w), $5e = (cx + w); $5 < $5e; $5 += 1) {
        x = $5;
        out.add([x, y]);
      }
    }
    return out;
  };
  $M.flare = flare;
  legs = (y0, y1, grow = 0) => {
    let out, y, w, x;
    out = new $S();
    for (let $6 = $max2(45, y0), $6e = ($min2(59, y1) + 1); $6 < $6e; $6 += 1) {
      y = $6;
      w = ((y < 52) ? 4 : 3);
      for (let $7 = ((19 - w) - grow), $7e = (19 + grow); $7 < $7e; $7 += 1) {
        x = $7;
        out.add([x, y]);
      }
      for (let $8 = (21 - grow), $8e = ((21 + w) + grow); $8 < $8e; $8 += 1) {
        x = $8;
        out.add([x, y]);
      }
    }
    return out;
  };
  $M.legs = legs;
  mirror = (qs) => {
    return $bits("|", new $S(qs), (($9) => {
      const $r = new $S();
      let x, y;
      for (const $10 of $9) {
        const $11 = $u($10);
        x = $11[0];
        y = $11[1];
        $r.add([((DW - 1) - x), y]);
      }
      return $r;
    })(qs));
  };
  $M.mirror = mirror;
  Figure = $class("Figure", null, {
    __init__: $f(function (prof = $get(TORSOS, ["F", "Statuesque"])) {
      const self = this;
      self.prof = prof;
      return null;
    }, ["prof"]),
    half: function (y) {
      const self = this;
      let n, s, c, w, u, h;
      {
        const $12 = self.prof;
        const $13 = $u($12);
        n = $13[0];
        s = $13[1];
        c = $13[2];
        w = $13[3];
        u = $13[4];
        h = $13[5];
      }
      return (((y < 23) || (y > 44)) ? 0 : ((y === 23) ? n : ((y <= 26) ? s : ((y <= 31) ? c : ((y <= 35) ? w : ((y <= 38) ? u : h))))));
    },
    torso: function (y0, y1, grow = 0, cx = 20) {
      const self = this;
      let out, y, w, x;
      out = new $S();
      for (let $14 = y0, $14e = (y1 + 1); $14 < $14e; $14 += 1) {
        y = $14;
        w = self.half(y);
        if ($T(w)) {
          for (let $15 = $sub($sub(cx, w), grow), $15e = $add($add(cx, w), grow); $15 < $15e; $15 += 1) {
            x = $15;
            out.add([x, y]);
          }
        }
      }
      return out;
    },
    arm: function (side, y0, y1, grow = 0) {
      const self = this;
      let s, out, y, x0, x;
      s = $get(self.prof, 1);
      out = new $S();
      for (let $16 = $max2(24, y0), $16e = ($min2(45, y1) + 1); $16 < $16e; $16 += 1) {
        y = $16;
        x0 = ((20 - s) - ((y < 31) ? 2 : 3));
        for (let $17 = (x0 - grow), $17e = ((x0 + 3) + grow); $17 < $17e; $17 += 1) {
          x = $17;
          out.add([((side < 0) ? x : ((DW - 1) - x)), y]);
        }
      }
      return out;
    },
    arms: function (y0, y1, grow = 0) {
      const self = this;
      return $bits("|", self.arm(-1, y0, y1, grow), self.arm(1, y0, y1, grow));
    },
  });
  $M.Figure = Figure;
  composite = $f((layers, height, plain = [], top = 0, skin = null) => {
    let grid, name, px, out, y, x, c, gy, edge;
    grid = (() => {
      const $r = [];
      let _;
      for (let $19 = 0, $19e = height; $19 < $19e; $19 += 1) {
        _ = $19;
        $r.push($mul([null], DW));
      }
      return $r;
    })();
    for (const $20 of layers) {
      const $21 = $u($20);
      name = $21[0];
      px = $21[1];
      for (const $22 of px.items()) {
        const $23 = $u($22);
        const $24 = $u($23[0]);
        x = $24[0];
        y = $24[1];
        c = $23[1];
        gy = $add(y, top);
        if (!((((0 <= x) && (x < DW)) && ((0 <= gy) && $lt(gy, height))))) {
          continue;
        }
        if ((c === "_skin")) {
          c = skin;
        }
        edge = (!$in(name, plain) && (($25) => {
          let dx, dy;
          for (const $26 of $25) {
            const $27 = $u($26);
            dx = $27[0];
            dy = $27[1];
            if (!$in([$add(x, dx), $add(y, dy)], px)) return true;
          }
          return false;
        })(DIRS));
        $set($get(grid, gy), x, ($T(edge) ? shade(c, 0.78) : c));
      }
    }
    out = (($28) => {
      const $r = [];
      let row;
      for (const $29 of $28) {
        row = $29;
        $r.push($slice(row));
      }
      return $r;
    })(grid);
    for (let $30 = 0, $30e = height; $30 < $30e; $30 += 1) {
      y = $30;
      for (let $31 = 0, $31e = DW; $31 < $31e; $31 += 1) {
        x = $31;
        if ((($get($get(grid, y), x) == null) && (($32) => {
          let dx, dy;
          for (const $33 of $32) {
            const $34 = $u($33);
            dx = $34[0];
            dy = $34[1];
            if (((($35) => (0 <= $35) && ($35 < DW))($add(x, dx)) && (($36) => (0 <= $36) && $lt($36, height))($add(y, dy)) && ($get($get(grid, $add(y, dy)), $add(x, dx)) != null))) return true;
          }
          return false;
        })(DIRS))) {
          $set($get(out, y), x, OUTLINE);
        }
      }
    }
    return out;
  }, ["layers", "height", "plain", "top", "skin"]);
  $M.composite = composite;
  on_background = (rows, bg) => {
    return (($37) => {
      const $r = [];
      let row;
      for (const $38 of $37) {
        row = $38;
        $r.push((($39) => {
          const $r = [];
          let c;
          for (const $40 of $39) {
            c = $40;
            $r.push(($T(c) ? c : bg));
          }
          return $r;
        })(row));
      }
      return $r;
    })(rows);
  };
  $M.on_background = on_background;
},
sound($req, $M) {
  let math, random, time, G, ANDROID, RATE, MUSIC_VOLUME, NOTE_STEPS, CHORD_SHAPES, note_number, freq_of, chord_note, synth_note, synth_drum, render_tune, Sound;
  math = $req("math");
  $M.math = math;
  random = $req("random");
  $M.random = random;
  time = $req("time");
  $M.time = time;
  G = $req("shell").G;
  $M.G = G;
  ANDROID = $req("shell").ANDROID;
  $M.ANDROID = ANDROID;
  RATE = 22050;
  $M.RATE = RATE;
  MUSIC_VOLUME = 0.6;
  $M.MUSIC_VOLUME = MUSIC_VOLUME;
  NOTE_STEPS = $d(["C", 0, "D", 2, "E", 4, "F", 5, "G", 7, "A", 9, "B", 11]);
  $M.NOTE_STEPS = NOTE_STEPS;
  CHORD_SHAPES = $d(["", [4, 7, 12], "m", [3, 7, 12], "7", [4, 7, 10], "m7", [3, 7, 10], "maj7", [4, 7, 11], "mM7", [3, 7, 11], "6", [4, 7, 9], "m6", [3, 7, 9], "dim", [3, 6, 9], "aug", [4, 8, 12]]);
  $M.CHORD_SHAPES = CHORD_SHAPES;
  note_number = (name) => {
    let n;
    n = ($get(NOTE_STEPS, $get(name, 0)) + (12 * ($b.int($get(name, -1)) + 1)));
    return ((n + $n.count($slice(name, 1, -1), "#")) - $n.count($slice(name, 1, -1), "b"));
  };
  $M.note_number = note_number;
  freq_of = (midi) => {
    return (440.0 * Math.pow(2, ((midi - 69) / 12)));
  };
  $M.freq_of = freq_of;
  chord_note = (chord, token) => {
    let root, shape, base;
    root = $add($get(chord, 0), ((($b.len(chord) > 1) && $in($get(chord, 1), "#b")) ? $get(chord, 1) : ""));
    shape = $get(CHORD_SHAPES, $slice(chord, $b.len(root)));
    base = note_number($add(root, $get(token, 1)));
    return $add(base, $get($d(["R", 0, "T", $get(shape, 0), "F", $get(shape, 1), "S", $get(shape, 2)]), $get(token, 0)));
  };
  $M.chord_note = chord_note;
  synth_note = (buf, start, n, freq, wave, duty, gain) => {
    let att, rel, step, k, ph, env, v;
    att = Math.trunc((0.004 * RATE));
    rel = Math.max(1, Math.min(Math.trunc((0.025 * RATE)), Math.floor(n / 3)));
    step = (freq / RATE);
    for (let $1 = 0, $1e = $min2(n, ($b.len(buf) - start)); $1 < $1e; $1 += 1) {
      k = $1;
      ph = $modn((k * step), 1.0);
      if ((wave === "square")) {
        v = ((ph < duty) ? 1.0 : -1.0);
      } else if ((wave === "saw")) {
        v = ((2 * ph) - 1);
      } else {
        v = ((ph < 0.5) ? ((4 * ph) - 1) : (3 - (4 * ph)));
      }
      env = $mul(gain, (1 - ((0.3 * k) / n)));
      if ((k < att)) {
        env = $mul(env, (k / att));
      } else if ((k > (n - rel))) {
        env = $mul(env, ((n - k) / rel));
      }
      { const $2 = buf, $3 = (start + k); $set($2, $3, $iadd($get($2, $3), $mul(v, env))); }
    }
    return null;
  };
  $M.synth_note = synth_note;
  synth_drum = (buf, start, kind, rng) => {
    let n, gain, a, y, x_prev, k, x, t;
    if ((kind === "k")) {
      n = Math.trunc((0.12 * RATE));
      for (let $4 = 0, $4e = $min2(n, ($b.len(buf) - start)); $4 < $4e; $4 += 1) {
        k = $4;
        t = (k / RATE);
        { const $5 = buf, $6 = (start + k); $set($5, $6, ($get($5, $6) + ((0.35 * Math.pow((1 - (k / n)), 2)) * math.sin(((2 * math.pi) * ((110 * t) - ((160 * t) * t))))))); }
      }
      return null;
    }
    {
      const $7 = ((kind === "s") ? [Math.trunc((0.11 * RATE)), 0.12, 0.75] : [Math.trunc((0.03 * RATE)), 0.06, 0.95]);
      const $8 = $u($7);
      n = $8[0];
      gain = $8[1];
      a = $8[2];
    }
    {
      const $9 = 0.0;
      y = $9;
      x_prev = $9;
    }
    for (let $10 = 0, $10e = $min2(n, ($b.len(buf) - start)); $10 < $10e; $10 += 1) {
      k = $10;
      x = rng.uniform(-1, 1);
      y = $mul(a, $sub($add(y, x), x_prev));
      x_prev = x;
      { const $11 = buf, $12 = (start + k); $set($11, $12, $iadd($get($11, $12), $mul($mul(y, gain), Math.pow((1 - (k / n)), 2)))); }
    }
    return null;
  };
  $M.synth_drum = synth_drum;
  render_tune = (tune) => {
    let step, chords, bar, nsteps, buf, play, melody, wave, duty, gain, pattern, rng, i, t;
    step = Math.trunc(((RATE * 60) / $get(tune, "tempo")));
    chords = $n.split($get(tune, "chords"));
    bar = $get(tune, "bar");
    nsteps = $mul($b.len(chords), bar);
    buf = $mul([0.0], $mul(nsteps, step));
    play = (tokens, wave, duty, gain, pitch) => {
      let i, j;
      i = 0;
      while ((i < $b.len(tokens))) {
        j = (i + 1);
        while (((j < $b.len(tokens)) && ($get(tokens, j) === "-"))) {
          j = (j + 1);
        }
        if (!$in($get(tokens, i), ".-")) {
          synth_note(buf, (i * step), ((j - i) * step), freq_of(pitch(i, $get(tokens, i))), wave, duty, gain);
        }
        i = j;
      }
      return null;
    };
    melody = $n.split($n.replace($get(tune, "melody"), "|", " "));
    if (($b.len(melody) !== nsteps)) {
      throw $err("ValueError", $fmt("melody has %d steps, not %d", [$b.len(melody), nsteps]));
    }
    {
      const $13 = $get(tune, "lead");
      const $14 = $u($13);
      wave = $14[0];
      duty = $14[1];
      gain = $14[2];
    }
    play(melody, wave, duty, gain, ((i, t) => note_number(t)));
    for (const $15 of $get(tune, "voices")) {
      const $16 = $u($15);
      wave = $16[0];
      duty = $16[1];
      gain = $16[2];
      pattern = $16[3];
      play($mul($n.split(pattern), $b.len(chords)), wave, duty, gain, ((i, t) => chord_note($get(chords, Math.floor(i / bar)), t)));
    }
    rng = random.Random(1);
    { let $17n = 0; for (const $17 of $mul($n.split($get(tune, "drums")), $b.len(chords))) {
      i = $17n++;
      t = $17;
      if ((t !== ".")) {
        synth_drum(buf, (i * step), t, rng);
      }
    } }
    return (($18) => {
      const $r = [];
      let v;
      for (const $19 of $18) {
        v = $19;
        $r.push($mul(v, MUSIC_VOLUME));
      }
      return $r;
    })(buf);
  };
  $M.render_tune = render_tune;
  Sound = $class("Sound", null, {
    tone: $static((buf, t0, freq, dur, wave_type = "sine", gain = 0.25, attack = 0.005) => {
      let start, n, need, k, t, ph, env, v;
      start = $b.int($mul(t0, RATE));
      n = $b.int($mul(dur, RATE));
      need = (start + n);
      if (($b.len(buf) < need)) {
        $n.extend(buf, $mul([0.0], (need - $b.len(buf))));
      }
      for (let $20 = 0, $20e = n; $20 < $20e; $20 += 1) {
        k = $20;
        t = (k / RATE);
        if ((t < attack)) {
          env = (0.0001 * Math.pow((gain / 0.0001), (t / attack)));
        } else {
          env = $mul(gain, Math.pow((0.0001 / gain), ((t - attack) / $sub(dur, attack))));
        }
        ph = $mod($mul(freq, t), 1.0);
        if ((wave_type === "sine")) {
          v = math.sin($mul((2 * math.pi), ph));
        } else if ((wave_type === "square")) {
          v = ((ph < 0.5) ? 1.0 : -1.0);
        } else {
          v = ((ph < 0.5) ? ($mul(4, ph) - 1) : (3 - $mul(4, ph)));
        }
        { const $21 = buf, $22 = (start + k); $set($21, $22, $iadd($get($21, $22), $mul(v, env))); }
      }
      return null;
    }),
    noise: $static((buf, t0, dur, freq = 800, gain = 0.3) => {
      let start, n, need, rc, a, y, x_prev, k, x, env;
      start = $b.int($mul(t0, RATE));
      n = $b.int($mul(dur, RATE));
      need = (start + n);
      if (($b.len(buf) < need)) {
        $n.extend(buf, $mul([0.0], (need - $b.len(buf))));
      }
      rc = (1 / $mul((2 * math.pi), freq));
      a = (rc / (rc + (1 / RATE)));
      {
        const $23 = 0.0;
        y = $23;
        x_prev = $23;
      }
      for (let $24 = 0, $24e = n; $24 < $24e; $24 += 1) {
        k = $24;
        x = random.uniform(-1, 1);
        y = (a * ((y + x) - x_prev));
        x_prev = x;
        env = $mul(gain, Math.pow((0.0001 / gain), (k / n)));
        { const $25 = buf, $26 = (start + k); $set($25, $26, $iadd($get($25, $26), $mul(y, env))); }
      }
      return null;
    }),
    synthesize: function () {
      const self = this;
      let tone, noise, b, i, f, run;
      { const $27 = $attr(self, "tone"), $28 = $attr(self, "noise");
        tone = $27;
        noise = $28;
      }
      b = [];
      noise(b, 0, 0.07, 1400, 0.3);
      tone(b, 0, 200, 0.07, "square", 0.08);
      self.write("hit", b);
      b = [];
      noise(b, 0, 0.06, 3500, 0.12);
      self.write("miss", b);
      b = [];
      tone(b, 0, 160, 0.12, "square", 0.14);
      tone(b, 0.05, 110, 0.14, "square", 0.12);
      self.write("hurt", b);
      b = [];
      { let $29n = 0; for (const $29 of [660, 495, 330, 220]) {
        i = $29n++;
        f = $29;
        tone(b, (i * 0.06), f, 0.1, "triangle", 0.2);
      } }
      self.write("kill", b);
      b = [];
      tone(b, 0, 1318.5, 0.08, "triangle", 0.18);
      tone(b, 0.06, 1760, 0.14, "triangle", 0.16);
      self.write("gold", b);
      b = [];
      { let $30n = 0; for (const $30 of [523.25, 659.25, 783.99, 1046.5]) {
        i = $30n++;
        f = $30;
        tone(b, (i * 0.09), f, 0.3, "triangle", 0.22);
      } }
      self.write("level", b);
      b = [];
      for (let $31 = 0, $31e = 3; $31 < $31e; $31 += 1) {
        i = $31;
        noise(b, (i * 0.09), 0.06, (900 - (i * 200)), 0.2);
      }
      self.write("stairs", b);
      b = [];
      noise(b, 0, 0.1, 500, 0.18);
      tone(b, 0, 90, 0.1, "sine", 0.1);
      self.write("door", b);
      b = [];
      run = [392.0, 523.25, 659.25, 783.99, 1046.5];
      { let $32n = 0; for (const $32 of run) {
        i = $32n++;
        f = $32;
        tone(b, (i * 0.1), f, 0.45, "triangle", 0.25);
      } }
      tone(b, 0.55, 1046.5, 0.8, "triangle", 0.2);
      tone(b, 0.55, 1318.5, 0.8, "triangle", 0.15);
      self.write("quest", b);
      b = [];
      { let $33n = 0; for (const $33 of [392.0, 349.2, 311.1, 261.6]) {
        i = $33n++;
        f = $33;
        tone(b, (i * 0.22), f, 0.4, "square", 0.1);
      } }
      self.write("death", b);
      b = [];
      for (let $34 = 0, $34e = 8; $34 < $34e; $34 += 1) {
        i = $34;
        tone(b, (i * 0.03), (400 + (i * 90)), 0.06, "sine", 0.15);
      }
      self.write("potion", b);
      b = [];
      tone(b, 0, 110, 0.07, "square", 0.07);
      self.write("bump", b);
      b = [];
      tone(b, 0, 300, 0.12, "sine", 0.12);
      tone(b, 0.04, 200, 0.2, "sine", 0.1);
      noise(b, 0, 0.25, 300, 0.2);
      self.write("fire", b);
      b = [];
      noise(b, 0, 0.09, 2500, 0.18);
      tone(b, 0, 600, 0.06, "square", 0.05);
      self.write("throw", b);
      b = [];
      for (let $35 = 0, $35e = 6; $35 < $35e; $35 += 1) {
        i = $35;
        tone(b, (i * 0.035), (1200 + (i * 260)), 0.12, "sine", 0.12);
      }
      self.write("spell", b);
      b = [];
      noise(b, 0, 0.18, 1800, 0.45);
      tone(b, 0, 70, 0.2, "sine", 0.3);
      self.write("shot", b);
      b = [];
      { let $36n = 0; for (const $36 of [587.3, 554.4, 415.3, 311.1]) {
        i = $36n++;
        f = $36;
        tone(b, (i * 0.05), f, 0.5, "square", 0.06);
        tone(b, (i * 0.05), $mul(f, 1.06), 0.5, "square", 0.05);
      } }
      self.write("horror", b);
      b = [];
      for (let $37 = 0, $37e = 4; $37 < $37e; $37 += 1) {
        i = $37;
        tone(b, (i * 0.5), 55, 0.12, "sine", 0.35);
        tone(b, ((i * 0.5) + 0.16), 50, 0.12, "sine", 0.25);
      }
      self.write("heart", b);
      b = [];
      for (let $38 = 0, $38e = 3; $38 < $38e; $38 += 1) {
        i = $38;
        tone(b, (i * 0.3), 110, 0.6, "triangle", 0.18);
        tone(b, (i * 0.3), 164.8, 0.6, "triangle", 0.12);
      }
      self.write("chant", b);
      self.synthesize_music();
      return null;
    },
  });
  $M.Sound = Sound;
},
game($req, $M) {
  let datetime, random, time, deque, G, ANDROID, DIRS, load_saved, MAX_ZOOM, wrap, F, Gamepad, MONO, MOVE_KEYS, PAD_BUTTONS, PAD_DEADZONE, PAD_HAT, PAD_STICK, S, TEXT_SIZES, UI, keys, Game;
  datetime = $req("datetime");
  $M.datetime = datetime;
  random = $req("random");
  $M.random = random;
  time = $req("time");
  $M.time = time;
  deque = $req("collections").deque;
  $M.deque = deque;
  G = $req("shell").G;
  $M.G = G;
  ANDROID = $req("shell").ANDROID;
  DIRS = $req("core").DIRS;
  load_saved = $req("shell").load_saved;
  MAX_ZOOM = $req("core").MAX_ZOOM;
  wrap = $req("core").wrap;
  $M.ANDROID = ANDROID;
  $M.DIRS = DIRS;
  $M.load_saved = load_saved;
  $M.MAX_ZOOM = MAX_ZOOM;
  $M.wrap = wrap;
  F = $req("ui").F;
  Gamepad = $req("shell").Gamepad;
  MONO = $req("ui").MONO;
  MOVE_KEYS = $req("ui").MOVE_KEYS;
  PAD_BUTTONS = $req("ui").PAD_BUTTONS;
  PAD_DEADZONE = $req("ui").PAD_DEADZONE;
  PAD_HAT = $req("ui").PAD_HAT;
  PAD_STICK = $req("ui").PAD_STICK;
  S = $req("ui").S;
  TEXT_SIZES = $req("ui").TEXT_SIZES;
  UI = $req("ui").UI;
  $M.F = F;
  $M.Gamepad = Gamepad;
  $M.MONO = MONO;
  $M.MOVE_KEYS = MOVE_KEYS;
  $M.PAD_BUTTONS = PAD_BUTTONS;
  $M.PAD_DEADZONE = PAD_DEADZONE;
  $M.PAD_HAT = PAD_HAT;
  $M.PAD_STICK = PAD_STICK;
  $M.S = S;
  $M.TEXT_SIZES = TEXT_SIZES;
  $M.UI = UI;
  keys = (table) => {
    let out, names, fn, k;
    out = $d([]);
    for (const $1 of table.items()) {
      const $2 = $u($1);
      names = $2[0];
      fn = $2[1];
      for (const $3 of $n.split(names)) {
        k = $3;
        $set(out, k, fn);
      }
    }
    return out;
  };
  $M.keys = keys;
  Game = $class("Game", null, {
    __init__: $f(function (shell) {
      const self = this;
      let saved, zoom, text;
      self.shell = shell;
      self.sound = G.Sound();
      saved = load_saved();
      self.sound.muted = $T(saved.get("muted"));
      self.sound.music_off = $T(saved.get("music_off"));
      zoom = saved.get("zoom");
      self.zoom_d = ($in(zoom, $b.range(-2, 3)) ? zoom : 0);
      text = saved.get("text");
      self.text_k = ($in(text, TEXT_SIZES) ? text : 1.0);
      self.scale = ((shell.screen_height() >= 1000) ? 3 : 2);
      self.tall = null;
      self.fit_job = null;
      self.screen = shell.build(self, self.buttons(), (self.scale >= 3));
      self.load_images();
      self.shown = [];
      self.frame = 0;
      self.view = [0, 0];
      self.fx_token = 0;
      self.overlay = null;
      self.overlay_text = null;
      self.talk = null;
      self.busy = false;
      self.aim = null;
      self.menu = null;
      self.menu_rows = [];
      self.walking = null;
      self.visible = new $S();
      self.cache = $d([]);
      self.flights = [];
      self.init_state(saved);
      try {
        self.restore($get(saved, "game"));
      } catch ($e) {
        if (!$caught($e, ["KeyError", "TypeError", "ValueError", "IndexError", "zlib.error", "AttributeError"])) throw $e;
        self.shell.after(50, $attr(self, "new_game"));
      }
      self.shell.after(300, $attr(self.sound, "begin"));
      self.music_tick();
      self.animate();
      self.pad = Gamepad();
      self.pad_dir = null;
      self.pad_axes = $d([]);
      self.pad_poll();
      return null;
    }, ["shell"]),
    buttons: function () {
      const self = this;
      return [["wait", "Wait", $attr(self, "wait")], ["map", "Map", $attr(self, "toggle_map")], ["menu", "Menu", $attr(self, "action_menu")]];
    },
    init_state: function (saved) {
      const self = this;
      return null;
    },
    pad_poll: function () {
      const self = this;
      let name, kind, number, value, held, ax, ay, vx, vy;
      while (true) {
        try {
          {
            const $4 = $attr(self.pad, "events").get_nowait();
            const $5 = $u($4);
            kind = $5[0];
            number = $5[1];
            value = $5[2];
          }
        } catch ($e) {
          if (!$caught($e, ["queue.Empty"])) throw $e;
          break;
        }
        name = ((kind & 1) ? PAD_BUTTONS.get(number) : null);
        if ((name === "left" || name === "right" || name === "up" || name === "down")) {
          self.pad_hold(($T(value) ? $get($d(["left", [-1, 0], "right", [1, 0], "up", [0, -1], "down", [0, 1]]), name) : null));
        } else if (($T(name) && $T(value))) {
          self.pad_button(name);
        } else if (((kind & 2) && $in(number, $add(PAD_STICK, PAD_HAT)))) {
          $set(self.pad_axes, number, value);
          held = null;
          for (const $6 of [PAD_HAT, PAD_STICK]) {
            const $7 = $u($6);
            ax = $7[0];
            ay = $7[1];
            { const $8 = self.pad_axes.get(ax, 0), $9 = self.pad_axes.get(ay, 0);
              vx = $8;
              vy = $9;
            }
            if ((Math.max($b.abs(vx), $b.abs(vy)) > PAD_DEADZONE)) {
              held = (($b.abs(vx) >= $b.abs(vy)) ? [((vx > 0) ? 1 : -1), 0] : [0, ((vy > 0) ? 1 : -1)]);
              break;
            }
          }
          if (!$eq(held, self.pad_dir)) {
            self.pad_hold(held);
          }
        }
      }
      self.shell.after(30, $attr(self, "pad_poll"));
      return null;
    },
    pad_hold: function (d) {
      const self = this;
      self.pad_dir = d;
      if ($T(d)) {
        self.pad_direction(d);
        self.shell.after(350, $attr(self, "pad_repeat"), d);
      }
      return null;
    },
    pad_repeat: function (d) {
      const self = this;
      if ($eq(self.pad_dir, d)) {
        self.pad_direction(d);
        self.shell.after(160, $attr(self, "pad_repeat"), d);
      }
      return null;
    },
    pad_direction: function (d) {
      const self = this;
      self.walking = null;
      if ($T(self.menu)) {
        self.menu_move(($in(d, [[0, -1], [-1, 0]]) ? -1 : 1));
      } else if (($T(self.busy) || $T(self.talk))) {
      } else if ($T(self.overlay)) {
        self.close_overlay();
      } else if ($T(self.aim)) {
        self.aimed(...d);
      } else {
        self.move(...d);
      }
      return null;
    },
    animate: function () {
      const self = this;
      let scr, idx, base, top, nb, nt;
      self.frame = (self.frame ^ 1);
      if (($T(self.shown) && !$T(self.overlay))) {
        scr = self.screen;
        { let $10n = 0; for (const $10 of self.shown) {
          idx = $10n++;
          const $11 = $u($10);
          base = $11[0];
          top = $11[1];
          { const $12 = self.framed(base), $13 = self.framed(top);
            nb = $12;
            nt = $13;
          }
          if ($eq([nb, nt], [base, top])) {
            continue;
          }
          $set(self.shown, idx, [nb, nt]);
          if (!$eq(nb, base)) {
            scr.cell(idx, 0, nb);
          }
          if (!$eq(nt, top)) {
            scr.cell(idx, 1, nt);
          }
        } }
      }
      self.shell.after(500, $attr(self, "animate"));
      return null;
    },
    framed: function (name) {
      const self = this;
      let root;
      if ((!$T(name) || ($get(name, 0) === "~"))) {
        return name;
      }
      root = ($n.endswith(name, "@1") ? $slice(name, null, -2) : name);
      return (($T(self.frame) && $in(root, self.animated)) ? (root + "@1") : root);
    },
    music_tick: function () {
      const self = this;
      self.sound.tick();
      self.shell.after(100, $attr(self, "music_tick"));
      return null;
    },
    load_images: function () {
      const self = this;
      let tiles, name, px, tot, r, c, i;
      tiles = G.all_tiles();
      self.avg = $d([]);
      for (const $14 of tiles.items()) {
        const $15 = $u($14);
        name = $15[0];
        px = $15[1];
        if ($in($get($n.split(name, "@"), 0), G.SPRITES)) {
          continue;
        }
        tot = [0, 0, 0];
        for (const $16 of px) {
          r = $16;
          for (const $17 of r) {
            c = $17;
            for (let $18 = 0, $18e = 3; $18 < $18e; $18 += 1) {
              i = $18;
              { const $19 = tot, $20 = i; $set($19, $20, ($get($19, $20) + $b.int($slice(c, (1 + (2 * i)), (3 + (2 * i))), 16))); }
            }
          }
        }
        $set(self.avg, name, $fmt1("#%02x%02x%02x", $b.tuple((($21) => {
          const $r = [];
          let v;
          for (const $22 of $21) {
            v = $22;
            $r.push(Math.floor(v / 256));
          }
          return $r;
        })(tot))));
      }
      self.animated = (($23) => {
        const $r = new $S();
        let n;
        for (const $24 of $23) {
          n = $24;
          if (!($in((n + "@1"), tiles))) continue;
          $r.add(n);
        }
        return $r;
      })(tiles);
      self.tile_names = new $S(tiles);
      self.screen.load_tiles(tiles);
      self.screen.set_scale(self.scale);
      return null;
    },
    tapped: function (ev) {
      const self = this;
      if (($lt(time.time(), self.shell.tap_guard) || !($T($getattr(self, "area", null))))) {
        return null;
      }
      self.on_tap(ev);
      return null;
    },
    setup_world: function (seed) {
      const self = this;
      self.world = G.generate_world(seed);
      self.cache = $d([]);
      return null;
    },
    reset_view: function () {
      const self = this;
      self.overlay = null;
      self.overlay_text = null;
      self.end_talk();
      self.busy = false;
      self.aim = null;
      self.menu = null;
      self.walking = null;
      return null;
    },
    quit: function () {
      const self = this;
      self.save();
      self.sound.stop_music();
      self.shell.close();
      return null;
    },
    enter: function (area, pos, sound = "door") {
      const self = this;
      self.area = area;
      self.pos = $b.list(pos);
      if ((area.kind === "city")) {
        self.night_and_day();
      }
      self.sound.play(sound);
      self.layout();
      self.save();
      return null;
    },
    say: function (text, tag = null) {
      const self = this;
      self.shell.log_add(text, tag);
      return null;
    },
    the: $static((mob) => {
      return (($T(mob.boss) || $T(mob.role) || $T($n.isupper($get(mob.name, 0)))) ? mob.name : ("the " + mob.name));
    }),
    now: function () {
      const self = this;
      return $add(G.START, $K(datetime.timedelta, datetime, [], {minutes: self.turn}));
    },
    clock: function () {
      const self = this;
      let t;
      t = self.now();
      return $add($mul(t.hour, 60), $attr(t, "minute"));
    },
    date_text: function () {
      const self = this;
      let t;
      t = self.now();
      return $fmt("%s %02d:%02d (Day %d)", [$get(G.WEEKDAYS, $mod(self.day_no(), 7)), t.hour, $attr(t, "minute"), (self.day_no() + 1)]);
    },
    phase: function () {
      const self = this;
      let h;
      h = self.now().hour;
      return (((h >= 21) || (h < 5)) ? "night" : ((h < 7) ? "dawn" : ((h >= 19) ? "dusk" : "day")));
    },
    night_and_day: function () {
      const self = this;
      let city, night, here, folk, m, px, py;
      city = self.cache.get(["city"]);
      if (!$T(city)) {
        return null;
      }
      night = (self.phase() === "night");
      here = $getattr(self, "area", null);
      folk = (($26) => {
        const $r = [];
        let m;
        for (const $27 of $26) {
          m = $27;
          if (!((!$T(night) || $T(m.night_owl)))) continue;
          $r.push(m);
        }
        return $r;
      })(city.folk);
      city.mobs = (($28) => {
        const $r = [];
        let m;
        for (const $29 of $28) {
          m = $29;
          if (!((!$in(m, city.folk) || $in(m, folk)))) continue;
          $r.push(m);
        }
        return $r;
      })(city.mobs);
      for (const $30 of folk) {
        m = $30;
        if ((!$in(m, city.mobs) && !($T(city.mob_at(m.x, m.y))))) {
          $n.append(city.mobs, m);
        }
      }
      if (!$T(night)) {
        {
          const $31 = ((here === city) ? self.pos : [-99, -99]);
          const $32 = $u($31);
          px = $32[0];
          py = $32[1];
        }
        city.mobs = (($33) => {
          const $r = [];
          let m;
          for (const $34 of $33) {
            m = $34;
            if (!((!$T(m.hostile) || $T(m.boss) || (($b.abs($sub(m.x, px)) + $b.abs($sub(m.y, py))) <= 6)))) continue;
            $r.push(m);
          }
          return $r;
        })(city.mobs);
      }
      return null;
    },
    turn_page: function (d) {
      const self = this;
      let n;
      n = $add($getattr(self, "text_page", 0), d);
      if (!(((0 <= n) && $lt(n, $getattr(self, "text_pages_n", 1))))) {
        return false;
      }
      self.text_page = n;
      self.render();
      return true;
    },
    close_overlay: function () {
      const self = this;
      if (($in(self.overlay, G.PAGED) && $T(self.turn_page(1)))) {
        return null;
      }
      if ($T(self.next_page())) {
        return null;
      }
      if (((self.overlay === "lost") && $T(self.after_loss()))) {
        return null;
      }
      if ($in(self.overlay, ["won", "doom"])) {
        self.action_menu();
        return null;
      }
      self.overlay = null;
      self.render();
      return null;
    },
    next_page: function () {
      const self = this;
      return false;
    },
    after_loss: function () {
      const self = this;
      return false;
    },
    place_companion: function () {
      const self = this;
      return null;
    },
    ready: function () {
      const self = this;
      return ($T($getattr(self, "area", null)) && !(($T(self.busy) || $T(self.talk) || $T(self.overlay) || $T(self.menu))));
    },
    bump: function () {
      const self = this;
      self.say("Blocked.", "info");
      self.sound.play("bump");
      return null;
    },
    floor_spots: $static((a) => {
      if (!($b.hasattr(a, "floor_cache"))) {
        a.floor_cache = (() => {
          const $r = [];
          let y, x;
          for (let $36 = 0, $36e = a.h; $36 < $36e; $36 += 1) {
            y = $36;
            for (let $37 = 0, $37e = a.w; $37 < $37e; $37 += 1) {
              x = $37;
              if (!(($get($get(a.grid, y), x) === "dfloor"))) continue;
              $r.push([x, y]);
            }
          }
          return $r;
        })();
      }
      return a.floor_cache;
    }),
    drift: function (mob) {
      const self = this;
      let sx, sy;
      if ((random.random() < 0.3)) {
        {
          const $38 = random.choice(DIRS);
          const $39 = $u($38);
          sx = $39[0];
          sy = $39[1];
        }
        if ($T(self.can_go(mob, $add(mob.x, sx), $add(mob.y, sy)))) {
          mob.x = $iadd(mob.x, sx);
          mob.y = $iadd(mob.y, sy);
        }
      }
      return null;
    },
    wander: function (mob) {
      const self = this;
      let dx, dy, x, y, a;
      if (((mob.roam == null) || (random.random() > 0.3))) {
        return null;
      }
      {
        const $40 = random.choice(DIRS);
        const $41 = $u($40);
        dx = $41[0];
        dy = $41[1];
      }
      { const $42 = $add(mob.x, dx), $43 = $add(mob.y, dy);
        x = $42;
        y = $43;
      }
      a = self.area;
      if (($T(a.inside(x, y)) && $in($get($get(a.grid, y), x), mob.roam) && !($T(a.mob_at(x, y))) && !$eq([x, y], self.pos) && !((($44) => {
        let ex, ey;
        for (const $45 of $44) {
          const $46 = $u($45);
          ex = $46[0];
          ey = $46[1];
          if ($in([$add(x, ex), $add(y, ey)], a.links)) return true;
        }
        return false;
      })(DIRS)) && ((mob.home == null) || (($b.abs($sub(x, $get(mob.home, 0))) + $b.abs($sub(y, $get(mob.home, 1)))) <= 5)))) {
        { const $47 = x, $48 = y;
          mob.x = $47;
          mob.y = $48;
        }
      }
      return null;
    },
    door_of: function (sid) {
      const self = this;
      let city, pos, link;
      city = self.get_area(["city"]);
      for (const $49 of city.links.items()) {
        const $50 = $u($49);
        pos = $50[0];
        link = $50[1];
        if ($eq(link, ["bld", sid])) {
          return [$get(pos, 0), ($get(pos, 1) + 1)];
        }
      }
      return city.start;
    },
    fly: function (path, tile) {
      const self = this;
      $n.append(self.flights, [$b.list($slice(path, null, 12)), tile]);
      if (($b.len(self.flights) === 1)) {
        self.fly_step();
      }
      return null;
    },
    fly_step: function () {
      const self = this;
      let path, tile, x, y, cols, rows, ox, oy, ts, i, j;
      while (($T(self.flights) && !($T($get($get(self.flights, 0), 0))))) {
        $n.pop(self.flights, 0);
      }
      if (!$T(self.flights)) {
        self.screen.sprite("missile", 0, 0, null);
        return null;
      }
      {
        const $51 = $get(self.flights, 0);
        const $52 = $u($51);
        path = $52[0];
        tile = $52[1];
      }
      {
        const $53 = $n.pop(path, 0);
        const $54 = $u($53);
        x = $54[0];
        y = $54[1];
      }
      {
        const $55 = self.view;
        const $56 = $u($55);
        cols = $56[0];
        rows = $56[1];
        ox = $56[2];
        oy = $56[3];
        ts = $56[4];
      }
      i = ($sub(x, $get(self.pos, 0)) + Math.floor(cols / 2));
      j = ($sub(y, $get(self.pos, 1)) + Math.floor(rows / 2));
      if ((((0 <= i) && (i < cols)) && ((0 <= j) && (j < rows)))) {
        self.screen.sprite("missile", $add(ox, $mul(i, ts)), $add(oy, $mul(j, ts)), tile);
      }
      self.shell.after(25, $attr(self, "fly_step"));
      return null;
    },
    line_path: $static((a, b) => {
      let x0, y0, x1, y1, n;
      { const $57 = a, $58 = b;
        const $59 = $u($57);
        x0 = $59[0];
        y0 = $59[1];
        const $60 = $u($58);
        x1 = $60[0];
        y1 = $60[1];
      }
      n = Math.max($b.abs($sub(x1, x0)), $b.abs($sub(y1, y0)));
      return (n ? (() => {
        const $r = [];
        let k;
        for (let $62 = 1, $62e = (n + 1); $62 < $62e; $62 += 1) {
          k = $62;
          $r.push([(x0 + $b.round(($mul($sub(x1, x0), k) / n))), (y0 + $b.round(($mul($sub(y1, y0), k) / n)))]);
        }
        return $r;
      })() : []);
    }),
    bed_spot: function (area) {
      const self = this;
      let y, x;
      for (let $63 = 0, $63e = area.h; $63 < $63e; $63 += 1) {
        y = $63;
        for (let $64 = 0, $64e = area.w; $64 < $64e; $64 += 1) {
          x = $64;
          if ((($get($get(area.grid, y), x) === "bed") && ((y + 1) < area.h) && $in($get($get(area.grid, (y + 1)), x), G.INSIDE_FLOOR))) {
            return [x, (y + 1)];
          }
        }
      }
      return area.start;
    },
    learn: $f(function (cid, quiet = false) {
      const self = this;
      if ($in(cid, self.clues)) {
        return null;
      }
      $n.append(self.clues, cid);
      if (!$T(quiet)) {
        self.say("(Your journal has a new entry. J reads it.)", "quest");
        self.sound.play("gold");
      }
      return null;
    }, ["cid", "quiet"]),
    npc_say: function (mob, text) {
      const self = this;
      text = G.fill(text, self.world);
      self.say($fmt("%s: %s", [self.speaker(mob), text]), "talk");
      self.hear(text);
      return null;
    },
    closed: function (mob) {
      const self = this;
      return false;
    },
    choose_words: function (w) {
      const self = this;
      self.say(("> " + ($T(w) ? w : "nothing")), "you");
      self.converse($n.lower(w));
      self.talk_menu();
      return null;
    },
    end_talk: function () {
      const self = this;
      self.menu = null;
      self.talk = null;
      self.shell.hide_entry();
      if (($T($getattr(self, "p", null)) && $T($getattr(self, "area", null)))) {
        self.render();
      }
      return null;
    },
    on_entry: function (ev = null) {
      const self = this;
      let text;
      text = $n.strip(self.shell.take_entry());
      if (!$T(self.talk)) {
        return null;
      }
      if ((!$T(text) && $T(self.menu))) {
        self.menu_pick();
        return null;
      }
      self.menu = null;
      self.say(("> " + ($T(text) ? text : "bye")), "you");
      self.converse($n.lower(text));
      self.talk_menu();
      return null;
    },
    list_offers: function (mob) {
      const self = this;
      let offers;
      if ($T(self.closed(mob))) {
        self.npc_say(mob, "We're closed!");
        return null;
      }
      offers = self.offers(mob);
      if (!$T(offers)) {
        self.npc_say(mob, "I've got nothing else you'd want.");
        return null;
      }
      self.npc_say(mob, "Here's what we've got.");
      $set(self.talk, "mode", "buy");
      return null;
    },
    give_errand: function (mob) {
      const self = this;
      let e;
      for (const $65 of $get(self.world, "errands")) {
        e = $65;
        if ($eq($get(e, "giver"), mob.role)) {
          mob.errand = e;
        }
      }
      return null;
    },
    open_menu: $f(function (title, items, cancel = null) {
      const self = this;
      self.menu = $d(["title", title, "items", items, "sel", 0, "cancel", cancel]);
      self.render();
      return null;
    }, ["title", "items", "cancel"]),
    menu_move: function (d) {
      const self = this;
      let m;
      m = self.menu;
      $set(m, "sel", $mod($add($get(m, "sel"), d), $b.len($get(m, "items"))));
      self.render();
      return null;
    },
    menu_pick: function (i = null) {
      const self = this;
      let m, page;
      if ((i === "up" || i === "down")) {
        m = self.menu;
        page = m.get("page", 1);
        $set(m, "sel", $max2(0, $min2(($b.len($get(m, "items")) - 2), $add($get(m, "sel"), ((i === "down") ? page : -page)))));
        self.render();
        return null;
      }
      { const $66 = self.menu, $67 = null;
        m = $66;
        self.menu = $67;
      }
      self.render();
      $get($get($get(m, "items"), ((i == null) ? $get(m, "sel") : i)), 1)();
      return null;
    },
    menu_cancel: function () {
      const self = this;
      let m;
      { const $68 = self.menu, $69 = null;
        m = $68;
        self.menu = $69;
      }
      self.render();
      if ($T($get(m, "cancel"))) {
        $get(m, "cancel")();
      }
      return null;
    },
    close_won: function () {
      const self = this;
      self.overlay = null;
      self.render();
      return null;
    },
    on_tap: function (ev) {
      const self = this;
      let cols, rows, ox, oy, ts, tx, ty, dx, dy, step, x0, y0, x1, y1, i;
      self.walking = null;
      if (!$T(self.shown)) {
        return null;
      }
      if ($T(self.menu)) {
        for (const $70 of self.menu_rows) {
          const $71 = $u($70);
          x0 = $71[0];
          y0 = $71[1];
          x1 = $71[2];
          y1 = $71[3];
          i = $71[4];
          if ((($le(x0, ev.x) && $le(ev.x, x1)) && ($le(y0, ev.y) && $le(ev.y, y1)))) {
            self.menu_pick(i);
            return null;
          }
        }
        if (!$T(self.talk)) {
          self.menu_cancel();
        }
        return null;
      }
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      if ($T(self.overlay)) {
        self.close_overlay();
        return null;
      }
      {
        const $72 = self.view;
        const $73 = $u($72);
        cols = $73[0];
        rows = $73[1];
        ox = $73[2];
        oy = $73[3];
        ts = $73[4];
      }
      tx = (($get(self.pos, 0) - Math.floor(cols / 2)) + Math.floor($sub(ev.x, ox) / ts));
      ty = (($get(self.pos, 1) - Math.floor(rows / 2)) + Math.floor($sub(ev.y, oy) / ts));
      { const $74 = (tx - $get(self.pos, 0)), $75 = (ty - $get(self.pos, 1));
        dx = $74;
        dy = $75;
      }
      step = ((Math.abs(dx) >= Math.abs(dy)) ? [((dx > 0) ? 1 : -1), 0] : [0, ((dy > 0) ? 1 : -1)]);
      if ($T(self.aim)) {
        if ($eq([dx, dy], [0, 0])) {
          self.aim = null;
          self.say("Never mind.", "info");
        } else {
          self.aimed(...step);
        }
      } else if ($eq([dx, dy], [0, 0])) {
        self.wait();
      } else if (((Math.abs(dx) + Math.abs(dy)) === 1)) {
        self.move(dx, dy);
      } else {
        self.walk_to(tx, ty);
      }
      return null;
    },
    passable: function (x, y, goal) {
      const self = this;
      let a, m;
      a = self.area;
      if (!($T(a.inside(x, y)))) {
        return false;
      }
      if ($eq([x, y], goal)) {
        return true;
      }
      m = a.mob_at(x, y);
      if ((($T(m) && !$T(m.ally)) || $in([x, y], a.links))) {
        return false;
      }
      return $and(self.can_stand(x, y), () => !$in($get($get(a.grid, y), x), ["stairs_up", "stairs_down", "exit"]));
    },
    walk_to: function (tx, ty) {
      const self = this;
      let start, goal, prev, q, path, x, y, dx, dy, n;
      { const $76 = $b.tuple(self.pos), $77 = [tx, ty];
        start = $76;
        goal = $77;
      }
      prev = $d([start, null]);
      q = deque([start]);
      while (($T(q) && !$in(goal, prev))) {
        {
          const $78 = q.popleft();
          const $79 = $u($78);
          x = $79[0];
          y = $79[1];
        }
        if ((($b.abs($sub(x, $get(start, 0))) + $b.abs($sub(y, $get(start, 1)))) > 50)) {
          continue;
        }
        for (const $80 of DIRS) {
          const $81 = $u($80);
          dx = $81[0];
          dy = $81[1];
          n = [$add(x, dx), $add(y, dy)];
          if ((!$in(n, prev) && $T(self.passable($get(n, 0), $get(n, 1), goal)))) {
            $set(prev, n, [x, y]);
            $n.append(q, n);
          }
        }
      }
      if (!$in(goal, prev)) {
        self.say("You can't find a way there.", "info");
        return null;
      }
      path = [];
      while (!$eq(goal, start)) {
        $n.append(path, goal);
        goal = $get(prev, goal);
      }
      self.walking = $slice(path, null, null, -1);
      self.walk_area = self.area;
      self.walk_seen = self.hostiles_in_view();
      self.walk_step();
      return null;
    },
    hostiles_in_view: function () {
      const self = this;
      return (($82) => {
        const $r = new $S();
        let m;
        for (const $83 of $82) {
          m = $83;
          if (!(($T(m.hostile) && $in([m.x, m.y], self.visible)))) continue;
          $r.add($b.id(m));
        }
        return $r;
      })(self.area.mobs);
    },
    walk_step: function () {
      const self = this;
      let before, x, y;
      if ((!$T(self.walking) || !($T(self.ready())) || (self.area !== self.walk_area))) {
        self.walking = null;
        return null;
      }
      before = $b.tuple(self.pos);
      {
        const $84 = $n.pop(self.walking, 0);
        const $85 = $u($84);
        x = $85[0];
        y = $85[1];
      }
      self.move($sub(x, $get(before, 0)), $sub(y, $get(before, 1)));
      if (!$eq($b.tuple(self.pos), [x, y])) {
        while (($T(self.walking) && !$eq($b.tuple(self.pos), [x, y]))) {
          {
            const $86 = $n.pop(self.walking, 0);
            const $87 = $u($86);
            x = $87[0];
            y = $87[1];
          }
        }
        if (!$eq($b.tuple(self.pos), [x, y])) {
          self.walking = null;
          return null;
        }
      }
      if ($T($sub(self.hostiles_in_view(), self.walk_seen))) {
        self.walking = null;
        return null;
      }
      if ($T(self.walking)) {
        self.shell.after(90, $attr(self, "walk_step"));
      }
      return null;
    },
    wait: function () {
      const self = this;
      if (!($T(self.ready()))) {
        return null;
      }
      if ($T($get(self.p, "held"))) {
        { const $88 = self.p, $89 = "held"; $set($88, $89, ($get($88, $89) - 1)); }
      }
      self.say("You wait.", "info");
      self.end_turn();
      return null;
    },
    layout: function () {
      const self = this;
      let scr, scale, ts, W, H, cols, rows, ox, oy;
      if (!($T($getattr(self, "area", null)))) {
        return null;
      }
      scr = self.screen;
      scale = self.auto_scale();
      if (!$eq(scale, self.scale)) {
        self.scale = scale;
        scr.set_scale(scale);
      }
      ts = $mul(16, self.scale);
      {
        const $90 = scr.size();
        const $91 = $u($90);
        W = $91[0];
        H = $91[1];
      }
      { const $92 = $max2(W, $mul(ts, 5)), $93 = $max2(H, $mul(ts, 5));
        W = $92;
        H = $93;
      }
      { const $94 = Math.floor(W / ts), $95 = Math.floor(H / ts);
        cols = $94;
        rows = $95;
      }
      cols = (cols - (1 - $modn(cols, 2)));
      rows = (rows - (1 - $modn(rows, 2)));
      { const $96 = Math.floor($sub(W, $mul(cols, ts)) / 2), $97 = Math.floor($sub(H, $mul(rows, ts)) / 2);
        ox = $96;
        oy = $97;
      }
      self.view = [cols, rows, ox, oy, ts];
      scr.grid(cols, rows, ox, oy, ts);
      self.shown = $mul([[null, null]], (cols * rows));
      self.place_companion();
      self.render();
      return null;
    },
    line_clear: $static((a, x0, y0, x1, y1) => {
      let dx, dy, sx, sy, err, x, y, e2;
      { const $98 = $b.abs($sub(x1, x0)), $99 = -($b.abs($sub(y1, y0)));
        dx = $98;
        dy = $99;
      }
      { const $100 = ($lt(x0, x1) ? 1 : -1), $101 = ($lt(y0, y1) ? 1 : -1);
        sx = $100;
        sy = $101;
      }
      err = (dx + dy);
      { const $102 = x0, $103 = y0;
        x = $102;
        y = $103;
      }
      while (!$eq([x, y], [x1, y1])) {
        if ((!$eq([x, y], [x0, y0]) && $in($get($get(a.grid, y), x), a.opaque))) {
          return false;
        }
        e2 = (2 * err);
        if ((e2 >= dy)) {
          err = (err + dy);
          x = (x + sx);
        }
        if ((e2 <= dx)) {
          err = (err + dx);
          y = (y + sy);
        }
      }
      return true;
    }),
    compute_visible: function () {
      const self = this;
      let a, cols, rows, px, py, r, r2, lit, vis, y, x;
      a = self.area;
      { const $104 = $get(self.view, 0), $105 = $get(self.view, 1);
        cols = $104;
        rows = $105;
      }
      {
        const $106 = self.pos;
        const $107 = $u($106);
        px = $107[0];
        py = $107[1];
      }
      r = self.light_radius();
      r2 = ($T(r) ? $mul(r, r) : null);
      lit = ($T(r) ? $getattr(a, "lit", new $S()) : new $S());
      vis = new $S();
      for (let $108 = Math.max(0, (py - Math.floor(rows / 2))), $108e = $min2(a.h, ((py + Math.floor(rows / 2)) + 1)); $108 < $108e; $108 += 1) {
        y = $108;
        for (let $109 = Math.max(0, (px - Math.floor(cols / 2))), $109e = $min2(a.w, ((px + Math.floor(cols / 2)) + 1)); $109 < $109e; $109 += 1) {
          x = $109;
          if (($T(r2) && ((Math.pow((x - px), 2) + Math.pow((y - py), 2)) > r2) && !$in([x, y], lit))) {
            continue;
          }
          if ($T(self.line_clear(a, px, py, x, y))) {
            vis.add([x, y]);
            $set(a.seen, ($mul(y, a.w) + x), 1);
          }
        }
      }
      return vis;
    },
    flash: function (x, y, tile = "hit") {
      const self = this;
      let cols, rows, ox, oy, ts, i, j, token, hide;
      {
        const $110 = self.view;
        const $111 = $u($110);
        cols = $111[0];
        rows = $111[1];
        ox = $111[2];
        oy = $111[3];
        ts = $111[4];
      }
      i = ($sub(x, $get(self.pos, 0)) + Math.floor(cols / 2));
      j = ($sub(y, $get(self.pos, 1)) + Math.floor(rows / 2));
      if (!((((0 <= i) && (i < cols)) && ((0 <= j) && (j < rows))))) {
        return null;
      }
      self.fx_token = (self.fx_token + 1);
      token = self.fx_token;
      self.screen.sprite("fx", $add(ox, $mul(i, ts)), $add(oy, $mul(j, ts)), tile);
      hide = () => {
        if ($eq(token, self.fx_token)) {
          self.screen.sprite("fx", 0, 0, null);
        }
        return null;
      };
      self.shell.after(160, hide);
      return null;
    },
    draw_paged: function (text) {
      const self = this;
      let pages, body;
      if (!$eq($getattr(self, "paged_for", null), self.overlay)) {
        { const $112 = self.overlay, $113 = 0;
          self.paged_for = $112;
          self.text_page = $113;
        }
      }
      pages = self.text_pages(text);
      self.text_pages_n = $b.len(pages);
      self.text_page = $min2(self.text_page, ($b.len(pages) - 1));
      body = $get(pages, self.text_page);
      if (($b.len(pages) > 1)) {
        body = $iadd(body, $fmt("\n\n(Page %d of %d. %s)", [(self.text_page + 1), $b.len(pages), ((self.text_page < ($b.len(pages) - 1)) ? "Tap or Space for more, Left to go back" : "Tap or Space to close, Left to go back")]));
      }
      self.draw_text_box(body);
      return null;
    },
    text_pages: function (text) {
      const self = this;
      let W, H, lh, room, paras, cur, line, pages, page, para;
      {
        const $114 = self.screen.size();
        const $115 = $u($114);
        W = $115[0];
        H = $115[1];
      }
      lh = $max2(1, self.screen.linespace(F(...MONO)));
      room = Math.max(6, (Math.trunc(((H - 40) / lh)) - 3));
      { const $116 = [], $117 = [];
        paras = $116;
        cur = $117;
      }
      for (const $118 of $n.split(text, "\n")) {
        line = $118;
        if ($T($n.strip(line))) {
          $n.append(cur, line);
        } else if ($T(cur)) {
          $n.append(paras, cur);
          cur = [];
        }
      }
      if ($T(cur)) {
        $n.append(paras, cur);
      }
      { const $119 = [], $120 = [];
        pages = $119;
        page = $120;
      }
      for (const $121 of paras) {
        para = $121;
        while (($b.len(para) > room)) {
          if ($T(page)) {
            $n.append(pages, page);
            page = [];
          }
          $n.append(pages, $slice(para, null, room));
          para = $slice(para, room);
        }
        if (($T(page) && ((($b.len(page) + 1) + $b.len(para)) > room))) {
          $n.append(pages, page);
          page = [];
        }
        page = $add($add(page, ($T(page) ? [""] : [])), para);
      }
      if ($T(page)) {
        $n.append(pages, page);
      }
      return $or((($122) => {
        const $r = [];
        let p;
        for (const $123 of $122) {
          p = $123;
          $r.push($n.join("\n", p));
        }
        return $r;
      })(pages), () => [""]);
    },
    draw_text_box: function (text, color = null) {
      const self = this;
      let scr, W, H, w, h, x0, y0;
      color = ($T(color) ? color : G.INK);
      scr = self.screen;
      {
        const $124 = scr.size();
        const $125 = $u($124);
        W = $125[0];
        H = $125[1];
      }
      {
        const $126 = scr.text_size(text, F(...MONO));
        const $127 = $u($126);
        w = $127[0];
        h = $127[1];
      }
      { const $128 = ($sub(W, w) / 2), $129 = ($sub(H, h) / 2);
        x0 = $128;
        y0 = $129;
      }
      $K(scr.rect, scr, [(x0 - 20), (y0 - 16), ((x0 + w) + 20), ((y0 + h) + 16)], {fill: G.PANEL, outline: G.ACCENT, width: 2});
      scr.text((W / 2), (H / 2), text, F(...MONO), color);
      return null;
    },
    draw_text_box_beside: function (text, picture, color = null) {
      const self = this;
      let scr, W, H, font, w, h, pw, ph, gap, z, bh, x0, y0, dy;
      scr = self.screen;
      {
        const $131 = scr.size();
        const $132 = $u($131);
        W = $132[0];
        H = $132[1];
      }
      font = F(...MONO);
      {
        const $133 = scr.text_size(text, font);
        const $134 = $u($133);
        w = $134[0];
        h = $134[1];
      }
      { const $135 = $b.len($get(picture, 0)), $136 = $b.len(picture);
        pw = $135;
        ph = $136;
      }
      gap = 24;
      z = Math.max(1, Math.min(6, Math.floor((H - 60) / ph), Math.floor((((W - 80) - w) - gap) / pw)));
      if ((z < 2)) {
        return Game.draw_text_box(self, text, color);
      }
      bh = $max2(h, (ph * z));
      x0 = ((W - (((pw * z) + gap) + w)) / 2);
      y0 = ($sub(H, bh) / 2);
      $K(scr.rect, scr, [(x0 - 20), (y0 - 16), ((((x0 + (pw * z)) + gap) + w) + 20), ((y0 + bh) + 16)], {fill: G.PANEL, outline: G.ACCENT, width: 2});
      dy = (y0 + ((bh - (ph * z)) / 2));
      scr.map_image(picture, z, x0, dy);
      $K(scr.rect, scr, [(x0 - 3), (dy - 3), ((x0 + (pw * z)) + 3), ((dy + (ph * z)) + 3)], {outline: G.ACCENT, width: 1});
      $K(scr.text, scr, [((x0 + (pw * z)) + gap), (y0 + ($sub(bh, h) / 2)), text, font, ($T(color) ? color : G.INK)], {anchor: "nw"});
      return null;
    },
    toggle_map: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      self.overlay = ((self.overlay === "map") ? null : "map");
      self.render();
      return null;
    },
    show_help: function () {
      const self = this;
      if (($T(self.busy) || $T(self.talk))) {
        return null;
      }
      self.overlay = ((self.overlay === "help") ? null : "help");
      self.render();
      return null;
    },
    zoom: function (d) {
      const self = this;
      let z;
      z = $max2(-2, $min2(2, $add(self.zoom_d, d)));
      if (!$eq(z, self.zoom_d)) {
        self.zoom_d = z;
        self.layout();
      }
      return null;
    },
    auto_scale: function () {
      const self = this;
      let short;
      short = $b.min(self.screen.size());
      return $max2(1, $min2(MAX_ZOOM, ($b.round((short / (16 * 13))) + self.zoom_d)));
    },
    on_resize: function () {
      const self = this;
      if ((self.fit_job != null)) {
        self.shell.cancel(self.fit_job);
      }
      self.fit_job = self.shell.after(80, $attr(self, "fit"));
      return null;
    },
    fit: function (force = false) {
      const self = this;
      let W, H, tall, u;
      self.fit_job = null;
      if (($T(self.shell.dialog_shrunk()) && !$T(force))) {
        return null;
      }
      {
        const $140 = self.shell.window_size();
        const $141 = $u($140);
        W = $141[0];
        H = $141[1];
      }
      if (((W < 100) || (H < 100))) {
        return null;
      }
      tall = $gt(H, $mul(W, 1.15));
      u = ($T(tall) ? Math.min((W / 620), (H / 1000)) : Math.min((W / 1000), (H / 740)));
      u = $mul($max2(0.6, $min2(4.0, u)), self.text_k);
      if ((!$T(force) && ($b.abs($sub(u, $get(UI, 0))) < 0.02) && $eq(tall, $getattr(self, "tall", null)))) {
        return null;
      }
      self.tall = tall;
      self.shell.set_ui_scale(u);
      self.shell.arrange(tall, W);
      if ($b.hasattr(self, "panel_lines")) {
        self.show_panel(self.panel_lines);
      }
      self.layout();
      return null;
    },
    show_panel: function (lines) {
      const self = this;
      let mid, cuts, cut, first, second;
      self.panel_lines = lines;
      if ((!$T(self.tall) || ($b.len(lines) < 8))) {
        self.shell.set_panel(lines);
        return null;
      }
      mid = Math.floor($b.len(lines) / 2);
      cuts = (($142) => {
        const $r = [];
        let i, line;
        for (const $143 of $142) {
          const $144 = $u($143);
          i = $144[0];
          line = $144[1];
          if (!(!($T($n.strip(line))))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(lines));
      cut = ($T(cuts) ? $b.min(cuts, ((i) => Math.abs((i - mid))), null) : mid);
      if ((Math.abs((cut - mid)) > Math.floor($b.len(lines) / 4))) {
        cut = mid;
      }
      { const $145 = $slice(lines, null, cut), $146 = $slice(lines, cut);
        first = $145;
        second = $146;
      }
      while (($T(second) && !($T($n.strip($get(second, 0)))))) {
        second = $slice(second, 1);
      }
      self.shell.set_panel(first, second);
      return null;
    },
    text_size: function (d) {
      const self = this;
      let i;
      i = $add($n.index(TEXT_SIZES, self.text_k), d);
      if (((0 <= i) && (i < $b.len(TEXT_SIZES)))) {
        self.text_k = $get(TEXT_SIZES, i);
        self.fit(true);
        self.say($fmt1("(Text size %d%%.)", $b.round($mul(self.text_k, 100))), "info");
      }
      return null;
    },
    toggle_mute: function () {
      const self = this;
      self.sound.muted = !$T(self.sound.muted);
      self.render_chrome();
      return null;
    },
    toggle_music: function () {
      const self = this;
      self.sound.music_off = !$T(self.sound.music_off);
      self.sound.tick();
      self.render_chrome();
      return null;
    },
    day_no: function () {
      const self = this;
      return $sub(self.now(), $K(G.START.replace, G.START, [], {hour: 0})).days;
    },
    can_stand: function (x, y) {
      const self = this;
      return $in($get($get(self.area.grid, y), x), G.WALKABLE);
    },
    out_step: function () {
      const self = this;
      let p;
      p = self.p;
      if ($T(self.overlay)) {
        self.busy = false;
        return null;
      }
      if (($get(p, "out") <= 0)) {
        self.busy = false;
        self.come_to();
        return null;
      }
      self.busy = false;
      self.end_turn();
      { const $148 = p, $149 = "out"; $set($148, $149, ($get($148, $149) - 1)); }
      if (!$T(self.overlay)) {
        self.busy = true;
        self.shell.after(250, $attr(self, "out_step"));
      } else {
        self.busy = false;
      }
      return null;
    },
    active_event: function (eid) {
      const self = this;
      return $in(eid, $get(self.st, "events"));
    },
    wait_for: function (minutes) {
      const self = this;
      if ((($150) => {
        let m;
        for (const $151 of $150) {
          m = $151;
          if (($T(m.hostile) && (($b.abs($sub(m.x, $get(self.pos, 0))) + $b.abs($sub(m.y, $get(self.pos, 1)))) <= 5))) return true;
        }
        return false;
      })(self.area.mobs)) {
        self.say("Not with that about.", "bad");
        return null;
      }
      self.pass_time(minutes);
      if ($T(self.overlay)) {
        return null;
      }
      self.refresh_people();
      self.say($fmt1("It's %s.", self.date_text()), "info");
      self.render();
      return null;
    },
    draw_menu: function () {
      const self = this;
      let scr, m, W, H, size, f, bold, rh, labels, title, tw, bw, th, fit, n_items, bh, x0, y0, n, i, label, shown, page, first, ry;
      { const $152 = self.screen, $153 = self.menu;
        scr = $152;
        m = $153;
      }
      {
        const $154 = scr.size();
        const $155 = $u($154);
        W = $155[0];
        H = $155[1];
      }
      size = ($T(ANDROID) ? 16 : 14);
      { const $156 = F("Helvetica", size), $157 = F("Helvetica", size, "bold");
        f = $156;
        bold = $157;
      }
      rh = $add(scr.linespace(f), S(($T(ANDROID) ? 16 : 10)));
      labels = (($158) => {
        const $r = [];
        let label, _;
        for (const $159 of $158) {
          const $160 = $u($159);
          label = $160[0];
          _ = $160[1];
          $r.push(label);
        }
        return $r;
      })($get(m, "items"));
      title = $get(m, "title");
      tw = scr.measure(bold, title);
      bw = Math.min((W - 20), ($b.max($add((($161) => {
        const $r = [];
        let t;
        for (const $162 of $161) {
          t = $162;
          $r.push(scr.measure(f, t));
        }
        return $r;
      })(labels), [tw])) + 40));
      if ((tw > (bw - 40))) {
        title = $n.join("\n", wrap(title, Math.max(20, Math.floor(($b.len(title) * (bw - 40)) / tw))));
      }
      th = $mul(($n.count(title, "\n") + 1), rh);
      fit = Math.max(1, Math.floor($sub($sub(H, $mul(2, rh)), th) / rh));
      n_items = $b.len(labels);
      if ((n_items <= fit)) {
        shown = $b.list($b.enumerate(labels));
      } else {
        page = Math.max(1, (fit - 3));
        $set(m, "page", page);
        first = Math.max(0, Math.min(($get(m, "sel") - Math.floor(page / 2)), ((n_items - 1) - page)));
        shown = $add($add([["up", (first ? "▲ more" : "")]], (() => {
          const $r = [];
          let i;
          for (let $164 = first, $164e = (first + page); $164 < $164e; $164 += 1) {
            i = $164;
            $r.push([i, $get(labels, i)]);
          }
          return $r;
        })()), [["down", (((first + page) < (n_items - 1)) ? "▼ more" : "")], [(n_items - 1), $get(labels, -1)]]);
      }
      bh = ($add($mul($b.len(shown), rh), th) + 16);
      { const $165 = Math.floor((W - bw) / 2), $166 = Math.max(8, Math.floor((H - bh) / 2));
        x0 = $165;
        y0 = $166;
      }
      $K(scr.rect, scr, [x0, y0, (x0 + bw), (y0 + bh)], {fill: G.PANEL, outline: G.ACCENT, width: 2});
      $K(scr.text, scr, [(x0 + 20), ((y0 + 8) + Math.floor(th / 2)), title, bold, G.ACCENT], {anchor: "w"});
      self.menu_rows = [];
      { let $169n = 0; for (const $169 of shown) {
        n = $169n++;
        const $170 = $u($169);
        i = $170[0];
        label = $170[1];
        ry = (((y0 + 8) + th) + $mul(n, rh));
        if ($eq(i, $get(m, "sel"))) {
          $K(scr.rect, scr, [(x0 + 6), ry, ((x0 + bw) - 6), (ry + rh)], {fill: G.MENU_SELECT});
        }
        if (typeof i === "string") {
          if ($T(label)) {
            scr.text((x0 + Math.floor(bw / 2)), (ry + Math.floor(rh / 2)), label, f, G.ACCENT);
            $n.append(self.menu_rows, [x0, ry, (x0 + bw), (ry + rh), i]);
          }
          continue;
        }
        $K(scr.text, scr, [(x0 + 20), (ry + Math.floor(rh / 2)), label, f, G.INK], {anchor: "w"});
        $n.append(self.menu_rows, [x0, ry, (x0 + bw), (ry + rh), i]);
      } }
      return null;
    },
    pad_button: function (name) {
      const self = this;
      self.walking = null;
      if (($T(self.busy) || !($T($getattr(self, "area", null))))) {
        return null;
      }
      if ($T(self.menu)) {
        if ((name === "a")) {
          self.menu_pick();
        } else if ((name === "b")) {
          self.menu_cancel();
        }
        return null;
      }
      if ($T(self.talk)) {
        return null;
      }
      if ($T(self.overlay)) {
        if ((name === "start")) {
          self.action_menu();
        } else {
          self.close_overlay();
        }
        return null;
      }
      if ($T(self.aim)) {
        if ((name === "b")) {
          self.aim = null;
          self.say("Never mind.", "info");
        }
        return null;
      }
      self.pad_actions().get(name, (() => null))();
      return null;
    },
    pad_actions: function () {
      const self = this;
      return $d(["a", $attr(self, "wait"), "view", $attr(self, "toggle_map"), "start", $attr(self, "action_menu")]);
    },
    on_key: function (ev) {
      const self = this;
      let k, act;
      if (($T(self.talk) && $T(self.menu) && !$T(self.busy) && !((ev.state & 12)))) {
        k = ev.keysym;
        if ((k === "Up" || k === "KP_Up" || k === "Down" || k === "KP_Down")) {
          self.menu_move(($n.endswith(k, "Up") ? -1 : 1));
          return null;
        }
        if ((k === "Return" || k === "KP_Enter")) {
          self.menu_pick();
          return null;
        }
      }
      k = ev.keysym;
      if (($T(self.talk) && (k === "Escape"))) {
        self.end_talk();
        return null;
      }
      if (($T(self.talk) || $T(self.busy) || (ev.state & 12) || !($T($getattr(self, "area", null))))) {
        return null;
      }
      self.walking = null;
      if ($T(self.menu)) {
        k = ($n.startswith(k, "KP_") ? $slice(k, 3) : k);
        if ((k === "Up" || k === "w" || k === "Left" || k === "a")) {
          self.menu_move(-1);
        } else if ((k === "Down" || k === "s" || k === "Right" || k === "d" || k === "Tab")) {
          self.menu_move(1);
        } else if ((k === "Return" || k === "space" || k === "KP_Enter")) {
          self.menu_pick();
        } else if (($n.isdigit(k) && (($173) => (1 <= $173) && ($173 <= $b.len($get(self.menu, "items"))))($b.int(k)))) {
          self.menu_pick(($b.int(k) - 1));
        } else if (!($T(self.menu.get("locked")))) {
          self.menu_cancel();
        }
        return null;
      }
      if ($T(self.overlay)) {
        self.overlay_key(k);
        return null;
      }
      if ($T(self.aim)) {
        if ($in(k, MOVE_KEYS)) {
          self.aimed(...$get(MOVE_KEYS, k));
        } else {
          self.aim = null;
          self.say("Never mind.", "info");
        }
        return null;
      }
      if ($in(k, MOVE_KEYS)) {
        self.move(...$get(MOVE_KEYS, k));
        return null;
      }
      act = self.key_actions().get(k);
      if ($T(act)) {
        act();
      }
      return null;
    },
    overlay_key: function (k) {
      const self = this;
      if ($in(self.overlay, G.PAGED)) {
        if ((k === "Left" || k === "Up" || k === "Prior" || k === "BackSpace" || k === "KP_Left" || k === "KP_Up" || k === "KP_Prior" || k === "a" || k === "w")) {
          self.turn_page(-1);
          return null;
        }
        if (((k === "Escape") || ((self.overlay === "help") && (k === "question" || k === "slash" || k === "?" || k === "/" || k === "h" || k === "H" || k === "F1")))) {
          self.overlay = null;
          self.render();
          return null;
        }
      }
      if (($in(self.overlay, ["won", "doom", "lost"]) && (k === "n" || k === "N"))) {
        self.new_game();
      } else if ((!$in(self.overlay, ["won", "doom", "lost"]) || (k === "Return" || k === "space" || k === "KP_Enter" || k === "Escape"))) {
        self.close_overlay();
      }
      return null;
    },
    key_actions: function () {
      const self = this;
      return keys($d(["e E", $attr(self, "search"), "u U", $attr(self, "use_menu"), "space period KP_5", $attr(self, "wait"), "i I", $attr(self, "show_sheet"), "m M", $attr(self, "toggle_map"), "j J", $attr(self, "journal"), "question slash ? / h H F1", $attr(self, "show_help"), "v V", $attr(self, "toggle_mute"), "b B", $attr(self, "toggle_music"), "plus equal + = KP_Add", (() => self.zoom(1)), "minus underscore - _ KP_Subtract", (() => self.zoom(-1)), "n N", $attr(self, "ask_new_game")]));
    },
    render: function () {
      const self = this;
      let scr, a, cols, rows, px, py, vis, dim, mobs, x0, y0, me, j, y, i, x, base, top, idx, old, t;
      if ((!$T(self.shown) || !($T($getattr(self, "area", null))) || !($T($getattr(self, "p", null))))) {
        return null;
      }
      { const $174 = self.screen, $175 = self.area;
        scr = $174;
        a = $175;
      }
      { const $176 = $get(self.view, 0), $177 = $get(self.view, 1);
        cols = $176;
        rows = $177;
      }
      {
        const $178 = self.pos;
        const $179 = $u($178);
        px = $179[0];
        py = $179[1];
      }
      {
        const $180 = self.compute_visible();
        self.visible = $180;
        vis = $180;
      }
      dim = $or(a.dark, () => (self.light_radius() != null));
      mobs = (($181) => {
        const $r = new $D();
        let m;
        for (const $182 of $181) {
          m = $182;
          $r.set([m.x, m.y], m);
        }
        return $r;
      })(a.mobs);
      { const $183 = (px - Math.floor(cols / 2)), $184 = (py - Math.floor(rows / 2));
        x0 = $183;
        y0 = $184;
      }
      me = self.you_tile();
      for (let $185 = 0, $185e = rows; $185 < $185e; $185 += 1) {
        j = $185;
        y = (y0 + j);
        for (let $186 = 0, $186e = cols; $186 < $186e; $186 += 1) {
          i = $186;
          x = (x0 + i);
          {
            const $187 = null;
            base = $187;
            top = $187;
          }
          if ($T(a.inside(x, y))) {
            t = $get($get(a.grid, y), x);
            if ($in([x, y], vis)) {
              base = self.framed(a.skin.get(t, t));
              top = self.top_tile(x, y, mobs.get([x, y]));
            } else if (($T(dim) && $T($get(a.seen, ($mul(y, a.w) + x))))) {
              base = ("~" + a.skin.get(t, t));
            }
          } else if ($T(a.edge)) {
            base = self.framed(a.edge);
          }
          if (((x === px) && (y === py))) {
            top = me;
          }
          top = self.framed(top);
          idx = ($mul(j, cols) + i);
          old = $get(self.shown, idx);
          if ($eq(old, [base, top])) {
            continue;
          }
          $set(self.shown, idx, [base, top]);
          if (!$eq(base, $get(old, 0))) {
            scr.cell(idx, 0, base);
          }
          if (!$eq(top, $get(old, 1))) {
            scr.cell(idx, 1, top);
          }
        }
      }
      scr.clear_overlay();
      if (!$in(self.overlay, G.PAGED)) {
        self.paged_for = null;
      }
      if ((self.overlay === "map")) {
        self.draw_map();
      } else if ((self.overlay === "help")) {
        self.draw_paged(G.HELP);
      } else if ($in(self.overlay, G.PAGED)) {
        self.draw_paged(self.overlay_text);
      } else if ($in(self.overlay, G.BOXED)) {
        self.draw_text_box(self.overlay_text);
      } else if ($in(self.overlay, ["won", "doom", "lost"])) {
        self.draw_text_box(self.overlay_text, self.ending_colour());
      }
      if ($T(self.menu)) {
        self.draw_menu();
      }
      self.render_chrome();
      return null;
    },
    you_tile: function () {
      const self = this;
      return "you";
    },
    top_tile: function (x, y, m) {
      const self = this;
      return ($T(m) ? self.mob_tile(m) : self.area.items.get([x, y]));
    },
    mob_tile: function (m) {
      const self = this;
      return m.tile;
    },
    ending_colour: function () {
      const self = this;
      return ((self.overlay === "won") ? G.ACCENT : G.BAD);
    },
    MAP_LABEL_ZOOM: 9,
    draw_map: function () {
      const self = this;
      let scr, W, H, a, rows, y, z, mx, my, small, x, name, px, py, row;
      scr = self.screen;
      {
        const $188 = scr.size();
        const $189 = $u($188);
        W = $189[0];
        H = $189[1];
      }
      a = self.map_area();
      rows = [];
      for (let $190 = 0, $190e = a.h; $190 < $190e; $190 += 1) {
        y = $190;
        row = [];
        for (let $191 = 0, $191e = a.w; $191 < $191e; $191 += 1) {
          x = $191;
          if (!($T($get(a.seen, $add($mul(y, a.w), x))))) {
            $n.append(row, "#000000");
          } else {
            $n.append(row, self.map_colour(a, x, y, $get($get(a.grid, y), x)));
          }
        }
        $n.append(rows, row);
      }
      z = Math.max(1, Math.min(Math.floor((W - 20) / a.w), Math.floor((H - 50) / a.h)));
      $K(scr.rect, scr, [0, 0, W, H], {fill: "#000000"});
      { const $193 = Math.floor($sub(W, $mul(a.w, z)) / 2), $194 = (Math.floor($sub(H, $mul(a.h, z)) / 2) + 10);
        mx = $193;
        my = $194;
      }
      scr.map_image(rows, z, mx, my);
      small = F("Helvetica", ((z < self.MAP_LABEL_ZOOM) ? 9 : 11));
      for (const $195 of a.labels.items()) {
        const $196 = $u($195);
        const $197 = $u($196[0]);
        x = $197[0];
        y = $197[1];
        name = $196[1];
        if (($T($get(a.seen, $add($mul(y, a.w), x))) && $T(self.map_label(a, x, y)))) {
          $K(scr.text, scr, [(mx + ((x + 0.5) * z)), ((my + $mul(y, z)) - 2), $n.replace(name, "the ", "", 1), small, "#ffffff"], {anchor: "s"});
        }
      }
      {
        const $199 = self.map_you(a);
        const $200 = $u($199);
        px = $200[0];
        py = $200[1];
      }
      $K(scr.rect, scr, [((mx + $mul(px, z)) - 2), ((my + $mul(py, z)) - 2), ((mx + ((px + 1) * z)) + 2), ((my + ((py + 1) * z)) + 2)], {outline: "#ffff00", width: 2});
      scr.text((W / 2), (my - 14), self.map_title(a), F(...MONO), G.ACCENT);
      return null;
    },
    map_area: function () {
      const self = this;
      return self.get_area(["city"]);
    },
    map_colour: function (a, x, y, t) {
      const self = this;
      return $get(self.avg, t);
    },
    map_label: function (a, x, y) {
      const self = this;
      return true;
    },
    map_you: function (a) {
      const self = this;
      if ((self.area === a)) {
        return self.pos;
      }
      return $or(self.city_pos, () => a.start);
    },
    map_title: function (a) {
      const self = this;
      return $fmt1("%s   (any key closes)", a.name);
    },
    save: function () {
      const self = this;
      let data;
      data = $d(["muted", self.sound.muted, "music_off", self.sound.music_off, "zoom", self.zoom_d, "text", self.text_k]);
      data.update(self.saved_options());
      if (($T($getattr(self, "p", null)) && $T($getattr(self, "area", null)) && $T(self.can_save()))) {
        $set(data, "game", self.saved_game());
      }
      G.write_saved(data);
      return null;
    },
    saved_options: function () {
      const self = this;
      return $d([]);
    },
    can_save: function () {
      const self = this;
      return true;
    },
    saved_game: function () {
      const self = this;
      throw $err("NotImplementedError");
    },
    MENU_ENDINGS: ["won", "doom"],
    STAY: null,
    action_menu: function () {
      const self = this;
      let items;
      if (($T(self.busy) || $T(self.talk) || !($T(self.can_open_menu())))) {
        return null;
      }
      if (!$in(self.overlay, self.MENU_ENDINGS)) {
        self.overlay = null;
      }
      if ($in(self.overlay, self.MENU_ENDINGS)) {
        items = [["New game", $attr(self, "new_game")], ["Other games", $attr(self, "quit")]];
        if (((self.overlay === "won") && $T(self.STAY))) {
          $n.insert(items, 1, [self.STAY, $attr(self, "close_won")]);
        }
      } else {
        items = $add(self.menu_items(), [["Zoom in", (() => self.zoom(1))], ["Zoom out", (() => self.zoom(-1))], ["Bigger text", (() => self.text_size(1))], ["Smaller text", (() => self.text_size(-1))], [$fmt1("Sound effects %s", ($T(self.sound.muted) ? "on" : "off")), $attr(self, "toggle_mute")], [$fmt1("Music %s", ($T(self.sound.music_off) ? "on" : "off")), $attr(self, "toggle_music")], ["New game", $attr(self, "ask_new_game")], ["Other games", $attr(self, "quit")]]);
      }
      self.open_menu(G.TITLE, items);
      return null;
    },
    can_open_menu: function () {
      const self = this;
      return true;
    },
    menu_items: function () {
      const self = this;
      return [["Help", $attr(self, "show_help")], ["Map", $attr(self, "toggle_map")]];
    },
  });
  $M.Game = Game;
},
};
