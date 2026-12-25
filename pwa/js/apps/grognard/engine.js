// Written by tools/port_grognard.py from the Python games' engine (grognard/): change that instead.
import { $D, $K, $S, $T, $add, $and, $attr, $b, $bits, $bytes, $caught, $class, $d, $del, $dels, $dict, $eq, $err, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $hsh, $iadd, $in, $isa, $le, $lt, $max2, $min2, $mod, $modn, $mul, $n, $open, $or, $put, $set, $setattr, $slice, $sub, $u, $view } from "./py.js";
export const modules = {
hexgrid($req, $M) {
  let DIRS, DIR_NAMES, hid, parse, to_axial, from_axial, neighbour, neighbours, direction, distance, ring, within, _round, line, side, Geometry;
  DIRS = [[0, -1], [1, -1], [1, 0], [0, 1], [-1, 1], [-1, 0]];
  $M.DIRS = DIRS;
  DIR_NAMES = ["N", "NE", "SE", "S", "SW", "NW"];
  $M.DIR_NAMES = DIR_NAMES;
  hid = (h) => {
    return $fmt("%02d%02d", [($get(h, 0) + 1), ($get(h, 1) + 1)]);
  };
  $M.hid = hid;
  parse = (s) => {
    let n;
    if ((Array.isArray(s))) {
      return [$b.int($get(s, 0)), $b.int($get(s, 1))];
    }
    s = $b.str(s);
    n = Math.floor($b.len(s) / 2);
    return [($b.int($slice(s, null, n)) - 1), ($b.int($slice(s, n)) - 1)];
  };
  $M.parse = parse;
  to_axial = (h) => {
    let c, r;
    {
      const $1 = h;
      const $2 = $u($1);
      c = $2[0];
      r = $2[1];
    }
    return [c, (r - Math.floor((c - (c & 1)) / 2))];
  };
  $M.to_axial = to_axial;
  from_axial = (q, r) => {
    return [q, (r + Math.floor((q - (q & 1)) / 2))];
  };
  $M.from_axial = from_axial;
  neighbour = (h, d) => {
    let q, r, dq, dr;
    {
      const $3 = to_axial(h);
      const $4 = $u($3);
      q = $4[0];
      r = $4[1];
    }
    {
      const $5 = $get(DIRS, d);
      const $6 = $u($5);
      dq = $6[0];
      dr = $6[1];
    }
    return from_axial($add(q, dq), $add(r, dr));
  };
  $M.neighbour = neighbour;
  neighbours = (h) => {
    let q, r;
    {
      const $7 = to_axial(h);
      const $8 = $u($7);
      q = $8[0];
      r = $8[1];
    }
    return (($9) => {
      const $r = [];
      let dq, dr;
      for (const $10 of $9) {
        const $11 = $u($10);
        dq = $11[0];
        dr = $11[1];
        $r.push(from_axial($add(q, dq), $add(r, dr)));
      }
      return $r;
    })(DIRS);
  };
  $M.neighbours = neighbours;
  direction = (a, b) => {
    let qa, ra, qb, rb;
    {
      const $12 = to_axial(a);
      const $13 = $u($12);
      qa = $13[0];
      ra = $13[1];
    }
    {
      const $14 = to_axial(b);
      const $15 = $u($14);
      qb = $15[0];
      rb = $15[1];
    }
    try {
      return $n.index(DIRS, [$sub(qb, qa), $sub(rb, ra)]);
    } catch ($e) {
      if (!$caught($e, ["ValueError"])) throw $e;
      return null;
    }
    return null;
  };
  $M.direction = direction;
  distance = (a, b) => {
    let qa, ra, qb, rb, dq, dr;
    {
      const $16 = to_axial(a);
      const $17 = $u($16);
      qa = $17[0];
      ra = $17[1];
    }
    {
      const $18 = to_axial(b);
      const $19 = $u($18);
      qb = $19[0];
      rb = $19[1];
    }
    { const $20 = $sub(qa, qb), $21 = $sub(ra, rb);
      dq = $20;
      dr = $21;
    }
    return Math.floor((($b.abs(dq) + $b.abs(dr)) + $b.abs($add(dq, dr))) / 2);
  };
  $M.distance = distance;
  ring = (h, n) => {
    let q, r, dq, dr, out, d, _;
    if ((n === 0)) {
      return [h];
    }
    {
      const $22 = to_axial(h);
      const $23 = $u($22);
      q = $23[0];
      r = $23[1];
    }
    {
      const $24 = $get(DIRS, 4);
      const $25 = $u($24);
      dq = $25[0];
      dr = $25[1];
    }
    { const $26 = $add(q, $mul(dq, n)), $27 = $add(r, $mul(dr, n));
      q = $26;
      r = $27;
    }
    out = [];
    for (let $28 = 0, $28e = 6; $28 < $28e; $28 += 1) {
      d = $28;
      for (let $29 = 0, $29e = n; $29 < $29e; $29 += 1) {
        _ = $29;
        $n.append(out, from_axial(q, r));
        { const $30 = $add(q, $get($get(DIRS, d), 0)), $31 = $add(r, $get($get(DIRS, d), 1));
          q = $30;
          r = $31;
        }
      }
    }
    return out;
  };
  $M.ring = ring;
  within = (h, n) => {
    let out, k;
    out = [];
    for (let $32 = 0, $32e = (n + 1); $32 < $32e; $32 += 1) {
      k = $32;
      $n.extend(out, ring(h, k));
    }
    return out;
  };
  $M.within = within;
  _round = (x, y, z) => {
    let rx, ry, rz, ex, ey, ez;
    { const $33 = $b.round(x), $34 = $b.round(y), $35 = $b.round(z);
      rx = $33;
      ry = $34;
      rz = $35;
    }
    { const $36 = Math.abs((rx - x)), $37 = Math.abs((ry - y)), $38 = Math.abs((rz - z));
      ex = $36;
      ey = $37;
      ez = $38;
    }
    if (((ex > ey) && (ex > ez))) {
      rx = (-ry - rz);
    } else if ((ey > ez)) {
      ry = (-rx - rz);
    }
    return [Math.trunc(rx), Math.trunc(ry)];
  };
  $M._round = _round;
  line = (a, b) => {
    let n, qa, ra, qb, rb, out, i, t, q, r;
    n = distance(a, b);
    if ((n === 0)) {
      return [a];
    }
    {
      const $39 = to_axial(a);
      const $40 = $u($39);
      qa = $40[0];
      ra = $40[1];
    }
    {
      const $41 = to_axial(b);
      const $42 = $u($41);
      qb = $42[0];
      rb = $42[1];
    }
    { const $43 = (qa + 1e-06), $44 = (ra + 2e-06);
      qa = $43;
      ra = $44;
    }
    out = [];
    for (let $45 = 0, $45e = (n + 1); $45 < $45e; $45 += 1) {
      i = $45;
      t = (i / n);
      q = $add(qa, $mul($sub(qb, qa), t));
      r = $add(ra, $mul($sub(rb, ra), t));
      $n.append(out, from_axial(..._round(q, r, (-q - r))));
    }
    return out;
  };
  $M.line = line;
  side = (a, b) => {
    return ($le(a, b) ? [a, b] : [b, a]);
  };
  $M.side = side;
  Geometry = $class("Geometry", null, {
    __init__: $f(function (dx, dy) {
      const self = this;
      { const $46 = dx, $47 = dy;
        self.dx = $46;
        self.dy = $47;
      }
      self.R = ($mul(dx, 2) / 3);
      self.r0 = Math.trunc($b.round(self.R));
      self._stamp();
      return null;
    }, ["dx", "dy"]),
    center: function (h) {
      const self = this;
      let c, r;
      {
        const $48 = h;
        const $49 = $u($48);
        c = $49[0];
        r = $49[1];
      }
      return [((1 + self.r0) + $mul(c, self.dx)), (((1 + Math.floor(self.dy / 2)) + $mul(r, self.dy)) + (Math.floor(self.dy / 2) * (c & 1)))];
    },
    size: function (cols, rows) {
      const self = this;
      return [($add($mul((cols - 1), self.dx), $mul(2, self.r0)) + 3), (($mul(rows, self.dy) + Math.floor(self.dy / 2)) + 3)];
    },
    _key: function (px2, py2, h) {
      const self = this;
      let cx, cy, ddx, ddy;
      {
        const $50 = $n.center(self, h);
        const $51 = $u($50);
        cx = $51[0];
        cy = $51[1];
      }
      { const $52 = $sub(px2, $mul(2, cx)), $53 = $sub(py2, $mul(2, cy));
        ddx = $52;
        ddy = $53;
      }
      return [$add($mul(ddx, ddx), $mul(ddy, ddy)), cx, cy];
    },
    at: function (x, y) {
      const self = this;
      let c0, best, px2, py2, c, r0, r, k;
      c0 = Math.trunc(((((x - 1) - self.r0) / self.dx) + 0.5));
      best = null;
      { const $54 = ($mul(2, x) + 1), $55 = ($mul(2, y) + 1);
        px2 = $54;
        py2 = $55;
      }
      for (const $56 of [(c0 - 1), c0, (c0 + 1)]) {
        c = $56;
        r0 = Math.trunc((((((y - 1) - Math.floor(self.dy / 2)) - (Math.floor(self.dy / 2) * (c & 1))) / self.dy) + 0.5));
        for (const $57 of [(r0 - 1), r0, (r0 + 1)]) {
          r = $57;
          k = self._key(px2, py2, [c, r]);
          if (((best == null) || $lt(k, $get(best, 0)))) {
            best = [k, [c, r]];
          }
        }
      }
      return $get(best, 1);
    },
    _stamp: function () {
      const self = this;
      let h, cx, cy, inside, rx, ry, y, rows, x, lo, hi;
      h = [4, 4];
      {
        const $58 = $n.center(self, h);
        const $59 = $u($58);
        cx = $59[0];
        cy = $59[1];
      }
      inside = new $S();
      { const $60 = (self.r0 + 2), $61 = (Math.floor(self.dy / 2) + 2);
        rx = $60;
        ry = $61;
      }
      for (let $62 = (cy - ry), $62e = ((cy + ry) + 1); $62 < $62e; $62 += 1) {
        y = $62;
        for (let $63 = (cx - rx), $63e = ((cx + rx) + 1); $63 < $63e; $63 += 1) {
          x = $63;
          if ($eq(self.at(x, y), h)) {
            inside.add([$sub(x, cx), $sub(y, cy)]);
          }
        }
      }
      rows = $d([]);
      for (const $64 of inside) {
        const $65 = $u($64);
        x = $65[0];
        y = $65[1];
        {
          const $66 = rows.get(y, [x, x]);
          const $67 = $u($66);
          lo = $67[0];
          hi = $67[1];
        }
        $set(rows, y, [$min2(lo, x), $max2(hi, x)]);
      }
      self.runs = $b.sorted((($68) => {
        const $r = [];
        let y, lo, hi;
        for (const $69 of $68) {
          const $70 = $u($69);
          y = $70[0];
          const $71 = $u($70[1]);
          lo = $71[0];
          hi = $71[1];
          $r.push([y, lo, ($sub(hi, lo) + 1)]);
        }
        return $r;
      })(rows.items()), null, null);
      self.edge = $b.sorted((($72) => {
        const $r = [];
        let x, y;
        for (const $73 of $72) {
          const $74 = $u($73);
          x = $74[0];
          y = $74[1];
          if (!((!$in([(x + 1), y], inside) || !$in([x, (y + 1)], inside)))) continue;
          $r.push([x, y]);
        }
        return $r;
      })(inside), null, null);
      self.inside = inside;
      self.top = $b.min((($75) => {
        const $r = [];
        let y, _;
        for (const $76 of $75) {
          const $77 = $u($76);
          y = $77[0];
          _ = $77[1];
          _ = $77[2];
          $r.push(y);
        }
        return $r;
      })(self.runs));
      self.left = $b.min((($78) => {
        const $r = [];
        let _, x;
        for (const $79 of $78) {
          const $80 = $u($79);
          _ = $80[0];
          x = $80[1];
          _ = $80[2];
          $r.push(x);
        }
        return $r;
      })(self.runs));
      self.width = $sub($b.max((($81) => {
        const $r = [];
        let _, x, n;
        for (const $82 of $81) {
          const $83 = $u($82);
          _ = $83[0];
          x = $83[1];
          n = $83[2];
          $r.push($add(x, n));
        }
        return $r;
      })(self.runs)), self.left);
      self.height = $b.len(self.runs);
      return null;
    },
    corners: function (h) {
      const self = this;
      let cx, cy, R, a, b;
      {
        const $84 = $n.center(self, h);
        const $85 = $u($84);
        cx = $85[0];
        cy = $85[1];
      }
      { const $86 = self.R, $87 = (self.dx / 3), $88 = (self.dy / 2);
        R = $86;
        a = $87;
        b = $88;
      }
      return [[$add(cx, R), cy], [(cx + a), (cy + b)], [(cx - a), (cy + b)], [$sub(cx, R), cy], [(cx - a), (cy - b)], [(cx + a), (cy - b)]];
    },
    side_line: function (h, d) {
      const self = this;
      let cs;
      cs = self.corners(h);
      return [$get(cs, $modn((4 + d), 6)), $get(cs, $modn((5 + d), 6))];
    },
  });
  $M.Geometry = Geometry;
},
gfx($req, $M) {
  let _font, BAYER4, bayer, rgb, mix, scale, ramp, Image, _TEXT_CACHE, SMALL, SYMBOLS, Surface, text_box;
  _font = $req("font");
  $M._font = _font;
  BAYER4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  $M.BAYER4 = BAYER4;
  bayer = (x, y) => {
    return (($get($get(BAYER4, (y & 3)), (x & 3)) + 0.5) / 16.0);
  };
  $M.bayer = bayer;
  rgb = (c) => {
    if (Array.isArray(c)) {
      return c;
    }
    c = $n.lstrip(c, "#");
    return [$b.int($slice(c, 0, 2), 16), $b.int($slice(c, 2, 4), 16), $b.int($slice(c, 4, 6), 16)];
  };
  $M.rgb = rgb;
  mix = (a, b, t) => {
    { const $1 = rgb(a), $2 = rgb(b);
      a = $1;
      b = $2;
    }
    return $b.tuple((() => {
      const $r = [];
      let i;
      for (let $4 = 0, $4e = 3; $4 < $4e; $4 += 1) {
        i = $4;
        $r.push(Math.max(0, Math.min(255, Math.trunc(($add($get(a, i), $mul($sub($get(b, i), $get(a, i)), t)) + 0.5)))));
      }
      return $r;
    })());
  };
  $M.mix = mix;
  scale = (c, f) => {
    c = rgb(c);
    return $b.tuple((($5) => {
      const $r = [];
      let v;
      for (const $6 of $5) {
        v = $6;
        $r.push(Math.max(0, Math.min(255, Math.trunc(($mul(v, f) + 0.5)))));
      }
      return $r;
    })(c));
  };
  $M.scale = scale;
  ramp = (...stops) => {
    const n = null;
    let out, i, t, j;
    stops = (($7) => {
      const $r = [];
      let s;
      for (const $8 of $7) {
        s = $8;
        $r.push(rgb(s));
      }
      return $r;
    })(stops);
    if (((n == null) || (n === $b.len(stops)))) {
      return stops;
    }
    out = [];
    for (let $9 = 0, $9e = n; $9 < $9e; $9 += 1) {
      i = $9;
      t = ((i / (n - 1)) * ($b.len(stops) - 1));
      j = Math.min(Math.trunc(t), ($b.len(stops) - 2));
      $n.append(out, mix($get(stops, j), $get(stops, (j + 1)), (t - j)));
    }
    return out;
  };
  $M.ramp = ramp;
  Image = $class("Image", null, {
    __init__: $f(function (w, h, rows) {
      const self = this;
      { const $10 = w, $11 = h, $12 = rows;
        self.w = $10;
        self.h = $11;
        self.rows = $12;
      }
      return null;
    }, ["w", "h", "rows"]),
    pixels: function () {
      const self = this;
      let px, y, runs, x0, b, i;
      px = $mul([null], $mul(self.w, self.h));
      { let $14n = 0; for (const $14 of $attr(self, "rows")) {
        y = $14n++;
        runs = $14;
        for (const $15 of runs) {
          const $16 = $u($15);
          x0 = $16[0];
          b = $16[1];
          for (let $17 = 0, $17e = Math.floor($b.len(b) / 3); $17 < $17e; $17 += 1) {
            i = $17;
            $set(px, ($add($mul(y, self.w), x0) + i), [$get(b, (3 * i)), $get(b, ((3 * i) + 1)), $get(b, ((3 * i) + 2))]);
          }
        }
      } }
      return px;
    },
    scaled: function (nw, nh) {
      const self = this;
      let src, w, h, xs, out, y, sy;
      { const $18 = Math.max(1, $b.int(nw)), $19 = Math.max(1, $b.int(nh));
        nw = $18;
        nh = $19;
      }
      src = self.pixels();
      { const $20 = self.w, $21 = self.h;
        w = $20;
        h = $21;
      }
      xs = (() => {
        const $r = [];
        let x;
        for (let $23 = 0, $23e = nw; $23 < $23e; $23 += 1) {
          x = $23;
          $r.push(Math.min((w - 1), Math.trunc(($mul((x + 0.5), w) / nw))));
        }
        return $r;
      })();
      out = [];
      for (let $24 = 0, $24e = nh; $24 < $24e; $24 += 1) {
        y = $24;
        sy = $mul(Math.min((h - 1), Math.trunc(($mul((y + 0.5), h) / nh))), w);
        $n.extend(out, (($25) => {
          const $r = [];
          let sx;
          for (const $26 of $25) {
            sx = $26;
            $r.push($get(src, $add(sy, sx)));
          }
          return $r;
        })(xs));
      }
      return Image.from_pixels(nw, nh, out);
    },
    flipped: function () {
      const self = this;
      let px, w, out, y, row;
      px = self.pixels();
      w = self.w;
      out = [];
      for (let $27 = 0, $27e = self.h; $27 < $27e; $27 += 1) {
        y = $27;
        row = $slice(px, $mul(y, w), $mul((y + 1), w));
        $n.extend(out, $b.reversed(row));
      }
      return Image.from_pixels(w, self.h, out);
    },
    shaded: function (f, fog = [0, 0, 0], dither = true) {
      const self = this;
      let px, w, steps, out, i, c, t, k, ff;
      if ((f >= 0.999)) {
        return self;
      }
      fog = rgb(fog);
      px = self.pixels();
      w = self.w;
      steps = 8;
      out = [];
      { let $28n = 0; for (const $28 of px) {
        i = $28n++;
        c = $28;
        if ((c == null)) {
          $n.append(out, null);
          continue;
        }
        if ($T(dither)) {
          t = $mul(f, steps);
          k = $b.int(t);
          if (((t - k) > bayer($modn(i, w), Math.floor(i / w)))) {
            k = (k + 1);
          }
          ff = Math.min(1.0, (k / steps));
        } else {
          ff = f;
        }
        $n.append(out, mix(fog, c, ff));
      } }
      return Image.from_pixels(w, self.h, out);
    },
  });
  Image.from_pixels = function (w, h, px) {
      const cls = this;
      let rows, y, base, runs, x, x0, parts;
      rows = [];
      for (let $13 = 0, $13e = h; $13 < $13e; $13 += 1) {
        y = $13;
        base = $mul(y, w);
        runs = [];
        x = 0;
        while ((x < w)) {
          if (($get(px, (base + x)) == null)) {
            x = (x + 1);
            continue;
          }
          x0 = x;
          parts = [];
          while (((x < w) && ($get(px, (base + x)) != null))) {
            $n.append(parts, $b.bytes($get(px, (base + x))));
            x = (x + 1);
          }
          $n.append(runs, [x0, $n.join($bytes([]), parts)]);
        }
        $n.append(rows, runs);
      }
      return cls(w, h, rows);
    };
  $M.Image = Image;
  _TEXT_CACHE = $d([]);
  $M._TEXT_CACHE = _TEXT_CACHE;
  SMALL = 0.7;
  $M.SMALL = SMALL;
  SYMBOLS = $b.str_maketrans($d(["\u0001", "↑", "\u0002", "→", "\u0003", "↓", "\u0004", "←", "\u0005", "♥", "\u0006", "●", "\u0007", "☠", "\b", "/", "\u000b", "+"]));
  $M.SYMBOLS = SYMBOLS;
  Surface = $class("Surface", null, {
    __init__: $f(function (w, h, color = [0, 0, 0]) {
      const self = this;
      { const $29 = w, $30 = h;
        self.w = $29;
        self.h = $30;
      }
      self.buf = $b.bytearray($mul($b.bytes(rgb(color)), $mul(w, h)));
      self.clip = [0, 0, w, h];
      self._text_cache = _TEXT_CACHE;
      self.texts = null;
      return null;
    }, ["w", "h", "color"]),
    set_clip: function (x = 0, y = 0, w = null, h = null) {
      const self = this;
      if ((w == null)) {
        self.clip = [0, 0, self.w, self.h];
      } else {
        self.clip = [$max2(0, x), $max2(0, y), $min2(self.w, $add(x, w)), $min2(self.h, $add(y, h))];
      }
      return null;
    },
    fill: function (color) {
      const self = this;
      $put(self.buf, null, null, null, $mul($b.bytes(rgb(color)), $mul(self.w, self.h)));
      if ($T(self.texts)) {
        $put(self.texts, null, null, null, []);
      }
      return null;
    },
    cover: function (x, y, w, h) {
      const self = this;
      let x1, y1, keep, t, tx, ty, tw, th;
      if ((!$T(self.texts) || (w < 6) || (h < 6))) {
        return null;
      }
      { const $31 = $add(x, w), $32 = $add(y, h);
        x1 = $31;
        y1 = $32;
      }
      keep = [];
      for (const $33 of self.texts) {
        t = $33;
        {
          const $34 = text_box(t);
          const $35 = $u($34);
          tx = $35[0];
          ty = $35[1];
          tw = $35[2];
          th = $35[3];
        }
        if (($lt(tx, x1) && $gt($add(tx, tw), x) && $lt(ty, y1) && $gt($add(ty, th), y))) {
          continue;
        }
        $n.append(keep, t);
      }
      $put(self.texts, null, null, null, keep);
      return null;
    },
    rect: function (x, y, w, h, color) {
      const self = this;
      let cx0, cy0, cx1, cy1, x0, y0, x1, y1, row, W3, n, yy, o;
      {
        const $36 = $attr(self, "clip");
        const $37 = $u($36);
        cx0 = $37[0];
        cy0 = $37[1];
        cx1 = $37[2];
        cy1 = $37[3];
      }
      { const $38 = $max2(x, cx0), $39 = $max2(y, cy0);
        x0 = $38;
        y0 = $39;
      }
      { const $40 = $min2($add(x, w), cx1), $41 = $min2($add(y, h), cy1);
        x1 = $40;
        y1 = $41;
      }
      if (($ge(x0, x1) || $ge(y0, y1))) {
        return null;
      }
      if ($T(self.texts)) {
        self.cover(x0, y0, $sub(x1, x0), $sub(y1, y0));
      }
      row = $mul($b.bytes(rgb(color)), $sub(x1, x0));
      W3 = $mul(self.w, 3);
      n = $b.len(row);
      for (let $42 = y0, $42e = y1; $42 < $42e; $42 += 1) {
        yy = $42;
        o = $add($mul(yy, W3), $mul(x0, 3));
        $put(self.buf, o, (o + n), null, row);
      }
      return null;
    },
    frame: function (x, y, w, h, color, t = 1) {
      const self = this;
      self.rect(x, y, w, t, color);
      self.rect(x, $sub($add(y, h), t), w, t, color);
      self.rect(x, y, t, h, color);
      self.rect($sub($add(x, w), t), y, t, h, color);
      return null;
    },
    bevel: function (x, y, w, h, light, dark, t = 1) {
      const self = this;
      self.rect(x, y, w, t, light);
      self.rect(x, y, t, h, light);
      self.rect(x, $sub($add(y, h), t), w, t, dark);
      self.rect($sub($add(x, w), t), y, t, h, dark);
      return null;
    },
    pixel: function (x, y, color) {
      const self = this;
      let cx0, cy0, cx1, cy1, o;
      {
        const $43 = $attr(self, "clip");
        const $44 = $u($43);
        cx0 = $44[0];
        cy0 = $44[1];
        cx1 = $44[2];
        cy1 = $44[3];
      }
      if ((($le(cx0, x) && $lt(x, cx1)) && ($le(cy0, y) && $lt(y, cy1)))) {
        o = $mul($add($mul(y, self.w), x), 3);
        $put(self.buf, o, (o + 3), null, $b.bytes(rgb(color)));
      }
      return null;
    },
    line: function (x0, y0, x1, y1, color) {
      const self = this;
      let dx, dy, sx, sy, err, c, e2;
      { const $45 = $b.int(x0), $46 = $b.int(y0), $47 = $b.int(x1), $48 = $b.int(y1);
        x0 = $45;
        y0 = $46;
        x1 = $47;
        y1 = $48;
      }
      { const $49 = $b.abs($sub(x1, x0)), $50 = -($b.abs($sub(y1, y0)));
        dx = $49;
        dy = $50;
      }
      sx = ($lt(x0, x1) ? 1 : -1);
      sy = ($lt(y0, y1) ? 1 : -1);
      err = (dx + dy);
      c = rgb(color);
      while (true) {
        self.pixel(x0, y0, c);
        if (($eq(x0, x1) && $eq(y0, y1))) {
          break;
        }
        e2 = (2 * err);
        if ((e2 >= dy)) {
          err = (err + dy);
          x0 = (x0 + sx);
        }
        if ((e2 <= dx)) {
          err = (err + dx);
          y0 = (y0 + sy);
        }
      }
      return null;
    },
    translate: function (x, y, w, h, table) {
      const self = this;
      let cx0, cy0, cx1, cy1, x0, y0, x1, y1, W3, yy, o, e;
      {
        const $51 = $attr(self, "clip");
        const $52 = $u($51);
        cx0 = $52[0];
        cy0 = $52[1];
        cx1 = $52[2];
        cy1 = $52[3];
      }
      { const $53 = $max2(x, cx0), $54 = $max2(y, cy0);
        x0 = $53;
        y0 = $54;
      }
      { const $55 = $min2($add(x, w), cx1), $56 = $min2($add(y, h), cy1);
        x1 = $55;
        y1 = $56;
      }
      if (($ge(x0, x1) || $ge(y0, y1))) {
        return null;
      }
      W3 = $mul(self.w, 3);
      for (let $57 = y0, $57e = y1; $57 < $57e; $57 += 1) {
        yy = $57;
        o = $add($mul(yy, W3), $mul(x0, 3));
        e = $add(o, $mul($sub(x1, x0), 3));
        $put(self.buf, o, e, null, $n.translate($slice(self.buf, o, e), table));
      }
      return null;
    },
    darken: function (x, y, w, h, f) {
      const self = this;
      $n.translate(self, x, y, w, h, $b.bytes((() => {
        const $r = [];
        let i;
        for (let $59 = 0, $59e = 256; $59 < $59e; $59 += 1) {
          i = $59;
          $r.push($b.int($mul(i, f)));
        }
        return $r;
      })()));
      return null;
    },
    get: function (x, y, w, h) {
      const self = this;
      let W3;
      W3 = $mul(self.w, 3);
      return $n.join($bytes([]), (() => {
        const $r = [];
        let yy;
        for (let $61 = y, $61e = $add(y, h); $61 < $61e; $61 += 1) {
          yy = $61;
          $r.push($b.bytes($slice(self.buf, $mul($add($mul(yy, self.w), x), 3), $mul($add($add($mul(yy, self.w), x), w), 3))));
        }
        return $r;
      })());
    },
    put: function (x, y, w, h, data) {
      const self = this;
      let W3, n, j, yy, o;
      if ($T(self.texts)) {
        self.cover(x, y, w, h);
      }
      W3 = $mul(self.w, 3);
      n = $mul(w, 3);
      for (let $62 = 0, $62e = h; $62 < $62e; $62 += 1) {
        j = $62;
        yy = (y + j);
        if (((0 <= yy) && (yy < self.h))) {
          o = $add($mul(yy, W3), $mul(x, 3));
          $put(self.buf, o, $add(o, n), null, $view(data, $mul(j, n), $mul((j + 1), n)));
        }
      }
      return null;
    },
    blit: function (img, x, y) {
      const self = this;
      let cx0, cy0, cx1, cy1, W3, buf, j, runs, yy, base, rx, b, sx, n, a, e, o;
      {
        const $63 = $attr(self, "clip");
        const $64 = $u($63);
        cx0 = $64[0];
        cy0 = $64[1];
        cx1 = $64[2];
        cy1 = $64[3];
      }
      { const $65 = $b.int(x), $66 = $b.int(y);
        x = $65;
        y = $66;
      }
      if ($T(self.texts)) {
        self.cover($max2(x, cx0), $max2(y, cy0), $sub($min2($add(x, img.w), cx1), $max2(x, cx0)), $sub($min2($add(y, img.h), cy1), $max2(y, cy0)));
      }
      W3 = $mul(self.w, 3);
      buf = self.buf;
      { let $67n = 0; for (const $67 of $attr(img, "rows")) {
        j = $67n++;
        runs = $67;
        yy = (y + j);
        if (((yy < cy0) || (yy >= cy1))) {
          continue;
        }
        base = $mul(yy, W3);
        for (const $68 of runs) {
          const $69 = $u($68);
          rx = $69[0];
          b = $69[1];
          sx = $add(x, rx);
          n = Math.floor($b.len(b) / 3);
          { const $70 = 0, $71 = n;
            a = $70;
            e = $71;
          }
          if ($lt(sx, cx0)) {
            a = $sub(cx0, sx);
          }
          if (((sx + n) > cx1)) {
            e = $sub(cx1, sx);
          }
          if ($ge(a, e)) {
            continue;
          }
          o = $add(base, $mul($add(sx, a), 3));
          $put(buf, o, $add(o, $mul($sub(e, a), 3)), null, $view(b, $mul(a, 3), $mul(e, 3)));
        }
      } }
      return null;
    },
    blit_rows: function (ox, oy, rows) {
      const self = this;
      let W3, buf, y, x, b, o;
      W3 = $mul(self.w, 3);
      buf = self.buf;
      for (const $72 of rows) {
        const $73 = $u($72);
        y = $73[0];
        x = $73[1];
        b = $73[2];
        o = $add($mul($add(oy, y), W3), $mul($add(ox, x), 3));
        $put(buf, o, (o + $b.len(b)), null, b);
      }
      return null;
    },
    text_image: function (s, color, shadow = null, scale = 1) {
      const self = this;
      let key, img, w, h, px, layers, off, col, x, ch, gw, runs, gx, gy, n, yy, row, xx;
      key = [s, color, shadow, scale];
      img = self._text_cache.get(key);
      if ((img != null)) {
        return img;
      }
      if (($b.len(self._text_cache) > 3000)) {
        $n.clear(self._text_cache);
      }
      w = ($max2(1, _font.width(s, scale)) + ($T(shadow) ? 1 : 0));
      h = ($mul(_font.HEIGHT, scale) + ($T(shadow) ? 1 : 0));
      px = $mul([null], (w * h));
      layers = [];
      if ($T(shadow)) {
        $n.append(layers, [1, rgb(shadow)]);
      }
      $n.append(layers, [0, rgb(color)]);
      for (const $74 of layers) {
        const $75 = $u($74);
        off = $75[0];
        col = $75[1];
        x = 0;
        for (const $76 of s) {
          ch = $76;
          {
            const $77 = _font.glyph(ch);
            const $78 = $u($77);
            gw = $78[0];
            runs = $78[1];
          }
          for (const $79 of runs) {
            const $80 = $u($79);
            gx = $80[0];
            gy = $80[1];
            n = $80[2];
            for (let $81 = $mul(gy, scale), $81e = $mul((gy + 1), scale); $81 < $81e; $81 += 1) {
              yy = $81;
              row = ((yy + off) * w);
              for (let $82 = $mul((x + gx), scale), $82e = $mul(((x + gx) + n), scale); $82 < $82e; $82 += 1) {
                xx = $82;
                $set(px, ((row + xx) + off), col);
              }
            }
          }
          x = (x + (gw + 1));
        }
      }
      img = Image.from_pixels(w, h, px);
      $set(self._text_cache, key, img);
      return img;
    },
    text: $f(function (x, y, s, color, shadow = null, scale = 1, align = "left") {
      const self = this;
      let img, w, cx0, cy0, cx1, cy1, mx, my;
      if (!$T(s)) {
        return 0;
      }
      color = rgb(color);
      shadow = ($T(shadow) ? rgb(shadow) : null);
      if ((self.texts != null)) {
        w = _font.width(s, scale);
        if ((align === "center")) {
          x = (x - Math.floor(w / 2));
        } else if ((align === "right")) {
          x = $sub(x, w);
        }
        {
          const $83 = $attr(self, "clip");
          const $84 = $u($83);
          cx0 = $84[0];
          cy0 = $84[1];
          cx1 = $84[2];
          cy1 = $84[3];
        }
        { const $85 = (x + (w / 2)), $86 = (y + ($mul(_font.HEIGHT, scale) / 2));
          mx = $85;
          my = $86;
        }
        if ((((cx0 <= mx) && (mx < cx1)) && ((cy0 <= my) && (my < cy1)))) {
          $n.append(self.texts, [$b.int(x), $b.int(y), $n.translate(s, SYMBOLS), color, shadow, scale]);
        }
        return w;
      }
      if ((scale !== $b.int(scale))) {
        scale = 1;
      }
      img = self.text_image(s, color, shadow, scale);
      if ((align === "center")) {
        x = (x - Math.floor(img.w / 2));
      } else if ((align === "right")) {
        x = $sub(x, img.w);
      }
      self.blit(img, x, y);
      return img.w;
    }, ["x", "y", "s", "color", "shadow", "scale", "align"]),
    ppm: function () {
      const self = this;
      return $add($mod($bytes([80, 54, 32, 37, 100, 32, 37, 100, 32, 50, 53, 53, 32]), [self.w, self.h]), $b.bytes(self.buf));
    },
  });
  $M.Surface = Surface;
  text_box = (t) => {
    let x, y, s, color, shadow, scale;
    {
      const $87 = t;
      const $88 = $u($87);
      x = $88[0];
      y = $88[1];
      s = $88[2];
      color = $88[3];
      shadow = $88[4];
      scale = $88[5];
    }
    return [x, y, (_font.width(s, scale) + 1), ($b.int($mul(_font.HEIGHT, scale)) + 1)];
  };
  $M.text_box = text_box;
},
font($req, $M) {
  let HEIGHT, LINE, GLYPHS, UP, RIGHT, DOWN, LEFT, HEART, COIN, SKULL, _build, FONT, glyph, _metrics, _widths, set_metrics, forget_widths, width, wrap;
  HEIGHT = 9;
  $M.HEIGHT = HEIGHT;
  LINE = 11;
  $M.LINE = LINE;
  GLYPHS = $d(["A", [0, ".###./#...#/#...#/#####/#...#/#...#/#...#"], "B", [0, "####./#...#/#...#/####./#...#/#...#/####."], "C", [0, ".###./#...#/#..../#..../#..../#...#/.###."], "D", [0, "####./#...#/#...#/#...#/#...#/#...#/####."], "E", [0, "#####/#..../#..../####./#..../#..../#####"], "F", [0, "#####/#..../#..../####./#..../#..../#...."], "G", [0, ".###./#...#/#..../#.###/#...#/#...#/.####"], "H", [0, "#...#/#...#/#...#/#####/#...#/#...#/#...#"], "I", [0, "###/.#./.#./.#./.#./.#./###"], "J", [0, "..###/...#./...#./...#./#..#./#..#./.##.."], "K", [0, "#...#/#..#./#.#../##.../#.#../#..#./#...#"], "L", [0, "#..../#..../#..../#..../#..../#..../#####"], "M", [0, "#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#"], "N", [0, "#...#/##..#/#.#.#/#..##/#...#/#...#/#...#"], "O", [0, ".###./#...#/#...#/#...#/#...#/#...#/.###."], "P", [0, "####./#...#/#...#/####./#..../#..../#...."], "Q", [0, ".###./#...#/#...#/#...#/#.#.#/#..#./.##.#"], "R", [0, "####./#...#/#...#/####./#.#../#..#./#...#"], "S", [0, ".###./#...#/#..../.###./....#/#...#/.###."], "T", [0, "#####/..#../..#../..#../..#../..#../..#.."], "U", [0, "#...#/#...#/#...#/#...#/#...#/#...#/.###."], "V", [0, "#...#/#...#/#...#/#...#/.#.#./.#.#./..#.."], "W", [0, "#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#"], "X", [0, "#...#/#...#/.#.#./..#../.#.#./#...#/#...#"], "Y", [0, "#...#/#...#/.#.#./..#../..#../..#../..#.."], "Z", [0, "#####/....#/...#./..#../.#.../#..../#####"], "a", [2, ".###./....#/.####/#...#/.####"], "b", [0, "#..../#..../####./#...#/#...#/#...#/####."], "c", [2, ".###./#..../#..../#...#/.###."], "d", [0, "....#/....#/.####/#...#/#...#/#...#/.####"], "e", [2, ".###./#...#/#####/#..../.###."], "f", [0, "..##/.#../.#../###./.#../.#../.#.."], "g", [2, ".####/#...#/#...#/#...#/.####/....#/.###."], "h", [0, "#..../#..../####./#...#/#...#/#...#/#...#"], "i", [0, ".#./.../##./.#./.#./.#./###"], "j", [0, "...#/..../..##/...#/...#/...#/...#/#..#/.##."], "k", [0, "#.../#.../#..#/#.#./##../#.#./#..#"], "l", [0, "##./.#./.#./.#./.#./.#./###"], "m", [2, "##.#./#.#.#/#.#.#/#.#.#/#...#"], "n", [2, "#.##./##..#/#...#/#...#/#...#"], "o", [2, ".###./#...#/#...#/#...#/.###."], "p", [2, "####./#...#/#...#/#...#/####./#..../#...."], "q", [2, ".####/#...#/#...#/#...#/.####/....#/....#"], "r", [2, "#.##./##..#/#..../#..../#...."], "s", [2, ".####/#..../.###./....#/####."], "t", [0, ".#../.#../###./.#../.#../.#.#/..#."], "u", [2, "#...#/#...#/#...#/#..##/.##.#"], "v", [2, "#...#/#...#/#...#/.#.#./..#.."], "w", [2, "#...#/#...#/#.#.#/#.#.#/.#.#."], "x", [2, "#...#/.#.#./..#../.#.#./#...#"], "y", [2, "#...#/#...#/#...#/#...#/.####/....#/.###."], "z", [2, "#####/...#./..#../.#.../#####"], "0", [0, ".###./#...#/#..##/#.#.#/##..#/#...#/.###."], "1", [0, "..#../.##../..#../..#../..#../..#../.###."], "2", [0, ".###./#...#/....#/...#./..#../.#.../#####"], "3", [0, "#####/...#./..#../...#./....#/#...#/.###."], "4", [0, "...#./..##./.#.#./#..#./#####/...#./...#."], "5", [0, "#####/#..../####./....#/....#/#...#/.###."], "6", [0, "..##./.#.../#..../####./#...#/#...#/.###."], "7", [0, "#####/....#/...#./..#../.#.../.#.../.#..."], "8", [0, ".###./#...#/#...#/.###./#...#/#...#/.###."], "9", [0, ".###./#...#/#...#/.####/....#/...#./.##.."], " ", [0, "..."], "!", [0, "#/#/#/#/#/./#"], "\"", [0, "#.#/#.#"], "#", [0, ".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#."], "$", [0, "..#../.####/#.#../.###./..#.#/####./..#.."], "%", [0, "##..#/##..#/...#./..#../.#.../#..##/#..##"], "&", [0, ".##../#..#./#.#../.#.../#.#.#/#..#./.##.#"], "'", [0, "#/#"], "(", [0, "..#/.#./#../#../#../.#./..#"], ")", [0, "#../.#./..#/..#/..#/.#./#.."], "*", [1, "..#../#.#.#/.###./#.#.#/..#.."], "+", [1, "..#../..#../#####/..#../..#.."], ",", [5, ".#/.#/#."], "-", [3, "####"], ".", [6, "#"], "/", [0, "....#/...#./...#./..#../.#.../.#.../#...."], ":", [2, "#/./././#"], ";", [2, ".#/../../../.#/#."], "<", [0, "...#/..#./.#../#.../.#../..#./...#"], "=", [2, "#####/...../#####"], ">", [0, "#.../.#../..#./...#/..#./.#../#..."], "?", [0, ".###./#...#/....#/...#./..#../...../..#.."], "@", [0, ".###./#...#/#.###/#.#.#/#.###/#..../.###."], "[", [0, "###/#../#../#../#../#../###"], "\\", [0, "#..../.#.../.#.../..#../...#./...#./....#"], "]", [0, "###/..#/..#/..#/..#/..#/###"], "^", [0, "..#../.#.#./#...#"], "_", [7, "#####"], "`", [0, "#./.#"], "{", [0, "..##/.#../.#../#.../.#../.#../..##"], "|", [0, "#/#/#/#/#/#/#/#/#"], "}", [0, "##../..#./..#./...#/..#./..#./##.."], "~", [2, ".##.#/#.##."], "\u0001", [0, "..#../.###./#.#.#/..#../..#../..#../..#.."], "\u0002", [0, "...#../....#./######/....#./...#.."], "\u0003", [0, "..#../..#../..#../..#../#.#.#/.###./..#.."], "\u0004", [0, "..#.../.#..../######/.#..../..#..."], "\u0005", [1, ".#.#./#####/#####/.###./..#.."], "\u0006", [1, ".###./##.##/#.#.#/##.##/.###."], "\u0007", [0, ".###./#####/#.#.#/#####/.###./.#.#."], "\b", [0, "...#/..#./.#../##../##.."], "\u000b", [1, ".#./###/.#."]]);
  $M.GLYPHS = GLYPHS;
  { const $1 = "\u0001", $2 = "\u0002", $3 = "\u0003", $4 = "\u0004", $5 = "\u0005", $6 = "\u0006", $7 = "\u0007";
    UP = $1;
    RIGHT = $2;
    DOWN = $3;
    LEFT = $4;
    HEART = $5;
    COIN = $6;
    SKULL = $7;
  }
  $M.UP = UP;
  $M.RIGHT = RIGHT;
  $M.DOWN = DOWN;
  $M.LEFT = LEFT;
  $M.HEART = HEART;
  $M.COIN = COIN;
  $M.SKULL = SKULL;
  _build = () => {
    let out, ch, top, art, rows, w, bits, i, r, runs, y, x, x0;
    out = $d([]);
    for (const $8 of GLYPHS.items()) {
      const $9 = $u($8);
      ch = $9[0];
      const $10 = $u($9[1]);
      top = $10[0];
      art = $10[1];
      rows = $n.split(art, "/");
      w = $b.max((($11) => {
        const $r = [];
        let r;
        for (const $12 of $11) {
          r = $12;
          $r.push($b.len(r));
        }
        return $r;
      })(rows));
      bits = $mul([""], HEIGHT);
      { let $13n = 0; for (const $13 of rows) {
        i = $13n++;
        r = $13;
        if (((top + i) < HEIGHT)) {
          $set(bits, (top + i), $n.ljust(r, w, "."));
        }
      } }
      runs = [];
      { let $14n = 0; for (const $14 of bits) {
        y = $14n++;
        r = $14;
        x = 0;
        while ((x < $b.len(r))) {
          if (($get(r, x) === "#")) {
            x0 = x;
            while (((x < $b.len(r)) && ($get(r, x) === "#"))) {
              x = (x + 1);
            }
            $n.append(runs, [x0, y, (x - x0)]);
          } else {
            x = (x + 1);
          }
        }
      } }
      $set(out, ch, [w, runs]);
    }
    return out;
  };
  $M._build = _build;
  FONT = _build();
  $M.FONT = FONT;
  glyph = (ch) => {
    let g, unicodedata, base;
    g = FONT.get(ch);
    if ((g == null)) {
      unicodedata = $req("unicodedata");
      base = $slice(unicodedata.normalize("NFKD", ch), null, 1);
      g = $or(FONT.get(base), () => $get(FONT, "?"));
      $set(FONT, ch, g);
    }
    return g;
  };
  $M.glyph = glyph;
  _metrics = null;
  $M._metrics = _metrics;
  _widths = $d([]);
  $M._widths = _widths;
  set_metrics = (fn) => {
    if ((fn !== _metrics)) {
      _metrics = fn;
      $n.clear(_widths);
    }
    return null;
  };
  $M.set_metrics = set_metrics;
  forget_widths = () => {
    $n.clear(_widths);
    return null;
  };
  $M.forget_widths = forget_widths;
  width = (s, scale = 1) => {
    let key, w;
    if (!$T(s)) {
      return 0;
    }
    if ((_metrics != null)) {
      key = [s, scale];
      w = _widths.get(key);
      if ((w == null)) {
        if (($b.len(_widths) > 5000)) {
          $n.clear(_widths);
        }
        {
          const $15 = Math.trunc($b.round(_metrics(s, scale)));
          w = $15;
          $set(_widths, key, $15);
        }
      }
      return w;
    }
    return $b.int($mul(($b.sum((($16) => {
      const $r = [];
      let c;
      for (const $17 of $16) {
        c = $17;
        $r.push(($get(glyph(c), 0) + 1));
      }
      return $r;
    })(s)) - 1), scale));
  };
  $M.width = width;
  wrap = (text, maxw, scale = 1) => {
    let lines, para, words, line, w, trial;
    lines = [];
    for (const $18 of $n.split(text, "\n")) {
      para = $18;
      words = $n.split(para, " ");
      line = "";
      for (const $19 of words) {
        w = $19;
        trial = (!$T(line) ? w : $add((line + " "), w));
        if (($le(width(trial, scale), maxw) || !$T(line))) {
          line = trial;
        } else {
          $n.append(lines, line);
          line = w;
        }
      }
      $n.append(lines, line);
    }
    return lines;
  };
  $M.wrap = wrap;
},
textfont($req, $M) {
  let SIZE, CAPS, spec, pixels;
  SIZE = 9.6;
  $M.SIZE = SIZE;
  CAPS = 0.71;
  $M.CAPS = CAPS;
  spec = (gdef) => {
    let d;
    d = $d(["family", null, "size", 1.0, "bold", false]);
    d.update($or($getattr(gdef, "FONT", $d([])), () => $d([])));
    return d;
  };
  $M.spec = spec;
  pixels = (scale, zoom, factor = 1.0) => {
    return Math.max(5, Math.trunc($b.round($mul($mul($mul(SIZE, factor), scale), zoom))));
  };
  $M.pixels = pixels;
},
terrain($req, $M) {
  let math, rgb, mix, scale, TERRAIN, SIDES, ROADS, merge, TILE, PATTERNS, pattern, hsh, jitter_points, Canvas, p_plain, p_grass, p_fields, _tree, p_trees, p_pines, p_hills, p_rough, p_marsh, p_water, _buildings, p_town, p_city, p_snow, _tiles, tile, swatch;
  math = $req("math");
  $M.math = math;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  scale = $req("gfx").scale;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.scale = scale;
  TERRAIN = $d(["clear", $d(["name", "Clear", "colour", "#9cbf68", "ink", "#7fa452", "pattern", "grass", "edge", "#6e8f45", "z", 0, "move", $d(["foot", 1, "track", 1, "wheel", 1]), "shift", 0, "open", true, "los", true]), "fields", $d(["name", "Fields", "colour", "#b4c46e", "ink", "#98ab58", "pattern", "fields", "edge", "#7a8a40", "z", 1, "move", $d(["foot", 1, "track", 1, "wheel", 2]), "shift", 0, "open", true, "los", true]), "woods", $d(["name", "Woods", "colour", "#4e7a34", "ink", "#2f5420", "pattern", "trees", "edge", "#1f3a14", "z", 5, "move", $d(["foot", 2, "track", 3, "wheel", 4]), "shift", -1, "open", false, "los", false]), "forest", $d(["name", "Forest", "colour", "#2f5a26", "ink", "#1b3a16", "pattern", "pines", "edge", "#102a0c", "z", 6, "move", $d(["foot", 2, "track", 4, "wheel", null]), "shift", -1, "open", false, "los", false]), "hills", $d(["name", "Hills", "colour", "#b9a66a", "ink", "#8a7446", "pattern", "hills", "edge", "#6e5a30", "z", 3, "move", $d(["foot", 2, "track", 2, "wheel", 3]), "shift", -1, "open", false, "los", true]), "rough", $d(["name", "Rough", "colour", "#a89a72", "ink", "#6e6248", "pattern", "rough", "edge", "#5e543a", "z", 4, "move", $d(["foot", 2, "track", 3, "wheel", null]), "shift", -1, "open", false, "los", true]), "marsh", $d(["name", "Marsh", "colour", "#7fa07a", "ink", "#4a7a9a", "pattern", "marsh", "edge", "#3e6a6a", "z", 2, "move", $d(["foot", 3, "track", null, "wheel", null]), "shift", 0, "open", false, "los", true]), "town", $d(["name", "Town", "colour", "#b8b098", "ink", "#8a3a2a", "pattern", "town", "edge", "#5a5048", "z", 7, "move", $d(["foot", 1, "track", 1, "wheel", 1]), "shift", -1, "open", false, "los", false]), "city", $d(["name", "City", "colour", "#a09a8c", "ink", "#6a5a52", "pattern", "city", "edge", "#3a342e", "z", 8, "move", $d(["foot", 1, "track", 2, "wheel", 1]), "shift", -2, "open", false, "los", false, "stand", true]), "water", $d(["name", "Water", "colour", "#3a6aa8", "ink", "#6a9ad0", "pattern", "water", "edge", "#20406a", "z", 9, "move", $d([]), "shift", 0, "open", false, "los", true, "impassable", true])]);
  $M.TERRAIN = TERRAIN;
  SIDES = $d(["stream", $d(["name", "Stream", "colour", "#4a86c8", "width", 1, "cost", $d(["foot", 1, "track", 1, "wheel", 1]), "halve", false]), "river", $d(["name", "River", "colour", "#3a74c0", "width", 2, "cost", $d(["foot", 2, "track", 3, "wheel", 3]), "halve", true]), "major", $d(["name", "Major river", "colour", "#2e64b0", "width", 3, "cost", $d(["foot", null, "track", null, "wheel", null]), "halve", true]), "wall", $d(["name", "Stone wall", "colour", "#a8a498", "width", 2, "cost", $d(["foot", 1, "track", 1, "wheel", 2]), "halve", false, "shift", -1]), "fence", $d(["name", "Fence", "colour", "#5a4024", "width", 1, "posts", true, "cost", $d(["foot", 1, "track", 1, "wheel", 1]), "halve", false])]);
  $M.SIDES = SIDES;
  ROADS = $d(["road", $d(["name", "Road", "colour", "#d8c8a0", "edge", "#4a3a28", "width", 2, "cost", $d(["foot", 0.5, "track", 0.5, "wheel", 0.5])]), "trail", $d(["name", "Trail", "colour", "#c8b088", "edge", "#6a5438", "width", 1, "cost", $d(["foot", 1, "track", 1, "wheel", 1])]), "rail", $d(["name", "Railway", "colour", "#2a2622", "edge", "#2a2622", "width", 1, "cost", $d(["foot", 1, "track", 1, "wheel", 1]), "ties", true])]);
  $M.ROADS = ROADS;
  merge = (stock, changes, base = "clear") => {
    let out, name, spec, d, m;
    out = (($1) => {
      const $r = new $D();
      let k, v;
      for (const $2 of $1) {
        const $3 = $u($2);
        k = $3[0];
        v = $3[1];
        $r.set(k, $dict(v));
      }
      return $r;
    })(stock.items());
    for (const $4 of ($T(changes) ? changes : $d([])).items()) {
      const $5 = $u($4);
      name = $5[0];
      spec = $5[1];
      d = $dict($or(out.get(name), () => $or(out.get(base), () => $d([]))));
      d.update(spec);
      if (($in("move", spec) && $in(name, stock))) {
        m = $dict($get(stock, name).get("move", $d([])));
        m.update($get(spec, "move"));
        $set(d, "move", m);
      }
      $set(out, name, d);
    }
    return out;
  };
  $M.merge = merge;
  TILE = 96;
  $M.TILE = TILE;
  PATTERNS = $d([]);
  $M.PATTERNS = PATTERNS;
  pattern = (name) => {
    let reg;
    reg = (fn) => {
      $set(PATTERNS, name, fn);
      return fn;
    };
    return reg;
  };
  $M.pattern = pattern;
  hsh = $hsh;
  $M.hsh = hsh;
  jitter_points = (spacing, seed, amount = 0.4) => {
    let pts, n, sp, j, i, ox, oy, off;
    pts = [];
    n = Math.max(1, Math.floor(TILE / spacing));
    sp = (TILE / n);
    for (let $6 = 0, $6e = n; $6 < $6e; $6 += 1) {
      j = $6;
      for (let $7 = 0, $7e = n; $7 < $7e; $7 += 1) {
        i = $7;
        ox = $mul($mul(((hsh(i, j, seed) - 0.5) * sp), amount), 2);
        oy = $mul($mul(((hsh(i, j, (seed + 7)) - 0.5) * sp), amount), 2);
        off = ((j & 1) ? (sp / 2) : 0);
        $n.append(pts, [$modn((((i * sp) + off) + ox), TILE), $modn(((j * sp) + oy), TILE), hsh(i, j, (seed + 13))]);
      }
    }
    return pts;
  };
  $M.jitter_points = jitter_points;
  Canvas = $class("Canvas", null, {
    __init__: $f(function (colour) {
      const self = this;
      self.px = $mul([rgb(colour)], (TILE * TILE));
      return null;
    }, ["colour"]),
    set: function (x, y, c) {
      const self = this;
      $set(self.px, (($modn($b.int(y), TILE) * TILE) + $modn($b.int(x), TILE)), c);
      return null;
    },
    get: function (x, y) {
      const self = this;
      return $get(self.px, (($modn($b.int(y), TILE) * TILE) + $modn($b.int(x), TILE)));
    },
    disc: function (cx, cy, r, fn) {
      const self = this;
      let ir, y, x, c;
      ir = Math.trunc((r + 1));
      for (let $8 = -ir, $8e = (ir + 1); $8 < $8e; $8 += 1) {
        y = $8;
        for (let $9 = -ir, $9e = (ir + 1); $9 < $9e; $9 += 1) {
          x = $9;
          if ((((x * x) + (y * y)) <= $mul(r, r))) {
            c = fn((x / r), (y / r));
            if ((c != null)) {
              self.set((cx + x), (cy + y), c);
            }
          }
        }
      }
      return null;
    },
    rect: function (x, y, w, h, c) {
      const self = this;
      let yy, xx;
      for (let $10 = $b.int(y), $10e = $b.int($add(y, h)); $10 < $10e; $10 += 1) {
        yy = $10;
        for (let $11 = $b.int(x), $11e = $b.int($add(x, w)); $11 < $11e; $11 += 1) {
          xx = $11;
          self.set(xx, yy, c);
        }
      }
      return null;
    },
    speckle: function (c, amount, seed) {
      const self = this;
      let i;
      c = rgb(c);
      for (let $12 = 0, $12e = (TILE * TILE); $12 < $12e; $12 += 1) {
        i = $12;
        if ($lt(hsh($modn(i, TILE), Math.floor(i / TILE), seed), amount)) {
          $set(self.px, i, c);
        }
      }
      return null;
    },
  });
  $M.Canvas = Canvas;
  p_plain = pattern("plain")((t, s) => {
    return Canvas($get(t, "colour"));
  });
  $M.p_plain = p_plain;
  p_grass = pattern("grass")((t, s) => {
    let c, base;
    c = Canvas($get(t, "colour"));
    base = rgb($get(t, "colour"));
    c.speckle(mix(base, "#ffffff", 0.12), 0.07, 1);
    c.speckle($get(t, "ink"), 0.08, 2);
    return c;
  });
  $M.p_grass = p_grass;
  p_fields = pattern("fields")((t, s) => {
    let c, ink, half, y, x, vertical, k;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    half = Math.floor(TILE / 2);
    for (let $13 = 0, $13e = TILE; $13 < $13e; $13 += 1) {
      y = $13;
      for (let $14 = 0, $14e = TILE; $14 < $14e; $14 += 1) {
        x = $14;
        vertical = ((Math.floor(x / half) + Math.floor(y / half)) & 1);
        k = (vertical ? x : y);
        if (($modn(Math.floor(k / Math.max(2, $b.int($mul(3, s)))), 2) === 0)) {
          c.set(x, y, ink);
        }
      }
    }
    c.speckle(mix($get(t, "colour"), "#ffffff", 0.2), 0.03, 3);
    return c;
  });
  $M.p_fields = p_fields;
  _tree = (c, x, y, r, base, ink) => {
    let light, shade;
    light = mix(base, "#ffffff", 0.25);
    shade = (dx, dy) => {
      let d;
      d = $add($mul(dx, 0.7), $mul(dy, 0.7));
      if ((d > 0.35)) {
        return rgb(ink);
      }
      if ((d < -0.45)) {
        return light;
      }
      return base;
    };
    c.disc(x, y, r, shade);
    return null;
  };
  $M._tree = _tree;
  p_trees = pattern("trees")((t, s) => {
    let c, base, ink, pts, x, y, k;
    c = Canvas($get(t, "colour"));
    base = mix($get(t, "colour"), "#ffffff", 0.08);
    ink = rgb($get(t, "ink"));
    pts = jitter_points(Math.max(5, $b.int($mul(8, s))), 3, 0.45);
    for (const $15 of $b.sorted(pts, ((p) => $get(p, 1)), null)) {
      const $16 = $u($15);
      x = $16[0];
      y = $16[1];
      k = $16[2];
      _tree(c, x, y, $mul((2.2 + $mul(k, 1.4)), s), base, ink);
    }
    return c;
  });
  $M.p_trees = p_trees;
  p_pines = pattern("pines")((t, s) => {
    let c, ink, light, pts, x, y, k, h, j, half, i, col;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    light = rgb($or(t.get("snow"), () => mix($get(t, "colour"), "#ffffff", 0.3)));
    pts = jitter_points(Math.max(5, $b.int($mul(8, s))), 5, 0.4);
    for (const $17 of $b.sorted(pts, ((p) => $get(p, 1)), null)) {
      const $18 = $u($17);
      x = $18[0];
      y = $18[1];
      k = $18[2];
      h = $b.int($mul((5 + $mul(3, k)), s));
      for (let $19 = 0, $19e = h; $19 < $19e; $19 += 1) {
        j = $19;
        half = ((j * 0.5) + 0.5);
        for (let $20 = -(Math.trunc(half)), $20e = (Math.trunc(half) + 1); $20 < $20e; $20 += 1) {
          i = $20;
          col = ((i > 0) ? ink : mix($get(t, "colour"), "#000000", 0.15));
          if ((($modn(j, 3) === 0) && (i <= 0) && $T(t.get("snow")))) {
            col = light;
          }
          c.set((x + i), ((y - h) + j), col);
        }
      }
    }
    return c;
  });
  $M.p_pines = p_pines;
  p_hills = pattern("hills")((t, s) => {
    let c, ink, light, x, y, k, r, a, ang, px, py;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    light = mix($get(t, "colour"), "#ffffff", 0.25);
    for (const $21 of jitter_points(Math.max(8, $b.int($mul(14, s))), 9, 0.3)) {
      const $22 = $u($21);
      x = $22[0];
      y = $22[1];
      k = $22[2];
      r = $mul((4 + $mul(3, k)), s);
      for (let $23 = 0, $23e = 180; $23 < $23e; $23 += 6) {
        a = $23;
        ang = math.radians((a + 180));
        { const $24 = $add(x, $mul(math.cos(ang), r)), $25 = $add(y, $mul($mul(math.sin(ang), r), 0.6));
          px = $24;
          py = $25;
        }
        c.set(px, py, ink);
        c.set(px, (py - 1), light);
      }
    }
    c.speckle(ink, 0.03, 4);
    return c;
  });
  $M.p_hills = p_hills;
  p_rough = pattern("rough")((t, s) => {
    let c, ink, light, x, y, k, r;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    light = mix($get(t, "colour"), "#ffffff", 0.3);
    c.speckle(ink, 0.08, 5);
    for (const $26 of jitter_points(Math.max(6, $b.int($mul(10, s))), 11, 0.5)) {
      const $27 = $u($26);
      x = $27[0];
      y = $27[1];
      k = $27[2];
      r = $mul((1.2 + $mul(k, 1.5)), s);
      c.disc(x, y, r, ((dx, dy) => (($add(dx, dy) < -0.3) ? light : ink)));
    }
    return c;
  });
  $M.p_rough = p_rough;
  p_marsh = pattern("marsh")((t, s) => {
    let c, ink, grass, x, y, k, i;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    grass = mix($get(t, "colour"), "#000000", 0.25);
    for (const $28 of jitter_points(Math.max(5, $b.int($mul(8, s))), 13, 0.5)) {
      const $29 = $u($28);
      x = $29[0];
      y = $29[1];
      k = $29[2];
      if ((k < 0.5)) {
        for (let $30 = 0, $30e = $b.int($mul(4, s)); $30 < $30e; $30 += 1) {
          i = $30;
          c.set((x + i), y, ink);
        }
      } else {
        for (let $31 = 0, $31e = $b.int($mul(3, s)); $31 < $31e; $31 += 1) {
          i = $31;
          c.set(x, (y - i), grass);
          c.set((x - (i * 0.6)), (y - i), grass);
          c.set((x + (i * 0.6)), (y - i), grass);
        }
      }
    }
    return c;
  });
  $M.p_marsh = p_marsh;
  p_water = pattern("water")((t, s) => {
    let c, ink, x, y, k, w, i;
    c = Canvas($get(t, "colour"));
    ink = rgb($get(t, "ink"));
    for (const $32 of jitter_points(Math.max(6, $b.int($mul(10, s))), 17, 0.5)) {
      const $33 = $u($32);
      x = $33[0];
      y = $33[1];
      k = $33[2];
      w = $b.int($mul((3 + $mul(3, k)), s));
      for (let $34 = 0, $34e = w; $34 < $34e; $34 += 1) {
        i = $34;
        c.set((x + i), (y + (((0 < i) && (i < (w - 1))) ? 1 : 0)), ink);
      }
    }
    return c;
  });
  $M.p_water = p_water;
  _buildings = (t, s, spacing, seed, size) => {
    let c, roof, roof2, wall, shadow, street, x, y, k, w, h, col;
    c = Canvas($get(t, "colour"));
    roof = rgb($get(t, "ink"));
    roof2 = mix(roof, "#404040", 0.4);
    wall = mix($get(t, "colour"), "#ffffff", 0.35);
    shadow = mix($get(t, "colour"), "#000000", 0.35);
    street = mix($get(t, "colour"), "#000000", 0.12);
    c.speckle(street, 0.1, seed);
    for (const $35 of jitter_points(Math.max(4, $b.int($mul(spacing, s))), seed, 0.25)) {
      const $36 = $u($35);
      x = $36[0];
      y = $36[1];
      k = $36[2];
      w = $b.int($mul($add(size, $mul(2, k)), s));
      h = $b.int($mul(((size - 1) + $mul(2, hsh($b.int(x), $b.int(y), seed))), s));
      col = ((k < 0.6) ? roof : roof2);
      c.rect((x + 1), (y + 1), w, h, shadow);
      c.rect(x, y, w, h, col);
      c.rect(x, ((y + h) - 1), w, 1, wall);
    }
    return c;
  };
  $M._buildings = _buildings;
  p_town = pattern("town")((t, s) => {
    return _buildings(t, s, 9, 21, 3);
  });
  $M.p_town = p_town;
  p_city = pattern("city")((t, s) => {
    return _buildings(t, s, 6, 23, 4);
  });
  $M.p_city = p_city;
  p_snow = pattern("snow")((t, s) => {
    let c;
    c = Canvas($get(t, "colour"));
    c.speckle($get(t, "ink"), 0.06, 31);
    c.speckle(mix($get(t, "colour"), "#ffffff", 0.5), 0.05, 32);
    return c;
  });
  $M.p_snow = p_snow;
  _tiles = $d([]);
  $M._tiles = _tiles;
  tile = (name, spec, s) => {
    let key, t, fn, cv, y, row;
    key = [name, s];
    t = _tiles.get(key);
    if ((t == null)) {
      fn = PATTERNS.get(spec.get("pattern", "plain"), p_plain);
      cv = fn(spec, s);
      t = [];
      for (let $37 = 0, $37e = TILE; $37 < $37e; $37 += 1) {
        y = $37;
        row = $n.join($bytes([]), (($38) => {
          const $r = [];
          let p;
          for (const $39 of $38) {
            p = $39;
            $r.push($b.bytes(p));
          }
          return $r;
        })($slice(cv.px, (y * TILE), ((y + 1) * TILE))));
        $n.append(t, $add(row, row));
      }
      $set(_tiles, key, t);
    }
    return t;
  };
  $M.tile = tile;
  swatch = (spec, size = 12) => {
    let Image, rows, px, y, r, x, o;
    Image = $req("gfx").Image;
    rows = tile(("swatch:" + spec.get("name", "")), spec, 1.0);
    px = [];
    for (let $40 = 0, $40e = size; $40 < $40e; $40 += 1) {
      y = $40;
      r = $get(rows, (y + 8));
      for (let $41 = 0, $41e = size; $41 < $41e; $41 += 1) {
        x = $41;
        o = ((x + 8) * 3);
        $n.append(px, [$get(r, o), $get(r, (o + 1)), $get(r, (o + 2))]);
      }
    }
    return Image.from_pixels(size, size, px);
  };
  $M.swatch = swatch;
},
counters($req, $M) {
  let Image, rgb, mix, TINY, TINY_ROWS, tiny_width, tiny, tiny_text, Pen, SYMBOLS, symbol, _x, _oval, s_infantry, s_para, s_glider, s_mountain, s_motorized, s_armor, s_mech, s_recon, s_horse, s_cavalry, s_artillery, s_sp_art, s_rocket, s_antitank, s_td, s_engineer, s_hq, PICTURES, picture, _cache, colours, size_marks, counter;
  Image = $req("gfx").Image;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  $M.Image = Image;
  $M.rgb = rgb;
  $M.mix = mix;
  TINY = $d(["0", "###/#.#/#.#/#.#/###", "1", ".#./##./.#./.#./###", "2", "###/..#/###/#../###", "3", "###/..#/.##/..#/###", "4", "#.#/#.#/###/..#/..#", "5", "###/#../###/..#/###", "6", "###/#../###/#.#/###", "7", "###/..#/.#./.#./.#.", "8", "###/#.#/###/#.#/###", "9", "###/#.#/###/..#/###", "-", ".../.../###/.../...", "(", ".#/#./#./#./.#", ")", "#./.#/.#/.#/#.", "/", "..#/..#/.#./#../#..", ".", "./././././#", " ", "../../../../..", "+", ".../.#./###/.#./...", "*", "#.#/.#./#.#/.../...", "A", ".#./#.#/###/#.#/#.#", "B", "##./#.#/##./#.#/##.", "C", "###/#../#../#../###", "D", "##./#.#/#.#/#.#/##.", "E", "###/#../##./#../###", "F", "###/#../##./#../#..", "G", "###/#../#.#/#.#/###", "H", "#.#/#.#/###/#.#/#.#", "I", "###/.#./.#./.#./###", "J", "..#/..#/..#/#.#/###", "K", "#.#/#.#/##./#.#/#.#", "L", "#../#../#../#../###", "M", "#.#/###/###/#.#/#.#", "N", "##./#.#/#.#/#.#/#.#", "O", "###/#.#/#.#/#.#/###", "P", "###/#.#/###/#../#..", "Q", "###/#.#/#.#/###/..#", "R", "##./#.#/##./#.#/#.#", "S", "###/#../###/..#/###", "T", "###/.#./.#./.#./.#.", "U", "#.#/#.#/#.#/#.#/###", "V", "#.#/#.#/#.#/#.#/.#.", "W", "#.#/#.#/###/###/#.#", "X", "#.#/#.#/.#./#.#/#.#", "Y", "#.#/#.#/.#./.#./.#.", "Z", "###/..#/.#./#../###"]);
  $M.TINY = TINY;
  TINY_ROWS = (($1) => {
    const $r = new $D();
    let k, v;
    for (const $2 of $1) {
      const $3 = $u($2);
      k = $3[0];
      v = $3[1];
      $r.set(k, $n.split(v, "/"));
    }
    return $r;
  })(TINY.items());
  $M.TINY_ROWS = TINY_ROWS;
  tiny_width = (s) => {
    return ($T(s) ? ($b.sum((($4) => {
      const $r = [];
      let c;
      for (const $5 of $4) {
        c = $5;
        $r.push(($b.len($get(TINY_ROWS.get(c, $get(TINY_ROWS, " ")), 0)) + 1));
      }
      return $r;
    })($n.upper(s))) - 1) : 0);
  };
  $M.tiny_width = tiny_width;
  tiny = (px, w, x, y, s, colour) => {
    let h, ch, rows, j, row, i, b;
    h = Math.floor($b.len(px) / w);
    for (const $6 of $n.upper(s)) {
      ch = $6;
      rows = TINY_ROWS.get(ch, $get(TINY_ROWS, " "));
      { let $7n = 0; for (const $7 of rows) {
        j = $7n++;
        row = $7;
        { let $8n = 0; for (const $8 of row) {
          i = $8n++;
          b = $8;
          if (((b === "#") && (($9) => (0 <= $9) && ($9 < w))((x + i)) && (($10) => (0 <= $10) && ($10 < h))((y + j)))) {
            $set(px, ($add($mul((y + j), w), x) + i), colour);
          }
        } }
      } }
      x = (x + ($b.len($get(rows, 0)) + 1));
    }
    return null;
  };
  $M.tiny = tiny;
  tiny_text = $f((surface, x, y, s, colour, align = "left") => {
    let w, c, ch, rows, j, row, i, b;
    w = tiny_width(s);
    if ((align === "center")) {
      x = (x - Math.floor(w / 2));
    } else if ((align === "right")) {
      x = $sub(x, w);
    }
    c = rgb(colour);
    for (const $11 of $n.upper(s)) {
      ch = $11;
      rows = TINY_ROWS.get(ch, $get(TINY_ROWS, " "));
      { let $12n = 0; for (const $12 of rows) {
        j = $12n++;
        row = $12;
        { let $13n = 0; for (const $13 of row) {
          i = $13n++;
          b = $13;
          if ((b === "#")) {
            surface.pixel((x + i), (y + j), c);
          }
        } }
      } }
      x = (x + ($b.len($get(rows, 0)) + 1));
    }
    return w;
  }, ["surface", "x", "y", "s", "colour", "align"]);
  $M.tiny_text = tiny_text;
  Pen = $class("Pen", null, {
    __init__: $f(function (w, h, fill = null) {
      const self = this;
      { const $14 = w, $15 = h;
        self.w = $14;
        self.h = $15;
      }
      self.px = $mul([fill], $mul(w, h));
      return null;
    }, ["w", "h", "fill"]),
    set: function (x, y, c) {
      const self = this;
      { const $16 = Math.trunc($b.round(x)), $17 = Math.trunc($b.round(y));
        x = $16;
        y = $17;
      }
      if ((((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)))) {
        $set(self.px, $add($mul(y, self.w), x), c);
      }
      return null;
    },
    rect: function (x, y, w, h, c) {
      const self = this;
      let yy, xx;
      for (let $18 = $b.int(y), $18e = $b.int($add(y, h)); $18 < $18e; $18 += 1) {
        yy = $18;
        for (let $19 = $b.int(x), $19e = $b.int($add(x, w)); $19 < $19e; $19 += 1) {
          xx = $19;
          self.set(xx, yy, c);
        }
      }
      return null;
    },
    frame: function (x, y, w, h, c) {
      const self = this;
      let xx, yy;
      for (let $20 = x, $20e = $add(x, w); $20 < $20e; $20 += 1) {
        xx = $20;
        self.set(xx, y, c);
        self.set(xx, ($add(y, h) - 1), c);
      }
      for (let $21 = y, $21e = $add(y, h); $21 < $21e; $21 += 1) {
        yy = $21;
        self.set(x, yy, c);
        self.set(($add(x, w) - 1), yy, c);
      }
      return null;
    },
    line: function (x0, y0, x1, y1, c) {
      const self = this;
      let n, i, t;
      n = (Math.trunc(Math.max($b.abs($sub(x1, x0)), $b.abs($sub(y1, y0)))) + 1);
      for (let $22 = 0, $22e = (n + 1); $22 < $22e; $22 += 1) {
        i = $22;
        t = (i / n);
        self.set($add(x0, $mul($sub(x1, x0), t)), $add(y0, $mul($sub(y1, y0), t)), c);
      }
      return null;
    },
    oval: $f(function (cx, cy, rx, ry, c, fill = null) {
      const self = this;
      let math, steps, i, yy, a, xx;
      math = $req("math");
      steps = ($b.int($mul(4, $add(rx, ry))) + 8);
      if ((fill != null)) {
        for (let $23 = $b.int($sub(cy, ry)), $23e = ($b.int($add(cy, ry)) + 1); $23 < $23e; $23 += 1) {
          yy = $23;
          for (let $24 = $b.int($sub(cx, rx)), $24e = ($b.int($add(cx, rx)) + 1); $24 < $24e; $24 += 1) {
            xx = $24;
            if (((Math.pow(((xx - cx) / $max2(rx, 0.5)), 2) + Math.pow(((yy - cy) / $max2(ry, 0.5)), 2)) <= 1)) {
              self.set(xx, yy, fill);
            }
          }
        }
      }
      for (let $25 = 0, $25e = steps; $25 < $25e; $25 += 1) {
        i = $25;
        a = (((2 * math.pi) * i) / steps);
        self.set($add(cx, $mul(rx, math.cos(a))), $add(cy, $mul(ry, math.sin(a))), c);
      }
      return null;
    }, ["cx", "cy", "rx", "ry", "c", "fill"]),
    image: function () {
      const self = this;
      return Image.from_pixels(self.w, self.h, self.px);
    },
  });
  $M.Pen = Pen;
  SYMBOLS = $d([]);
  $M.SYMBOLS = SYMBOLS;
  symbol = (name) => {
    let reg;
    reg = (fn) => {
      $set(SYMBOLS, name, fn);
      return fn;
    };
    return reg;
  };
  $M.symbol = symbol;
  _x = (p, x, y, w, h, c) => {
    p.line(x, y, ($add(x, w) - 1), ($add(y, h) - 1), c);
    p.line(x, ($add(y, h) - 1), ($add(x, w) - 1), y, c);
    return null;
  };
  $M._x = _x;
  _oval = (p, x, y, w, h, c) => {
    let rx, ry;
    rx = Math.max(1.5, (((w - 1) / 2) - Math.max(2, Math.floor(w / 5))));
    ry = Math.max(1, (((h - 1) / 2) - Math.max(1, Math.floor(h / 4))));
    p.oval((x + ((w - 1) / 2)), (y + ((h - 1) / 2)), rx, ry, c);
    return null;
  };
  $M._oval = _oval;
  s_infantry = symbol("infantry")((p, x, y, w, h, c) => {
    _x(p, x, y, w, h, c);
    return null;
  });
  $M.s_infantry = s_infantry;
  s_para = symbol("para")((p, x, y, w, h, c) => {
    let math, cx, r, k, i, a;
    _x(p, x, y, w, h, c);
    math = $req("math");
    cx = (x + ((w - 1) / 2));
    r = Math.max(1.5, (w / 8));
    for (const $26 of [-1, 1]) {
      k = $26;
      for (let $27 = 0, $27e = 13; $27 < $27e; $27 += 1) {
        i = $27;
        a = (math.pi * (1 + (i / 12)));
        p.set(((cx + $mul(k, r)) + (r * math.cos(a))), ((y + r) + (r * math.sin(a))), c);
      }
    }
    return null;
  });
  $M.s_para = s_para;
  s_glider = symbol("glider")((p, x, y, w, h, c) => {
    _x(p, x, y, w, h, c);
    p.line((x + Math.floor(w / 4)), (y + 1), (($add(x, w) - 1) - Math.floor(w / 4)), (y + 1), c);
    return null;
  });
  $M.s_glider = s_glider;
  s_mountain = symbol("mountain")((p, x, y, w, h, c) => {
    let cx, j;
    _x(p, x, y, w, h, c);
    cx = (x + ((w - 1) / 2));
    for (let $28 = 0, $28e = Math.max(2, Math.floor(h / 3)); $28 < $28e; $28 += 1) {
      j = $28;
      p.line((cx - j), (((($add(y, h) - 2) - Math.floor(h / 3)) + j) + 1), (cx + j), (((($add(y, h) - 2) - Math.floor(h / 3)) + j) + 1), c);
    }
    return null;
  });
  $M.s_mountain = s_mountain;
  s_motorized = symbol("motorized")((p, x, y, w, h, c) => {
    _x(p, x, y, w, h, c);
    p.line((x + ((w - 1) / 2)), y, (x + ((w - 1) / 2)), ($add(y, h) - 1), c);
    return null;
  });
  $M.s_motorized = s_motorized;
  s_armor = symbol("armor")((p, x, y, w, h, c) => {
    _oval(p, x, y, w, h, c);
    return null;
  });
  $M.s_armor = s_armor;
  s_mech = symbol("mech")((p, x, y, w, h, c) => {
    _x(p, x, y, w, h, c);
    _oval(p, x, y, w, h, c);
    return null;
  });
  $M.s_mech = s_mech;
  s_recon = symbol("recon")((p, x, y, w, h, c) => {
    p.line(x, ($add(y, h) - 1), ($add(x, w) - 1), y, c);
    return null;
  });
  $M.s_recon = s_recon;
  s_horse = symbol("horse")((p, x, y, w, h, c) => {
    s_recon(p, x, y, w, h, c);
    return null;
  });
  $M.s_horse = s_horse;
  s_cavalry = symbol("cavalry")((p, x, y, w, h, c) => {
    p.line(x, ($add(y, h) - 1), ($add(x, w) - 1), y, c);
    _oval(p, x, y, w, h, c);
    return null;
  });
  $M.s_cavalry = s_cavalry;
  s_artillery = symbol("artillery")((p, x, y, w, h, c) => {
    let r, cx, cy, yy, xx;
    r = Math.max(1, Math.floor($min2(w, h) / 5));
    { const $29 = (x + Math.floor(w / 2)), $30 = (y + Math.floor(h / 2));
      cx = $29;
      cy = $30;
    }
    for (let $31 = -r, $31e = (r + 1); $31 < $31e; $31 += 1) {
      yy = $31;
      for (let $32 = -r, $32e = (r + 1); $32 < $32e; $32 += 1) {
        xx = $32;
        if ((((xx * xx) + (yy * yy)) <= ((r * r) + r))) {
          p.set((cx + xx), (cy + yy), c);
        }
      }
    }
    return null;
  });
  $M.s_artillery = s_artillery;
  s_sp_art = symbol("sp_art")((p, x, y, w, h, c) => {
    s_artillery(p, x, y, w, h, c);
    _oval(p, x, y, w, h, c);
    return null;
  });
  $M.s_sp_art = s_sp_art;
  s_rocket = symbol("rocket")((p, x, y, w, h, c) => {
    let r, k;
    r = Math.max(1, Math.floor($min2(w, h) / 6));
    for (const $33 of [-1, 1]) {
      k = $33;
      $K(p.oval, p, [((x + ((w - 1) / 2)) + $mul(k, (r + 1))), (y + ((h - 1) / 2)), r, r, c], {fill: c});
    }
    return null;
  });
  $M.s_rocket = s_rocket;
  s_antitank = symbol("antitank")((p, x, y, w, h, c) => {
    p.line(x, ($add(y, h) - 1), (x + ((w - 1) / 2)), y, c);
    p.line(($add(x, w) - 1), ($add(y, h) - 1), (x + ((w - 1) / 2)), y, c);
    return null;
  });
  $M.s_antitank = s_antitank;
  s_td = symbol("td")((p, x, y, w, h, c) => {
    s_antitank(p, x, y, w, h, c);
    _oval(p, x, y, w, h, c);
    return null;
  });
  $M.s_td = s_td;
  s_engineer = symbol("engineer")((p, x, y, w, h, c) => {
    let t, b, l, r, xx;
    t = (y + Math.floor(h / 3));
    b = (($add(y, h) - 1) - Math.floor(h / 4));
    { const $35 = (x + Math.floor(w / 4)), $36 = (($add(x, w) - 1) - Math.floor(w / 4));
      l = $35;
      r = $36;
    }
    p.line(l, t, r, t, c);
    for (const $37 of [l, ((l + r) / 2), r]) {
      xx = $37;
      p.line(xx, t, xx, b, c);
    }
    return null;
  });
  $M.s_engineer = s_engineer;
  s_hq = symbol("hq")((p, x, y, w, h, c) => {
    tiny(p.px, p.w, (x + Math.floor((w - 7) / 2)), (y + Math.floor((h - 5) / 2)), "HQ", c);
    return null;
  });
  $M.s_hq = s_hq;
  PICTURES = $d(["infantry", ["....##.....", "....##.....", "...####.#..", "..#.##.#...", "....##.#...", "....##.....", "...#..#....", "...#..#...."], "armor", ["....####...", "...######..", "#########..", ".#########.", "##########.", "#.#.#.#.#..", ".#.#.#.#...", "..........."], "mech", ["...........", ".....####..", "..#########", ".##########", ".##########", ".#.#..#.#..", "..#....#...", "..........."], "artillery", [".........##", ".......##..", ".....##....", "...####....", "..######...", ".##.##.##..", ".#..#...#..", "..........."], "recon", ["...........", "...####....", "..######...", ".#########.", ".#########.", "..#....#...", "...........", "..........."], "hq", [".#######...", ".#+++++#...", ".#+++++#...", ".#######...", ".#.........", ".#.........", ".#.........", "###........"], "antitank", ["..........#", "........##.", "......##...", "....###....", "...#####...", "..##...##..", ".#.....#...", "..........."], "para", ["...#####...", "..#.....#..", ".#.......#.", "..#.....#..", "...#.#.#...", "....###....", ".....#.....", "....#.#...."], "horse", ["...#....#..", "..###..###.", "...#..##.##", ".######....", "#######....", ".#....#....", ".#....#....", "#.#..#.#..."], "engineer", ["...........", "#.........#", "###########", "#..#...#..#", "#..#...#..#", "#..#...#..#", "...........", "..........."]]);
  $M.PICTURES = PICTURES;
  {
    const $38 = $get(PICTURES, "infantry");
    $set(PICTURES, "glider", $38);
    $set(PICTURES, "mountain", $38);
  }
  $set(PICTURES, "motorized", $get(PICTURES, "recon"));
  {
    const $39 = $get(PICTURES, "armor");
    $set(PICTURES, "td", $39);
    $set(PICTURES, "cavalry", $39);
  }
  {
    const $40 = $get(PICTURES, "artillery");
    $set(PICTURES, "sp_art", $40);
    $set(PICTURES, "rocket", $40);
  }
  picture = (p, name, x, y, w, h, ink, light) => {
    let rows, ph, pw, yy, xx, ch;
    rows = PICTURES.get(name);
    if (!$T(rows)) {
      return false;
    }
    { const $41 = $b.len(rows), $42 = $b.len($get(rows, 0));
      ph = $41;
      pw = $42;
    }
    for (let $43 = 0, $43e = h; $43 < $43e; $43 += 1) {
      yy = $43;
      for (let $44 = 0, $44e = w; $44 < $44e; $44 += 1) {
        xx = $44;
        ch = $get($get(rows, Math.floor((yy * ph) / h)), Math.floor((xx * pw) / w));
        if ((ch === "#")) {
          p.set((x + xx), (y + yy), ink);
        } else if ((ch === "+")) {
          p.set((x + xx), (y + yy), light);
        }
      }
    }
    return true;
  };
  $M.picture = picture;
  _cache = $d([]);
  $M._cache = _cache;
  colours = (side) => {
    let c;
    c = rgb(side.get("colour", "#808080"));
    return $d(["bg", c, "ink", rgb(side.get("ink", "#000000")), "box", ($T(side.get("box")) ? rgb(side.get("box")) : mix(c, "#ffffff", 0.35)), "edge", mix(c, "#000000", 0.55), "light", mix(c, "#ffffff", 0.6), "band", ($T(side.get("band")) ? rgb(side.get("band")) : mix(c, "#ffffff", 0.75))]);
  };
  $M.colours = colours;
  size_marks = (px, w, cx, y, size, ink) => {
    let marks, ch, width, x, m, d, xx, yy;
    if (!$T(size)) {
      return null;
    }
    marks = [];
    for (const $45 of size) {
      ch = $45;
      $n.append(marks, ch);
    }
    width = (($b.sum((($46) => {
      const $r = [];
      let m;
      for (const $47 of $46) {
        m = $47;
        $r.push(((m === "X") ? 3 : 1));
      }
      return $r;
    })(marks)) + $b.len(marks)) - 1);
    x = (cx - Math.floor(width / 2));
    for (const $48 of marks) {
      m = $48;
      if ((m === "X")) {
        for (let $49 = 0, $49e = 3; $49 < $49e; $49 += 1) {
          d = $49;
          for (const $50 of [[(x + d), (y + d)], [((x + 2) - d), (y + d)]]) {
            const $51 = $u($50);
            xx = $51[0];
            yy = $51[1];
            if (((0 <= xx) && $lt(xx, w))) {
              $set(px, $add($mul((y + d), w), xx), ink);
            }
          }
        }
        x = (x + 4);
      } else if ($in(m, "I|")) {
        for (let $52 = 0, $52e = 3; $52 < $52e; $52 += 1) {
          d = $52;
          $set(px, ($mul((y + d), w) + x), ink);
        }
        x = (x + 2);
      } else if ((m === "*")) {
        $set(px, ($mul((y + 1), w) + x), ink);
        x = (x + 2);
      }
    }
    return null;
  };
  $M.size_marks = size_marks;
  counter = $f((unit, side, size, style = "nato", dim = false, flags = []) => {
    let key, img, col, S, p, bg, ink, box, sym, f, band, bw, bh, bx, by, big, vals, v, px, name, y, j, x, i;
    key = [unit.id, unit.steps, unit.values(), side.get("colour"), size, style, dim, $b.tuple(flags)];
    img = _cache.get(key);
    if ((img != null)) {
      return img;
    }
    col = colours(side);
    S = size;
    p = Pen((S + 1), (S + 1));
    { const $53 = $get(col, "bg"), $54 = $get(col, "ink"), $55 = $get(col, "box");
      bg = $53;
      ink = $54;
      box = $55;
    }
    p.rect(1, 1, S, S, mix(bg, "#000000", 0.7));
    p.rect(0, 0, S, S, bg);
    p.frame(0, 0, S, S, $get(col, "edge"));
    if ($T(unit.reduced)) {
      band = Math.max(2, Math.floor(S / 8));
      p.rect(1, 1, (S - 2), band, $get(col, "band"));
    }
    sym = $or(unit.spec.get("symbol"), () => unit.type.get("symbol", "infantry"));
    if ((S < 18)) {
      { const $56 = (S - 6), $57 = Math.max(4, Math.floor(((S - 6) * 2) / 3));
        bw = $56;
        bh = $57;
      }
      { const $58 = 3, $59 = Math.floor((S - bh) / 2);
        bx = $58;
        by = $59;
      }
      p.rect(bx, by, bw, bh, box);
      p.frame(bx, by, bw, bh, ink);
      SYMBOLS.get(sym, s_infantry)(p, bx, by, bw, bh, ink);
    } else {
      big = (S >= 28);
      bw = (S - ($T(big) ? 10 : 8));
      bh = Math.max(6, Math.floor((bw * 3) / 5));
      bx = Math.floor((S - bw) / 2);
      by = (!$T(unit.reduced) ? 5 : Math.max(5, (Math.floor(S / 8) + 3)));
      if ($T(big)) {
        by = (by + 1);
      }
      if (((style === "pictures") && $in(sym, PICTURES))) {
        picture(p, sym, bx, by, bw, bh, ink, $get(col, "light"));
      } else {
        p.rect(bx, by, bw, bh, box);
        p.frame(bx, by, bw, bh, ink);
        SYMBOLS.get(sym, s_infantry)(p, (bx + 1), (by + 1), (bw - 2), (bh - 2), ink);
      }
      size_marks(p.px, p.w, Math.floor(S / 2), (by - 4), $attr(unit, "size"), ink);
      vals = unit.values();
      { let $60 = false;
      for (const $61 of [vals, $get($n.rsplit(vals, "-", 1), 0), $n.replace(vals, "-", "")]) {
        v = $61;
        if ((tiny_width(v) <= (S - 2))) {
          vals = v;
          { $60 = true; break; }
        }
      }
      if (!$60) {
        vals = $fmt("%d-%d", [$attr(unit, "attack"), unit.defense]);
      } }
      tiny(p.px, p.w, Math.floor($sub(S, tiny_width(vals)) / 2), (S - 7), vals, ink);
      if ($T(big)) {
        name = $n.upper(unit.name);
        while (((tiny_width(name) > (S - 3)) && ($b.len(name) > 1))) {
          name = $slice(name, null, -1);
        }
        tiny(p.px, p.w, Math.floor($sub(S, tiny_width(name)) / 2), ((by + bh) + 1), name, ink);
      }
    }
    for (const $62 of flags) {
      f = $62;
      if ((f === "dis")) {
        for (let $63 = 1, $63e = (S - 1); $63 < $63e; $63 += 1) {
          y = $63;
          for (let $64 = 1, $64e = (S - 1); $64 < $64e; $64 += 1) {
            x = $64;
            if (($modn((x + y), 4) === 0)) {
              p.set(x, y, [40, 40, 40]);
            }
          }
        }
      }
      if ((f === "oos")) {
        for (let $65 = 0, $65e = 4; $65 < $65e; $65 += 1) {
          j = $65;
          for (let $66 = 0, $66e = (4 - j); $66 < $66e; $66 += 1) {
            i = $66;
            p.set(((S - 2) - i), (1 + j), [220, 30, 20]);
          }
        }
      }
    }
    img = p.image();
    if ($T(dim)) {
      px = img.pixels();
      img = Image.from_pixels(img.w, img.h, (($67) => {
        const $r = [];
        let c;
        for (const $68 of $67) {
          c = $68;
          $r.push(((c == null) ? null : mix(c, [60, 60, 60], 0.45)));
        }
        return $r;
      })(px));
    }
    $set(_cache, key, img);
    if (($b.len(_cache) > 4000)) {
      $n.clear(_cache);
    }
    return img;
  }, ["unit", "side", "size", "style", "dim", "flags"]);
  $M.counter = counter;
},
units($req, $M) {
  let math, UNIT_TYPES, SIZES, Unit;
  math = $req("math");
  $M.math = math;
  UNIT_TYPES = $d(["infantry", $d(["name", "Infantry", "symbol", "infantry", "move", "foot"]), "para", $d(["name", "Airborne infantry", "symbol", "para", "move", "foot"]), "glider", $d(["name", "Glider infantry", "symbol", "glider", "move", "foot"]), "mountain", $d(["name", "Mountain infantry", "symbol", "mountain", "move", "foot"]), "motorized", $d(["name", "Motorized infantry", "symbol", "motorized", "move", "wheel"]), "mech", $d(["name", "Panzergrenadiers", "symbol", "mech", "move", "track", "armor", false]), "armor", $d(["name", "Armour", "symbol", "armor", "move", "track", "armor", true]), "td", $d(["name", "Tank destroyers", "symbol", "td", "move", "track", "at", true]), "antitank", $d(["name", "Anti-tank", "symbol", "antitank", "move", "wheel", "at", true]), "recon", $d(["name", "Reconnaissance", "symbol", "recon", "move", "wheel", "spot", 3]), "cavalry", $d(["name", "Cavalry", "symbol", "horse", "move", "track", "spot", 3, "armor", true, "sound", "hooves"]), "engineer", $d(["name", "Engineers", "symbol", "engineer", "move", "foot"]), "artillery", $d(["name", "Artillery", "symbol", "artillery", "move", "wheel", "zoc", false, "support", true]), "sp_art", $d(["name", "Self-propelled artillery", "symbol", "sp_art", "move", "track", "zoc", false, "support", true]), "rocket", $d(["name", "Rocket artillery", "symbol", "rocket", "move", "wheel", "zoc", false, "support", true]), "hq", $d(["name", "Headquarters", "symbol", "hq", "move", "wheel", "zoc", false, "stack", 0])]);
  $M.UNIT_TYPES = UNIT_TYPES;
  SIZES = $d(["XXX", "corps", "XX", "division", "X", "brigade", "III", "regiment", "II", "battalion", "I", "company", "***", "platoon"]);
  $M.SIZES = SIZES;
  Unit = $class("Unit", null, {
    SAVED: ["id", "steps", "hex", "status", "mp", "moved", "attacked", "fired", "dfired", "disabled", "recovering", "oos", "seen", "arrive", "started"],
    __init__: $f(function (spec, types) {
      const self = this;
      let parse, at;
      self.spec = spec;
      self.id = $get(spec, "id");
      self.side = $get(spec, "side");
      self.kind = spec.get("type", "infantry");
      self.type = $or(types.get(self.kind), () => $get(types, "infantry"));
      self.name = spec.get("name", self.id);
      self.long = spec.get("long", self.name);
      self.size = spec.get("size", "");
      self.formation = spec.get("formation", "");
      self.max_steps = spec.get("steps", 2);
      self.steps = self.max_steps;
      self.range = spec.get("range", 0);
      self.max_mp = spec.get("m", 4);
      parse = $req("hexgrid").parse;
      if ($T(spec.get("hex"))) {
        self.hex = parse($get(spec, "hex"));
        self.status = "map";
        self.arrive = 0;
      } else {
        self.hex = null;
        self.status = "pending";
        self.arrive = spec.get("arrive", 1);
      }
      at = $or(spec.get("at"), () => []);
      if (typeof at === "string") {
        at = [at];
      }
      self.entry = (($1) => {
        const $r = [];
        let h;
        for (const $2 of $1) {
          h = $2;
          $r.push(parse(h));
        }
        return $r;
      })(at);
      self.mp = self.max_mp;
      self.moved = false;
      self.started = null;
      self.attacked = false;
      self.fired = false;
      self.dfired = false;
      self.disabled = false;
      self.recovering = false;
      self.oos = false;
      self.seen = false;
      return null;
    }, ["spec", "types"]),
    get alive() {
      const self = this;
      return (self.status === "map");
    },
    get move_class() {
      const self = this;
      return $or(self.spec.get("move"), () => self.type.get("move", "foot"));
    },
    get zoc() {
      const self = this;
      let z;
      z = self.spec.get("zoc");
      if ((z != null)) {
        return z;
      }
      return $and(self.type.get("zoc", true), () => (self.attack_full > 0));
    },
    get is_armor() {
      const self = this;
      return $T(self.spec.get("armor", self.type.get("armor")));
    },
    get is_at() {
      const self = this;
      return $T(self.spec.get("at", self.type.get("at")));
    },
    get supports() {
      const self = this;
      return ($T(self.type.get("support")) && (self.range > 0));
    },
    get stack() {
      const self = this;
      return self.spec.get("stack", self.type.get("stack", 1));
    },
    get sound() {
      const self = this;
      return $or(self.spec.get("sound"), () => $or(self.type.get("sound"), () => ((self.move_class === "track") ? "tracks" : "move")));
    },
    get fight() {
      const self = this;
      return $or(self.spec.get("fight"), () => self.type.get("fight"));
    },
    get spot() {
      const self = this;
      return self.spec.get("spot", self.type.get("spot", 2));
    },
    get m2() {
      const self = this;
      return self.spec.get("m2", self.type.get("m2", 0));
    },
    get reduced() {
      const self = this;
      return $lt(self.steps, self.max_steps);
    },
    _value: function (full, reduced) {
      const self = this;
      if ($ge(self.steps, self.max_steps)) {
        return full;
      }
      if (((self.steps <= 1) && (reduced != null))) {
        return reduced;
      }
      if ((full <= 0)) {
        return 0;
      }
      return Math.max(1, Math.trunc(math.ceil(($mul(full, self.steps) / self.max_steps))));
    },
    get attack_full() {
      const self = this;
      return self.spec.get("a", 0);
    },
    get attack() {
      const self = this;
      let a;
      a = self._value(self.spec.get("a", 0), self.spec.get("ra"));
      return a;
    },
    get defense() {
      const self = this;
      return self._value(self.spec.get("d", 1), self.spec.get("rd"));
    },
    values: function () {
      const self = this;
      let fn;
      fn = self.type.get("values");
      if ($T(fn)) {
        return fn(self);
      }
      if (($T(self.supports) || (self.range > 1))) {
        return $fmt("%d(%d)-%d-%d", [$attr(self, "attack"), self.range, self.defense, self.max_mp]);
      }
      return $fmt("%d-%d-%d", [$attr(self, "attack"), self.defense, self.max_mp]);
    },
    describe: function () {
      const self = this;
      return $fmt("%s %s", [self.name, self.type.get("name", "")]);
    },
    to_dict: function () {
      const self = this;
      let d;
      d = (($3) => {
        const $r = new $D();
        let k;
        for (const $4 of $3) {
          k = $4;
          $r.set(k, $getattr(self, k));
        }
        return $r;
      })(self.SAVED);
      $set(d, "hex", ($T(self.hex) ? $b.list(self.hex) : null));
      $set(d, "started", ($T(self.started) ? $b.list(self.started) : null));
      return d;
    },
    load: function (d) {
      const self = this;
      let k;
      for (const $5 of self.SAVED) {
        k = $5;
        if ($in(k, d)) {
          $setattr(self, k, $get(d, k));
        }
      }
      self.hex = ($T(d.get("hex")) ? $b.tuple($get(d, "hex")) : null);
      self.started = ($T(d.get("started")) ? $b.tuple($get(d, "started")) : null);
      return null;
    },
  });
  $M.Unit = Unit;
},
rules($req, $M) {
  let heapq, random, re, hexgrid, parse, hid, neighbours, distance, _terrain, Unit, UNIT_TYPES, LEGEND, CRT, WEATHER, MOVE_PHASES, PHASE_NAMES, ratio, parse_result, Board, Reach, Engine;
  heapq = $req("heapq");
  $M.heapq = heapq;
  random = $req("random");
  $M.random = random;
  re = $req("re");
  $M.re = re;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  parse = $req("hexgrid").parse;
  hid = $req("hexgrid").hid;
  neighbours = $req("hexgrid").neighbours;
  distance = $req("hexgrid").distance;
  $M.parse = parse;
  $M.hid = hid;
  $M.neighbours = neighbours;
  $M.distance = distance;
  _terrain = $req("terrain");
  $M._terrain = _terrain;
  Unit = $req("units").Unit;
  UNIT_TYPES = $req("units").UNIT_TYPES;
  $M.Unit = Unit;
  $M.UNIT_TYPES = UNIT_TYPES;
  LEGEND = $d([".", "clear", ",", "clear", ":", "fields", "f", "woods", "F", "forest", "h", "hills", "r", "rough", "m", "marsh", "t", "town", "C", "city", "~", "water", " ", null]);
  $M.LEGEND = LEGEND;
  CRT = $d(["columns", ["1:2", "1:1", "1.5:1", "2:1", "3:1", "4:1", "5:1", "6:1"], "rows", [["A2", "A1", "A1", "A1", "EX", "DR", "D1R", "D1R"], ["A1", "A1", "A1", "EX", "DR", "D1R", "D1R", "D2R"], ["A1", "A1", "-", "DR", "D1R", "D1R", "D2R", "D2R"], ["A1", "-", "EX", "D1R", "D1R", "D2R", "D2R", "DE"], ["-", "EX", "DR", "D1R", "D2R", "D2R", "DE", "DE"], ["-", "DR", "D1R", "D2R", "D2R", "DE", "DE", "DE"]]]);
  $M.CRT = CRT;
  WEATHER = $d(["clear", $d(["name", "Clear", "icon", "sun", "air", true]), "overcast", $d(["name", "Overcast", "icon", "cloud", "air", false]), "rain", $d(["name", "Rain", "icon", "rain", "air", false, "move", 1.5]), "snow", $d(["name", "Snow", "icon", "snow", "air", false, "move", 1.5, "spot", 1]), "fog", $d(["name", "Fog", "icon", "fog", "air", false, "spot", 1]), "mud", $d(["name", "Mud", "icon", "rain", "air", false, "move", 2])]);
  $M.WEATHER = WEATHER;
  MOVE_PHASES = ["move", "move2"];
  $M.MOVE_PHASES = MOVE_PHASES;
  PHASE_NAMES = $d(["move", "Movement", "combat", "Combat", "move2", "Second move"]);
  $M.PHASE_NAMES = PHASE_NAMES;
  ratio = (col) => {
    let a, b;
    {
      const $1 = $n.split(col, ":");
      const $2 = $u($1);
      a = $2[0];
      b = $2[1];
    }
    return ($b.float(a) / $b.float(b));
  };
  $M.ratio = ratio;
  parse_result = (s) => {
    let r, m;
    s = $n.upper($n.strip(s));
    r = $d(["text", s, "a", 0, "d", 0, "retreat", 0, "ae", false, "de", false, "disable", false]);
    if ((s === "-" || s === "NE" || s === "")) {
      return r;
    }
    if ((s === "D")) {
      $set(r, "disable", true);
      return r;
    }
    if ((s === "X")) {
      $set(r, "de", true);
      return r;
    }
    if ((s === "AE")) {
      $set(r, "ae", true);
      return r;
    }
    if ((s === "DE")) {
      $set(r, "de", true);
      return r;
    }
    if ((s === "EX")) {
      {
        const $3 = 1;
        $set(r, "a", $3);
        $set(r, "d", $3);
      }
      return r;
    }
    m = re.fullmatch("(?:A(\\d+))?(?:(D)(\\d+)?)?(?:(R)(\\d+)?)?", s);
    if (!$T(m)) {
      throw $err("ValueError", $fmt1("unknown combat result %r", s));
    }
    if ($T(m.group(1))) {
      $set(r, "a", $b.int(m.group(1)));
    }
    if ($T(m.group(3))) {
      $set(r, "d", $b.int(m.group(3)));
    }
    if ($T(m.group(4))) {
      $set(r, "retreat", $b.int($or(m.group(5), () => 1)));
    }
    return r;
  };
  $M.parse_result = parse_result;
  Board = $class("Board", null, {
    __init__: $f(function (gdef) {
      const self = this;
      let legend, rows, r, row, kind, path, sides, labels, h, spec, c, ch, hs, a, b, pairs, s, t, ds, d;
      self.T = _terrain.merge(_terrain.TERRAIN, $getattr(gdef, "TERRAIN", null));
      self.S = _terrain.merge(_terrain.SIDES, $getattr(gdef, "HEXSIDES", null), "river");
      self.Rd = _terrain.merge(_terrain.ROADS, $getattr(gdef, "ROAD_TYPES", null), "road");
      legend = $dict(LEGEND);
      legend.update($getattr(gdef, "LEGEND", $d([])));
      rows = gdef.MAP;
      if (typeof rows === "string") {
        rows = (($4) => {
          const $r = [];
          let r;
          for (const $5 of $4) {
            r = $5;
            $r.push(r);
          }
          return $r;
        })($n.split($n.strip(rows, "\n"), "\n"));
      }
      self.rows = $b.len(rows);
      self.cols = $b.max((($6) => {
        const $r = [];
        let r;
        for (const $7 of $6) {
          r = $7;
          $r.push($b.len(r));
        }
        return $r;
      })(rows));
      self.hexes = $d([]);
      self.problems = [];
      { let $8n = 0; for (const $8 of rows) {
        r = $8n++;
        row = $8;
        { let $9n = 0; for (const $9 of $n.ljust(row, self.cols)) {
          c = $9n++;
          ch = $9;
          t = legend.get(ch, "missing");
          if ((t === "missing")) {
            $n.append(self.problems, $fmt("map %s: no legend for %r", [hid([c, r]), ch]));
            t = "clear";
          }
          if ((t != null)) {
            if (!$in(t, self.T)) {
              $n.append(self.problems, $fmt1("map: no terrain %r", t));
              t = "clear";
            }
            $set(self.hexes, [c, r], t);
          }
        } }
      } }
      self.roads = $d([]);
      for (const $10 of $getattr(gdef, "ROADS", [])) {
        const $11 = $u($10);
        kind = $11[0];
        path = $11[1];
        hs = [parse($get(path, 0))];
        for (const $12 of $slice(path, 1)) {
          h = $12;
          hs = $iadd(hs, $slice(hexgrid.line($get(hs, -1), parse(h)), 1));
        }
        for (const $13 of $b.zip(hs, $slice(hs, 1))) {
          const $14 = $u($13);
          a = $14[0];
          b = $14[1];
          $set(self.roads, hexgrid.side(a, b), kind);
        }
      }
      self.rivers = $d([]);
      for (const $15 of $getattr(gdef, "RIVERS", [])) {
        const $16 = $u($15);
        kind = $16[0];
        sides = $16[1];
        pairs = [];
        for (const $17 of sides) {
          s = $17;
          if ((typeof s === "string" && $in(":", s))) {
            {
              const $18 = $n.split(s, ":");
              const $19 = $u($18);
              h = $19[0];
              ds = $19[1];
            }
            for (const $20 of $n.split(ds, ",")) {
              d = $20;
              d = $n.index(hexgrid.DIR_NAMES, $n.upper($n.strip(d)));
              $n.append(pairs, [parse(h), hexgrid.neighbour(parse(h), d)]);
            }
          } else {
            {
              const $21 = (typeof s === "string" ? $n.split(s, "/") : s);
              const $22 = $u($21);
              a = $22[0];
              b = $22[1];
            }
            $n.append(pairs, [parse(a), parse(b)]);
          }
        }
        for (const $23 of pairs) {
          const $24 = $u($23);
          a = $24[0];
          b = $24[1];
          if ((distance(a, b) !== 1)) {
            $n.append(self.problems, $fmt("%s %s/%s: not neighbours", [kind, hid(a), hid(b)]));
            continue;
          }
          $set(self.rivers, hexgrid.side(a, b), kind);
        }
      }
      self.version = 0;
      labels = $getattr(gdef, "LABELS", $d([]));
      if ((labels instanceof $D)) {
        labels = $b.list(labels.items());
      }
      self.labels = (($25) => {
        const $r = [];
        let h, t;
        for (const $26 of $25) {
          const $27 = $u($26);
          h = $27[0];
          t = $27[1];
          $r.push([parse(h), t]);
        }
        return $r;
      })(labels);
      self.objectives = $d([]);
      for (const $28 of $getattr(gdef, "OBJECTIVES", $d([])).items()) {
        const $29 = $u($28);
        h = $29[0];
        spec = $29[1];
        spec = $dict(spec);
        spec.setdefault("vp", 1);
        spec.setdefault("name", $dict(self.labels).get(parse(h), hid(parse(h))));
        $set(self.objectives, parse(h), spec);
      }
      return null;
    }, ["gdef"]),
    on_map: function (h) {
      const self = this;
      return $in(h, self.hexes);
    },
    terrain: function (h) {
      const self = this;
      return ($in(h, self.hexes) ? $get(self.T, self.hexes.get(h, "water")) : null);
    },
    terrain_name: function (h) {
      const self = this;
      return self.hexes.get(h);
    },
    road: function (a, b) {
      const self = this;
      return self.roads.get(hexgrid.side(a, b));
    },
    river: function (a, b) {
      const self = this;
      let k;
      k = self.rivers.get(hexgrid.side(a, b));
      return ($T(k) ? $get(self.S, k) : null);
    },
    has_road: function (h) {
      const self = this;
      return (($30) => {
        let n;
        for (const $31 of $30) {
          n = $31;
          if ($T(self.road(h, n))) return true;
        }
        return false;
      })(neighbours(h));
    },
    edge: function (which) {
      const self = this;
      let out, c, r;
      out = [];
      for (const $32 of self.hexes) {
        const $33 = $u($32);
        c = $33[0];
        r = $33[1];
        if ((((which === "W") && (c === 0)) || ((which === "E") && (c === (self.cols - 1))) || ((which === "N") && (r === 0)) || ((which === "S") && (r === ($attr(self, "rows") - 1))))) {
          $n.append(out, [c, r]);
        }
      }
      return $b.sorted(out, null, null);
    },
    hex_list: function (spec) {
      const self = this;
      let out, s;
      if ((spec == null)) {
        return [];
      }
      if (typeof spec === "string") {
        spec = [spec];
      }
      out = [];
      for (const $34 of spec) {
        s = $34;
        if ((s === "N" || s === "S" || s === "E" || s === "W")) {
          $n.extend(out, self.edge(s));
        } else {
          $n.append(out, parse(s));
        }
      }
      return out;
    },
  });
  $M.Board = Board;
  Reach = $class("Reach", $D, {
    parent: null,
    overruns: new $S(),
  });
  $M.Reach = Reach;
  Engine = $class("Engine", null, {
    __init__: $f(function (gdef, seed = null) {
      const self = this;
      let k, v, crt, t;
      self.d = gdef;
      self.board = Board(gdef);
      self.sides = (($35) => {
        const $r = new $D();
        let s;
        for (const $36 of $35) {
          s = $36;
          $r.set($get(s, "id"), $dict(s));
        }
        return $r;
      })(gdef.SIDES);
      self.side_ids = (($37) => {
        const $r = [];
        let s;
        for (const $38 of $37) {
          s = $38;
          $r.push($get(s, "id"));
        }
        return $r;
      })(gdef.SIDES);
      self.order = $b.list($getattr(gdef, "ORDER", self.side_ids));
      self.types = $dict(UNIT_TYPES);
      for (const $39 of $getattr(gdef, "UNIT_TYPES", $d([])).items()) {
        const $40 = $u($39);
        k = $40[0];
        v = $40[1];
        t = $dict(self.types.get(k, $get(self.types, "infantry")));
        t.update(v);
        $set(self.types, k, t);
      }
      crt = $getattr(gdef, "CRT", CRT);
      self.columns = $get(crt, "columns");
      self.col_ratio = (($41) => {
        const $r = [];
        let c;
        for (const $42 of $41) {
          c = $42;
          $r.push(ratio(c));
        }
        return $r;
      })($attr(self, "columns"));
      self.table = (($43) => {
        const $r = [];
        let row;
        for (const $44 of $43) {
          row = $44;
          $r.push((($45) => {
            const $r = [];
            let x;
            for (const $46 of $45) {
              x = $46;
              $r.push(parse_result(x));
            }
            return $r;
          })(row));
        }
        return $r;
      })($get(crt, "rows"));
      self.die = $b.len(self.table);
      self.weather_types = $dict(WEATHER);
      self.weather_types.update($getattr(gdef, "WEATHER_TYPES", $d([])));
      self.stack_limit = $getattr(gdef, "STACK", 3);
      self.turns = gdef.TURNS;
      self.fog = $getattr(gdef, "FOG", true);
      self.phases = $b.list($getattr(gdef, "PHASES", ["move", "combat"]));
      self.ranged = $getattr(gdef, "RANGED", false);
      self.use_zoc = $getattr(gdef, "ZOC", true);
      self.overruns = $getattr(gdef, "OVERRUN", false);
      self.last_overrun = null;
      self.rng = random.Random(seed);
      self.new();
      return null;
    }, ["gdef", "seed"]),
    new: function () {
      const self = this;
      let spec, start, hook, u;
      if ($T($getattr(self, "altered", null))) {
        self.board = Board(self.d);
      }
      self.altered = $d([]);
      self.units = $d([]);
      self.spawned = [];
      self.serial = 0;
      for (const $47 of self.d.UNITS) {
        spec = $47;
        u = Unit(spec, self.types);
        if ($in(u.id, self.units)) {
          throw $err("ValueError", $fmt1("two units called %r", u.id));
        }
        $set(self.units, u.id, u);
      }
      self.turn = 1;
      self.active = 0;
      self.phase = "move";
      self.control = (($48) => {
        const $r = new $D();
        let h, o;
        for (const $49 of $48) {
          const $50 = $u($49);
          h = $50[0];
          o = $50[1];
          $r.set(h, o.get("owner"));
        }
        return $r;
      })(self.board.objectives.items());
      self.bonus = (($51) => {
        const $r = new $D();
        let s;
        for (const $52 of $51) {
          s = $52;
          $r.set(s, 0);
        }
        return $r;
      })(self.side_ids);
      self.lost = (($53) => {
        const $r = new $D();
        let s;
        for (const $54 of $53) {
          s = $54;
          $r.set(s, 0);
        }
        return $r;
      })(self.side_ids);
      self.flags = $d([]);
      self.exited = (($55) => {
        const $r = new $D();
        let s;
        for (const $56 of $55) {
          s = $56;
          $r.set(s, 0);
        }
        return $r;
      })(self.side_ids);
      start = $getattr(self.d, "TREASURY", $d([]));
      self.treasury = (($57) => {
        const $r = new $D();
        let s;
        for (const $58 of $57) {
          s = $58;
          $r.set(s, start.get(s, 0));
        }
        return $r;
      })(self.side_ids);
      self.hit = new $S();
      self.over = false;
      self.winner = null;
      self.result = "";
      self.messages = [];
      self.events = [];
      self.version = 0;
      self._cache = $d([]);
      hook = $getattr(self.d, "SETUP", null);
      if ($T(hook)) {
        hook(self);
        self.events = [];
      }
      self.begin_player_turn();
      return null;
    },
    to_json: function () {
      const self = this;
      let st;
      st = self.rng.getstate();
      return $d(["turn", self.turn, "active", self.active, "phase", self.phase, "control", (($59) => {
        const $r = new $D();
        let h, s;
        for (const $60 of $59) {
          const $61 = $u($60);
          h = $61[0];
          s = $61[1];
          $r.set(hid(h), s);
        }
        return $r;
      })(self.control.items()), "bonus", self.bonus, "lost", self.lost, "exited", self.exited, "flags", self.flags, "treasury", self.treasury, "altered", self.altered, "spawned", self.spawned, "serial", self.serial, "hit", (($62) => {
        const $r = [];
        let h;
        for (const $63 of $62) {
          h = $63;
          $r.push(hid(h));
        }
        return $r;
      })(self.hit), "over", self.over, "winner", self.winner, "result", self.result, "messages", $slice(self.messages, -60), "rng", [$get(st, 0), $b.list($get(st, 1)), $get(st, 2)], "units", (($64) => {
        const $r = new $D();
        let u;
        for (const $65 of $64) {
          u = $65;
          $r.set(u.id, u.to_dict());
        }
        return $r;
      })(self.units.values())]);
    },
    from_json: function (d) {
      const self = this;
      let h, name, spec, r, uid, ud;
      { const $66 = $get(d, "turn"), $67 = $get(d, "active"), $68 = $get(d, "phase");
        self.turn = $66;
        self.active = $67;
        self.phase = $68;
      }
      self.control = (($69) => {
        const $r = new $D();
        let h, s;
        for (const $70 of $69) {
          const $71 = $u($70);
          h = $71[0];
          s = $71[1];
          $r.set(parse(h), s);
        }
        return $r;
      })($get(d, "control").items());
      { const $72 = $get(d, "bonus"), $73 = $get(d, "lost");
        self.bonus = $72;
        self.lost = $73;
      }
      self.exited = d.get("exited", (($74) => {
        const $r = new $D();
        let s;
        for (const $75 of $74) {
          s = $75;
          $r.set(s, 0);
        }
        return $r;
      })(self.side_ids));
      self.flags = d.get("flags", $d([]));
      if ($T(self.altered)) {
        self.board = Board(self.d);
        self.altered = $d([]);
      }
      for (const $76 of d.get("altered", $d([])).items()) {
        const $77 = $u($76);
        h = $77[0];
        name = $77[1];
        self.alter(parse(h), name);
      }
      self.treasury = d.get("treasury", self.treasury);
      for (const $78 of self.spawned) {
        spec = $78;
        $n.pop(self.units, $get(spec, "id"), null);
      }
      self.spawned = [];
      for (const $79 of d.get("spawned", [])) {
        spec = $79;
        self.spawn(spec);
      }
      self.serial = d.get("serial", 0);
      self.hit = (($80) => {
        const $r = new $S();
        let h;
        for (const $81 of $80) {
          h = $81;
          $r.add(parse(h));
        }
        return $r;
      })(d.get("hit", []));
      { const $82 = $get(d, "over"), $83 = $get(d, "winner"), $84 = $get(d, "result");
        self.over = $82;
        self.winner = $83;
        self.result = $84;
      }
      self.messages = d.get("messages", []);
      r = $get(d, "rng");
      self.rng.setstate([$get(r, 0), $b.tuple($get(r, 1)), $get(r, 2)]);
      for (const $85 of $get(d, "units").items()) {
        const $86 = $u($85);
        uid = $86[0];
        ud = $86[1];
        if ($in(uid, self.units)) {
          $get(self.units, uid).load(ud);
        }
      }
      self.changed();
      return null;
    },
    changed: function () {
      const self = this;
      self.version = (self.version + 1);
      self._cache = $d([]);
      return null;
    },
    cached: function (key, fn) {
      const self = this;
      let v;
      v = self._cache.get(key);
      if ((v == null)) {
        {
          const $87 = fn();
          v = $87;
          $set(self._cache, key, $87);
        }
      }
      return v;
    },
    say: function (text, side = null) {
      const self = this;
      $n.append(self.messages, ((side == null) ? text : [side, text]));
      $n.append(self.events, ["say", text]);
      return null;
    },
    log: function (viewer = null, n = null) {
      const self = this;
      let out;
      out = (($88) => {
        const $r = [];
        let m;
        for (const $89 of $88) {
          m = $89;
          if (!((typeof m === "string" || (viewer == null) || $eq($get(m, 0), viewer)))) continue;
          $r.push((typeof m === "string" ? m : $get(m, 1)));
        }
        return $r;
      })(self.messages);
      return ($T(n) ? $slice(out, -n) : out);
    },
    spawn: function (spec) {
      const self = this;
      let u;
      spec = $dict(spec);
      if (!($T(spec.get("id")))) {
        self.serial = (self.serial + 1);
        $set(spec, "id", $fmt("%s%d", [$slice(spec.get("type", "u"), null, 3), self.serial]));
        while ($in($get(spec, "id"), self.units)) {
          self.serial = (self.serial + 1);
          $set(spec, "id", $fmt("%s%d", [$slice(spec.get("type", "u"), null, 3), self.serial]));
        }
      }
      if ($in($get(spec, "id"), self.units)) {
        throw $err("ValueError", $fmt1("two units called %r", $get(spec, "id")));
      }
      u = Unit(spec, self.types);
      $set(self.units, u.id, u);
      $n.append(self.spawned, spec);
      self.changed();
      return u;
    },
    alter: function (h, name) {
      const self = this;
      if (!$in(name, self.board.T)) {
        throw $err("ValueError", $fmt1("no terrain %r", name));
      }
      $set(self.board.hexes, h, name);
      self.board.version = (self.board.version + 1);
      $set(self.altered, hid(h), name);
      self.changed();
      return null;
    },
    remove: function (u) {
      const self = this;
      u.status = "gone";
      u.hex = null;
      self.changed();
      return null;
    },
    income: function (side) {
      const self = this;
      let fn;
      fn = $getattr(self.d, "INCOME", null);
      return ($T(fn) ? fn(self, side) : 0);
    },
    build_sites: function (side) {
      const self = this;
      let fn;
      fn = $getattr(self.d, "BUILD_SITES", null);
      if ($T(fn)) {
        return $b.list(fn(self, side));
      }
      return $b.sorted((($90) => {
        const $r = new $S();
        let u;
        for (const $91 of $90) {
          u = $91;
          if (!($T(u.type.get("factory")))) continue;
          $r.add(u.hex);
        }
        return $r;
      })(self.alive(side)), null, null);
    },
    build_reason: function (kind, h) {
      const self = this;
      let b, side, fn, spec, probe, why;
      b = $getattr(self.d, "BUILDS", $d([])).get(kind);
      side = self.side;
      if ((b == null)) {
        return $fmt1("nothing called %s", kind);
      }
      if (($T(self.over) || !$eq(self.phase, $get(self.phases, 0)) || !$T(self.moving))) {
        return "only in the movement phase";
      }
      if (!$in(h, self.build_sites(side))) {
        return "no shipyard here";
      }
      if ($gt(b.get("cost", 0), $get(self.treasury, side))) {
        return $fmt1("costs %d", b.get("cost", 0));
      }
      fn = $getattr(self.d, "CAN_BUILD", null);
      if ($T(fn)) {
        why = fn(self, side, kind, h);
        if ($T(why)) {
          return why;
        }
      }
      spec = $dict($get(b, "unit"), $d(["side", side]));
      probe = Unit($dict(spec, $d(["id", "?"])), self.types);
      if (!($T(self.room(h, probe)))) {
        return "no room";
      }
      return null;
    },
    build: function (kind, h) {
      const self = this;
      let b, side, spec, u, hook;
      if ($T(self.build_reason(kind, h))) {
        return null;
      }
      b = $get(self.d.BUILDS, kind);
      side = self.side;
      { const $92 = self.treasury, $93 = side; $set($92, $93, $sub($get($92, $93), b.get("cost", 0))); }
      spec = $dict($get(b, "unit"), $d(["side", side, "hex", hid(h)]));
      spec.setdefault("type", kind);
      $n.pop(spec, "id", null);
      self.serial = (self.serial + 1);
      $set(spec, "id", $fmt("%s-%s%d", [side, kind, self.serial]));
      u = self.spawn(spec);
      self.say($fmt("%s built at %s.", [b.get("name", kind), self.place(h)]), side);
      $n.append(self.events, ["build", u.id, h]);
      hook = $getattr(self.d, "ON_BUILD", null);
      if ($T(hook)) {
        hook(self, u);
      }
      return u;
    },
    actions: function (u) {
      const self = this;
      let fn;
      fn = $getattr(self.d, "ACTIONS", null);
      if ((!$T(fn) || $T(self.over) || !($T($attr(u, "alive"))) || !$eq(u.side, self.side))) {
        return [];
      }
      return $b.list(fn(self, u));
    },
    act: function (u, key) {
      const self = this;
      let label, k, why;
      for (const $94 of self.actions(u)) {
        const $95 = $u($94);
        label = $95[0];
        k = $95[1];
        why = $95[2];
        if (($eq(k, key) && !$T(why))) {
          self.d.ACT(self, u, key);
          self.changed();
          $n.append(self.events, ["act", u.id, key]);
          return true;
        }
      }
      return false;
    },
    get side() {
      const self = this;
      return $get($attr(self, "order"), self.active);
    },
    get moving() {
      const self = this;
      return $in(self.phase, MOVE_PHASES);
    },
    phase_name: function (phase = null) {
      const self = this;
      let names;
      names = $dict(PHASE_NAMES);
      names.update($getattr(self.d, "PHASE_NAMES", $d([])));
      return names.get(($T(phase) ? phase : self.phase), ($T(phase) ? phase : self.phase));
    },
    held: function (u) {
      const self = this;
      return $gt(u.spec.get("release", 0), self.turn);
    },
    last_phase: function () {
      const self = this;
      return $eq(self.phase, $get(self.phases, -1));
    },
    side_name: function (s, key = "name") {
      const self = this;
      return $or($get($attr(self, "sides"), s).get(key), () => $get($get($attr(self, "sides"), s), "name"));
    },
    verb: function (side, v) {
      const self = this;
      return ($T($get($attr(self, "sides"), side).get("singular")) ? (v + "s") : v);
    },
    enemies: function (side) {
      const self = this;
      return (($96) => {
        const $r = [];
        let s;
        for (const $97 of $96) {
          s = $97;
          if (!(!$eq(s, side))) continue;
          $r.push(s);
        }
        return $r;
      })(self.side_ids);
    },
    enemy: function (side) {
      const self = this;
      return $get(self.enemies(side), 0);
    },
    alive: function (side = null) {
      const self = this;
      return (($98) => {
        const $r = [];
        let u;
        for (const $99 of $98) {
          u = $99;
          if (!(($T($attr(u, "alive")) && ((side == null) || $eq(u.side, side))))) continue;
          $r.push(u);
        }
        return $r;
      })(self.units.values());
    },
    where: function () {
      const self = this;
      let build;
      build = () => {
        let w, u;
        w = $d([]);
        for (const $100 of self.units.values()) {
          u = $100;
          if ($T($attr(u, "alive"))) {
            $n.append(w.setdefault(u.hex, []), u);
          }
        }
        return w;
      };
      return self.cached("where", build);
    },
    at: function (h, side = null) {
      const self = this;
      return (($101) => {
        const $r = [];
        let u;
        for (const $102 of $101) {
          u = $102;
          if (!(((side == null) || $eq(u.side, side)))) continue;
          $r.push(u);
        }
        return $r;
      })(self.where().get(h, []));
    },
    owner_at: function (h) {
      const self = this;
      let us;
      us = self.where().get(h);
      return ($T(us) ? $get(us, 0).side : null);
    },
    weather: function (turn = null) {
      const self = this;
      let w, name, spec, t;
      turn = ($T(turn) ? turn : self.turn);
      w = $getattr(self.d, "WEATHER", null);
      name = "clear";
      if ((w instanceof $D)) {
        for (const $103 of $b.sorted(w, null, null)) {
          t = $103;
          if ($le(t, turn)) {
            name = $get(w, t);
          }
        }
      } else if (((Array.isArray(w)) && $T(w))) {
        name = $get(w, ($min2(turn, $b.len(w)) - 1));
      } else if (typeof w === "string") {
        name = w;
      }
      spec = $dict(self.weather_types.get(name, $get(self.weather_types, "clear")));
      $set(spec, "id", name);
      return spec;
    },
    has_air: function (side) {
      const self = this;
      return ($T(self.weather().get("air")) && $in(side, $getattr(self.d, "AIR", [])));
    },
    zoc: function (side) {
      const self = this;
      let build;
      if (!$T(self.use_zoc)) {
        return new $S();
      }
      build = () => {
        let z, u, n, t, riv;
        z = new $S();
        for (const $104 of self.alive(side)) {
          u = $104;
          if ($T($attr(u, "zoc"))) {
            for (const $105 of neighbours(u.hex)) {
              n = $105;
              t = self.board.terrain(n);
              if (($T(t) && !($T(t.get("impassable"))))) {
                riv = self.board.river(u.hex, n);
                if (($T(riv) && (riv.get("cost", $d([])).get(u.move_class, 1) == null))) {
                  continue;
                }
                z.add(n);
              }
            }
          }
        }
        return z;
      };
      return self.cached(["zoc", side], build);
    },
    enemy_zoc: function (side) {
      const self = this;
      let build;
      build = () => {
        let z, e;
        z = new $S();
        for (const $106 of self.enemies(side)) {
          e = $106;
          z = $bits("|=", z, self.zoc(e));
        }
        return z;
      };
      return self.cached(["ezoc", side], build);
    },
    enemy_hexes: function (side) {
      const self = this;
      return self.cached(["ehex", side], (() => (($107) => {
        const $r = new $S();
        let u;
        for (const $108 of $107) {
          u = $108;
          if (!(($T($attr(u, "alive")) && !$eq(u.side, side)))) continue;
          $r.add(u.hex);
        }
        return $r;
      })(self.units.values())));
    },
    room: $f(function (h, unit = null, side = null) {
      const self = this;
      let hook, n;
      side = ($T(side) ? side : unit.side);
      hook = $getattr(self.d, "ROOM", null);
      if (($T(hook) && (unit != null) && !($T(hook(self, h, unit))))) {
        return false;
      }
      n = $b.sum((($109) => {
        const $r = [];
        let u;
        for (const $110 of $109) {
          u = $110;
          if (!((u !== unit))) continue;
          $r.push(u.stack);
        }
        return $r;
      })(self.at(h, side)));
      return $le($add(n, ($T(unit) ? unit.stack : 1)), self.stack_at(h));
    }, ["h", "unit", "side"]),
    stack_at: function (h) {
      const self = this;
      let t;
      t = self.board.terrain(h);
      return ($T(t) ? t.get("stack", self.stack_limit) : self.stack_limit);
    },
    road: function (a, b) {
      const self = this;
      let road, hook;
      road = self.board.road(a, b);
      hook = $getattr(self.d, "ROAD_CUT", null);
      if (($T(road) && $T(hook) && $T(hook(self, a, b)))) {
        return null;
      }
      return road;
    },
    enter_cost: function (unit, a, b, mclass = null) {
      const self = this;
      let mc, t, road, c, hook, riv, rc;
      mc = ($T(mclass) ? mclass : unit.move_class);
      t = self.board.terrain(b);
      if (((t == null) || $T(t.get("impassable")))) {
        return null;
      }
      road = self.road(a, b);
      c = ($T(road) ? $get($get(self.board.Rd, road), "cost").get(mc, 1) : null);
      if ((c == null)) {
        c = $get(t, "move").get(mc, $get(t, "move").get("foot"));
        if ((c == null)) {
          return null;
        }
        c = $mul(c, self.weather().get("move", 1));
        riv = self.board.river(a, b);
        if ($T(riv)) {
          rc = $get(riv, "cost").get(mc, 1);
          if ((rc == null)) {
            return null;
          }
          c = $iadd(c, rc);
        }
      }
      hook = $getattr(self.d, "ENTER_COST", null);
      if ($T(hook)) {
        c = hook(self, unit, a, b, c);
      }
      return c;
    },
    reachable: $f(function (unit, mp = null) {
      const self = this;
      let start, friends, ez, eh, fresh, may_overrun, over, dist, parent, heap, out, h, c, p, cost, n, nc;
      start = unit.hex;
      mp = ((mp == null) ? unit.mp : mp);
      if (((mp <= 0) || !($T($attr(unit, "alive"))))) {
        out = Reach();
        out.parent = $d([]);
        return out;
      }
      friends = (($111) => {
        const $r = new $S();
        let u;
        for (const $112 of $111) {
          u = $112;
          if (!((u !== unit))) continue;
          $r.add(u.hex);
        }
        return $r;
      })(self.alive(unit.side));
      ez = $sub(self.enemy_zoc(unit.side), friends);
      eh = self.enemy_hexes(unit.side);
      fresh = (!$T(unit.moved) && $ge(mp, unit.max_mp));
      may_overrun = self.can_overrun(unit);
      over = $d([]);
      dist = $d([start, 0]);
      parent = $d([start, null]);
      heap = [[0, start]];
      while ($T(heap)) {
        {
          const $113 = heapq.heappop(heap);
          const $114 = $u($113);
          cost = $114[0];
          h = $114[1];
        }
        if ($gt(cost, $get(dist, h))) {
          continue;
        }
        if ((!$eq(h, start) && $in(h, ez))) {
          continue;
        }
        for (const $115 of neighbours(h)) {
          n = $115;
          if (!($T(self.board.on_map(n)))) {
            continue;
          }
          if ($in(n, eh)) {
            if ($T(may_overrun)) {
              c = self.enter_cost(unit, h, n);
              if (((c != null) && ($add(cost, c) <= (mp + 1e-09)) && $lt($add(cost, c), $get(over.get(n, [1000000000.0]), 0)))) {
                $set(over, n, [$add(cost, c), h]);
              }
            }
            continue;
          }
          if (($in(h, ez) && $in(n, ez))) {
            continue;
          }
          c = self.enter_cost(unit, h, n);
          if ((c == null)) {
            continue;
          }
          nc = $add(cost, c);
          if ((nc > (mp + 1e-09))) {
            if (($eq(h, start) && $T(fresh))) {
              nc = mp;
            } else {
              continue;
            }
          }
          if ($lt(nc, dist.get(n, 1000000000.0))) {
            $set(dist, n, nc);
            $set(parent, n, h);
            heapq.heappush(heap, [nc, n]);
          }
        }
      }
      out = Reach();
      out.parent = $dict(parent);
      for (const $116 of dist.items()) {
        const $117 = $u($116);
        h = $117[0];
        c = $117[1];
        if ((!$eq(h, start) && $T(self.room(h, unit)))) {
          $set(out, h, [c, $get(parent, h)]);
        }
      }
      out.overruns = new $S(over);
      for (const $118 of over.items()) {
        const $119 = $u($118);
        h = $119[0];
        const $120 = $u($119[1]);
        c = $120[0];
        p = $120[1];
        $set(out, h, [c, p]);
        $set(out.parent, h, p);
      }
      return out;
    }, ["unit", "mp"]),
    can_overrun: function (unit) {
      const self = this;
      return $and(self.overruns, () => ((self.phase === "move") && (($attr(unit, "attack") > 0) && (!$T(unit.attacked) && (!$T(unit.disabled) && unit.spec.get("overrun", unit.type.get("overrun", true)))))));
    },
    path: function (unit, dest, reach = null) {
      const self = this;
      let parent, p;
      if ((reach == null)) {
        reach = self.reachable(unit);
      }
      parent = reach.parent;
      if (!$in(dest, reach)) {
        return null;
      }
      p = [dest];
      while ((parent.get($get(p, -1)) != null)) {
        $n.append(p, $get(parent, $get(p, -1)));
      }
      return $slice(p, null, null, -1);
    },
    move: function (unit, dest) {
      const self = this;
      let reach, path, h, hook;
      reach = self.reachable(unit);
      if (!$in(dest, reach)) {
        return null;
      }
      path = self.path(unit, dest, reach);
      if ((unit.started == null)) {
        unit.started = unit.hex;
      }
      if ($in(dest, reach.overruns)) {
        return self.overrun(unit, path, reach);
      }
      unit.hex = dest;
      unit.mp = $max2(0, $sub(unit.mp, $get($get(reach, dest), 0)));
      unit.moved = true;
      self.changed();
      if (($in(dest, self.enemy_zoc(unit.side)) && ($b.len(self.at(dest, unit.side)) === 1))) {
        unit.mp = 0;
      }
      for (const $121 of $slice(path, 1)) {
        h = $121;
        self.take(h, unit.side);
      }
      $n.append(self.events, ["move", unit.id, path]);
      hook = $getattr(self.d, "ON_MOVE", null);
      if ($T(hook)) {
        hook(self, unit, path);
      }
      return path;
    },
    overrun: function (unit, path, reach) {
      const self = this;
      let target, before, h, res;
      target = $get(path, -1);
      before = $get(path, -2);
      unit.hex = before;
      unit.mp = 0;
      unit.moved = true;
      self.changed();
      for (const $122 of $slice(path, 1, -1)) {
        h = $122;
        self.take(h, unit.side);
      }
      if (($b.len(path) > 2)) {
        $n.append(self.events, ["move", unit.id, $slice(path, null, -1)]);
      }
      self.say($fmt("%s overruns %s.", [unit.long, self.place(target)]));
      res = self.resolve(target, [unit], []);
      $set(res, "overrun", true);
      if (($T($get(res, "vacated")) && $T($attr(unit, "alive")))) {
        unit.hex = target;
        self.changed();
        self.take(target, unit.side);
        $n.append(self.events, ["move", unit.id, [before, target]]);
      }
      self.last_overrun = res;
      return path;
    },
    take: function (h, side) {
      const self = this;
      let o;
      if (($in(h, self.control) && !$eq($get(self.control, h), side))) {
        $set(self.control, h, side);
        o = $get(self.board.objectives, h);
        self.say($fmt("%s %s %s.", [self.side_name(side), self.verb(side, "take"), $get(o, "name")]));
        $n.append(self.events, ["capture", h, side]);
      }
      return null;
    },
    supply_sources: function (side) {
      const self = this;
      let fn, cfg, hexes, rng;
      fn = $getattr(self.d, "SUPPLY_SOURCES", null);
      if ($T(fn)) {
        {
          const $123 = fn(self, side);
          const $124 = $u($123);
          hexes = $124[0];
          rng = $124[1];
        }
        return [(($125) => {
          const $r = [];
          let h;
          for (const $126 of $125) {
            h = $126;
            if (!$in(h, self.board.hexes)) continue;
            $r.push(h);
          }
          return $r;
        })(hexes), rng];
      }
      cfg = $getattr(self.d, "SUPPLY", $d([])).get(side, $d([]));
      return [(($127) => {
        const $r = [];
        let h;
        for (const $128 of $127) {
          h = $128;
          if (!$in(h, self.board.hexes)) continue;
          $r.push(h);
        }
        return $r;
      })(self.board.hex_list(cfg.get("from", []))), cfg.get("range", 8)];
    },
    supplied: function (side) {
      const self = this;
      let build;
      build = () => {
        let sources, rng, ez, eh, friends, ok, dist, heap, s, cost, h, n, t, road, riv, nc;
        {
          const $129 = self.supply_sources(side);
          const $130 = $u($129);
          sources = $130[0];
          rng = $130[1];
        }
        if (!$T(sources)) {
          if ($T($getattr(self.d, "SUPPLY_SOURCES", null))) {
            return new $S();
          }
          return new $S(self.board.hexes);
        }
        ez = self.enemy_zoc(side);
        eh = self.enemy_hexes(side);
        friends = (($131) => {
          const $r = new $S();
          let u;
          for (const $132 of $131) {
            u = $132;
            $r.add(u.hex);
          }
          return $r;
        })(self.alive(side));
        ok = ((h) => (!$in(h, eh) && (!$in(h, ez) || $in(h, friends))));
        dist = $d([]);
        heap = [];
        for (const $133 of sources) {
          s = $133;
          if ($T(ok(s))) {
            $set(dist, s, 0);
            $n.append(heap, [0, s]);
          }
        }
        heapq.heapify(heap);
        while ($T(heap)) {
          {
            const $134 = heapq.heappop(heap);
            const $135 = $u($134);
            cost = $135[0];
            h = $135[1];
          }
          if ($gt(cost, $get(dist, h))) {
            continue;
          }
          for (const $136 of neighbours(h)) {
            n = $136;
            t = self.board.terrain(n);
            if (((t == null) || $T(t.get("impassable")) || !($T(ok(n))))) {
              continue;
            }
            road = self.road(h, n);
            riv = self.board.river(h, n);
            if (($T(riv) && !$T(road) && ($get(riv, "cost").get("wheel", 1) == null))) {
              continue;
            }
            nc = (cost + ($T(road) ? 0.5 : 1));
            if (((nc <= rng) && (nc < dist.get(n, 1000000000.0)))) {
              $set(dist, n, nc);
              heapq.heappush(heap, [nc, n]);
            }
          }
        }
        return new $S(dist);
      };
      return self.cached(["supply", side], build);
    },
    begin_player_turn: function () {
      const self = this;
      let side, hook, sup, airdrop, u, oos;
      side = self.side;
      self.phase = $get(self.phases, 0);
      self.hit = new $S();
      self.arrivals(side);
      { const $137 = self.treasury, $138 = side; $set($137, $138, $iadd($get($137, $138), self.income(side))); }
      hook = $getattr(self.d, "ON_TURN", null);
      if ($T(hook)) {
        hook(self, side);
      }
      sup = self.supplied(side);
      airdrop = ($eq(self.weather().get("airdrop"), side) || $in(side, self.weather().get("airdrop", [])));
      for (const $139 of self.alive(side)) {
        u = $139;
        u.oos = (!$in(u.hex, sup) && (!$T(airdrop) && u.type.get("supply", true)));
        u.mp = ($T(u.oos) ? (u.max_mp / 2) : u.max_mp);
        {
          const $140 = false;
          u.moved = $140;
          u.attacked = $140;
          u.fired = $140;
        }
        u.started = null;
        if ($T(u.disabled)) {
          u.mp = 0;
          u.attacked = true;
          u.recovering = true;
        }
        if ($T(self.held(u))) {
          u.mp = 0;
          {
            const $141 = true;
            u.attacked = $141;
            u.fired = $141;
          }
        }
      }
      for (const $142 of self.alive()) {
        u = $142;
        u.dfired = false;
        if (!$eq(u.side, side)) {
          u.seen = false;
        }
      }
      oos = (($143) => {
        const $r = [];
        let u;
        for (const $144 of $143) {
          u = $144;
          if (!$T(u.oos)) continue;
          $r.push(u);
        }
        return $r;
      })(self.alive(side));
      self.say($fmt("Turn %d: %s.", [self.turn, self.side_name(side)]));
      if ($T(oos)) {
        self.say($fmt("%d %s unit%s out of %s.", [$b.len(oos), self.side_name(side, "adj"), (($b.len(oos) !== 1) ? "s are" : " is"), $getattr(self.d, "SUPPLY_WORD", "supply")]));
      }
      $n.append(self.events, ["turn", side]);
      return null;
    },
    arrivals: function (side) {
      const self = this;
      let u, spots, h, eh, t;
      for (const $145 of self.units.values()) {
        u = $145;
        if ((!$eq(u.side, side) || (u.status !== "pending") || $gt(u.arrive, self.turn))) {
          continue;
        }
        spots = $b.list(u.entry);
        for (const $146 of $b.list(u.entry)) {
          h = $146;
          spots = $iadd(spots, (($147) => {
            const $r = [];
            let n;
            for (const $148 of $147) {
              n = $148;
              if (!(!$in(n, spots))) continue;
              $r.push(n);
            }
            return $r;
          })(neighbours(h)));
        }
        eh = self.enemy_hexes(side);
        { let $149 = false;
        for (const $150 of spots) {
          h = $150;
          t = self.board.terrain(h);
          if (($T(t) && !($T(t.get("impassable"))) && !$in(h, eh) && $T(self.room(h, u)))) {
            u.hex = h;
            u.status = "map";
            self.changed();
            self.take(h, side);
            self.say($fmt("%s arrives at %s.", [u.long, self.place(h)]));
            $n.append(self.events, ["arrive", u.id]);
            { $149 = true; break; }
          }
        }
        if (!$149) {
          if ($T(u.entry)) {
            self.say($fmt1("%s is delayed.", u.long));
          }
        } }
      }
      return null;
    },
    exits: function (side) {
      const self = this;
      let cfg, hexes, types, u, ok, vp;
      cfg = $getattr(self.d, "EXITS", $d([])).get(side);
      if (!$T(cfg)) {
        return null;
      }
      hexes = new $S(self.board.hex_list(cfg.get("hexes")));
      types = cfg.get("types");
      for (const $151 of self.alive(side)) {
        u = $151;
        if ($T(types)) {
          ok = $in(u.kind, types);
        } else {
          ok = (!$T(u.supports) && (u.attack_full > 0) && !($T(u.type.get("no_exit"))));
        }
        if (($in(u.hex, hexes) && $T(ok))) {
          vp = $mul(cfg.get("vp", 1), u.steps);
          { const $152 = self.bonus, $153 = side; $set($152, $153, $iadd($get($152, $153), vp)); }
          { const $154 = self.exited, $155 = side; $set($154, $155, $iadd($get($154, $155), u.steps)); }
          self.say($fmt("%s exits the map (%d VP).", [u.long, vp]));
          u.status = "exited";
          u.hex = null;
          self.changed();
        }
      }
      return null;
    },
    end_phase: function () {
      const self = this;
      let i, u;
      if ($T(self.over)) {
        return null;
      }
      if ($T(self.moving)) {
        self.exits(self.side);
      }
      i = $n.index(self.phases, self.phase);
      if (((i + 1) < $b.len(self.phases))) {
        self.phase = $get(self.phases, (i + 1));
        self.start_phase();
        $n.append(self.events, ["phase", self.phase]);
        return null;
      }
      for (const $156 of self.alive(self.side)) {
        u = $156;
        if ($T(u.recovering)) {
          {
            const $157 = false;
            u.disabled = $157;
            u.recovering = $157;
          }
        }
      }
      self.active = (self.active + 1);
      if ((self.active >= $b.len($attr(self, "order")))) {
        self.active = 0;
        self.end_turn();
        if ($T(self.over)) {
          return null;
        }
      }
      self.begin_player_turn();
      return null;
    },
    start_phase: function () {
      const self = this;
      let side, u, m2;
      side = self.side;
      if ((self.phase === "combat")) {
        self.hit = new $S();
      } else if ((self.phase === "move2")) {
        for (const $158 of self.alive(side)) {
          u = $158;
          m2 = u.spec.get("m2", u.type.get("m2", 0));
          u.mp = ($T(u.disabled) ? 0 : ($T(u.oos) ? (m2 / 2) : m2));
          u.moved = false;
          u.started = null;
        }
        self.changed();
      }
      return null;
    },
    end_turn: function () {
      const self = this;
      let hook, side, hexes, w0, w1, hs, names;
      hook = $getattr(self.d, "ON_END_TURN", null);
      if ($T(hook)) {
        hook(self);
        if ($T(self.over)) {
          return null;
        }
      }
      for (const $159 of $getattr(self.d, "SUDDEN_DEATH", $d([])).items()) {
        const $160 = $u($159);
        side = $160[0];
        hexes = $160[1];
        hs = self.board.hex_list(hexes);
        if (($T(hs) && (($161) => {
          let h;
          for (const $162 of $161) {
            h = $162;
            if (!($eq(self.control.get(h), side))) return false;
          }
          return true;
        })(hs))) {
          names = $n.join(", ", (($163) => {
            const $r = [];
            let h;
            for (const $164 of $163) {
              h = $164;
              $r.push(self.place(h));
            }
            return $r;
          })(hs));
          self.finish(side, $fmt("%s %s %s. %s", [self.side_name(side), self.verb(side, "hold"), names, "Sudden death victory."]));
          return null;
        }
      }
      if ($T(self.over)) {
        return null;
      }
      if ($ge(self.turn, self.turns)) {
        self.finish();
        return null;
      }
      self.turn = (self.turn + 1);
      { const $165 = self.weather((self.turn - 1)), $166 = self.weather();
        w0 = $165;
        w1 = $166;
      }
      if (!$eq($get(w0, "id"), $get(w1, "id"))) {
        self.say($fmt1("The weather turns: %s.", $n.lower($get(w1, "name"))));
      }
      return null;
    },
    can_attack: function (u) {
      const self = this;
      let hook;
      if (!(($T($attr(u, "alive")) && $eq(u.side, self.side) && !$T(u.attacked) && !$T(u.supports) && ($attr(u, "attack") > 0) && !$T(u.disabled)))) {
        return false;
      }
      hook = $getattr(self.d, "CAN_ATTACK", null);
      return ((hook == null) || $T(hook(self, u)));
    },
    attackers_for: function (target) {
      const self = this;
      let out, n, u, d, riv;
      if ($T(self.ranged)) {
        out = [];
        for (const $167 of self.alive(self.side)) {
          u = $167;
          if (!($T(self.can_attack(u)))) {
            continue;
          }
          d = distance(u.hex, target);
          if ($gt(d, $max2(1, u.range))) {
            continue;
          }
          if ((d === 1)) {
            riv = self.board.river(u.hex, target);
            if (($T(riv) && ($get(riv, "cost").get(u.move_class, 1) == null) && !($T(riv.get("halve"))))) {
              continue;
            }
          }
          $n.append(out, u);
        }
        return out;
      }
      out = [];
      for (const $168 of neighbours(target)) {
        n = $168;
        for (const $169 of self.at(n, self.side)) {
          u = $169;
          if ($T(self.can_attack(u))) {
            riv = self.board.river(n, target);
            if (($T(riv) && ($get(riv, "cost").get(u.move_class, 1) == null) && !($T(riv.get("halve"))))) {
              continue;
            }
            $n.append(out, u);
          }
        }
      }
      return out;
    },
    can_support: function (u) {
      const self = this;
      let hook;
      hook = $getattr(self.d, "CAN_SUPPORT", null);
      return ((hook == null) || $T(hook(self, u)));
    },
    supporters_for: function (target) {
      const self = this;
      return (($170) => {
        const $r = [];
        let u;
        for (const $171 of $170) {
          u = $171;
          if (!(($T(u.supports) && !$T(u.fired) && !$T(u.attacked) && $le(distance(u.hex, target), u.range) && $T(self.can_support(u))))) continue;
          $r.push(u);
        }
        return $r;
      })(self.alive(self.side));
    },
    targets: function () {
      const self = this;
      let out, hook, h;
      out = new $S();
      if ((self.phase !== "combat")) {
        return out;
      }
      hook = $getattr(self.d, "CAN_TARGET", null);
      for (const $172 of self.enemy_hexes(self.side)) {
        h = $172;
        if ($in(h, self.hit)) {
          continue;
        }
        if (($T(hook) && !($T(hook(self, h))))) {
          continue;
        }
        if (($T(self.attackers_for(h)) || $T(self.supporters_for(h)))) {
          out.add(h);
        }
      }
      return out;
    },
    column: $f(function (att, dfn) {
      const self = this;
      let r, col, i, x;
      r = (att / $max2(1, dfn));
      col = -1;
      { let $173n = 0; for (const $173 of self.col_ratio) {
        i = $173n++;
        x = $173;
        if (((r + 1e-09) >= x)) {
          col = i;
        }
      } }
      return col;
    }, ["att", "dfn"]),
    backing: function (target) {
      const self = this;
      let n, guns;
      n = $getattr(self.d, "DEFENSIVE_FIRE", 2);
      if (!$T(n)) {
        return [];
      }
      guns = (($174) => {
        const $r = [];
        let u;
        for (const $175 of $174) {
          u = $175;
          if (!((!$eq(u.side, self.side) && $T(u.supports) && !$T(u.dfired) && $le(distance(u.hex, target), u.range) && $T(self.can_support(u))))) continue;
          $r.push(u);
        }
        return $r;
      })(self.alive());
      $n.sort(guns, ((u) => [-$attr(u, "attack"), u.id]), null);
      return $slice(guns, null, n);
    },
    odds: function (target, attackers, support = []) {
      const self = this;
      let defenders, att, notes, u, hook, dfn, backing, t, shifts, near, walls, o, col, final, a, riv, w;
      defenders = (($176) => {
        const $r = [];
        let u;
        for (const $177 of $176) {
          u = $177;
          if (!(!$eq(u.side, self.side))) continue;
          $r.push(u);
        }
        return $r;
      })(self.at(target));
      att = 0.0;
      notes = [];
      for (const $178 of attackers) {
        u = $178;
        a = $attr(u, "attack");
        if ($T(u.oos)) {
          a = (a / 2);
        }
        riv = self.board.river(u.hex, target);
        if (($T(riv) && $T(riv.get("halve")))) {
          a = (a / 2);
          if (!$in("river", notes)) {
            $n.append(notes, "river");
          }
        }
        att = $iadd(att, a);
      }
      for (const $179 of support) {
        u = $179;
        att = $iadd(att, ($T(u.oos) ? ($attr(u, "attack") / 2) : $attr(u, "attack")));
      }
      hook = $getattr(self.d, "ATTACK_STRENGTH", null);
      if (($T(hook) && $T(defenders))) {
        att = hook(self, target, attackers, support, att, notes);
      }
      att = $b.int(att);
      dfn = $b.sum((($180) => {
        const $r = [];
        let u;
        for (const $181 of $180) {
          u = $181;
          $r.push(u.defense);
        }
        return $r;
      })(defenders));
      backing = ($T(attackers) ? self.backing(target) : []);
      dfn = $iadd(dfn, $b.sum((($182) => {
        const $r = [];
        let u;
        for (const $183 of $182) {
          u = $183;
          $r.push(($T(u.oos) ? ($attr(u, "attack") / 2) : $attr(u, "attack")));
        }
        return $r;
      })(backing)));
      dfn = $b.int(dfn);
      t = self.board.terrain(target);
      shifts = [];
      if ($T(t.get("shift"))) {
        $n.append(shifts, [$get(t, "shift"), $get(t, "name")]);
      }
      near = (($184) => {
        const $r = [];
        let u;
        for (const $185 of $184) {
          u = $185;
          if (!((distance(u.hex, target) === 1))) continue;
          $r.push(u);
        }
        return $r;
      })(attackers);
      walls = (($186) => {
        const $r = [];
        let u;
        for (const $187 of $186) {
          u = $187;
          $r.push(self.board.river(u.hex, target));
        }
        return $r;
      })(near);
      if (($T(near) && (($188) => {
        let w;
        for (const $189 of $188) {
          w = $189;
          if (!(($T(w) && $T(w.get("shift"))))) return false;
        }
        return true;
      })(walls))) {
        w = $b.max(walls, ((w) => $get(w, "shift")), null);
        $n.append(shifts, [$get(w, "shift"), $n.lower($get(w, "name"))]);
      }
      o = self.board.objectives.get(target);
      if (($T(o) && $T(o.get("shift")))) {
        $n.append(shifts, [$get(o, "shift"), o.get("works", "defences")]);
      }
      if (($T(attackers) && $T(t.get("open")) && (($190) => {
        let u;
        for (const $191 of $190) {
          u = $191;
          if ($T(u.is_armor)) return true;
        }
        return false;
      })(attackers) && !((($192) => {
        let u;
        for (const $193 of $192) {
          u = $193;
          if (($T(u.is_at) || $T(u.is_armor))) return true;
        }
        return false;
      })(defenders)))) {
        $n.append(shifts, [1, "armour"]);
      }
      if ($T(self.has_air(self.side))) {
        $n.append(shifts, [1, "air"]);
      }
      hook = $getattr(self.d, "COMBAT_SHIFTS", null);
      if ($T(hook)) {
        shifts = $iadd(shifts, $or(hook(self, target, attackers, support), () => []));
      }
      col = self.column(att, dfn);
      final = ((col >= 0) ? $add(col, $b.sum((($194) => {
        const $r = [];
        let n, _;
        for (const $195 of $194) {
          const $196 = $u($195);
          n = $196[0];
          _ = $196[1];
          $r.push(n);
        }
        return $r;
      })(shifts))) : -1);
      if ((col >= 0)) {
        final = $max2(0, $min2(($b.len($attr(self, "columns")) - 1), final));
      }
      return $d(["att", att, "dfn", $max2(1, dfn), "col", col, "shifts", shifts, "final", final, "notes", notes, "bombard", !$T(attackers), "backing", (($197) => {
        const $r = [];
        let u;
        for (const $198 of $197) {
          u = $198;
          $r.push(u.id);
        }
        return $r;
      })(backing), "label", ((final >= 0) ? $get($attr(self, "columns"), final) : "too low")]);
    },
    outcomes: function (final) {
      const self = this;
      return (($199) => {
        const $r = [];
        let row;
        for (const $200 of $199) {
          row = $200;
          $r.push($get(row, final));
        }
        return $r;
      })(self.table);
    },
    resolve: function (target, attackers, support = [], roll = null) {
      const self = this;
      let o, defenders, u, uid, res, out, dl, t, obj, al, from_hexes, stuck, loser, path;
      attackers = $b.list(attackers);
      support = $b.list(support);
      o = self.odds(target, attackers, support);
      defenders = (($201) => {
        const $r = [];
        let u;
        for (const $202 of $201) {
          u = $202;
          if (!(!$eq(u.side, self.side))) continue;
          $r.push(u);
        }
        return $r;
      })(self.at(target));
      for (const $203 of $add(attackers, defenders)) {
        u = $203;
        u.seen = true;
      }
      for (const $204 of attackers) {
        u = $204;
        u.attacked = true;
      }
      for (const $205 of support) {
        u = $205;
        u.fired = true;
      }
      for (const $206 of o.get("backing", [])) {
        uid = $206;
        $get(self.units, uid).dfired = true;
      }
      self.hit.add(target);
      if ((($get(o, "final") < 0) || !$T(defenders))) {
        return $d(["odds", o, "roll", 0, "result", parse_result("-"), "alost", 0, "dlost", 0, "retreats", [], "vacated", false, "advance", [], "target", target]);
      }
      if ((roll == null)) {
        roll = self.rng.randint(1, self.die);
      }
      res = $dict($get($get(self.table, (roll - 1)), $get(o, "final")));
      if ($T($get(o, "bombard"))) {
        $set(res, "a", 0);
        $set(res, "ae", false);
      }
      out = $d(["odds", o, "roll", roll, "result", res, "target", target, "retreats", [], "alost", 0, "dlost", 0, "sound", self.combat_sound(attackers, support)]);
      dl = ($T($get(res, "de")) ? $b.sum((($207) => {
        const $r = [];
        let u;
        for (const $208 of $207) {
          u = $208;
          $r.push(u.steps);
        }
        return $r;
      })(defenders)) : $get(res, "d"));
      $set(out, "dlost", self.take_losses(defenders, dl));
      $set(out, "disabled", []);
      if ($T(res.get("disable"))) {
        for (const $209 of (($210) => {
          const $r = [];
          let u;
          for (const $211 of $210) {
            u = $211;
            if (!($T($attr(u, "alive")))) continue;
            $r.push(u);
          }
          return $r;
        })(defenders)) {
          u = $209;
          if ($T(u.disabled)) {
            { const $212 = out, $213 = "dlost"; $set($212, $213, $iadd($get($212, $213), self.take_losses([u], u.steps))); }
          } else {
            u.disabled = true;
            u.recovering = false;
            $n.append($get(out, "disabled"), u.id);
            self.say($fmt1("%s is disabled.", u.long));
          }
        }
      }
      if ($T(attackers)) {
        al = ($T($get(res, "ae")) ? $b.sum((($214) => {
          const $r = [];
          let u;
          for (const $215 of $214) {
            u = $215;
            $r.push(u.steps);
          }
          return $r;
        })(attackers)) : $get(res, "a"));
        $set(out, "alost", self.take_losses(attackers, al));
      }
      t = self.board.terrain(target);
      obj = self.board.objectives.get(target, $d([]));
      if (($T($get(res, "retreat")) && ($T(t.get("stand")) || $T(obj.get("stand"))))) {
        { const $216 = out, $217 = "dlost"; $set($216, $217, $iadd($get($216, $217), self.take_losses(defenders, 1))); }
        $set(out, "stood", true);
        $set(res, "retreat", 0);
      }
      if ($T($get(res, "retreat"))) {
        from_hexes = (($218) => {
          const $r = [];
          let u;
          for (const $219 of $218) {
            u = $219;
            if (!($T($attr(u, "alive")))) continue;
            $r.push(u.hex);
          }
          return $r;
        })($add(attackers, support));
        stuck = [];
        for (const $220 of (($221) => {
          const $r = [];
          let u;
          for (const $222 of $221) {
            u = $222;
            if (!($T($attr(u, "alive")))) continue;
            $r.push(u);
          }
          return $r;
        })(defenders)) {
          u = $220;
          path = self.retreat(u, $get(res, "retreat"), from_hexes);
          $n.append($get(out, "retreats"), [u.id, path]);
          if ((path == null)) {
            $n.append(stuck, u);
          }
        }
        if ($T(stuck)) {
          { const $223 = out, $224 = "dlost"; $set($223, $224, $iadd($get($223, $224), self.take_losses(stuck, 1))); }
          self.say("Cut off, they stand and fight.");
        }
      }
      self.changed();
      $set(out, "vacated", !($T(self.at(target))));
      $set(out, "advance", ($T($get(out, "vacated")) ? (($225) => {
        const $r = [];
        let u;
        for (const $226 of $225) {
          u = $226;
          if (!($T($attr(u, "alive")))) continue;
          $r.push(u);
        }
        return $r;
      })(attackers) : []));
      self.say($fmt("%s at %s: %s, rolled %d: %s.", [($T($get(o, "bombard")) ? "Barrage" : "Attack"), self.place(target), $get(o, "label"), roll, $get(res, "text")]));
      if (($T($get(out, "dlost")) || $T($get(out, "alost")))) {
        loser = $get(defenders, 0).side;
        self.say($fmt("%s %s %d step%s, %s %d.", [self.side_name(loser), self.verb(loser, "lose"), $get(out, "dlost"), (($get(out, "dlost") === 1) ? "" : "s"), self.side_name(self.side), $get(out, "alost")]));
      }
      $n.append(self.events, ["combat", target, out]);
      return out;
    },
    combat_sound: function (attackers, support) {
      const self = this;
      let u;
      for (const $227 of $add($b.list(attackers), $b.list(support))) {
        u = $227;
        if ($T($attr(u, "fight"))) {
          return $attr(u, "fight");
        }
      }
      if (!$T(attackers)) {
        return "boom";
      }
      return $getattr(self.d, "COMBAT_SOUND", "gun");
    },
    take_losses: function (units, n) {
      const self = this;
      let taken, _, live, u;
      taken = 0;
      for (let $228 = 0, $228e = n; $228 < $228e; $228 += 1) {
        _ = $228;
        live = (($229) => {
          const $r = [];
          let u;
          for (const $230 of $229) {
            u = $230;
            if (!($T($attr(u, "alive")))) continue;
            $r.push(u);
          }
          return $r;
        })(units);
        if (!$T(live)) {
          break;
        }
        u = $b.max(live, ((u) => [!($T(u.type.get("under"))), u.steps, $add($attr(u, "attack"), u.defense)]), null);
        u.steps = (u.steps - 1);
        taken = (taken + 1);
        { const $231 = self.lost, $232 = u.side; $set($231, $232, ($get($231, $232) + 1)); }
        if ((u.steps <= 0)) {
          self.eliminate(u);
        }
      }
      if (taken) {
        self.changed();
      }
      return taken;
    },
    eliminate: function (u) {
      const self = this;
      let where, hook, e;
      u.status = "dead";
      if ($T(u.spec.get("vp"))) {
        for (const $233 of self.enemies(u.side)) {
          e = $233;
          { const $234 = self.bonus, $235 = e; $set($234, $235, $iadd($get($234, $235), $get(u.spec, "vp"))); }
        }
      }
      $n.append(self.events, ["die", u.id, u.hex]);
      self.say($fmt("%s %s.", [u.long, u.spec.get("fate", u.type.get("fate", "is destroyed"))]));
      where = u.hex;
      u.hex = null;
      self.changed();
      hook = $getattr(self.d, "ON_ELIMINATE", null);
      if ($T(hook)) {
        hook(self, u, where);
      }
      return null;
    },
    retreat: function (u, n, from_hexes) {
      const self = this;
      let path, _, h;
      path = [u.hex];
      for (let $236 = 0, $236e = n; $236 < $236e; $236 += 1) {
        _ = $236;
        h = self.retreat_hex(u, $get(path, -1), from_hexes, path);
        if ((h == null)) {
          return null;
        }
        $n.append(path, h);
      }
      u.hex = $get(path, -1);
      self.changed();
      $n.append(self.events, ["retreat", u.id, path]);
      return path;
    },
    retreat_hex: function (u, frm, from_hexes, avoid = []) {
      const self = this;
      let ez, eh, best, n, friends, away, t, score;
      ez = self.enemy_zoc(u.side);
      eh = self.enemy_hexes(u.side);
      best = null;
      for (const $237 of neighbours(frm)) {
        n = $237;
        if (($in(n, avoid) || $in(n, eh) || (self.enter_cost(u, frm, n) == null))) {
          continue;
        }
        friends = self.at(n, u.side);
        if (($in(n, ez) && !$T(friends))) {
          continue;
        }
        if (!($T(self.room(n, u)))) {
          continue;
        }
        away = $b.min($or((($238) => {
          const $r = [];
          let f;
          for (const $239 of $238) {
            f = $239;
            $r.push(distance(n, f));
          }
          return $r;
        })(from_hexes), () => [3]));
        t = self.board.terrain(n);
        score = (($sub($mul(away, 10), $mul(t.get("shift", 0), 3)) + ($in(n, self.supplied(u.side)) ? 2 : 0)) + self.rng.random());
        if (((best == null) || (score > $get(best, 0)))) {
          best = [score, n];
        }
      }
      return ($T(best) ? $get(best, 1) : null);
    },
    advance: function (units, target) {
      const self = this;
      let moved, u, path;
      moved = [];
      for (const $240 of units) {
        u = $240;
        if (($T($attr(u, "alive")) && $T(self.room(target, u)) && (distance(u.hex, target) === 1) && !($T(self.at(target, self.enemy(u.side)))))) {
          path = [u.hex, target];
          u.hex = target;
          self.changed();
          $n.append(moved, u);
          $n.append(self.events, ["move", u.id, path]);
        }
      }
      if ($T(moved)) {
        self.take(target, $get(moved, 0).side);
      }
      return moved;
    },
    vp: function (side) {
      const self = this;
      let n, per, e;
      n = $b.sum((($241) => {
        const $r = [];
        let h, o;
        for (const $242 of $241) {
          const $243 = $u($242);
          h = $243[0];
          o = $243[1];
          if (!(($eq(self.control.get(h), side) && $eq(o.get("for", side), side)))) continue;
          $r.push($get(o, "vp"));
        }
        return $r;
      })(self.board.objectives.items()));
      per = $getattr(self.d, "STEP_VP", $d([]));
      per = ((per instanceof $D) ? per.get(side, 0) : per);
      for (const $244 of self.enemies(side)) {
        e = $244;
        n = $iadd(n, $mul($get(self.lost, e), per));
      }
      return $add(n, $get(self.bonus, side));
    },
    finish: function (winner = null, text = null) {
      const self = this;
      let fn, a, b, va, vb, margin, m;
      self.over = true;
      if ((text == null)) {
        fn = $getattr(self.d, "VICTORY", null);
        if ($T(fn)) {
          {
            const $245 = fn(self);
            const $246 = $u($245);
            winner = $246[0];
            text = $246[1];
          }
        } else {
          {
            const $247 = $slice(self.side_ids, null, 2);
            const $248 = $u($247);
            a = $248[0];
            b = $248[1];
          }
          { const $249 = self.vp(a), $250 = self.vp(b);
            va = $249;
            vb = $250;
          }
          margin = $getattr(self.d, "DECISIVE", 10);
          if ($eq(va, vb)) {
            { const $251 = null, $252 = $fmt("A draw, %d to %d.", [va, vb]);
              winner = $251;
              text = $252;
            }
          } else {
            winner = ($gt(va, vb) ? a : b);
            m = $b.abs($sub(va, vb));
            text = $fmt("%s %s victory, %d VP to %d.", [self.side_name(winner, "adj"), ((m >= margin) ? "decisive" : "marginal"), $max2(va, vb), $min2(va, vb)]);
          }
        }
      }
      { const $253 = winner, $254 = text;
        self.winner = $253;
        self.result = $254;
      }
      self.say(text);
      $n.append(self.events, ["over", winner]);
      return null;
    },
    visible: function (viewer) {
      const self = this;
      let build;
      build = () => {
        let mine, wspot, hook, out, u, t, v, d, spot;
        if ((!$T(self.fog) || (viewer == null))) {
          return (($255) => {
            const $r = new $S();
            let u;
            for (const $256 of $255) {
              u = $256;
              $r.add(u.id);
            }
            return $r;
          })(self.alive());
        }
        mine = self.alive(viewer);
        wspot = self.weather().get("spot");
        hook = $getattr(self.d, "SPOT", null);
        out = (($257) => {
          const $r = new $S();
          let u;
          for (const $258 of $257) {
            u = $258;
            $r.add(u.id);
          }
          return $r;
        })(mine);
        for (const $259 of self.alive()) {
          u = $259;
          if ($eq(u.side, viewer)) {
            continue;
          }
          if ($T(u.seen)) {
            out.add(u.id);
            continue;
          }
          t = self.board.terrain(u.hex);
          for (const $260 of mine) {
            v = $260;
            d = distance(u.hex, v.hex);
            spot = ((wspot == null) ? v.spot : $min2(v.spot, wspot));
            if ($T(hook)) {
              spot = hook(self, v, u, spot);
              if ((spot == null)) {
                continue;
              }
            }
            if (((d <= 1) || ($le(d, spot) && $T(t.get("los", true))))) {
              out.add(u.id);
              break;
            }
          }
        }
        return out;
      };
      return self.cached(["vis", viewer], build);
    },
    place: function (h) {
      const self = this;
      let o, lh, t;
      o = self.board.objectives.get(h);
      if ($T(o)) {
        return $get(o, "name");
      }
      for (const $261 of self.board.labels) {
        const $262 = $u($261);
        lh = $262[0];
        t = $262[1];
        if ($eq(lh, h)) {
          return t;
        }
      }
      return hid(h);
    },
    date: function (turn = null) {
      const self = this;
      let fn, start, parts, datetime, day;
      turn = ($T(turn) ? turn : self.turn);
      fn = $getattr(self.d, "TURN_NAME", null);
      if ($T(fn)) {
        return fn(turn);
      }
      start = $getattr(self.d, "START", null);
      parts = $getattr(self.d, "TURN_PARTS", [""]);
      if (!$T(start)) {
        return [$fmt1("Turn %d", turn), ""];
      }
      datetime = $req("datetime");
      day = $add(datetime.date(...start), $K(datetime.timedelta, datetime, [], {days: Math.floor((turn - 1) / $b.len(parts))}));
      return [$n.lstrip(day.strftime("%d %b %Y"), "0"), $get(parts, $modn((turn - 1), $b.len(parts)))];
    },
  });
  $M.Engine = Engine;
},
ai($req, $M) {
  let heapq, random, neighbours, distance, within, ai_class, AI;
  heapq = $req("heapq");
  $M.heapq = heapq;
  random = $req("random");
  $M.random = random;
  neighbours = $req("hexgrid").neighbours;
  distance = $req("hexgrid").distance;
  within = $req("hexgrid").within;
  $M.neighbours = neighbours;
  $M.distance = distance;
  $M.within = within;
  ai_class = (gdef) => {
    return $or($getattr(gdef, "AI_CLASS", null), () => AI);
  };
  $M.ai_class = ai_class;
  AI = $class("AI", null, {
    __init__: $f(function (engine, side, skill = 1.0, seed = null) {
      const self = this;
      let spec;
      self.e = engine;
      self.side = side;
      self.skill = skill;
      self.rng = random.Random(seed);
      spec = $dict($get($attr(engine, "sides"), side));
      spec.update($getattr(engine.d, "AI", $d([])).get(side, $d([])));
      self.posture = spec.get("posture", "attack");
      self.memory = ($T($getattr(engine.d, "BRIEFING", true)) ? (($1) => {
        const $r = new $D();
        let u;
        for (const $2 of $1) {
          u = $2;
          if (!(!$eq(u.side, side))) continue;
          $r.set(u.id, u.hex);
        }
        return $r;
      })(engine.alive()) : $d([]));
      self.key = null;
      self.done = new $S();
      self.fields = $d([]);
      return null;
    }, ["engine", "side", "skill", "seed"]),
    posture_of: function (u) {
      const self = this;
      let p;
      p = u.spec.get("posture");
      if ((Array.isArray(p))) {
        p = ($ge(self.e.turn, $get(p, 1)) ? $get(p, 0) : null);
      }
      return ($T(p) ? p : self.posture);
    },
    look: function () {
      const self = this;
      let e, vis, u, mine, uid, h;
      e = self.e;
      vis = ($T(e.fog) ? e.visible(self.side) : null);
      for (const $3 of e.units.values()) {
        u = $3;
        if ($eq(u.side, self.side)) {
          continue;
        }
        if (!($T($attr(u, "alive")))) {
          $n.pop(self.memory, u.id, null);
        } else if (((vis == null) || $in(u.id, vis))) {
          $set(self.memory, u.id, u.hex);
        }
      }
      mine = (($4) => {
        const $r = [];
        let u;
        for (const $5 of $4) {
          u = $5;
          $r.push(u.hex);
        }
        return $r;
      })(e.alive(self.side));
      for (const $6 of $b.list(self.memory.items())) {
        const $7 = $u($6);
        uid = $7[0];
        h = $7[1];
        u = $get(e.units, uid);
        if (((vis != null) && !$in(uid, vis) && (($8) => {
          let m;
          for (const $9 of $8) {
            m = $9;
            if ((distance(h, m) <= 1)) return true;
          }
          return false;
        })(mine))) {
          $del(self.memory, uid);
        }
      }
      return null;
    },
    enemies: function () {
      const self = this;
      return (($10) => {
        const $r = [];
        let uid, h;
        for (const $11 of $10) {
          const $12 = $u($11);
          uid = $12[0];
          h = $12[1];
          $r.push([$get(self.e.units, uid), h]);
        }
        return $r;
      })(self.memory.items());
    },
    begin: function () {
      const self = this;
      let e, u, h, enemy, sd, o, ex, reach, x, mine, for_me, for_them, v, hs;
      e = self.e;
      self.look();
      self.done = new $S();
      self.threat = $d([]);
      for (const $13 of self.enemies()) {
        const $14 = $u($13);
        u = $14[0];
        h = $14[1];
        if ($T(u.supports)) {
          for (const $15 of within(h, u.range)) {
            x = $15;
            $set(self.threat, x, $add(self.threat.get(x, 0), $mul($attr(u, "attack"), 0.7)));
          }
          continue;
        }
        reach = (Math.trunc((u.max_mp / 1.6)) + 1);
        if ($T(e.ranged)) {
          reach = (reach + ($max2(1, u.range) - 1));
        }
        for (const $16 of within(h, reach)) {
          x = $16;
          $set(self.threat, x, $add(self.threat.get(x, 0), $attr(u, "attack")));
        }
      }
      self.enemy_at = $d([]);
      for (const $17 of self.enemies()) {
        const $18 = $u($17);
        u = $18[0];
        h = $18[1];
        $n.append(self.enemy_at.setdefault(h, []), u);
      }
      enemy = e.enemy(self.side);
      sd = $getattr(e.d, "SUDDEN_DEATH", $d([]));
      self.must_hold = new $S(e.board.hex_list(sd.get(enemy)));
      self.must_take = new $S(e.board.hex_list(sd.get(self.side)));
      self.goals = [];
      for (const $19 of e.board.objectives.items()) {
        const $20 = $u($19);
        h = $20[0];
        o = $20[1];
        mine = $eq(e.control.get(h), self.side);
        for_me = $eq(o.get("for", self.side), self.side);
        for_them = $eq(o.get("for", enemy), enemy);
        v = $mul($get(o, "vp"), (($in(h, self.must_hold) || $in(h, self.must_take)) ? 3 : 1));
        if (($T(mine) && $T(for_them))) {
          $n.append(self.goals, [[h], v, "hold"]);
        } else if ((!$T(mine) && $T(for_them) && $T(e.control.get(h)))) {
          $n.append(self.goals, [[h], v, "retake"]);
        } else if ((!$T(mine) && ($T(for_me) || $T(for_them)))) {
          $n.append(self.goals, [[h], v, "take"]);
        } else if (!$T(mine)) {
          $n.append(self.goals, [[h], $mul(v, 0.5), "take"]);
        }
      }
      for (const $21 of self.enemies()) {
        const $22 = $u($21);
        u = $22[0];
        h = $22[1];
        if (((u.spec.get("vp", 0) >= 4) && (u.max_mp > 0))) {
          $n.append(self.goals, [[h], $get(u.spec, "vp"), "hunt"]);
        }
      }
      self.assign = $d([]);
      if ((e.phase === "move")) {
        self.garrisons();
      }
      self.reserved = (($23) => {
        const $r = new $S();
        let uid, h;
        for (const $24 of $23) {
          const $25 = $u($24);
          uid = $25[0];
          h = $25[1];
          if (!(!$eq($get(e.units, uid).hex, h))) continue;
          $r.add(h);
        }
        return $r;
      })(self.assign.items());
      ex = $getattr(e.d, "EXITS", $d([])).get(self.side);
      self.exit_types = null;
      if ($T(ex)) {
        hs = (($26) => {
          const $r = [];
          let h;
          for (const $27 of $26) {
            h = $27;
            $r.push(h);
          }
          return $r;
        })(e.board.hex_list(ex.get("hexes")));
        $n.append(self.goals, [hs, $mul(ex.get("vp", 1), 2), "exit"]);
        self.exit_types = ex.get("types");
      }
      self.fields = $d([]);
      self.supplied = e.supplied(self.side);
      self.turns_left = $sub(e.turns, e.turn);
      return null;
    },
    garrisons: function () {
      const self = this;
      let e, holds, line, reach, value, h, need, have, room, cands, u;
      e = self.e;
      holds = $b.sorted((($28) => {
        const $r = [];
        let hs, v, k;
        for (const $29 of $28) {
          const $30 = $u($29);
          hs = $30[0];
          v = $30[1];
          k = $30[2];
          if (!((k === "hold"))) continue;
          $r.push([v, $get(hs, 0)]);
        }
        return $r;
      })(self.goals), ((x) => [-$get(x, 0), $get(x, 1)]), null);
      line = (($31) => {
        const $r = [];
        let u;
        for (const $32 of $31) {
          u = $32;
          if (!((!$T(u.supports) && (u.attack_full > 0)))) continue;
          $r.push(u);
        }
        return $r;
      })(e.alive(self.side));
      reach = (($33) => {
        const $r = new $D();
        let u;
        for (const $34 of $33) {
          u = $34;
          $r.set(u.id, e.reachable(u));
        }
        return $r;
      })(line);
      for (const $35 of holds) {
        const $36 = $u($35);
        value = $36[0];
        h = $36[1];
        need = $max2((3 + $mul(value, 1.2)), $mul(self.threat.get(h, 0), 0.45));
        if (((value < 3) && (self.threat.get(h, 0) === 0))) {
          continue;
        }
        { const $37 = 0, $38 = e.stack_at(h);
          have = $37;
          room = $38;
        }
        cands = (($39) => {
          const $r = [];
          let u;
          for (const $40 of $39) {
            u = $40;
            if (!((!$in(u.id, self.assign) && ($eq(u.hex, h) || $in(h, $get(reach, u.id).parent))))) continue;
            $r.push(u);
          }
          return $r;
        })(line);
        $n.sort(cands, ((u) => [-u.defense, !$eq(u.hex, h), distance(u.hex, h)]), null);
        for (const $41 of cands) {
          u = $41;
          if (((have >= need) || $lt(room, u.stack))) {
            break;
          }
          $set(self.assign, u.id, h);
          have = (have + u.defense);
          room = $sub(room, u.stack);
        }
      }
      return null;
    },
    field: function (hexes, mclass) {
      const self = this;
      let key, f, e, Probe, dist, heap, c, h, n, k;
      key = [$b.tuple(hexes), mclass];
      f = self.fields.get(key);
      if ((f != null)) {
        return f;
      }
      e = self.e;
      Probe = $class("Probe", null, {
        move_class: mclass,
      });
      dist = (($42) => {
        const $r = new $D();
        let h;
        for (const $43 of $42) {
          h = $43;
          if (!($T(e.board.on_map(h)))) continue;
          $r.set(h, 0);
        }
        return $r;
      })(hexes);
      heap = (($44) => {
        const $r = [];
        let h;
        for (const $45 of $44) {
          h = $45;
          $r.push([0, h]);
        }
        return $r;
      })(dist);
      heapq.heapify(heap);
      while ($T(heap)) {
        {
          const $46 = heapq.heappop(heap);
          const $47 = $u($46);
          c = $47[0];
          h = $47[1];
        }
        if ($gt(c, $get(dist, h))) {
          continue;
        }
        for (const $48 of neighbours(h)) {
          n = $48;
          if (!($T(e.board.on_map(n)))) {
            continue;
          }
          k = e.enter_cost(Probe, n, h);
          if ((k == null)) {
            continue;
          }
          if ($lt($add(c, k), dist.get(n, 1000000000.0))) {
            $set(dist, n, $add(c, k));
            heapq.heappush(heap, [$add(c, k), n]);
          }
        }
      }
      $set(self.fields, key, dist);
      return dist;
    },
    next_action: function () {
      const self = this;
      let e, key;
      e = self.e;
      if (($T(e.over) || !$eq(e.side, self.side))) {
        return ["end"];
      }
      key = [e.turn, e.side, e.phase];
      if (!$eq(key, $attr(self, "key"))) {
        self.key = key;
        self.begin();
      }
      if ($T(e.moving)) {
        return self.next_move();
      }
      return self.next_attack();
    },
    order: function () {
      const self = this;
      let e, units, known, near, holds, rank;
      e = self.e;
      units = (($49) => {
        const $r = [];
        let u;
        for (const $50 of $49) {
          u = $50;
          if (!((!$in(u.id, self.done) && (u.mp > 0)))) continue;
          $r.push(u);
        }
        return $r;
      })(e.alive(self.side));
      known = (($51) => {
        const $r = [];
        let _, h;
        for (const $52 of $51) {
          const $53 = $u($52);
          _ = $53[0];
          h = $53[1];
          $r.push(h);
        }
        return $r;
      })(self.enemies());
      near = (u) => {
        return $b.min($or((($54) => {
          const $r = [];
          let h;
          for (const $55 of $54) {
            h = $55;
            $r.push(distance(u.hex, h));
          }
          return $r;
        })(known), () => [99]));
      };
      holds = (($56) => {
        const $r = new $S();
        let hs, v, k;
        for (const $57 of $56) {
          const $58 = $u($57);
          hs = $58[0];
          v = $58[1];
          k = $58[2];
          if (!((k === "hold"))) continue;
          $r.add($get(hs, 0));
        }
        return $r;
      })(self.goals);
      rank = (u) => {
        let rear;
        rear = $or(u.supports, () => (u.attack_full === 0));
        if (($in(u.hex, holds) && $T(u.stack) && !$eq(self.assign.get(u.id), u.hex))) {
          return 0;
        }
        return ($T(rear) ? 2 : 1);
      };
      return $b.sorted(units, ((u) => [rank(u), near(u), u.id]), null);
    },
    next_move: function () {
      const self = this;
      let u, dest;
      for (const $59 of self.order()) {
        u = $59;
        self.done.add(u.id);
        dest = self.best_hex(u);
        if (((dest != null) && !$eq(dest, u.hex))) {
          return ["move", u.id, dest];
        }
      }
      return ["end"];
    },
    best_hex: function (u) {
      const self = this;
      let e, reach, cands, best, best_score, noise, h, s, v, o;
      e = self.e;
      reach = e.reachable(u);
      cands = $add($b.list(reach), [u.hex]);
      { const $60 = null, $61 = null;
        best = $60;
        best_score = $61;
      }
      noise = ((2.0 - self.skill) * 1.5);
      for (const $62 of cands) {
        h = $62;
        if ($in(h, reach.overruns)) {
          {
            const $63 = self.expected(h, [u], []);
            const $64 = $u($63);
            v = $64[0];
            o = $64[1];
          }
          if (($get(o, "final") < 0)) {
            continue;
          }
          s = (($mul(v, 5) - 2) + $mul(self.score(u, $get($get(reach, h), 1)), 0.5));
        } else {
          s = self.score(u, h);
        }
        s = $iadd(s, self.rng.uniform(0, noise));
        if (((best_score == null) || $gt(s, best_score))) {
          { const $65 = h, $66 = s;
            best = $65;
            best_score = $66;
          }
        }
      }
      return best;
    },
    stack_defense: function (u, h) {
      const self = this;
      let d;
      d = $b.sum((($67) => {
        const $r = [];
        let x;
        for (const $68 of $67) {
          x = $68;
          if (!((x !== u))) continue;
          $r.push(x.defense);
        }
        return $r;
      })(self.e.at(h, self.side)));
      return $add(d, u.defense);
    },
    score: function (u, h) {
      const self = this;
      let e, attack, t, s, hexes, value, kind, threat, adj_enemy, f, d, dfn, ratio, in_range, w, r, near, weak, h0, danger, need, have, short;
      e = self.e;
      attack = (self.posture_of(u) === "attack");
      t = e.board.terrain(h);
      s = 0.0;
      for (const $69 of self.goals) {
        const $70 = $u($69);
        hexes = $70[0];
        value = $70[1];
        kind = $70[2];
        f = self.field(hexes, u.move_class);
        d = f.get(h);
        if ((d == null)) {
          continue;
        }
        if ((kind === "exit")) {
          if ($T(self.exit_types)) {
            if (!$in(u.kind, self.exit_types)) {
              continue;
            }
          } else if (($T(u.supports) || (u.kind === "hq") || !$T(attack))) {
            continue;
          }
          w = $mul($mul(value, u.steps), ((self.turns_left < 6) ? 1.5 : 1));
          if ($T(self.exit_types)) {
            s = (s + $mul(w, (3 - $mul(d, 0.25))));
          } else {
            s = (s + ($mul(w, 2.0) / (1 + (d / 2))));
          }
          if ((d === 0)) {
            s = (s + $mul(w, 3));
          }
        } else if ((kind === "take")) {
          if (((e.phase === "move2") && $T(attack))) {
            continue;
          }
          s = (s + ($mul(value, ($T(attack) ? 3.0 : 1.2)) / (1 + (d / 2))));
        } else if ((kind === "retake")) {
          if ((e.phase === "move2")) {
            continue;
          }
          s = (s + ($mul(value, 3.0) / (1 + (d / 2))));
          if (((d <= 1) && ($attr(u, "attack") > 0))) {
            s = (s + $mul(value, 0.8));
          }
        } else if ((kind === "hunt")) {
          if (($T(attack) && ($attr(u, "attack") > 0) && (e.phase !== "move2"))) {
            s = (s + ($mul(value, 1.5) / (1 + ($max2(0, $sub(d, u.range)) / 2))));
          }
        } else {
          h0 = $get(hexes, 0);
          if ($eq(self.assign.get(u.id), h0)) {
            s = (s + ((d === 0) ? 60 : (30.0 / (1 + d))));
            continue;
          }
          if ($in(u.id, self.assign)) {
            continue;
          }
          danger = self.threat.get(h0, 0);
          need = $max2((3 + $mul(value, 1.2)), $mul(danger, 0.45));
          have = $b.sum((($71) => {
            const $r = [];
            let x;
            for (const $72 of $71) {
              x = $72;
              if (!(((x !== u) && !$T(x.supports)))) continue;
              $r.push(x.defense);
            }
            return $r;
          })(e.at(h0, self.side)));
          if (($T(u.supports) || (u.attack_full === 0))) {
            short = 0;
            if ((d === 0)) {
              continue;
            }
          } else {
            short = ($max2(0.0, $sub(need, have)) / need);
          }
          if ((d === 0)) {
            s = (s + $mul($mul(value, (!$T(attack) ? 3 : 1.5)), Math.min(1.0, (short + 0.2))));
          } else {
            s = (s + ($mul($mul(value, (!$T(attack) ? 1.0 : 0.3)), (0.3 + short)) / (1 + d)));
          }
        }
      }
      if (($in(h, self.reserved) && !$eq(self.assign.get(u.id), h))) {
        s = (s - 30);
      }
      s = (s - $mul(t.get("shift", 0), (!$T(attack) ? 2.5 : 1.2)));
      if (!$in(h, $attr(self, "supplied"))) {
        s = (s - 6);
      }
      threat = self.threat.get(h, 0);
      if ($T(threat)) {
        dfn = $mul(self.stack_defense(u, h), (1 + (0.5 * -(t.get("shift", 0)))));
        ratio = ($mul(threat, 0.5) / $max2(1, dfn));
        if ((ratio > 1.5)) {
          s = (s - $mul($mul($mul(((ratio - 1.5) * (!$T(attack) ? 4 : 2)), u.steps), ((e.phase === "move2") ? 3 : 1)), (u.spec.get("vp", u.steps) / u.steps)));
        }
      }
      adj_enemy = (($73) => {
        const $r = [];
        let n, x;
        for (const $74 of $73) {
          n = $74;
          for (const $75 of self.enemy_at.get(n, [])) {
            x = $75;
            $r.push(x);
          }
        }
        return $r;
      })(neighbours(h));
      if ($T(u.supports)) {
        in_range = $b.sum((($76) => {
          const $r = [];
          let _, eh;
          for (const $77 of $76) {
            const $78 = $u($77);
            _ = $78[0];
            eh = $78[1];
            if (!($le(distance(h, eh), u.range))) continue;
            $r.push(1);
          }
          return $r;
        })(self.enemies()));
        s = (s + $mul($min2(in_range, 4), 1.5));
        for (const $79 of self.goals) {
          const $80 = $u($79);
          hexes = $80[0];
          value = $80[1];
          kind = $80[2];
          if (((kind === "hold") && $le(distance(h, $get(hexes, 0)), u.range))) {
            s = (s + $mul($min2(value, 12), (!$T(attack) ? 0.6 : 0.2)));
          }
        }
        if ($T(adj_enemy)) {
          s = (s - 12);
        }
        if ((threat > 0)) {
          s = (s - $mul(threat, 0.05));
        }
      } else if ((u.kind === "hq")) {
        s = (s - $mul(threat, 0.3));
        if ($T(adj_enemy)) {
          s = (s - 15);
        }
      } else if ($T(e.ranged)) {
        r = $max2(1, u.range);
        near = (($81) => {
          const $r = [];
          let n;
          for (const $82 of $81) {
            n = $82;
            if (!($le(distance(h, n), r))) continue;
            $r.push(n);
          }
          return $r;
        })(self.enemy_at);
        if (($T(near) && ($attr(u, "attack") > 0) && (e.phase !== "move2"))) {
          weak = $b.min((($83) => {
            const $r = [];
            let n;
            for (const $84 of $83) {
              n = $84;
              $r.push($b.sum((($85) => {
                const $r = [];
                let x;
                for (const $86 of $85) {
                  x = $86;
                  $r.push(x.defense);
                }
                return $r;
              })($get(self.enemy_at, n))));
            }
            return $r;
          })(near));
          if ($T(attack)) {
            s = (s + (3 + $mul($max2(0, $sub($attr(u, "attack"), weak)), 0.6)));
          } else {
            s = (s + 1);
          }
        }
      } else if ($T(adj_enemy)) {
        weak = $b.min((($87) => {
          const $r = [];
          let n;
          for (const $88 of $87) {
            n = $88;
            if (!$in(n, self.enemy_at)) continue;
            $r.push($b.sum((($89) => {
              const $r = [];
              let x;
              for (const $90 of $89) {
                x = $90;
                $r.push(x.defense);
              }
              return $r;
            })($get(self.enemy_at, n))));
          }
          return $r;
        })(neighbours(h)));
        if ($T(attack)) {
          s = (s + (3 + $mul($max2(0, $sub($attr(u, "attack"), weak)), 0.6)));
        } else {
          s = (s + 0.5);
        }
      }
      if ($eq(h, u.hex)) {
        s = (s + 0.3);
      }
      return s;
    },
    expected: function (target, attackers, support) {
      const self = this;
      let e, o, defenders, dsteps, asteps, obj, objv, worth, dval, bold, aval, total, res, enemy_scores, dl, al, v;
      e = self.e;
      o = e.odds(target, attackers, support);
      if (($get(o, "final") < 0)) {
        return [-99, o];
      }
      defenders = (($91) => {
        const $r = [];
        let x;
        for (const $92 of $91) {
          x = $92;
          if (!(!$eq(x.side, self.side))) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(target));
      dsteps = $b.sum((($93) => {
        const $r = [];
        let x;
        for (const $94 of $93) {
          x = $94;
          $r.push(x.steps);
        }
        return $r;
      })(defenders));
      asteps = $b.sum((($95) => {
        const $r = [];
        let x;
        for (const $96 of $95) {
          x = $96;
          $r.push(x.steps);
        }
        return $r;
      })(attackers));
      obj = e.board.objectives.get(target);
      objv = 0;
      if ($T(obj)) {
        objv = $get(obj, "vp");
        if (($in(target, self.must_hold) || $in(target, self.must_take))) {
          objv = $mul(objv, 4);
        }
        enemy_scores = !$eq(obj.get("for", e.enemy(self.side)), self.side);
        if (($T(enemy_scores) && $eq(e.control.get(target), self.side))) {
          objv = $mul(objv, 0.4);
        } else if (($T(enemy_scores) && !$in(e.control.get(target), [null, self.side]))) {
          objv = $mul(objv, (2 * (($sub(e.turns, e.turn) < 3) ? 1.5 : 1)));
        }
      }
      worth = $b.sum((($97) => {
        const $r = [];
        let x;
        for (const $98 of $97) {
          x = $98;
          $r.push(x.spec.get("vp", x.steps));
        }
        return $r;
      })(defenders));
      dval = ((worth / $max2(1, dsteps)) + ($mul(0.1, $b.sum((($99) => {
        const $r = [];
        let x;
        for (const $100 of $99) {
          x = $100;
          $r.push($attr(x, "attack"));
        }
        return $r;
      })(defenders))) / $max2(1, dsteps)));
      bold = ($mul($b.sum((($101) => {
        const $r = [];
        let x;
        for (const $102 of $101) {
          x = $102;
          if (!((self.posture_of(x) === "attack"))) continue;
          $r.push(1);
        }
        return $r;
      })($add(attackers, $b.list(support)))), 2) >= ($b.len(attackers) + $b.len(support)));
      aval = ($T(bold) ? 1.0 : 1.4);
      total = 0.0;
      for (const $103 of e.outcomes($get(o, "final"))) {
        res = $103;
        dl = ($T($get(res, "de")) ? dsteps : $min2($get(res, "d"), dsteps));
        al = ($T($get(o, "bombard")) ? 0 : ($T($get(res, "ae")) ? asteps : $min2($get(res, "a"), asteps)));
        v = $sub($mul(dl, dval), $mul(al, aval));
        if ($T(res.get("disable"))) {
          v = $iadd(v, $mul($b.sum((($104) => {
            const $r = [];
            let x;
            for (const $105 of $104) {
              x = $105;
              $r.push(($T(x.disabled) ? x.steps : $mul(0.45, x.steps)));
            }
            return $r;
          })(defenders)), dval));
        }
        if (($T($get(res, "retreat")) && $lt(dl, dsteps))) {
          v = (v + (0.6 + ($T(attackers) ? $mul(objv, 0.8) : 0)));
        } else if (($ge(dl, dsteps) && $T(attackers))) {
          v = $iadd(v, objv);
        }
        total = (total + v);
      }
      return [(total / $b.len(e.outcomes($get(o, "final")))), o];
    },
    next_attack: function () {
      const self = this;
      let e, caution, best, target, att, sup, options, k, a, s, _, j, v, o, cost, bold, score;
      e = self.e;
      caution = ((1.0 - self.skill) * 0.3);
      best = null;
      for (const $106 of e.targets()) {
        target = $106;
        att = $b.sorted(e.attackers_for(target), ((x) => -$attr(x, "attack")), null);
        sup = $b.sorted(e.supporters_for(target), ((x) => -$attr(x, "attack")), null);
        options = [];
        for (let $107 = 0, $107e = ($b.len(att) + 1); $107 < $107e; $107 += 1) {
          k = $107;
          for (let $108 = 0, $108e = ($b.len(sup) + 1); $108 < $108e; $108 += 1) {
            j = $108;
            if (((k === 0) && (j === 0))) {
              continue;
            }
            $n.append(options, [$slice(att, null, k), $slice(sup, null, j)]);
          }
        }
        for (const $109 of options) {
          const $110 = $u($109);
          a = $110[0];
          s = $110[1];
          {
            const $111 = self.expected(target, a, s);
            const $112 = $u($111);
            v = $112[0];
            o = $112[1];
          }
          if (($get(o, "final") < 0)) {
            continue;
          }
          cost = ((0.12 * $b.len(a)) + (0.08 * $b.len(s)));
          if (!$T(a)) {
            cost = (cost + 0.1);
          }
          bold = ($mul($b.sum((($113) => {
            const $r = [];
            let x;
            for (const $114 of $113) {
              x = $114;
              if (!((self.posture_of(x) === "attack"))) continue;
              $r.push(1);
            }
            return $r;
          })($add(a, s))), 2) >= ($b.len(a) + $b.len(s)));
          score = ((((v - cost) + self.rng.uniform(0, ((2 - self.skill) * 0.15))) - ($T(bold) ? 0.15 : 0.35)) - caution);
          if (((best == null) || (score > $get(best, 0)))) {
            best = [score, target, a, s];
          }
        }
      }
      if (($T(best) && ($get(best, 0) > 0))) {
        {
          const $115 = best;
          const $116 = $u($115);
          _ = $116[0];
          target = $116[1];
          a = $116[2];
          s = $116[3];
        }
        return ["attack", target, (($117) => {
          const $r = [];
          let x;
          for (const $118 of $117) {
            x = $118;
            $r.push(x.id);
          }
          return $r;
        })(a), (($119) => {
          const $r = [];
          let x;
          for (const $120 of $119) {
            x = $120;
            $r.push(x.id);
          }
          return $r;
        })(s)];
      }
      return ["end"];
    },
    choose_advance: function (result) {
      const self = this;
      let e, holds, cands, target, obj, t, want;
      e = self.e;
      holds = (($121) => {
        const $r = new $S();
        let h, o;
        for (const $122 of $121) {
          const $123 = $u($122);
          h = $123[0];
          o = $123[1];
          if (!(($eq(e.control.get(h), self.side) && !$eq(o.get("for", e.enemy(self.side)), self.side)))) continue;
          $r.add(h);
        }
        return $r;
      })(e.board.objectives.items());
      cands = (($124) => {
        const $r = [];
        let u;
        for (const $125 of $124) {
          u = $125;
          if (!(($T($attr(u, "alive")) && !$in(u.hex, holds)))) continue;
          $r.push(u);
        }
        return $r;
      })(result.get("advance", []));
      if (!$T(cands)) {
        return [];
      }
      target = $get(result, "target");
      obj = e.board.objectives.get(target);
      t = e.board.terrain(target);
      want = 1;
      if (($T(obj) || (t.get("shift", 0) < 0))) {
        want = e.stack_at(target);
      } else if ((($126) => {
        let u;
        for (const $127 of $126) {
          u = $127;
          if (!((self.posture_of(u) !== "attack"))) return false;
        }
        return true;
      })(cands)) {
        want = 0;
      }
      $n.sort(cands, ((u) => [-u.defense, u.id]), null);
      return (($128) => {
        const $r = [];
        let u;
        for (const $129 of $128) {
          u = $129;
          $r.push(u.id);
        }
        return $r;
      })($slice(cands, null, want));
    },
  });
  $M.AI = AI;
},
render($req, $M) {
  let Surface, rgb, mix, hexgrid, neighbours, neighbour, _terrain, tiny_text, ZOOMS, OFFMAP, thick_line, MapArt, hex_overlay, tint_table, channel_tables, hex_tint, hex_outline;
  Surface = $req("gfx").Surface;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  $M.Surface = Surface;
  $M.rgb = rgb;
  $M.mix = mix;
  hexgrid = $req("hexgrid");
  $M.hexgrid = hexgrid;
  neighbours = $req("hexgrid").neighbours;
  neighbour = $req("hexgrid").neighbour;
  $M.neighbours = neighbours;
  $M.neighbour = neighbour;
  _terrain = $req("terrain");
  $M._terrain = _terrain;
  tiny_text = $req("counters").tiny_text;
  $M.tiny_text = tiny_text;
  ZOOMS = [[16, 18, 14], [24, 28, 22], [36, 42, 32]];
  $M.ZOOMS = ZOOMS;
  OFFMAP = rgb("#1c2430");
  $M.OFFMAP = OFFMAP;
  thick_line = (s, x0, y0, x1, y1, width, colour) => {
    let n, h, c, i, x, y;
    { const $1 = Math.trunc($b.round(x0)), $2 = Math.trunc($b.round(y0)), $3 = Math.trunc($b.round(x1)), $4 = Math.trunc($b.round(y1));
      x0 = $1;
      y0 = $2;
      x1 = $3;
      y1 = $4;
    }
    n = Math.max($b.abs($sub(x1, x0)), $b.abs($sub(y1, y0)), 1);
    h = Math.floor(width / 2);
    c = rgb(colour);
    for (let $5 = 0, $5e = (n + 1); $5 < $5e; $5 += 1) {
      i = $5;
      x = (x0 + Math.floor($mul($sub(x1, x0), i) / n));
      y = (y0 + Math.floor($mul($sub(y1, y0), i) / n));
      s.rect((x - h), (y - h), width, width, c);
    }
    return null;
  };
  $M.thick_line = thick_line;
  MapArt = $class("MapArt", null, {
    __init__: $f(function (board, zoom, grid = true, numbers = true) {
      const self = this;
      let dx, dy;
      self.board = board;
      self.version = board.version;
      {
        const $6 = $get(ZOOMS, zoom);
        const $7 = $u($6);
        dx = $7[0];
        dy = $7[1];
        self.csize = $7[2];
      }
      self.zoom = zoom;
      self.geo = hexgrid.Geometry(dx, dy);
      {
        const $8 = self.geo.size(board.cols, $attr(board, "rows"));
        const $9 = $u($8);
        self.w = $9[0];
        self.h = $9[1];
      }
      self.grid = grid;
      self.numbers = numbers;
      self.surface = null;
      return null;
    }, ["board", "zoom", "grid", "numbers"]),
    scale: function () {
      const self = this;
      return (self.geo.dx / 24);
    },
    paint: function () {
      const self = this;
      let b, g, s, sc, buf, W3, h, tname, wd, a, bb, kind, order, edge_pass, spec, tile, cx, cy, T, yy, x0, n, fn, dark, d, y0, x1, y1, wdt, t, y, x, row, o, ex, ey, other, t1, t2, top, i, r, base, ink, px, py, pw, ddx, ddy, ln, mx, my;
      { const $10 = self.board, $11 = self.geo;
        b = $10;
        g = $11;
      }
      s = Surface(self.w, self.h, OFFMAP);
      sc = self.scale();
      buf = s.buf;
      W3 = $mul(self.w, 3);
      for (const $12 of b.hexes.items()) {
        const $13 = $u($12);
        h = $13[0];
        tname = $13[1];
        spec = $get(b.T, tname);
        tile = _terrain.tile(tname, spec, $b.round(sc, 2));
        {
          const $14 = $n.center(g, h);
          const $15 = $u($14);
          cx = $15[0];
          cy = $15[1];
        }
        T = _terrain.TILE;
        for (const $16 of g.runs) {
          const $17 = $u($16);
          yy = $17[0];
          x0 = $17[1];
          n = $17[2];
          y = $add(cy, yy);
          x = $add(cx, x0);
          if (((y < 0) || $ge(y, self.h) || (x < 0) || $gt($add(x, n), self.w))) {
            continue;
          }
          row = $get(tile, $mod(y, T));
          o = $mul($mod(x, T), 3);
          $put(buf, $add($mul(y, W3), $mul(x, 3)), $add($mul(y, W3), $mul($add(x, n), 3)), null, $view(row, o, $add(o, $mul(n, 3))));
        }
      }
      for (const $18 of b.hexes.items()) {
        const $19 = $u($18);
        h = $19[0];
        tname = $19[1];
        fn = $get(b.T, tname).get("glyph");
        if ($T(fn)) {
          {
            const $20 = $n.center(g, h);
            const $21 = $u($20);
            cx = $21[0];
            cy = $21[1];
          }
          fn(s, cx, cy, sc, h);
        }
      }
      if ($T(self.grid)) {
        dark = $b.bytes((() => {
          const $r = [];
          let i;
          for (let $23 = 0, $23e = 256; $23 < $23e; $23 += 1) {
            i = $23;
            $r.push(Math.trunc((i * 0.72)));
          }
          return $r;
        })());
        for (const $24 of b.hexes) {
          h = $24;
          {
            const $25 = $n.center(g, h);
            const $26 = $u($25);
            cx = $26[0];
            cy = $26[1];
          }
          for (const $27 of $attr(g, "edge")) {
            const $28 = $u($27);
            ex = $28[0];
            ey = $28[1];
            { const $29 = $add(cx, ex), $30 = $add(cy, ey);
              x = $29;
              y = $30;
            }
            if ((((0 <= x) && $lt(x, self.w)) && ((0 <= y) && $lt(y, self.h)))) {
              o = $add($mul(y, W3), $mul(x, 3));
              $put(buf, o, (o + 3), null, $n.translate($b.bytes($slice(buf, o, (o + 3))), dark));
            }
          }
        }
      }
      wd = ((sc < 1.2) ? 1 : 2);
      for (const $31 of b.hexes.items()) {
        const $32 = $u($31);
        h = $32[0];
        tname = $32[1];
        for (const $33 of [0, 1, 2]) {
          d = $33;
          n = neighbour(h, d);
          other = b.hexes.get(n);
          if (((other == null) || $eq(other, tname))) {
            continue;
          }
          { const $34 = $get(b.T, tname), $35 = $get(b.T, other);
            t1 = $34;
            t2 = $35;
          }
          top = ($ge(t1.get("z", 0), t2.get("z", 0)) ? t1 : t2);
          {
            const $36 = g.side_line(h, d);
            const $37 = $u($36);
            const $38 = $u($37[0]);
            x0 = $38[0];
            y0 = $38[1];
            const $39 = $u($37[1]);
            x1 = $39[0];
            y1 = $39[1];
          }
          thick_line(s, x0, y0, x1, y1, wd, top.get("edge", "#000"));
        }
      }
      for (const $40 of b.rivers.items()) {
        const $41 = $u($40);
        const $42 = $u($41[0]);
        a = $42[0];
        bb = $42[1];
        kind = $41[1];
        spec = $get(b.S, kind);
        d = hexgrid.direction(a, bb);
        {
          const $43 = g.side_line(a, d);
          const $44 = $u($43);
          const $45 = $u($44[0]);
          x0 = $45[0];
          y0 = $45[1];
          const $46 = $u($44[1]);
          x1 = $46[0];
          y1 = $46[1];
        }
        wdt = Math.max(1, Math.trunc($b.round($mul(spec.get("width", 2), sc))));
        if ($T(spec.get("posts"))) {
          thick_line(s, x0, y0, x1, y1, 1, $get(spec, "colour"));
          n = Math.max(2, Math.trunc($b.round((g.R / 4))));
          for (let $47 = 0, $47e = (n + 1); $47 < $47e; $47 += 1) {
            i = $47;
            t = (i / n);
            { const $48 = $add(x0, $mul($sub(x1, x0), t)), $49 = $add(y0, $mul($sub(y1, y0), t));
              px = $48;
              py = $49;
            }
            pw = Math.max(2, (wdt + 1));
            s.rect(($b.int(px) - Math.floor(pw / 2)), ($b.int(py) - Math.floor(pw / 2)), pw, pw, mix($get(spec, "colour"), "#000000", 0.3));
          }
          continue;
        }
        thick_line(s, x0, y0, x1, y1, (wdt + 2), mix($get(spec, "colour"), "#000000", 0.45));
        thick_line(s, x0, y0, x1, y1, wdt, $get(spec, "colour"));
      }
      for (const $50 of b.rivers.items()) {
        const $51 = $u($50);
        const $52 = $u($51[0]);
        a = $52[0];
        bb = $52[1];
        kind = $51[1];
        spec = $get(b.S, kind);
        if ((($mul(spec.get("width", 2), sc) >= 2) && !($T(spec.get("posts"))))) {
          d = hexgrid.direction(a, bb);
          {
            const $53 = g.side_line(a, d);
            const $54 = $u($53);
            const $55 = $u($54[0]);
            x0 = $55[0];
            y0 = $55[1];
            const $56 = $u($54[1]);
            x1 = $56[0];
            y1 = $56[1];
          }
          thick_line(s, x0, y0, x1, y1, 1, mix($get(spec, "colour"), "#ffffff", 0.35));
        }
      }
      order = $b.sorted(b.roads.items(), ((kv) => ($get(kv, 1) !== "rail")), null);
      for (const $57 of [true, false]) {
        edge_pass = $57;
        for (const $58 of order) {
          const $59 = $u($58);
          const $60 = $u($59[0]);
          a = $60[0];
          bb = $60[1];
          kind = $59[1];
          spec = $get(b.Rd, kind);
          { const $61 = $n.center(g, a), $62 = $n.center(g, bb);
            const $63 = $u($61);
            x0 = $63[0];
            y0 = $63[1];
            const $64 = $u($62);
            x1 = $64[0];
            y1 = $64[1];
          }
          wdt = Math.max(1, Math.trunc($b.round($mul(spec.get("width", 2), sc))));
          if ($T(edge_pass)) {
            if (!($T(spec.get("ties")))) {
              thick_line(s, x0, y0, x1, y1, (wdt + 2), $get(spec, "edge"));
            }
            continue;
          }
          if ($T(spec.get("ties"))) {
            thick_line(s, x0, y0, x1, y1, wdt, $get(spec, "colour"));
            n = Math.max(1, Math.trunc((g.dy / 5)));
            { const $65 = $sub(x1, x0), $66 = $sub(y1, y0);
              ddx = $65;
              ddy = $66;
            }
            ln = Math.max(1, Math.pow($add($mul(ddx, ddx), $mul(ddy, ddy)), 0.5));
            { const $67 = ((-ddy / ln) * 2), $68 = ((ddx / ln) * 2);
              px = $67;
              py = $68;
            }
            for (let $69 = 1, $69e = $mul(n, 2); $69 < $69e; $69 += 1) {
              i = $69;
              t = (i / $mul(n, 2));
              { const $70 = $add(x0, $mul(ddx, t)), $71 = $add(y0, $mul(ddy, t));
                mx = $70;
                my = $71;
              }
              thick_line(s, $sub(mx, px), $sub(my, py), $add(mx, px), $add(my, py), 1, $get(spec, "colour"));
            }
          } else {
            thick_line(s, x0, y0, x1, y1, wdt, $get(spec, "colour"));
          }
        }
      }
      for (const $72 of b.hexes) {
        h = $72;
        t = $get(b.T, $get(b.hexes, h));
        if (($in(t.get("pattern"), ["town", "city"]) && $T(b.has_road(h)))) {
          {
            const $73 = $n.center(g, h);
            const $74 = $u($73);
            cx = $74[0];
            cy = $74[1];
          }
          r = Math.max(1, $b.int($mul(2, sc)));
          s.rect((cx - r), (cy - r), ((2 * r) + 1), ((2 * r) + 1), $get($get(b.Rd, "road"), "colour"));
        }
      }
      if (($T(self.numbers) && ($attr(self, "zoom") >= 2))) {
        for (const $75 of b.hexes) {
          h = $75;
          {
            const $76 = $n.center(g, h);
            const $77 = $u($76);
            cx = $77[0];
            cy = $77[1];
          }
          base = rgb($get($get(b.T, $get(b.hexes, h)), "colour"));
          ink = mix(base, "#000000", 0.45);
          $K(tiny_text, null, [s, cx, ((cy - Math.floor(g.dy / 2)) + 2), hexgrid.hid(h), ink], {align: "center"});
        }
      }
      self.surface = s;
      return s;
    },
    get: function () {
      const self = this;
      return $or(self.surface, () => self.paint());
    },
    minimap: function (w, h) {
      const self = this;
      let b, s, g, mw, mh, f, c, r, tname, a, bb, kind, cx, cy, col, x0, y0, x1, y1, d;
      b = self.board;
      s = Surface(w, h, OFFMAP);
      g = hexgrid.Geometry(16, 18);
      {
        const $78 = g.size(b.cols, $attr(b, "rows"));
        const $79 = $u($78);
        mw = $79[0];
        mh = $79[1];
      }
      f = Math.min((w / mw), (h / mh));
      for (const $80 of b.hexes.items()) {
        const $81 = $u($80);
        const $82 = $u($81[0]);
        c = $82[0];
        r = $82[1];
        tname = $81[1];
        {
          const $83 = $n.center(g, [c, r]);
          const $84 = $u($83);
          cx = $84[0];
          cy = $84[1];
        }
        col = rgb($get($get(b.T, tname), "colour"));
        { const $85 = Math.trunc(((cx - 8) * f)), $86 = Math.trunc(((cy - 9) * f));
          x0 = $85;
          y0 = $86;
        }
        { const $87 = (Math.trunc(((cx + 8) * f)) + 1), $88 = (Math.trunc(((cy + 9) * f)) + 1);
          x1 = $87;
          y1 = $88;
        }
        s.rect(x0, y0, $max2(1, $sub(x1, x0)), $max2(1, $sub(y1, y0)), col);
      }
      for (const $89 of b.roads.items()) {
        const $90 = $u($89);
        const $91 = $u($90[0]);
        a = $91[0];
        bb = $91[1];
        kind = $90[1];
        if ((kind === "road")) {
          { const $92 = $n.center(g, a), $93 = $n.center(g, bb);
            const $94 = $u($92);
            x0 = $94[0];
            y0 = $94[1];
            const $95 = $u($93);
            x1 = $95[0];
            y1 = $95[1];
          }
          s.line($mul(x0, f), $mul(y0, f), $mul(x1, f), $mul(y1, f), $get($get(b.Rd, "road"), "edge"));
        }
      }
      for (const $96 of b.rivers.items()) {
        const $97 = $u($96);
        const $98 = $u($97[0]);
        a = $98[0];
        bb = $98[1];
        kind = $97[1];
        d = hexgrid.direction(a, bb);
        {
          const $99 = g.side_line(a, d);
          const $100 = $u($99);
          const $101 = $u($100[0]);
          x0 = $101[0];
          y0 = $101[1];
          const $102 = $u($100[1]);
          x1 = $102[0];
          y1 = $102[1];
        }
        s.line($mul(x0, f), $mul(y0, f), $mul(x1, f), $mul(y1, f), $get($get(b.S, kind), "colour"));
      }
      return [s, ((f * 16) / self.geo.dx), g];
    },
  });
  $M.MapArt = MapArt;
  hex_overlay = (s, geo, h, ox, oy, table, clip) => {
    let cx, cy, x0c, y0c, x1c, y1c, W3, buf, yy, x0, n, y, a, e, o;
    {
      const $103 = $n.center(geo, h);
      const $104 = $u($103);
      cx = $104[0];
      cy = $104[1];
    }
    cx = $iadd(cx, ox);
    cy = $iadd(cy, oy);
    {
      const $105 = clip;
      const $106 = $u($105);
      x0c = $106[0];
      y0c = $106[1];
      x1c = $106[2];
      y1c = $106[3];
    }
    W3 = $mul(s.w, 3);
    buf = s.buf;
    for (const $107 of geo.runs) {
      const $108 = $u($107);
      yy = $108[0];
      x0 = $108[1];
      n = $108[2];
      y = $add(cy, yy);
      if (($lt(y, y0c) || $ge(y, y1c))) {
        continue;
      }
      a = $max2($add(cx, x0), x0c);
      e = $min2($add($add(cx, x0), n), x1c);
      if ($ge(a, e)) {
        continue;
      }
      o = $add($mul(y, W3), $mul(a, 3));
      $put(buf, o, $add(o, $mul($sub(e, a), 3)), null, $n.translate($b.bytes($slice(buf, o, $add(o, $mul($sub(e, a), 3)))), table));
    }
    return null;
  };
  $M.hex_overlay = hex_overlay;
  tint_table = (colour, amount) => {
    let c, lv;
    c = rgb(colour);
    lv = Math.floor($b.sum(c) / 3);
    return $b.bytes((() => {
      const $r = [];
      let i;
      for (let $110 = 0, $110e = 256; $110 < $110e; $110 += 1) {
        i = $110;
        $r.push(Math.trunc((i + $mul((lv - i), amount))));
      }
      return $r;
    })());
  };
  $M.tint_table = tint_table;
  channel_tables = (colour, amount) => {
    let c;
    c = rgb(colour);
    return (() => {
      const $r = [];
      let k;
      for (let $112 = 0, $112e = 3; $112 < $112e; $112 += 1) {
        k = $112;
        $r.push($b.bytes((() => {
          const $r = [];
          let i;
          for (let $114 = 0, $114e = 256; $114 < $114e; $114 += 1) {
            i = $114;
            $r.push(Math.trunc((i + $mul(($get(c, k) - i), amount))));
          }
          return $r;
        })()));
      }
      return $r;
    })();
  };
  $M.channel_tables = channel_tables;
  hex_tint = (s, geo, h, ox, oy, colour, amount, clip) => {
    let tabs, cx, cy, x0c, y0c, x1c, y1c, W3, buf, yy, x0, n, y, a, e, o, seg, r, gg, bb;
    tabs = channel_tables(colour, amount);
    {
      const $115 = $n.center(geo, h);
      const $116 = $u($115);
      cx = $116[0];
      cy = $116[1];
    }
    cx = $iadd(cx, ox);
    cy = $iadd(cy, oy);
    {
      const $117 = clip;
      const $118 = $u($117);
      x0c = $118[0];
      y0c = $118[1];
      x1c = $118[2];
      y1c = $118[3];
    }
    W3 = $mul(s.w, 3);
    buf = s.buf;
    for (const $119 of geo.runs) {
      const $120 = $u($119);
      yy = $120[0];
      x0 = $120[1];
      n = $120[2];
      y = $add(cy, yy);
      if (($lt(y, y0c) || $ge(y, y1c))) {
        continue;
      }
      a = $max2($add(cx, x0), x0c);
      e = $min2($add($add(cx, x0), n), x1c);
      if ($ge(a, e)) {
        continue;
      }
      o = $add($mul(y, W3), $mul(a, 3));
      seg = $slice(buf, o, $add(o, $mul($sub(e, a), 3)));
      r = $n.translate($b.bytes($slice(seg, 0, null, 3)), $get(tabs, 0));
      gg = $n.translate($b.bytes($slice(seg, 1, null, 3)), $get(tabs, 1));
      bb = $n.translate($b.bytes($slice(seg, 2, null, 3)), $get(tabs, 2));
      $put(seg, 0, null, 3, r);
      $put(seg, 1, null, 3, gg);
      $put(seg, 2, null, 3, bb);
      $put(buf, o, $add(o, $mul($sub(e, a), 3)), null, seg);
    }
    return null;
  };
  $M.hex_tint = hex_tint;
  hex_outline = (s, geo, h, ox, oy, colour, clip, width = 1) => {
    let cs, x0c, y0c, x1c, y1c, i, a, b, c, d;
    cs = geo.corners(h);
    {
      const $121 = clip;
      const $122 = $u($121);
      x0c = $122[0];
      y0c = $122[1];
      x1c = $122[2];
      y1c = $122[3];
    }
    s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
    for (let $123 = 0, $123e = 6; $123 < $123e; $123 += 1) {
      i = $123;
      { const $124 = $get(cs, i), $125 = $get(cs, $modn((i + 1), 6));
        const $126 = $u($124);
        a = $126[0];
        b = $126[1];
        const $127 = $u($125);
        c = $127[0];
        d = $127[1];
      }
      thick_line(s, $add(a, ox), $add(b, oy), $add(c, ox), $add(d, oy), width, colour);
    }
    s.set_clip();
    return null;
  };
  $M.hex_outline = hex_outline;
},
view($req, $M) {
  let rgb, mix, SMALL, neighbours, counters, MapArt, ZOOMS, hex_tint, hex_outline, thick_line, MapView, ring_colour;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  SMALL = $req("gfx").SMALL;
  $M.rgb = rgb;
  $M.mix = mix;
  $M.SMALL = SMALL;
  neighbours = $req("hexgrid").neighbours;
  $M.neighbours = neighbours;
  counters = $req("counters");
  $M.counters = counters;
  MapArt = $req("render").MapArt;
  ZOOMS = $req("render").ZOOMS;
  hex_tint = $req("render").hex_tint;
  hex_outline = $req("render").hex_outline;
  thick_line = $req("render").thick_line;
  $M.MapArt = MapArt;
  $M.ZOOMS = ZOOMS;
  $M.hex_tint = hex_tint;
  $M.hex_outline = hex_outline;
  $M.thick_line = thick_line;
  MapView = $class("MapView", null, {
    __init__: $f(function (game) {
      const self = this;
      self.g = game;
      self.zoom = $getattr(game.d, "ZOOM", 1);
      self.arts = $d([]);
      {
        const $1 = 0;
        self.cx = $1;
        self.cy = $1;
      }
      self.rect = [0, 0, 100, 100];
      self.grid = true;
      return null;
    }, ["game"]),
    art: function (zoom = null) {
      const self = this;
      let z, a, b;
      z = ((zoom == null) ? $attr(self, "zoom") : zoom);
      a = self.arts.get(z);
      b = self.g.e.board;
      if (((a == null) || !$eq(a.grid, self.grid) || (a.board !== b) || !$eq(a.version, b.version))) {
        {
          const $2 = $K(MapArt, null, [b, z], {grid: self.grid});
          a = $2;
          $set(self.arts, z, $2);
        }
        a.paint();
      }
      return a;
    },
    get geo() {
      const self = this;
      return self.art().geo;
    },
    get csize() {
      const self = this;
      return $get($get(ZOOMS, $attr(self, "zoom")), 2);
    },
    set_zoom: function (z, keep = null) {
      const self = this;
      let x, y, w, h;
      z = $max2(0, $min2(($b.len(ZOOMS) - 1), z));
      if ($eq(z, $attr(self, "zoom"))) {
        return null;
      }
      {
        const $3 = $attr(self, "rect");
        const $4 = $u($3);
        x = $4[0];
        y = $4[1];
        w = $4[2];
        h = $4[3];
      }
      if ((keep == null)) {
        keep = self.at((x + Math.floor(w / 2)), (y + Math.floor(h / 2)));
      }
      self.zoom = z;
      self.center_on(keep);
      return null;
    },
    set_rect: function (rect) {
      const self = this;
      self.rect = rect;
      self.clamp();
      return null;
    },
    clamp: function () {
      const self = this;
      let a, x, y, w, h;
      a = self.art();
      {
        const $5 = $attr(self, "rect");
        const $6 = $u($5);
        x = $6[0];
        y = $6[1];
        w = $6[2];
        h = $6[3];
      }
      self.cx = ($gt(a.w, w) ? $max2(0, $min2(self.cx, $sub(a.w, w))) : Math.floor(-$sub(w, a.w) / 2));
      self.cy = ($gt(a.h, h) ? $max2(0, $min2(self.cy, $sub(a.h, h))) : Math.floor(-$sub(h, a.h) / 2));
      return null;
    },
    center_on: function (hx) {
      const self = this;
      let px, py, x, y, w, h;
      if ((hx == null)) {
        return null;
      }
      {
        const $7 = $n.center(self.geo, hx);
        const $8 = $u($7);
        px = $8[0];
        py = $8[1];
      }
      {
        const $9 = $attr(self, "rect");
        const $10 = $u($9);
        x = $10[0];
        y = $10[1];
        w = $10[2];
        h = $10[3];
      }
      { const $11 = (px - Math.floor(w / 2)), $12 = (py - Math.floor(h / 2));
        self.cx = $11;
        self.cy = $12;
      }
      self.clamp();
      return null;
    },
    show: function (hx, margin = 40) {
      const self = this;
      let sx, sy, x, y, w, h;
      {
        const $13 = self.to_screen(hx);
        const $14 = $u($13);
        sx = $14[0];
        sy = $14[1];
      }
      {
        const $15 = $attr(self, "rect");
        const $16 = $u($15);
        x = $16[0];
        y = $16[1];
        w = $16[2];
        h = $16[3];
      }
      if (!((($le($add(x, margin), sx) && $lt(sx, $sub($add(x, w), margin))) && ($le($add(y, margin), sy) && $lt(sy, $sub($add(y, h), margin)))))) {
        self.center_on(hx);
      }
      return null;
    },
    scroll: function (dx, dy) {
      const self = this;
      self.cx = $iadd(self.cx, dx);
      self.cy = $iadd(self.cy, dy);
      self.clamp();
      return null;
    },
    to_screen: function (hx) {
      const self = this;
      let px, py;
      {
        const $17 = $n.center(self.geo, hx);
        const $18 = $u($17);
        px = $18[0];
        py = $18[1];
      }
      return [$add($sub(px, self.cx), $get($attr(self, "rect"), 0)), $add($sub(py, self.cy), $get($attr(self, "rect"), 1))];
    },
    at: function (sx, sy) {
      const self = this;
      let x, y, w, h, hx;
      {
        const $19 = $attr(self, "rect");
        const $20 = $u($19);
        x = $20[0];
        y = $20[1];
        w = $20[2];
        h = $20[3];
      }
      if (!((($le(x, sx) && $lt(sx, $add(x, w))) && ($le(y, sy) && $lt(sy, $add(y, h)))))) {
        return null;
      }
      hx = self.geo.at($add($sub(sx, x), self.cx), $add($sub(sy, y), self.cy));
      return ($T(self.g.e.board.on_map(hx)) ? hx : null);
    },
    inside: function (sx, sy) {
      const self = this;
      let x, y, w, h;
      {
        const $21 = $attr(self, "rect");
        const $22 = $u($21);
        x = $22[0];
        y = $22[1];
        w = $22[2];
        h = $22[3];
      }
      return (($le(x, sx) && $lt(sx, $add(x, w))) && ($le(y, sy) && $lt(sy, $add(y, h))));
    },
    draw_base: function (s) {
      const self = this;
      let a, base, x, y, w, h, W3, B3, sx0, sx1, dx, n, j, my, o, b;
      a = self.art();
      base = a.get();
      {
        const $23 = $attr(self, "rect");
        const $24 = $u($23);
        x = $24[0];
        y = $24[1];
        w = $24[2];
        h = $24[3];
      }
      s.rect(x, y, w, h, rgb("#1c2430"));
      { const $25 = $mul(s.w, 3), $26 = $mul(base.w, 3);
        W3 = $25;
        B3 = $26;
      }
      sx0 = $max2(0, self.cx);
      sx1 = $min2(base.w, $add(self.cx, w));
      if ($le(sx1, sx0)) {
        return null;
      }
      dx = $add(x, $sub(sx0, self.cx));
      n = $mul($sub(sx1, sx0), 3);
      for (let $27 = 0, $27e = h; $27 < $27e; $27 += 1) {
        j = $27;
        my = (self.cy + j);
        if (((0 <= my) && (my < base.h))) {
          o = $add($mul((y + j), W3), $mul(dx, 3));
          b = $add($mul(my, B3), $mul(sx0, 3));
          $put(s.buf, o, $add(o, n), null, $view(base.buf, b, $add(b, n)));
        }
      }
      return null;
    },
    restore: function (s, hx) {
      const self = this;
      let base, g, cx, cy, x, y, w, h, W3, B3, yy, x0, n, my, sy, mx0, mx1, sx0, sx1, m0, o, b;
      base = self.art().get();
      g = self.geo;
      {
        const $28 = $n.center(g, hx);
        const $29 = $u($28);
        cx = $29[0];
        cy = $29[1];
      }
      {
        const $30 = $attr(self, "rect");
        const $31 = $u($30);
        x = $31[0];
        y = $31[1];
        w = $31[2];
        h = $31[3];
      }
      { const $32 = $mul(s.w, 3), $33 = $mul(base.w, 3);
        W3 = $32;
        B3 = $33;
      }
      for (const $34 of g.runs) {
        const $35 = $u($34);
        yy = $35[0];
        x0 = $35[1];
        n = $35[2];
        my = $add(cy, yy);
        sy = $add($sub(my, self.cy), y);
        if (($lt(sy, y) || $ge(sy, $add(y, h)) || (my < 0) || $ge(my, base.h))) {
          continue;
        }
        { const $36 = $add(cx, x0), $37 = $add($add(cx, x0), n);
          mx0 = $36;
          mx1 = $37;
        }
        sx0 = $max2($add($sub(mx0, self.cx), x), x);
        sx1 = $min2($add($sub(mx1, self.cx), x), $add(x, w));
        if ($le(sx1, sx0)) {
          continue;
        }
        m0 = $add($sub(sx0, x), self.cx);
        if (((m0 < 0) || $gt($add(m0, $sub(sx1, sx0)), base.w))) {
          continue;
        }
        o = $add($mul(sy, W3), $mul(sx0, 3));
        b = $add($mul(my, B3), $mul(m0, 3));
        $put(s.buf, o, $add(o, $mul($sub(sx1, sx0), 3)), null, $view(base.buf, b, $add(b, $mul($sub(sx1, sx0), 3))));
      }
      return null;
    },
    clip: function () {
      const self = this;
      let x, y, w, h;
      {
        const $38 = $attr(self, "rect");
        const $39 = $u($38);
        x = $39[0];
        y = $39[1];
        w = $39[2];
        h = $39[3];
      }
      return [x, y, $add(x, w), $add(y, h)];
    },
    visible_hexes: function () {
      const self = this;
      let x, y, w, h, g, out, hx, px, py, sx, sy;
      {
        const $40 = $attr(self, "rect");
        const $41 = $u($40);
        x = $41[0];
        y = $41[1];
        w = $41[2];
        h = $41[3];
      }
      g = self.geo;
      out = [];
      for (const $42 of self.g.e.board.hexes) {
        hx = $42;
        {
          const $43 = $n.center(g, hx);
          const $44 = $u($43);
          px = $44[0];
          py = $44[1];
        }
        { const $45 = $add($sub(px, self.cx), x), $46 = $add($sub(py, self.cy), y);
          sx = $45;
          sy = $46;
        }
        if ((($le($sub(x, g.dx), sx) && $lt(sx, $add($add(x, w), g.dx))) && ($le($sub(y, g.dy), sy) && $lt(sy, $add($add(y, h), g.dy))))) {
          $n.append(out, hx);
        }
      }
      return out;
    },
    tint: function (s, hx, colour, amount) {
      const self = this;
      let ox, oy;
      { const $47 = $sub($get($attr(self, "rect"), 0), self.cx), $48 = $sub($get($attr(self, "rect"), 1), self.cy);
        ox = $47;
        oy = $48;
      }
      hex_tint(s, self.geo, hx, ox, oy, colour, amount, self.clip());
      return null;
    },
    outline: function (s, hx, colour, width = 2) {
      const self = this;
      let ox, oy;
      { const $49 = $sub($get($attr(self, "rect"), 0), self.cx), $50 = $sub($get($attr(self, "rect"), 1), self.cy);
        ox = $49;
        oy = $50;
      }
      hex_outline(s, self.geo, hx, ox, oy, colour, self.clip(), width);
      return null;
    },
    blit: function (s, img, x, y) {
      const self = this;
      let x0, y0, x1, y1;
      {
        const $51 = self.clip();
        const $52 = $u($51);
        x0 = $52[0];
        y0 = $52[1];
        x1 = $52[2];
        y1 = $52[3];
      }
      s.set_clip(x0, y0, $sub(x1, x0), $sub(y1, y0));
      s.blit(img, x, y);
      s.set_clip();
      return null;
    },
    counter_at: $f(function (s, unit, sx, sy, dim = false, flags = [], side = null) {
      const self = this;
      let g, S, spec, img;
      g = self.g;
      S = self.csize;
      spec = $dict(($T(side) ? side : $get($attr(g.e, "sides"), unit.side)));
      if ($T(unit.spec.get("colour"))) {
        $set(spec, "colour", $get(unit.spec, "colour"));
      }
      img = $K(counters.counter, counters, [unit, spec, S, g.style], {dim: dim, flags: $b.tuple(flags)});
      self.blit(s, img, (sx - Math.floor(S / 2)), (sy - Math.floor(S / 2)));
      return null;
    }, ["s", "unit", "sx", "sy", "dim", "flags", "side"]),
    draw_stack: $f(function (s, hx, units, sel = [], dims = [], ghost = false) {
      const self = this;
      let sx, sy, S, n, step, k, top, x0c, y0c, x1c, y1c, u, off, flags, x0, y0, blink, c;
      {
        const $54 = self.to_screen(hx);
        const $55 = $u($54);
        sx = $55[0];
        sy = $55[1];
      }
      S = self.csize;
      n = Math.min($b.len(units), 4);
      step = ((S < 28) ? 2 : 3);
      for (let $56 = (n - 1), $56e = -1; $56 > $56e; $56 += -1) {
        k = $56;
        u = $get(units, k);
        off = (k * step);
        flags = [];
        if (($T(u.oos) && $eq(u.side, self.g.viewer()))) {
          $n.append(flags, "oos");
        }
        if ($T(u.disabled)) {
          $n.append(flags, "dis");
        }
        $K(self.counter_at, self, [s, u, ((sx - Math.floor((step * (n - 1)) / 2)) + off), ((sy - Math.floor((step * (n - 1)) / 2)) + off)], {dim: ($in(u.id, dims) || ghost), flags: flags});
      }
      top = $get(units, 0);
      if ($in(top.id, sel)) {
        x0 = (((sx - Math.floor((step * (n - 1)) / 2)) - Math.floor(S / 2)) - 1);
        y0 = (((sy - Math.floor((step * (n - 1)) / 2)) - Math.floor(S / 2)) - 1);
        blink = ($mod(self.g.clock, 0.8) < 0.55);
        c = ($T(blink) ? rgb("#ffffff") : rgb("#ffd040"));
        {
          const $58 = self.clip();
          const $59 = $u($58);
          x0c = $59[0];
          y0c = $59[1];
          x1c = $59[2];
          y1c = $59[3];
        }
        s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
        s.frame(x0, y0, (S + 2), (S + 2), c);
        s.frame((x0 - 1), (y0 - 1), (S + 4), (S + 4), rgb("#000000"));
        s.set_clip();
      }
      {
        const $60 = self.clip();
        const $61 = $u($60);
        x0c = $61[0];
        y0c = $61[1];
        x1c = $61[2];
        y1c = $61[3];
      }
      s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
      if ($T(ghost)) {
        $K(s.text, s, [sx, (sy - 5), "?", [255, 255, 255], [0, 0, 0]], {align: "center"});
      }
      if ((($b.len(units) > 1) && (S >= 22))) {
        s.text(((sx + Math.floor(S / 2)) + 1), ((sy - Math.floor(S / 2)) - 4), $b.str($b.len(units)), [255, 255, 255], [0, 0, 0]);
      }
      s.set_clip();
      return null;
    }, ["s", "hx", "units", "sel", "dims", "ghost"]),
    label: function (s, hx, text, occupied) {
      const self = this;
      let tiny_text, sx, sy, g, x0c, y0c, x1c, y1c, y;
      tiny_text = $req("counters").tiny_text;
      {
        const $63 = self.to_screen(hx);
        const $64 = $u($63);
        sx = $64[0];
        sy = $64[1];
      }
      g = self.geo;
      {
        const $65 = self.clip();
        const $66 = $u($65);
        x0c = $66[0];
        y0c = $66[1];
        x1c = $66[2];
        y1c = $66[3];
      }
      s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
      if ((($attr(self, "zoom") === 0) && (s.texts != null))) {
        $K(s.text, s, [sx, (sy + ($T(occupied) ? 6 : 3)), text, [255, 255, 255], [0, 0, 0]], {scale: SMALL, align: "center"});
      } else if (($attr(self, "zoom") === 0)) {
        y = (sy + ($T(occupied) ? 6 : 3));
        tiny_text(s, (sx + 1), (y + 1), text, [0, 0, 0], "center");
        tiny_text(s, sx, y, text, [255, 255, 255], "center");
      } else {
        y = ($T(occupied) ? ((sy + Math.floor(self.csize / 2)) + 1) : ((sy + Math.floor(g.dy / 2)) - 11));
        $K(s.text, s, [sx, y, text, [255, 255, 240], [0, 0, 0]], {align: "center"});
      }
      s.set_clip();
      return null;
    },
    flag: function (s, hx, side, vp) {
      const self = this;
      let sx, sy, S, col, ink, x, y, x0c, y0c, x1c, y1c;
      {
        const $69 = self.to_screen(hx);
        const $70 = $u($69);
        sx = $70[0];
        sy = $70[1];
      }
      S = self.csize;
      col = ($T(side) ? rgb($get($get($attr(self.g.e, "sides"), side), "colour")) : rgb("#ffffff"));
      ink = rgb("#000000");
      x = ((sx + Math.floor(S / 2)) - 2);
      y = ((sy - Math.floor(S / 2)) - 6);
      if (($attr(self, "zoom") === 0)) {
        { const $71 = (sx + 3), $72 = (sy - 9);
          x = $71;
          y = $72;
        }
      }
      {
        const $73 = self.clip();
        const $74 = $u($73);
        x0c = $74[0];
        y0c = $74[1];
        x1c = $74[2];
        y1c = $74[3];
      }
      s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
      s.rect(x, y, 1, 10, ink);
      s.rect((x + 1), y, 7, 5, ink);
      s.rect((x + 1), (y + 1), 6, 3, col);
      if (($get(self.g.e.board.objectives, hx).get("vp", 0) >= 5)) {
        s.rect((x + 3), (y + 2), 2, 1, rgb("#c01010"));
      }
      s.set_clip();
      return null;
    },
    scroll_line: function (s, a, b, colour, width = 2) {
      const self = this;
      let x0, y0, x1, y1, x0c, y0c, x1c, y1c;
      {
        const $75 = self.to_screen(a);
        const $76 = $u($75);
        x0 = $76[0];
        y0 = $76[1];
      }
      {
        const $77 = self.to_screen(b);
        const $78 = $u($77);
        x1 = $78[0];
        y1 = $78[1];
      }
      {
        const $79 = self.clip();
        const $80 = $u($79);
        x0c = $80[0];
        y0c = $80[1];
        x1c = $80[2];
        y1c = $80[3];
      }
      s.set_clip(x0c, y0c, $sub(x1c, x0c), $sub(y1c, y0c));
      thick_line(s, x0, y0, $add(x0, $mul($sub(x1, x0), 0.7)), $add(y0, $mul($sub(y1, y0), 0.7)), width, colour);
      s.set_clip();
      return null;
    },
  });
  $M.MapView = MapView;
  ring_colour = (c, f) => {
    return mix(c, "#ffffff", f);
  };
  $M.ring_colour = ring_colour;
},
widgets($req, $M) {
  let math, rgb, mix, font, WIDGETS, CHROME, widget, ch, panel, fit, draw_buttons, hit, Widget, MONTHS, Date, draw_weather_icon, Weather, Victory, Objectives, Treasury, Phase, Scroll, arrow, Minimap, UnitInfo, Orders, Log, WIDE, UPRIGHT, screen_size, Layout;
  math = $req("math");
  $M.math = math;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  $M.rgb = rgb;
  $M.mix = mix;
  font = $req("font");
  $M.font = font;
  WIDGETS = $d([]);
  $M.WIDGETS = WIDGETS;
  CHROME = $d(["bg", "#161c28", "panel", "#222a3c", "light", "#6e7a98", "dark", "#04060a", "text", "#ece8dc", "dim", "#9aa2b4", "accent", "#ffd25a", "bar", "#000000", "bar_text", "#f2f2f2", "button", "#4a5670", "button_hi", "#8a96b4", "button_lo", "#161c28", "button_text", "#f4f2ea", "paper", "#e8e2cc", "ink", "#1a1a1a", "red", "#c02818"]);
  $M.CHROME = CHROME;
  widget = (name) => {
    let reg;
    reg = (cls) => {
      $set(WIDGETS, name, cls);
      cls.name = name;
      return cls;
    };
    return reg;
  };
  $M.widget = widget;
  ch = (g, key) => {
    return rgb($get(g.chrome, key));
  };
  $M.ch = ch;
  panel = (g, s, r, title = null) => {
    let x, y, w, h;
    {
      const $1 = r;
      const $2 = $u($1);
      x = $2[0];
      y = $2[1];
      w = $2[2];
      h = $2[3];
    }
    s.rect(x, y, w, h, ch(g, "panel"));
    s.bevel(x, y, w, h, ch(g, "light"), ch(g, "dark"));
    if ($T(title)) {
      $K(s.text, s, [(x + Math.floor(w / 2)), (y + 2), title, ch(g, "dim")], {align: "center"});
    }
    return null;
  };
  $M.panel = panel;
  fit = (text, width) => {
    if ($le(font.width(text), width)) {
      return text;
    }
    while ((($b.len(text) > 1) && $gt(font.width((text + ".")), width))) {
      text = $slice(text, null, -1);
    }
    return (text + ".");
  };
  $M.fit = fit;
  draw_buttons = $f((g, s, buttons, x, y, w, h = 14, gap = 2, cols = null) => {
    let rects, n, bw, i, b, label, value, on, bx, by, face;
    rects = [];
    n = $b.len(buttons);
    if (!n) {
      return rects;
    }
    cols = ($T(cols) ? cols : n);
    bw = Math.floor($sub(w, $mul(gap, (cols - 1))) / cols);
    { let $4n = 0; for (const $4 of buttons) {
      i = $4n++;
      b = $4;
      { const $5 = $get(b, 0), $6 = $get(b, 1);
        label = $5;
        value = $6;
      }
      on = (($b.len(b) > 2) ? $get(b, 2) : true);
      bx = (x + ($modn(i, cols) * (bw + gap)));
      by = $add(y, $mul(Math.floor(i / cols), $add(h, gap)));
      face = ($T(on) ? ch(g, "button") : mix($get(g.chrome, "button"), $get(g.chrome, "panel"), 0.6));
      s.rect(bx, by, bw, h, face);
      s.bevel(bx, by, bw, h, ($T(on) ? ch(g, "button_hi") : face), ch(g, "button_lo"));
      $K(s.text, s, [(bx + Math.floor(bw / 2)), ((by + Math.floor((h - 9) / 2)) + 1), fit(label, (bw - 4)), ($T(on) ? ch(g, "button_text") : ch(g, "dim"))], {align: "center"});
      if ($T(on)) {
        $n.append(rects, [bx, by, (bx + bw), $add(by, h), value]);
      }
    } }
    return rects;
  }, ["g", "s", "buttons", "x", "y", "w", "h", "gap", "cols"]);
  $M.draw_buttons = draw_buttons;
  hit = (rects, x, y) => {
    let x0, y0, x1, y1, value;
    for (const $8 of rects) {
      const $9 = $u($8);
      x0 = $9[0];
      y0 = $9[1];
      x1 = $9[2];
      y1 = $9[3];
      value = $9[4];
      if ((($le(x0, x) && $lt(x, x1)) && ($le(y0, y) && $lt(y, y1)))) {
        return value;
      }
    }
    return null;
  };
  $M.hit = hit;
  Widget = $class("Widget", null, {
    flex: false,
    name: "",
    height: function (g, w) {
      const self = this;
      return 30;
    },
    width: function (g, h) {
      const self = this;
      return 100;
    },
    draw: function (g, s, r) {
      const self = this;
      panel(g, s, r);
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      return false;
    },
  });
  $M.Widget = Widget;
  MONTHS = $n.split("JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC");
  $M.MONTHS = MONTHS;
  Date = $class("Date", Widget, {
    height: function (g, w) {
      const self = this;
      return 58;
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, day, part, bits, cx, cw;
      {
        const $10 = r;
        const $11 = $u($10);
        x = $11[0];
        y = $11[1];
        w = $11[2];
        h = $11[3];
      }
      panel(g, s, r);
      {
        const $12 = g.e.date();
        const $13 = $u($12);
        day = $13[0];
        part = $13[1];
      }
      bits = $n.split(day);
      cx = (x + Math.floor(w / 2));
      cw = Math.min((w - 10), 52);
      s.rect((cx - Math.floor(cw / 2)), (y + 4), cw, (h - 18), rgb("#f4f0e4"));
      s.rect((cx - Math.floor(cw / 2)), (y + 4), cw, 11, ch(g, "red"));
      if ((($b.len(bits) === 3) && $n.isdigit($get(bits, 0)))) {
        $K(s.text, s, [cx, (y + 5), $n.upper($get(bits, 1)), [255, 255, 255]], {align: "center"});
        $K(s.text, s, [cx, (y + 17), $get(bits, 0), ch(g, "ink")], {scale: 2, align: "center"});
        $K(s.text, s, [cx, ($add(y, h) - 12), ($T(part) ? $fmt("%s %s", [part, $get(bits, 2)]) : $get(bits, 2)), ch(g, "text")], {align: "center"});
      } else {
        $K(s.text, s, [cx, (y + 5), "TURN", [255, 255, 255]], {align: "center"});
        $K(s.text, s, [cx, (y + 17), $b.str(g.e.turn), ch(g, "ink")], {scale: 2, align: "center"});
        $K(s.text, s, [cx, ($add(y, h) - 12), $fmt1("of %d", g.e.turns), ch(g, "text")], {align: "center"});
      }
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      g.show_turn_track();
      return true;
    },
  });
  Date = widget("date")(Date);
  $M.Date = Date;
  draw_weather_icon = (s, icon, cx, cy, size) => {
    let sun, cloud, cloud_d, r, blob, k, a, yy, off, fx, fy;
    sun = rgb("#ffd040");
    cloud = rgb("#d0d4dc");
    cloud_d = rgb("#8a909c");
    r = Math.floor(size / 2);
    blob = (x, y, rr, c) => {
      let yy, half;
      for (let $20 = -rr, $20e = (rr + 1); $20 < $20e; $20 += 1) {
        yy = $20;
        half = Math.trunc(math.sqrt(Math.max(0, ($mul(rr, rr) - (yy * yy)))));
        s.rect((x - half), (y + yy), ((half * 2) + 1), 1, c);
      }
      return null;
    };
    if ((icon === "sun" || icon === "clear")) {
      for (let $21 = 0, $21e = 8; $21 < $21e; $21 += 1) {
        k = $21;
        a = ((k * math.pi) / 4);
        s.line((cx + ((math.cos(a) * r) * 0.55)), (cy + ((math.sin(a) * r) * 0.55)), (cx + ((math.cos(a) * r) * 0.95)), (cy + ((math.sin(a) * r) * 0.95)), sun);
      }
      blob(cx, cy, Math.trunc((r * 0.45)), sun);
      return null;
    }
    if ((icon === "fog")) {
      for (let $22 = 0, $22e = 4; $22 < $22e; $22 += 1) {
        k = $22;
        yy = ((cy - Math.floor(r / 2)) + (k * (Math.floor(r / 3) + 1)));
        off = ($modn(k, 2) * 3);
        s.rect(((cx - r) + off), yy, ((2 * r) - 4), 2, cloud);
      }
      return null;
    }
    blob((cx - Math.floor(r / 3)), cy, Math.trunc((r * 0.4)), cloud_d);
    blob((cx + Math.floor(r / 4)), (cy - Math.floor(r / 5)), Math.trunc((r * 0.5)), cloud);
    blob((cx + Math.floor(r / 2)), (cy + 1), Math.trunc((r * 0.35)), cloud);
    s.rect((cx - Math.floor(r / 2)), (cy + 1), (r + 2), Math.trunc((r * 0.35)), cloud);
    if ((icon === "snow")) {
      for (let $23 = 0, $23e = 5; $23 < $23e; $23 += 1) {
        k = $23;
        fx = ((cx - Math.floor(r / 2)) + (k * (Math.floor(r / 4) + 1)));
        fy = ((cy + Math.floor(r / 2)) + ($modn(k, 2) * 3));
        s.rect(fx, fy, 1, 3, [255, 255, 255]);
        s.rect((fx - 1), (fy + 1), 3, 1, [255, 255, 255]);
      }
    } else if ((icon === "rain")) {
      for (let $24 = 0, $24e = 5; $24 < $24e; $24 += 1) {
        k = $24;
        fx = ((cx - Math.floor(r / 2)) + (k * (Math.floor(r / 4) + 1)));
        s.line(fx, (cy + Math.floor(r / 2)), (fx - 2), ((cy + Math.floor(r / 2)) + 5), rgb("#80a8ff"));
      }
    }
    return null;
  };
  $M.draw_weather_icon = draw_weather_icon;
  Weather = $class("Weather", Widget, {
    height: function (g, w) {
      const self = this;
      return 44;
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, wx, sky;
      {
        const $25 = r;
        const $26 = $u($25);
        x = $26[0];
        y = $26[1];
        w = $26[2];
        h = $26[3];
      }
      panel(g, s, r);
      wx = g.e.weather();
      sky = ($T(wx.get("air")) ? rgb("#3a6ab8") : rgb("#4a5464"));
      s.rect((x + 4), (y + 4), (w - 8), (h - 17), sky);
      draw_weather_icon(s, wx.get("icon", "sun"), (x + Math.floor(w / 2)), ((y + 4) + Math.floor((h - 17) / 2)), Math.min((w - 12), (h - 19)));
      $K(s.text, s, [(x + Math.floor(w / 2)), ($add(y, h) - 12), fit($get(wx, "name"), (w - 4)), ch(g, "text")], {align: "center"});
      return null;
    },
  });
  Weather = widget("weather")(Weather);
  $M.Weather = Weather;
  Victory = $class("Victory", Widget, {
    height: function (g, w) {
      const self = this;
      return (14 + (11 * $b.len($attr(g.e, "order"))));
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, yy, sid, side;
      {
        const $28 = r;
        const $29 = $u($28);
        x = $29[0];
        y = $29[1];
        w = $29[2];
        h = $29[3];
      }
      panel(g, s, r, "Victory");
      yy = (y + 13);
      for (const $30 of $attr(g.e, "order")) {
        sid = $30;
        side = $get($attr(g.e, "sides"), sid);
        s.rect((x + 5), (yy + 1), 7, 7, rgb($get(side, "colour")));
        s.frame((x + 5), (yy + 1), 7, 7, [0, 0, 0]);
        s.text((x + 15), yy, fit($slice(side.get("adj", $get(side, "name")), null, 3), 24), ch(g, "text"));
        $K(s.text, s, [($add(x, w) - 5), yy, $b.str(g.vp(sid)), ch(g, "accent")], {align: "right"});
        yy = (yy + 11);
      }
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      g.show_score();
      return true;
    },
  });
  Victory = widget("victory")(Victory);
  $M.Victory = Victory;
  Objectives = $class("Objectives", Widget, {
    flex: true,
    height: function (g, w) {
      const self = this;
      return (14 + (11 * $b.len(g.e.board.objectives)));
    },
    rows: function (g) {
      const self = this;
      let objs;
      objs = g.e.board.objectives;
      return $b.sorted(objs, ((h) => [-($get($get(objs, h), "vp")), $get($get(objs, h), "name")]), null);
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, yy, hx, o, owner, col;
      {
        const $32 = r;
        const $33 = $u($32);
        x = $33[0];
        y = $33[1];
        w = $33[2];
        h = $33[3];
      }
      panel(g, s, r, "Objectives");
      yy = (y + 13);
      for (const $34 of self.rows(g)) {
        hx = $34;
        if (((yy + 10) > $add(y, h))) {
          break;
        }
        o = $get(g.e.board.objectives, hx);
        owner = g.e.control.get(hx);
        col = ($T(owner) ? rgb($get($get($attr(g.e, "sides"), owner), "colour")) : rgb("#808080"));
        s.rect((x + 4), (yy + 1), 6, 7, col);
        s.frame((x + 4), (yy + 1), 6, 7, [0, 0, 0]);
        s.text((x + 13), yy, fit($get(o, "name"), (w - 16)), ch(g, "text"));
        yy = (yy + 11);
      }
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      let i, rows;
      i = Math.floor(($sub(y, $get(r, 1)) - 13) / 11);
      rows = self.rows(g);
      if (((0 <= i) && (i < $b.len(rows)))) {
        g.view.center_on($get(rows, i));
        g.dirty = true;
      }
      return true;
    },
  });
  Objectives = widget("objectives")(Objectives);
  $M.Objectives = Objectives;
  Treasury = $class("Treasury", Widget, {
    sides: function (g) {
      const self = this;
      let v;
      v = g.viewer();
      return ($T(v) ? [v] : $b.list($attr(g.e, "order")));
    },
    height: function (g, w) {
      const self = this;
      return (14 + (11 * $b.len(self.sides(g))));
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, yy, sid, side;
      {
        const $35 = r;
        const $36 = $u($35);
        x = $36[0];
        y = $36[1];
        w = $36[2];
        h = $36[3];
      }
      panel(g, s, r, $getattr(g.d, "RESOURCE", "Points"));
      yy = (y + 13);
      for (const $37 of self.sides(g)) {
        sid = $37;
        side = $get($attr(g.e, "sides"), sid);
        s.rect((x + 5), (yy + 1), 7, 7, rgb($get(side, "colour")));
        s.frame((x + 5), (yy + 1), 7, 7, [0, 0, 0]);
        s.text((x + 15), yy, $b.str(g.e.treasury.get(sid, 0)), ch(g, "accent"));
        $K(s.text, s, [($add(x, w) - 5), yy, $fmt1("%+d", g.e.income(sid)), ch(g, "text")], {align: "right"});
        yy = (yy + 11);
      }
      return null;
    },
  });
  Treasury = widget("treasury")(Treasury);
  $M.Treasury = Treasury;
  Phase = $class("Phase", Widget, {
    height: function (g, w) {
      const self = this;
      return 36;
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, e, side, label;
      {
        const $39 = r;
        const $40 = $u($39);
        x = $40[0];
        y = $40[1];
        w = $40[2];
        h = $40[3];
      }
      panel(g, s, r, "Phase");
      e = g.e;
      side = $get($attr(e, "sides"), e.side);
      s.rect((x + 4), (y + 12), (w - 8), 11, rgb($get(side, "colour")));
      $K(s.text, s, [(x + Math.floor(w / 2)), (y + 13), fit($get(side, "name"), (w - 10)), rgb(side.get("ink", "#000000"))], {align: "center"});
      label = e.phase_name();
      if ($T(e.over)) {
        label = "Game over";
      } else if ($T(g.thinking())) {
        label = "Thinking";
      }
      $K(s.text, s, [(x + Math.floor(w / 2)), (y + 24), label, ch(g, "accent")], {align: "center"});
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      g.end_phase_request();
      return true;
    },
  });
  Phase = widget("phase")(Phase);
  $M.Phase = Phase;
  Scroll = $class("Scroll", Widget, {
    height: function (g, w) {
      const self = this;
      return $min2(w, 60);
    },
    cells: function (r) {
      const self = this;
      let x, y, w, h, cw, chh, out, j, i;
      {
        const $43 = r;
        const $44 = $u($43);
        x = $44[0];
        y = $44[1];
        w = $44[2];
        h = $44[3];
      }
      { const $45 = Math.floor((w - 8) / 3), $46 = Math.floor((h - 8) / 3);
        cw = $45;
        chh = $46;
      }
      out = [];
      for (let $47 = 0, $47e = 3; $47 < $47e; $47 += 1) {
        j = $47;
        for (let $48 = 0, $48e = 3; $48 < $48e; $48 += 1) {
          i = $48;
          $n.append(out, [((x + 4) + (i * cw)), ((y + 4) + (j * chh)), (cw - 1), (chh - 1), [(i - 1), (j - 1)]]);
        }
      }
      return out;
    },
    draw: function (g, s, r) {
      const self = this;
      let cx, cy, cw, chh, d;
      panel(g, s, r);
      for (const $49 of self.cells(r)) {
        const $50 = $u($49);
        cx = $50[0];
        cy = $50[1];
        cw = $50[2];
        chh = $50[3];
        d = $50[4];
        s.rect(cx, cy, cw, chh, ch(g, "button"));
        s.bevel(cx, cy, cw, chh, ch(g, "button_hi"), ch(g, "button_lo"));
        arrow(s, (cx + Math.floor(cw / 2)), (cy + Math.floor(chh / 2)), d, Math.max(2, Math.floor($min2(cw, chh) / 3)), ch(g, "button_text"));
      }
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      let cx, cy, cw, chh, d, x0, y0, w, h;
      for (const $51 of self.cells(r)) {
        const $52 = $u($51);
        cx = $52[0];
        cy = $52[1];
        cw = $52[2];
        chh = $52[3];
        d = $52[4];
        if ((($le(cx, x) && (x < ($add(cx, cw) + 1))) && ($le(cy, y) && (y < ($add(cy, chh) + 1))))) {
          if ($eq(d, [0, 0])) {
            g.find_selected();
          } else {
            {
              const $53 = $attr(g.view, "rect");
              const $54 = $u($53);
              x0 = $54[0];
              y0 = $54[1];
              w = $54[2];
              h = $54[3];
            }
            g.view.scroll(Math.floor($mul($get(d, 0), w) / 3), Math.floor($mul($get(d, 1), h) / 3));
          }
          g.dirty = true;
          return true;
        }
      }
      return true;
    },
  });
  Scroll = widget("scroll")(Scroll);
  $M.Scroll = Scroll;
  arrow = (s, cx, cy, d, r, colour) => {
    let dx, dy, n, ux, uy, px, py, i, k, tx, ty, j;
    {
      const $55 = d;
      const $56 = $u($55);
      dx = $56[0];
      dy = $56[1];
    }
    if ((!$T(dx) && !$T(dy))) {
      s.rect((cx - 1), (cy - 1), 3, 3, colour);
      return null;
    }
    n = math.hypot(dx, dy);
    { const $57 = (dx / n), $58 = (dy / n);
      ux = $57;
      uy = $58;
    }
    { const $59 = -uy, $60 = ux;
      px = $59;
      py = $60;
    }
    for (let $61 = -r, $61e = (r + 1); $61 < $61e; $61 += 1) {
      i = $61;
      s.pixel(Math.trunc($b.round((cx + (ux * i)))), Math.trunc($b.round((cy + (uy * i)))), colour);
    }
    for (let $62 = 0, $62e = r; $62 < $62e; $62 += 1) {
      k = $62;
      { const $63 = (cx + (ux * (r - k))), $64 = (cy + (uy * (r - k)));
        tx = $63;
        ty = $64;
      }
      for (let $65 = -k, $65e = (k + 1); $65 < $65e; $65 += 1) {
        j = $65;
        s.pixel(Math.trunc($b.round((tx + ((px * j) * 0.8)))), Math.trunc($b.round((ty + ((py * j) * 0.8)))), colour);
      }
    }
    return null;
  };
  $M.arrow = arrow;
  Minimap = $class("Minimap", Widget, {
    height: function (g, w) {
      const self = this;
      let b;
      b = g.e.board;
      return (Math.trunc(($mul(w, ($mul($attr(b, "rows"), 18) + 9)) / ($mul(b.cols, 16) + 8))) + 8);
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, key, cache, _, data, mw, mh, f, geo, vis, k, u, vx, vy, vw, vh, sc, surf, px, py;
      {
        const $66 = r;
        const $67 = $u($66);
        x = $67[0];
        y = $67[1];
        w = $67[2];
        h = $67[3];
      }
      panel(g, s, r);
      key = [(w - 6), (h - 6), $b.id(g.e.board), g.e.board.version];
      cache = $getattr(g, "_minimap", null);
      if ((!$T(cache) || !$eq($get(cache, 0), key))) {
        {
          const $68 = g.view.art(0).minimap((w - 6), (h - 6));
          const $69 = $u($68);
          surf = $69[0];
          f = $69[1];
          geo = $69[2];
        }
        {
          const $70 = [key, $b.bytes(surf.buf), surf.w, surf.h, f, geo];
          g._minimap = $70;
          cache = $70;
        }
      }
      {
        const $71 = cache;
        const $72 = $u($71);
        _ = $72[0];
        data = $72[1];
        mw = $72[2];
        mh = $72[3];
        f = $72[4];
        geo = $72[5];
      }
      s.put((x + 3), (y + 3), mw, mh, data);
      vis = g.e.visible(g.viewer());
      k = (mw / $max2(1, g.view.art(0).w));
      for (const $73 of g.e.alive()) {
        u = $73;
        if (!$in(u.id, vis)) {
          continue;
        }
        {
          const $74 = $n.center(geo, u.hex);
          const $75 = $u($74);
          px = $75[0];
          py = $75[1];
        }
        s.rect((((x + 3) + $b.int($mul(px, k))) - 1), (((y + 3) + $b.int($mul(py, k))) - 1), 3, 3, rgb($or(u.spec.get("colour"), () => $get($get($attr(g.e, "sides"), u.side), "colour"))));
      }
      {
        const $76 = $attr(g.view, "rect");
        const $77 = $u($76);
        vx = $77[0];
        vy = $77[1];
        vw = $77[2];
        vh = $77[3];
      }
      sc = ($mul(k, g.view.art(0).w) / $max2(1, g.view.art().w));
      s.set_clip((x + 3), (y + 3), mw, mh);
      s.frame(((x + 3) + $b.int($mul(g.view.cx, sc))), ((y + 3) + $b.int($mul(g.view.cy, sc))), Math.max(4, $b.int($mul(vw, sc))), Math.max(4, $b.int($mul(vh, sc))), [255, 255, 255]);
      s.set_clip();
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      let cache, _, data, mw, mh, f, geo, k, hx;
      cache = $getattr(g, "_minimap", null);
      if (!$T(cache)) {
        return true;
      }
      {
        const $78 = cache;
        const $79 = $u($78);
        _ = $79[0];
        data = $79[1];
        mw = $79[2];
        mh = $79[3];
        f = $79[4];
        geo = $79[5];
      }
      k = (mw / $max2(1, g.view.art(0).w));
      hx = geo.at(Math.trunc((($sub(x, $get(r, 0)) - 3) / k)), Math.trunc((($sub(y, $get(r, 1)) - 3) / k)));
      if ($T(g.e.board.on_map(hx))) {
        g.view.center_on(hx);
        g.dirty = true;
      }
      return true;
    },
  });
  Minimap = widget("minimap")(Minimap);
  $M.Minimap = Minimap;
  UnitInfo = $class("UnitInfo", Widget, {
    width: function (g, h) {
      const self = this;
      return 214;
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, play, u, e, side, spec, counters, img, tx, name, bits, flags, hx;
      {
        const $80 = r;
        const $81 = $u($80);
        x = $81[0];
        y = $81[1];
        w = $81[2];
        h = $81[3];
      }
      panel(g, s, r);
      play = $attr(g, "play");
      if (($T(play) && (play.target != null))) {
        return self.draw_odds(g, s, r);
      }
      u = ($T(play) ? play.selected_unit() : null);
      if ((u == null)) {
        hx = ($T(play) ? play.cursor : null);
        if ((hx != null)) {
          return self.draw_hex(g, s, r, hx);
        }
        s.text((x + 6), (y + 6), "No unit selected.", ch(g, "dim"));
        s.text((x + 6), (y + 18), "Tap a counter to select it,", ch(g, "dim"));
        s.text((x + 6), (y + 29), "or ? for help.", ch(g, "dim"));
        return null;
      }
      e = g.e;
      side = $get($attr(e, "sides"), u.side);
      spec = $dict(side);
      if ($T(u.spec.get("colour"))) {
        $set(spec, "colour", $get(u.spec, "colour"));
      }
      counters = $req("counters");
      img = counters.counter(u, spec, 32, g.style);
      s.blit(img, (x + 5), (y + Math.floor((h - 33) / 2)));
      tx = (x + 44);
      name = (($eq(u.side, g.viewer()) || $in(u.id, e.visible(g.viewer()))) ? u.name : "?");
      s.text(tx, (y + 4), fit($fmt("%s  %s", [name, u.type.get("name", "")]), (w - 48)), ch(g, "accent"));
      s.text(tx, (y + 15), fit(u.long, (w - 48)), ch(g, "text"));
      s.text(tx, (y + 26), fit($or(u.formation, () => $get(side, "name")), (w - 48)), ch(g, "dim"));
      bits = [$fmt("A%d D%d", [$attr(u, "attack"), u.defense])];
      if (($T(u.supports) || ($T(e.ranged) && (u.range > 1)))) {
        $n.append(bits, $fmt1("Rng %d", u.range));
      }
      if (($eq(u.side, e.side) && $T(e.moving))) {
        $n.append(bits, $fmt("MP %s/%d", [$n.rstrip($n.rstrip($fmt1("%.1f", u.mp), "0"), "."), u.max_mp]));
      } else {
        $n.append(bits, $add($fmt1("MP %d", u.max_mp), ($T(u.m2) ? $fmt1("+%d", u.m2) : "")));
      }
      $n.append(bits, $fmt("Steps %d/%d", [u.steps, u.max_steps]));
      s.text(tx, (y + 37), fit($n.join("  ", bits), (w - 48)), ch(g, "text"));
      flags = [];
      if ($T(u.disabled)) {
        $n.append(flags, "DISABLED");
      }
      if ($T(e.held(u))) {
        $n.append(flags, $fmt1("HELD TO TURN %d", $get(u.spec, "release")));
      }
      if ($T(u.oos)) {
        $n.append(flags, $fmt1("OUT OF %s", $n.upper($getattr(g.d, "SUPPLY_WORD", "supply"))));
      }
      if ($T(u.attacked)) {
        $n.append(flags, "attacked");
      }
      if ($T(u.fired)) {
        $n.append(flags, "fired");
      }
      if ($T(flags)) {
        $K(s.text, s, [($add(x, w) - 5), (y + 4), $n.join(", ", flags), ch(g, "red")], {align: "right"});
      }
      return null;
    },
    draw_hex: function (g, s, r, hx) {
      const self = this;
      let hid, swatch, x, y, w, h, e, t, name, costs, mc, c, sh, o, owner;
      hid = $req("hexgrid").hid;
      swatch = $req("terrain").swatch;
      {
        const $83 = r;
        const $84 = $u($83);
        x = $84[0];
        y = $84[1];
        w = $84[2];
        h = $84[3];
      }
      e = g.e;
      t = e.board.terrain(hx);
      s.blit(swatch(t, 16), (x + 6), (y + 6));
      s.frame((x + 5), (y + 5), 18, 18, [0, 0, 0]);
      name = e.place(hx);
      s.text((x + 28), (y + 4), fit(($eq(name, hid(hx)) ? $fmt("%s  %s", [hid(hx), $get(t, "name")]) : $fmt("%s  %s, %s", [hid(hx), name, $get(t, "name")])), (w - 32)), ch(g, "accent"));
      costs = [];
      for (const $85 of t.get("move", $d([])).items()) {
        const $86 = $u($85);
        mc = $86[0];
        c = $86[1];
        $n.append(costs, $fmt("%s %s", [mc, ((c == null) ? "-" : $fmt1("%g", c))]));
      }
      s.text((x + 28), (y + 15), fit(("Move: " + $or($n.join(", ", costs), () => "impassable")), (w - 32)), ch(g, "text"));
      sh = t.get("shift", 0);
      o = e.board.objectives.get(hx);
      if (($T(o) && $T(o.get("shift")))) {
        sh = $iadd(sh, $get(o, "shift"));
      }
      s.text((x + 28), (y + 26), $fmt1("Defence: %s", ($T(sh) ? $fmt("%+d column%s", [sh, (($b.abs(sh) === 1) ? "" : "s")]) : "no shift")), ch(g, "text"));
      if ($T(o)) {
        owner = e.control.get(hx);
        s.text((x + 28), (y + 37), fit($fmt("Objective, %d VP: %s", [$get(o, "vp"), ($T(owner) ? e.side_name(owner) : "nobody")]), (w - 32)), ch(g, "text"));
      }
      return null;
    },
    draw_odds: function (g, s, r) {
      const self = this;
      let x, y, w, h, e, play, o, sh, xx, res, cw, i, rr, good, bad, col;
      {
        const $87 = r;
        const $88 = $u($87);
        x = $88[0];
        y = $88[1];
        w = $88[2];
        h = $88[3];
      }
      e = g.e;
      play = $attr(g, "play");
      o = play.planned_odds();
      if ((o == null)) {
        return null;
      }
      s.text((x + 6), (y + 4), $fmt1("Attack on %s", fit(e.place(play.target), 120)), ch(g, "accent"));
      s.text((x + 6), (y + 15), $add($fmt("%d to %d  ", [$get(o, "att"), $get(o, "dfn")]), (($get(o, "col") >= 0) ? $fmt1("= %s", $get($attr(e, "columns"), $get(o, "col"))) : "(too low)")), ch(g, "text"));
      sh = $n.join(", ", (($89) => {
        const $r = [];
        let n, why;
        for (const $90 of $89) {
          const $91 = $u($90);
          n = $91[0];
          why = $91[1];
          $r.push($fmt("%+d %s", [n, why]));
        }
        return $r;
      })($get(o, "shifts")));
      if ($T($get(o, "notes"))) {
        sh = $add(($T(sh) ? (sh + ", ") : ""), $n.join(", ", (($92) => {
          const $r = [];
          let n;
          for (const $93 of $92) {
            n = $93;
            $r.push(((n === "river") ? "river: half" : n));
          }
          return $r;
        })($get(o, "notes"))));
      }
      s.text((x + 6), (y + 26), fit(($T(sh) ? sh : "no shifts"), (w - 12)), ch(g, "dim"));
      if (($get(o, "final") < 0)) {
        s.text((x + 6), (y + 37), "Odds too low to attack.", ch(g, "red"));
        return null;
      }
      s.text((x + 6), (y + 37), $get(o, "label"), ch(g, "accent"));
      xx = (((x + 6) + font.width($get(o, "label"))) + 6);
      res = e.outcomes($get(o, "final"));
      cw = Math.floor(((w - (xx - x)) - 4) / Math.max(1, $b.len(res)));
      { let $94n = 0; for (const $94 of res) {
        i = $94n++;
        rr = $94;
        good = $or($get(rr, "d"), () => $or($get(rr, "de"), () => $get(rr, "retreat")));
        bad = $or($get(rr, "a"), () => $get(rr, "ae"));
        col = (($T(good) && !$T(bad)) ? rgb("#80e080") : (($T(bad) && !$T(good)) ? rgb("#ff8060") : ch(g, "text")));
        s.text((xx + (i * cw)), (y + 37), $fmt("%d:%s", [(i + 1), $get(rr, "text")]), col);
      } }
      if ($T(o.get("backing"))) {
        $K(s.text, s, [($add(x, w) - 5), (y + 4), "+guns", ch(g, "dim")], {align: "right"});
      }
      return null;
    },
  });
  UnitInfo = widget("unit")(UnitInfo);
  $M.UnitInfo = UnitInfo;
  Orders = $class("Orders", Widget, {
    width: function (g, h) {
      const self = this;
      let extra;
      extra = $or($getattr(g.d, "BUILDS", null), () => $getattr(g.d, "ACTIONS", null));
      return ($T(extra) ? 186 : 150);
    },
    buttons: function (g) {
      const self = this;
      let play;
      play = $attr(g, "play");
      if ((play == null)) {
        return [];
      }
      return play.buttons();
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, bs, cols, rows, bh;
      {
        const $96 = r;
        const $97 = $u($96);
        x = $97[0];
        y = $97[1];
        w = $97[2];
        h = $97[3];
      }
      panel(g, s, r);
      bs = self.buttons(g);
      cols = (($b.len(bs) <= 4) ? 2 : 3);
      rows = Math.max(1, Math.floor((($b.len(bs) + cols) - 1) / cols));
      bh = Math.min(15, Math.floor(((h - 6) - (2 * (rows - 1))) / rows));
      self.rects = $K(draw_buttons, null, [g, s, bs, (x + 4), (y + 4), (w - 8), bh], {cols: cols});
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      let v;
      v = hit($getattr(self, "rects", []), x, y);
      if ((v != null)) {
        g.sound.play("click");
        $attr(g, "play").order(v);
      }
      return true;
    },
  });
  Orders = widget("orders")(Orders);
  $M.Orders = Orders;
  Log = $class("Log", Widget, {
    flex: true,
    width: function (g, h) {
      const self = this;
      return 120;
    },
    height: function (g, w) {
      const self = this;
      return 36;
    },
    draw: function (g, s, r) {
      const self = this;
      let x, y, w, h, n, lines, m, yy, i, ln, col;
      {
        const $98 = r;
        const $99 = $u($98);
        x = $99[0];
        y = $99[1];
        w = $99[2];
        h = $99[3];
      }
      panel(g, s, r);
      n = Math.max(1, Math.floor((h - 6) / 10));
      lines = [];
      for (const $100 of g.e.log(g.viewer(), 12)) {
        m = $100;
        lines = $iadd(lines, font.wrap(m, (w - 10)));
      }
      lines = $slice(lines, -n);
      yy = ((y + 3) + ((n - $b.len(lines)) * 10));
      { let $101n = 0; for (const $101 of lines) {
        i = $101n++;
        ln = $101;
        col = ((i === ($b.len(lines) - 1)) ? ch(g, "text") : ch(g, "dim"));
        s.text((x + 5), yy, ln, col);
        yy = (yy + 10);
      } }
      return null;
    },
    tap: function (g, x, y, r) {
      const self = this;
      g.show_log();
      return true;
    },
  });
  Log = widget("log")(Log);
  $M.Log = Log;
  WIDE = [640, 480];
  $M.WIDE = WIDE;
  UPRIGHT = [360, 600];
  $M.UPRIGHT = UPRIGHT;
  screen_size = (win_w, win_h, scales = null) => {
    let portrait, mw, mh, W, H, sc, f;
    portrait = $gt(win_h, $mul(win_w, 1.05));
    {
      const $102 = ($T(portrait) ? UPRIGHT : WIDE);
      const $103 = $u($102);
      mw = $103[0];
      mh = $103[1];
    }
    if ($T(scales)) {
      sc = $get(scales, 0);
      for (const $104 of scales) {
        f = $104;
        if ((((win_w / f) >= mw) && ((win_h / f) >= mh))) {
          sc = f;
        }
      }
    } else {
      sc = Math.max(1.0, Math.min((win_w / mw), (win_h / mh)));
      if ((sc >= 2)) {
        sc = ($b.int($mul(sc, 2)) / 2);
      }
    }
    W = $max2(mw, Math.trunc((win_w / sc)));
    H = $max2(mh, Math.trunc((win_h / sc)));
    return [sc, [W, H], portrait];
  };
  $M.screen_size = screen_size;
  Layout = $class("Layout", null, {
    __init__: $f(function (g, portrait = false, size = null) {
      const self = this;
      let d, right, bottom, W, H, rw, side_h, y, row;
      self.portrait = portrait;
      d = $getattr(g.d, "PANELS", $d([]));
      right = d.get("right", ["date", "weather", "victory", "objectives", "phase", "scroll"]);
      bottom = d.get("bottom", ["unit", "orders", "log"]);
      self.items = [];
      if (!$T(portrait)) {
        {
          const $105 = ($T(size) ? size : [640, 480]);
          const $106 = $u($105);
          W = $106[0];
          H = $106[1];
        }
        { const $107 = $max2(W, $get(WIDE, 0)), $108 = $max2(H, $get(WIDE, 1));
          W = $107;
          H = $108;
        }
        { const $109 = W, $110 = H;
          self.W = $109;
          self.H = $110;
        }
        self.bar = [0, 0, W, 13];
        rw = ($T(right) ? Math.max(64, Math.min(110, (64 + Math.floor((W - 640) / 10)))) : 0);
        self.map = [3, 16, (((W - 6) - rw) - ($T(right) ? 3 : 0)), (H - 74)];
        self.column(g, right, [((W - 3) - rw), 16, rw, (H - 19)]);
        self.row(g, bottom, [3, (H - 55), $get(self.map, 2), 52]);
      } else {
        {
          const $111 = ($T(size) ? size : [360, 640]);
          const $112 = $u($111);
          W = $112[0];
          H = $112[1];
        }
        { const $113 = $max2(W, $get(UPRIGHT, 0)), $114 = $max2(H, $get(UPRIGHT, 1));
          W = $113;
          H = $114;
        }
        { const $115 = W, $116 = H;
          self.W = $115;
          self.H = $116;
        }
        self.bar = [0, 0, W, 13];
        side_h = Math.max(110, Math.min(200, Math.floor(H / 4)));
        self.map = [2, 15, (W - 4), ((((((H - 15) - 3) - 52) - 3) - 37) - side_h)];
        y = ($add($get(self.map, 1), $get(self.map, 3)) + 3);
        row = (($117) => {
          const $r = [];
          let n;
          for (const $118 of $117) {
            n = $118;
            if (!((n !== "log"))) continue;
            $r.push(n);
          }
          return $r;
        })(bottom);
        self.row(g, row, [2, y, (W - 4), 52]);
        y = (y + 55);
        if ($in("log", bottom)) {
          $n.append(self.items, [$get(WIDGETS, "log")(), [2, y, (W - 4), 34]]);
          y = (y + 37);
        }
        self.columns(g, right, [2, y, (W - 4), ((self.H - y) - 2)]);
      }
      return null;
    }, ["g", "portrait", "size"]),
    make: function (name) {
      const self = this;
      let cls;
      cls = WIDGETS.get(name);
      if ((cls == null)) {
        throw $err("KeyError", $fmt1("no widget %r", name));
      }
      return cls();
    },
    column: $f(function (g, names, r) {
      const self = this;
      let x, y, w, h, ws, fixed, flex, extra, wd, hh;
      {
        const $119 = r;
        const $120 = $u($119);
        x = $120[0];
        y = $120[1];
        w = $120[2];
        h = $120[3];
      }
      ws = (($121) => {
        const $r = [];
        let n;
        for (const $122 of $121) {
          n = $122;
          $r.push(self.make(n));
        }
        return $r;
      })(names);
      fixed = $b.sum((($123) => {
        const $r = [];
        let wd;
        for (const $124 of $123) {
          wd = $124;
          if (!(!$T(wd.flex))) continue;
          $r.push((wd.height(g, w) + 3));
        }
        return $r;
      })(ws));
      flex = (($125) => {
        const $r = [];
        let wd;
        for (const $126 of $125) {
          wd = $126;
          if (!$T(wd.flex)) continue;
          $r.push(wd);
        }
        return $r;
      })(ws);
      extra = Math.max(0, ($sub(h, fixed) - (3 * $b.len(flex))));
      for (const $127 of ws) {
        wd = $127;
        hh = ($T(wd.flex) ? Math.floor(extra / $b.len(flex)) : wd.height(g, w));
        if ($T(wd.flex)) {
          hh = (($b.len(flex) > 1) ? $min2(hh, $max2(wd.height(g, w), 20)) : hh);
        }
        $n.append(self.items, [wd, [x, y, w, hh]]);
        y = (y + (hh + 3));
      }
      return null;
    }, ["g", "names", "r"]),
    row: function (g, names, r) {
      const self = this;
      let x, y, w, h, ws, fixed, flex, extra, wd, ww;
      {
        const $128 = r;
        const $129 = $u($128);
        x = $129[0];
        y = $129[1];
        w = $129[2];
        h = $129[3];
      }
      ws = (($130) => {
        const $r = [];
        let n;
        for (const $131 of $130) {
          n = $131;
          $r.push(self.make(n));
        }
        return $r;
      })(names);
      fixed = $b.sum((($132) => {
        const $r = [];
        let wd;
        for (const $133 of $132) {
          wd = $133;
          if (!(!$T(wd.flex))) continue;
          $r.push((wd.width(g, h) + 3));
        }
        return $r;
      })(ws));
      flex = (($134) => {
        const $r = [];
        let wd;
        for (const $135 of $134) {
          wd = $135;
          if (!$T(wd.flex)) continue;
          $r.push(wd);
        }
        return $r;
      })(ws);
      extra = Math.max(0, (($sub(w, fixed) + (!$T(flex) ? 3 : 0)) - (3 * $b.len(flex))));
      for (const $136 of ws) {
        wd = $136;
        ww = ($T(wd.flex) ? Math.floor(extra / $b.len(flex)) : wd.width(g, h));
        if ((!$T(flex) && (wd === $get(ws, -1)))) {
          ww = $sub($add($get(r, 0), w), x);
        }
        $n.append(self.items, [wd, [x, y, ww, h]]);
        x = (x + (ww + 3));
      }
      return null;
    },
    columns: function (g, names, r) {
      const self = this;
      let x0, y0, w, h, ncol, cw, cols, hs, n, i, col, wd, want, x, y, total, spare, flex, c, wh;
      {
        const $137 = r;
        const $138 = $u($137);
        x0 = $138[0];
        y0 = $138[1];
        w = $138[2];
        h = $138[3];
      }
      ncol = (($b.len(names) > 3) ? 4 : Math.max(1, $b.len(names)));
      cw = Math.floor((w - (3 * (ncol - 1))) / ncol);
      cols = (() => {
        const $r = [];
        let _;
        for (let $140 = 0, $140e = ncol; $140 < $140e; $140 += 1) {
          _ = $140;
          $r.push([]);
        }
        return $r;
      })();
      hs = $mul([0], ncol);
      for (const $141 of names) {
        n = $141;
        wd = self.make(n);
        want = (!$T(wd.flex) ? wd.height(g, cw) : 60);
        i = $b.min($b.range(ncol), ((k) => $get(hs, k)), null);
        $n.append($get(cols, i), [wd, want]);
        { const $142 = hs, $143 = i; $set($142, $143, ($get($142, $143) + (want + 3))); }
      }
      { let $144n = 0; for (const $144 of cols) {
        i = $144n++;
        col = $144;
        x = $add(x0, $mul(i, (cw + 3)));
        y = y0;
        total = ($b.sum((($145) => {
          const $r = [];
          let _, wh;
          for (const $146 of $145) {
            const $147 = $u($146);
            _ = $147[0];
            wh = $147[1];
            $r.push(wh);
          }
          return $r;
        })(col)) + (3 * ($b.len(col) - 1)));
        spare = (h - total);
        flex = (($148) => {
          const $r = [];
          let c;
          for (const $149 of $148) {
            c = $149;
            if (!($T($get(c, 0).flex))) continue;
            $r.push(c);
          }
          return $r;
        })(col);
        for (const $150 of col) {
          c = $150;
          if (($T($get(c, 0).flex) && (spare > 0))) {
            { const $151 = c, $152 = 1; $set($151, $152, ($get($151, $152) + Math.floor(spare / $b.len(flex)))); }
          }
        }
        for (const $153 of col) {
          const $154 = $u($153);
          wd = $154[0];
          wh = $154[1];
          wh = $min2(wh, $sub($add(y0, h), y));
          if ((wh > 8)) {
            $n.append(self.items, [wd, [x, y, cw, wh]]);
          }
          y = (y + (wh + 3));
        }
      } }
      return null;
    },
    widget_at: function (x, y) {
      const self = this;
      let wd, r, rx, ry, rw, rh;
      for (const $155 of self.items) {
        const $156 = $u($155);
        wd = $156[0];
        r = $156[1];
        {
          const $157 = r;
          const $158 = $u($157);
          rx = $158[0];
          ry = $158[1];
          rw = $158[2];
          rh = $158[3];
        }
        if ((($le(rx, x) && $lt(x, $add(rx, rw))) && ($le(ry, y) && $lt(y, $add(ry, rh))))) {
          return [wd, r];
        }
      }
      return [null, null];
    },
  });
  $M.Layout = Layout;
},
sound($req, $M) {
  let atexit, json, math, os, random, shutil, struct, subprocess, sys, threading, time, wave, zlib, RATE, _env, tone, noise, hooves, ring, swords, twang, whoosh, bows, seq, mixdown, EFFECTS, MUSIC_VOLUME, NOTE_STEPS, note_number, freq_of, chord_note, synth_note, synth_drum, render_tune, Silent;
  $M.atexit = atexit;
  json = $req("json");
  $M.json = json;
  math = $req("math");
  $M.math = math;
  os = $req("os");
  $M.os = os;
  random = $req("random");
  $M.random = random;
  $M.shutil = shutil;
  $M.struct = struct;
  $M.subprocess = subprocess;
  $M.sys = sys;
  $M.threading = threading;
  $M.time = time;
  $M.wave = wave;
  $M.zlib = zlib;
  RATE = 22050;
  $M.RATE = RATE;
  _env = (n, attack = 0.005, release = 0.08) => {
    let a, r, out, i, v;
    a = Math.max(1, $b.int($mul(attack, RATE)));
    r = Math.max(1, $b.int($mul(release, RATE)));
    out = [];
    for (let $1 = 0, $1e = n; $1 < $1e; $1 += 1) {
      i = $1;
      v = 1.0;
      if ((i < a)) {
        v = (i / a);
      }
      if ((i > (n - r))) {
        v = Math.min(v, ((n - i) / r));
      }
      $n.append(out, v);
    }
    return out;
  };
  $M._env = _env;
  tone = $f((freq, dur, wave_ = "square", vol = 0.3, slide = 0.0, duty = 0.5) => {
    let n, env, out, ph, i, f, p, v;
    n = $b.int($mul(dur, RATE));
    env = _env(n);
    out = [];
    ph = 0.0;
    for (let $2 = 0, $2e = n; $2 < $2e; $2 += 1) {
      i = $2;
      f = (freq + ($mul(slide, i) / n));
      ph = (ph + (f / RATE));
      p = $modn(ph, 1.0);
      if ((wave_ === "square")) {
        v = ((p < duty) ? 1.0 : -1.0);
      } else if ((wave_ === "tri")) {
        v = ((4 * Math.abs((p - 0.5))) - 1);
      } else if ((wave_ === "saw")) {
        v = ((2 * p) - 1);
      } else {
        v = math.sin(((2 * math.pi) * p));
      }
      $n.append(out, $mul($mul(v, vol), $get(env, i)));
    }
    return out;
  }, ["freq", "dur", "wave_", "vol", "slide", "duty"]);
  $M.tone = tone;
  noise = (dur, vol = 0.3, decay = 6.0, seed = 1, lowpass = 0.5) => {
    let rng, n, out, last, i, v;
    rng = random.Random(seed);
    n = $b.int($mul(dur, RATE));
    out = [];
    last = 0.0;
    for (let $3 = 0, $3e = n; $3 < $3e; $3 += 1) {
      i = $3;
      v = rng.uniform(-1, 1);
      last = (last + $mul((v - last), lowpass));
      $n.append(out, $mul($mul(last, vol), math.exp(((-decay * i) / n))));
    }
    return out;
  };
  $M.noise = noise;
  hooves = (strides = 3) => {
    let out, s, b, k, clop;
    out = [];
    for (let $4 = 0, $4e = strides; $4 < $4e; $4 += 1) {
      s = $4;
      for (let $5 = 0, $5e = 3; $5 < $5e; $5 += 1) {
        b = $5;
        k = ((s * 3) + b);
        clop = mixdown(noise(0.03, 0.25, 16, k, 0.3), tone((480 - (40 * b)), 0.04, "sine", 0.3, -150));
        out = $iadd(out, $add(clop, $mul([0.0], Math.trunc((RATE * 0.06)))));
      }
      out = $iadd(out, $mul([0.0], Math.trunc((RATE * 0.12))));
    }
    return out;
  };
  $M.hooves = hooves;
  ring = (freqs, dur, vol = 0.2, decay = 10.0) => {
    let n, out, i, t, v;
    n = $b.int($mul(dur, RATE));
    out = [];
    for (let $6 = 0, $6e = n; $6 < $6e; $6 += 1) {
      i = $6;
      t = (i / RATE);
      v = $b.sum((($7) => {
        const $r = [];
        let k, f;
        for (const $8 of $7) {
          const $9 = $u($8);
          k = $9[0];
          f = $9[1];
          $r.push(((math.sin($mul($mul((2 * math.pi), f), t)) * math.exp(((-decay * (1 + $mul(k, 0.4))) * t))) / (k + 1)));
        }
        return $r;
      })($b.enumerate(freqs)));
      $n.append(out, $mul(v, vol));
    }
    return out;
  };
  $M.ring = ring;
  swords = (clashes = 4) => {
    let rng, out, k, f, clash;
    rng = random.Random(11);
    out = [];
    for (let $10 = 0, $10e = clashes; $10 < $10e; $10 += 1) {
      k = $10;
      f = rng.uniform(1700, 2300);
      clash = mixdown(noise(0.03, 0.5, 18, (k + 20), 0.9), ring([f, $mul(f, 1.47), $mul(f, 2.09), $mul(f, 2.76)], 0.3, 0.2, 9));
      out = $iadd(out, $slice(clash, null, $b.int($mul(RATE, rng.uniform(0.12, 0.22)))));
    }
    return out;
  };
  $M.swords = swords;
  twang = (freq, dur, vol = 0.3, decay = 9.0) => {
    let n, out, ph, i, t, v;
    n = $b.int($mul(dur, RATE));
    out = [];
    ph = 0.0;
    for (let $11 = 0, $11e = n; $11 < $11e; $11 += 1) {
      i = $11;
      t = (i / RATE);
      ph = (ph + ($mul(freq, (1 + (0.06 * math.exp((-30 * t))))) / RATE));
      v = $b.sum((($12) => {
        const $r = [];
        let h;
        for (const $13 of $12) {
          h = $13;
          $r.push(((math.sin($mul(((2 * math.pi) * ph), h)) * math.exp($mul($mul(-decay, h), t))) / h));
        }
        return $r;
      })([1, 2, 3, 4]));
      $n.append(out, $mul(v, vol));
    }
    return out;
  };
  $M.twang = twang;
  whoosh = (dur, vol = 0.15, seed = 3) => {
    let rng, n, out, last, i;
    rng = random.Random(seed);
    n = $b.int($mul(dur, RATE));
    out = [];
    last = 0.0;
    for (let $14 = 0, $14e = n; $14 < $14e; $14 += 1) {
      i = $14;
      last = (last + ((rng.uniform(-1, 1) - last) * (0.08 + ((0.25 * i) / n))));
      $n.append(out, $mul($mul(last, vol), math.sin(((math.pi * i) / n))));
    }
    return out;
  };
  $M.whoosh = whoosh;
  bows = (n = 3) => {
    let out, k, pluck;
    out = [];
    for (let $15 = 0, $15e = n; $15 < $15e; $15 += 1) {
      k = $15;
      pluck = mixdown(noise(0.01, 0.35, 30, (k + 40), 0.8), twang((150 + (22 * k)), 0.25, 0.28));
      out = mixdown(($T(out) ? out : [0.0]), $add($mul([0.0], Math.trunc(((RATE * 0.07) * k))), pluck));
    }
    return mixdown(out, $add($mul([0.0], Math.trunc((RATE * 0.06))), whoosh(0.4, 0.5)));
  };
  $M.bows = bows;
  seq = (...parts) => {
    let out, p;
    out = [];
    for (const $16 of parts) {
      p = $16;
      $n.extend(out, p);
    }
    return out;
  };
  $M.seq = seq;
  mixdown = (...tracks) => {
    let n;
    n = $b.max((($17) => {
      const $r = [];
      let t;
      for (const $18 of $17) {
        t = $18;
        $r.push($b.len(t));
      }
      return $r;
    })(tracks));
    return (() => {
      const $r = [];
      let i;
      for (let $20 = 0, $20e = n; $20 < $20e; $20 += 1) {
        i = $20;
        $r.push($b.sum((($21) => {
          const $r = [];
          let t;
          for (const $22 of $21) {
            t = $22;
            if (!((i < $b.len(t)))) continue;
            $r.push($get(t, i));
          }
          return $r;
        })(tracks)));
      }
      return $r;
    })();
  };
  $M.mixdown = mixdown;
  EFFECTS = $d(["click", (() => $K(tone, null, [880, 0.03, "square", 0.1], {duty: 0.25})), "select", (() => seq($K(tone, null, [660, 0.03, "square", 0.12], {duty: 0.25}), $K(tone, null, [990, 0.04, "square", 0.12], {duty: 0.25}))), "move", (() => seq(...(() => {
    const $r = [];
    let k;
    for (let $24 = 0, $24e = 3; $24 < $24e; $24 += 1) {
      k = $24;
      $r.push($add(noise(0.05, 0.25, 8, k, 0.12), $mul([0.0], 600)));
    }
    return $r;
  })())), "tracks", (() => mixdown(seq(...(() => {
    const $r = [];
    let k;
    for (let $26 = 0, $26e = 6; $26 < $26e; $26 += 1) {
      k = $26;
      $r.push($add(noise(0.04, 0.3, 5, k, 0.3), $mul([0.0], 300)));
    }
    return $r;
  })()), tone(55, 0.42, "saw", 0.12))), "hooves", (() => hooves()), "swords", (() => swords()), "bow", (() => bows()), "gun", (() => mixdown(noise(0.5, 0.6, 7, 4, 0.35), tone(70, 0.35, "sine", 0.5, -40))), "boom", (() => mixdown(noise(0.9, 0.7, 4, 7, 0.2), tone(50, 0.8, "sine", 0.6, -30))), "rifle", (() => seq(...(() => {
    const $r = [];
    let k;
    for (let $28 = 0, $28e = 5; $28 < $28e; $28 += 1) {
      k = $28;
      $r.push($add(noise(0.06, 0.4, 12, k, 0.7), $mul([0.0], 1200)));
    }
    return $r;
  })())), "lose", (() => tone(300, 0.6, "square", 0.15, -220, 0.3)), "bugle", (() => seq(...(($29) => {
    const $r = [];
    let k, d;
    for (const $30 of $29) {
      const $31 = $u($30);
      k = $31[0];
      d = $31[1];
      $r.push($K(tone, null, [(392 * Math.pow(2, (k / 12))), d, "square", 0.18], {duty: 0.3}));
    }
    return $r;
  })([[0, 0.12], [5, 0.12], [9, 0.12], [12, 0.3], [9, 0.12], [12, 0.45]]))), "turn", (() => seq(tone(523, 0.08, "tri", 0.3), tone(784, 0.14, "tri", 0.3))), "nope", (() => seq(tone(200, 0.08, "square", 0.15), tone(150, 0.12, "square", 0.15)))]);
  $M.EFFECTS = EFFECTS;
  MUSIC_VOLUME = 0.7;
  $M.MUSIC_VOLUME = MUSIC_VOLUME;
  NOTE_STEPS = $d(["C", 0, "D", 2, "E", 4, "F", 5, "G", 7, "A", 9, "B", 11]);
  $M.NOTE_STEPS = NOTE_STEPS;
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
    let minor, root;
    if (!$in($get(token, 0), "RTF")) {
      return note_number(token);
    }
    minor = $n.endswith(chord, "m");
    root = note_number($add(($T(minor) ? $slice(chord, null, -1) : chord), $get(token, 1)));
    return $add(root, $get($d(["R", 0, "T", ($T(minor) ? 3 : 4), "F", 7]), $get(token, 0)));
  };
  $M.chord_note = chord_note;
  synth_note = (buf, start, n, freq, wave_, duty, gain) => {
    let att, rel, ph, k, env, v;
    att = Math.trunc((0.004 * RATE));
    rel = Math.max(1, Math.min(Math.trunc((0.025 * RATE)), Math.floor(n / 3)));
    ph = 0.0;
    for (let $32 = 0, $32e = $min2(n, ($b.len(buf) - start)); $32 < $32e; $32 += 1) {
      k = $32;
      if ((wave_ === "sine")) {
        ph = (ph + ($mul(freq, (1 + (0.006 * math.sin(((((2 * math.pi) * 5) * k) / RATE))))) / RATE));
        v = math.sin(((2 * math.pi) * ph));
      } else {
        ph = $modn(($mul(k, freq) / RATE), 1.0);
        if ((wave_ === "square")) {
          v = ((ph < duty) ? 1.0 : -1.0);
        } else {
          v = ((ph < 0.5) ? ((4 * ph) - 1) : (3 - (4 * ph)));
        }
      }
      env = $mul(gain, (1 - ((0.3 * k) / n)));
      if ((k < att)) {
        env = $mul(env, (k / att));
      } else if ((k > (n - rel))) {
        env = $mul(env, ((n - k) / rel));
      }
      { const $33 = buf, $34 = (start + k); $set($33, $34, $iadd($get($33, $34), $mul(v, env))); }
    }
    return null;
  };
  $M.synth_note = synth_note;
  synth_drum = (buf, start, kind, rng) => {
    let n, gain, a, y, x_prev, k, x, t;
    if ((kind === "k")) {
      n = Math.trunc((0.12 * RATE));
      for (let $35 = 0, $35e = $min2(n, ($b.len(buf) - start)); $35 < $35e; $35 += 1) {
        k = $35;
        t = (k / RATE);
        { const $36 = buf, $37 = (start + k); $set($36, $37, ($get($36, $37) + ((0.35 * Math.pow((1 - (k / n)), 2)) * math.sin(((2 * math.pi) * ((110 * t) - ((160 * t) * t))))))); }
      }
      return null;
    }
    {
      const $38 = ((kind === "s") ? [Math.trunc((0.11 * RATE)), 0.12, 0.75] : [Math.trunc((0.03 * RATE)), 0.06, 0.95]);
      const $39 = $u($38);
      n = $39[0];
      gain = $39[1];
      a = $39[2];
    }
    {
      const $40 = 0.0;
      y = $40;
      x_prev = $40;
    }
    for (let $41 = 0, $41e = $min2(n, ($b.len(buf) - start)); $41 < $41e; $41 += 1) {
      k = $41;
      x = rng.uniform(-1, 1);
      y = $mul(a, $sub($add(y, x), x_prev));
      x_prev = x;
      { const $42 = buf, $43 = (start + k); $set($42, $43, $iadd($get($42, $43), $mul($mul(y, gain), Math.pow((1 - (k / n)), 2)))); }
    }
    return null;
  };
  $M.synth_drum = synth_drum;
  render_tune = (tune) => {
    let step, chords, bar, nsteps, buf, play, melody, wave_, duty, gain, pattern, rng, i, t, pat;
    step = Math.trunc(((RATE * 60) / $get(tune, "tempo")));
    chords = $n.split($get(tune, "chords"));
    bar = $get(tune, "bar");
    nsteps = $mul($b.len(chords), bar);
    buf = $mul([0.0], ($mul(nsteps, step) + $b.int($mul(RATE, tune.get("tail", 0)))));
    play = (tokens, wave_, duty, gain, pitch) => {
      let i, j;
      i = 0;
      while ((i < $b.len(tokens))) {
        j = (i + 1);
        while (((j < $b.len(tokens)) && ($get(tokens, j) === "-"))) {
          j = (j + 1);
        }
        if (!$in($get(tokens, i), ".-")) {
          synth_note(buf, (i * step), ((j - i) * step), freq_of(pitch(i, $get(tokens, i))), wave_, duty, gain);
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
      const $44 = $get(tune, "lead");
      const $45 = $u($44);
      wave_ = $45[0];
      duty = $45[1];
      gain = $45[2];
    }
    play(melody, wave_, duty, gain, ((i, t) => note_number(t)));
    for (const $46 of tune.get("voices", [])) {
      const $47 = $u($46);
      wave_ = $47[0];
      duty = $47[1];
      gain = $47[2];
      pattern = $47[3];
      pat = $n.split(pattern);
      if (($b.len(pat) !== bar)) {
        throw $err("ValueError", $fmt1("voice %r is not a bar long", pattern));
      }
      play($mul(pat, $b.len(chords)), wave_, duty, gain, ((i, t) => chord_note($get(chords, Math.floor(i / bar)), t)));
    }
    rng = random.Random(1);
    { let $48n = 0; for (const $48 of $mul($n.split(tune.get("drums", "")), $b.len(chords))) {
      i = $48n++;
      t = $48;
      if ((t !== ".")) {
        synth_drum(buf, (i * step), t, rng);
      }
    } }
    return (($49) => {
      const $r = [];
      let v;
      for (const $50 of $49) {
        v = $50;
        $r.push($mul(v, MUSIC_VOLUME));
      }
      return $r;
    })(buf);
  };
  $M.render_tune = render_tune;
  Silent = $class("Silent", null, {
    on: false,
    music_on: false,
    available: false,
    has_music: false,
    play: function (name) {
      const self = this;
      return null;
    },
    prepare_music: function (music) {
      const self = this;
      return null;
    },
    set_tune: function (name) {
      const self = this;
      return null;
    },
    sting: function (name) {
      const self = this;
      return null;
    },
    tick: function () {
      const self = this;
      return null;
    },
    stop: function () {
      const self = this;
      return null;
    },
  });
  $M.Silent = Silent;
},
game($req, $M) {
  let json, os, random, Surface, rgb, mix, font, Engine, ai_class, MapView, hid, parse, distance, widgets, Layout, draw_buttons, hit, fit, ch, home_dir, SPEEDS, SKILLS, Mode, Dialog, Covering, DropMenu, TitleMode, PlayMode, MoveAnim, Boom, Popup, Game, BuildMenu, Charts, crt_key, HELP;
  json = $req("json");
  $M.json = json;
  os = $req("os");
  $M.os = os;
  random = $req("random");
  $M.random = random;
  Surface = $req("gfx").Surface;
  rgb = $req("gfx").rgb;
  mix = $req("gfx").mix;
  $M.Surface = Surface;
  $M.rgb = rgb;
  $M.mix = mix;
  font = $req("font");
  $M.font = font;
  Engine = $req("rules").Engine;
  $M.Engine = Engine;
  ai_class = $req("ai").ai_class;
  $M.ai_class = ai_class;
  MapView = $req("view").MapView;
  $M.MapView = MapView;
  hid = $req("hexgrid").hid;
  parse = $req("hexgrid").parse;
  distance = $req("hexgrid").distance;
  $M.hid = hid;
  $M.parse = parse;
  $M.distance = distance;
  widgets = $req("widgets");
  $M.widgets = widgets;
  Layout = $req("widgets").Layout;
  draw_buttons = $req("widgets").draw_buttons;
  hit = $req("widgets").hit;
  fit = $req("widgets").fit;
  ch = $req("widgets").ch;
  $M.Layout = Layout;
  $M.draw_buttons = draw_buttons;
  $M.hit = hit;
  $M.fit = fit;
  $M.ch = ch;
  home_dir = $req("grognard").home_dir;
  $M.home_dir = home_dir;
  SPEEDS = [["Slow", 0.14, 0.55], ["Normal", 0.07, 0.22], ["Fast", 0.025, 0.03]];
  $M.SPEEDS = SPEEDS;
  SKILLS = [["Easy", 0.3], ["Normal", 1.0], ["Hard", 1.8]];
  $M.SKILLS = SKILLS;
  Mode = $class("Mode", null, {
    covers: false,
    draw: function (g, s) {
      const self = this;
      return null;
    },
    key: function (g, k) {
      const self = this;
      return null;
    },
    tap: function (g, x, y) {
      const self = this;
      return null;
    },
    update: function (g, dt) {
      const self = this;
      return null;
    },
  });
  $M.Mode = Mode;
  Dialog = $class("Dialog", Mode, {
    __init__: $f(function (title, pages, buttons = null, on_choose = null, width = 380, draw_extra = null, extra_h = 0) {
      const self = this;
      self.title = title;
      self.pages = (Array.isArray(pages) ? pages : [pages]);
      self.buttons = ($T(buttons) ? buttons : [["OK", "ok"]]);
      self.on_choose = on_choose;
      self.page = 0;
      self.width = width;
      self.rects = [];
      self.draw_extra = draw_extra;
      self.extra_h = extra_h;
      return null;
    }, ["title", "pages", "buttons", "on_choose", "width", "draw_extra", "extra_h"]),
    box: function (g) {
      const self = this;
      let W, H, w, lines, p, h;
      { const $1 = g.layout.W, $2 = g.layout.H;
        W = $1;
        H = $2;
      }
      w = $min2($attr(self, "width"), (W - 16));
      lines = [];
      for (const $3 of $n.split($get(self.pages, self.page), "\n")) {
        p = $3;
        lines = $iadd(lines, ($T(p) ? font.wrap(p, (w - 24)) : [""]));
      }
      h = (((30 + $mul($b.len(lines), font.LINE)) + 28) + self.extra_h);
      h = Math.min(h, (H - 20));
      return [Math.floor($sub(W, w) / 2), Math.floor((H - h) / 2), w, h, lines];
    },
    draw: function (g, s) {
      const self = this;
      let x, y, w, h, lines, yy, ln, bs, bw;
      {
        const $4 = self.box(g);
        const $5 = $u($4);
        x = $5[0];
        y = $5[1];
        w = $5[2];
        h = $5[3];
        lines = $5[4];
      }
      s.rect((x + 4), (y + 4), w, h, [0, 0, 0]);
      s.rect(x, y, w, h, ch(g, "panel"));
      s.bevel(x, y, w, h, ch(g, "light"), ch(g, "dark"), 2);
      s.rect((x + 2), (y + 2), (w - 4), 14, ch(g, "bar"));
      $K(s.text, s, [(x + Math.floor(w / 2)), (y + 4), self.title, ch(g, "bar_text")], {align: "center"});
      yy = (y + 22);
      for (const $7 of lines) {
        ln = $7;
        if ((yy > (($add(y, h) - 40) - self.extra_h))) {
          break;
        }
        s.text((x + 12), yy, ln, ch(g, "text"));
        yy = (yy + font.LINE);
      }
      if ($T(self.draw_extra)) {
        self.draw_extra(g, s, [(x + 12), (($add(y, h) - 26) - self.extra_h), (w - 24), self.extra_h]);
      }
      bs = [];
      if ((self.page > 0)) {
        $n.append(bs, ["Back", "_back"]);
      }
      if ((self.page < ($b.len(self.pages) - 1))) {
        $n.append(bs, ["Next", "_next"]);
      } else {
        bs = $iadd(bs, $attr(self, "buttons"));
      }
      bw = Math.min((w - 16), (90 * $b.len(bs)));
      self.rects = draw_buttons(g, s, bs, (x + Math.floor((w - bw) / 2)), ($add(y, h) - 22), bw, 15);
      if (($b.len(self.pages) > 1)) {
        $K(s.text, s, [($add(x, w) - 8), (y + 4), $fmt("%d/%d", [(self.page + 1), $b.len(self.pages)]), ch(g, "dim")], {align: "right"});
      }
      return null;
    },
    choose: function (g, v) {
      const self = this;
      if ((v === "_next")) {
        self.page = (self.page + 1);
      } else if ((v === "_back")) {
        self.page = (self.page - 1);
      } else {
        $n.pop(g, self);
        if ($T(self.on_choose)) {
          self.on_choose(v);
        }
      }
      g.dirty = true;
      return null;
    },
    key: function (g, k) {
      const self = this;
      let label, v;
      if ((k === "enter" || k === "space" || k === "right")) {
        if ((self.page < ($b.len(self.pages) - 1))) {
          self.choose(g, "_next");
        } else if ((($b.len($attr(self, "buttons")) === 1) || (k !== "right"))) {
          self.choose(g, $get($get($attr(self, "buttons"), 0), 1));
        }
      } else if (((k === "left") && (self.page > 0))) {
        self.choose(g, "_back");
      } else if ((k === "esc")) {
        $n.pop(g, self);
        if ($T(self.on_choose)) {
          self.on_choose(null);
        }
      } else {
        for (const $9 of $attr(self, "buttons")) {
          const $10 = $u($9);
          label = $10[0];
          v = $10[1];
          if ($eq($n.lower($slice(label, null, 1)), k)) {
            self.choose(g, v);
            return null;
          }
        }
      }
      return null;
    },
    tap: function (g, x, y) {
      const self = this;
      let v;
      v = hit(self.rects, x, y);
      if ((v != null)) {
        g.sound.play("click");
        self.choose(g, v);
      }
      return null;
    },
  });
  $M.Dialog = Dialog;
  Covering = $class("Covering", Dialog, {
    covers: true,
    draw: function (g, s) {
      const self = this;
      s.fill(ch(g, "bg"));
      Dialog.draw(self, g, s);
      return null;
    },
  });
  $M.Covering = Covering;
  DropMenu = $class("DropMenu", Mode, {
    __init__: $f(function (index, x, items) {
      const self = this;
      self.index = index;
      self.x = x;
      self.items = items;
      self.sel = null;
      return null;
    }, ["index", "x", "items"]),
    rect: function (g) {
      const self = this;
      let w, x;
      w = ($b.max((($11) => {
        const $r = [];
        let lbl, _;
        for (const $12 of $11) {
          const $13 = $u($12);
          lbl = $13[0];
          _ = $13[1];
          $r.push(font.width(lbl));
        }
        return $r;
      })(self.items)) + 20);
      w = Math.max(w, 110);
      x = $min2(self.x, ((g.layout.W - w) - 2));
      return [x, 13, w, (4 + (12 * $b.len(self.items)))];
    },
    draw: function (g, s) {
      const self = this;
      let x, y, w, h, i, label, fn, yy, col;
      {
        const $14 = self.rect(g);
        const $15 = $u($14);
        x = $15[0];
        y = $15[1];
        w = $15[2];
        h = $15[3];
      }
      s.rect((x + 3), (y + 3), w, h, [0, 0, 0]);
      s.rect(x, y, w, h, ch(g, "paper"));
      s.frame(x, y, w, h, [0, 0, 0]);
      { let $16n = 0; for (const $16 of self.items) {
        i = $16n++;
        const $17 = $u($16);
        label = $17[0];
        fn = $17[1];
        yy = ((y + 2) + (12 * i));
        if ((label === "-")) {
          s.rect((x + 4), (yy + 5), (w - 8), 1, rgb("#8a8a80"));
          continue;
        }
        if ((i === self.sel)) {
          s.rect((x + 1), yy, (w - 2), 12, ch(g, "bar"));
        }
        col = ((i === self.sel) ? ch(g, "bar_text") : ($T(fn) ? ch(g, "ink") : rgb("#8a8a80")));
        s.text((x + 8), (yy + 1), label, col);
      } }
      return null;
    },
    choose: function (g, i) {
      const self = this;
      let label, fn;
      {
        const $18 = $get(self.items, i);
        const $19 = $u($18);
        label = $19[0];
        fn = $19[1];
      }
      if (((label === "-") || !$T(fn))) {
        return null;
      }
      $n.pop(g, self);
      g.sound.play("click");
      fn();
      g.dirty = true;
      return null;
    },
    key: function (g, k) {
      const self = this;
      let n, d, i, _;
      n = $b.len(self.items);
      if ((k === "esc")) {
        $n.pop(g, self);
      } else if ((k === "down" || k === "up")) {
        d = ((k === "down") ? 1 : -1);
        i = ((self.sel != null) ? self.sel : ((d > 0) ? -1 : n));
        for (let $20 = 0, $20e = n; $20 < $20e; $20 += 1) {
          _ = $20;
          i = $modn((i + d), n);
          if ((($get($get(self.items, i), 0) !== "-") && $T($get($get(self.items, i), 1)))) {
            break;
          }
        }
        self.sel = i;
      } else if ((k === "left" || k === "right")) {
        $n.pop(g, self);
        g.open_menu($modn((self.index + ((k === "right") ? 1 : -1)), $b.len(g.menus())));
      } else if (((k === "enter" || k === "space") && (self.sel != null))) {
        self.choose(g, self.sel);
      }
      return null;
    },
    tap: function (g, x, y) {
      const self = this;
      let rx, ry, rw, rh, i;
      {
        const $21 = self.rect(g);
        const $22 = $u($21);
        rx = $22[0];
        ry = $22[1];
        rw = $22[2];
        rh = $22[3];
      }
      if ((($le(rx, x) && $lt(x, $add(rx, rw))) && ($le(ry, y) && $lt(y, $add(ry, rh))))) {
        i = Math.floor(($sub(y, ry) - 2) / 12);
        if (((0 <= i) && (i < $b.len(self.items)))) {
          self.choose(g, i);
        }
        return null;
      }
      $n.pop(g, self);
      if ((y < 13)) {
        g.tap_bar(x);
      }
      return null;
    },
  });
  $M.DropMenu = DropMenu;
  TitleMode = $class("TitleMode", Mode, {
    covers: true,
    __init__: $f(function () {
      const self = this;
      self.rects = [];
      return null;
    }, []),
    options: function (g) {
      const self = this;
      let e, opts, sid;
      e = g.e;
      opts = [];
      if ($T(g.has_save())) {
        $n.append(opts, ["Continue the saved game", "continue"]);
      }
      for (const $23 of $attr(e, "order")) {
        sid = $23;
        $n.append(opts, [$fmt1("Play the %s", e.side_name(sid)), ("play:" + sid)]);
      }
      opts = $iadd(opts, [["Two players, one screen", "hotseat"], ["Watch the computer play itself", "watch"], ["How to play", "help"], ["Quit", "quit"]]);
      return opts;
    },
    draw: function (g, s) {
      const self = this;
      let W, H, art, base, ox, oy, w, y, e, by_side, units, _r, rr, i, u, title, sc, sub, opts, bw, y0, o, side, counters, img;
      { const $24 = g.layout.W, $25 = g.layout.H;
        W = $24;
        H = $25;
      }
      art = g.view.art(1);
      base = art.get();
      ox = Math.max(0, Math.floor($sub(base.w, W) / 2));
      oy = Math.max(0, Math.floor($sub(base.h, H) / 2));
      s.fill(ch(g, "bg"));
      w = $min2(W, base.w);
      for (let $26 = 0, $26e = $min2(H, base.h); $26 < $26e; $26 += 1) {
        y = $26;
        o = ($mul($mul((oy + y), base.w), 3) + (ox * 3));
        $put(s.buf, $mul($mul(y, W), 3), $add($mul($mul(y, W), 3), $mul(w, 3)), null, $view(base.buf, o, (o + $mul(w, 3))));
      }
      s.darken(0, 0, W, H, 0.45);
      e = g.e;
      by_side = (($27) => {
        const $r = [];
        let sid;
        for (const $28 of $27) {
          sid = $28;
          $r.push((($29) => {
            const $r = [];
            let u;
            for (const $30 of $29) {
              u = $30;
              if (!$eq(u.side, sid)) continue;
              $r.push(u);
            }
            return $r;
          })(e.units.values()));
        }
        return $r;
      })($attr(e, "order"));
      units = $slice((($31) => {
        const $r = [];
        let grp, u;
        for (const $32 of $31) {
          grp = $32;
          for (const $33 of grp) {
            u = $33;
            $r.push(u);
          }
        }
        return $r;
      })($b.zip(...by_side)), null, 12);
      _r = $req("random");
      rr = _r.Random(3);
      { let $34n = 0; for (const $34 of units) {
        i = $34n++;
        u = $34;
        side = $dict($get($attr(e, "sides"), u.side));
        if ($T(u.spec.get("colour"))) {
          $set(side, "colour", $get(u.spec, "colour"));
        }
        counters = $req("counters");
        img = counters.counter(u, side, 32, g.style);
        s.blit(img, rr.randint(10, (W - 50)), rr.randint((Math.floor(H / 2) + 60), (H - 40)));
      } }
      title = g.d.TITLE;
      sc = (($mul(font.width(title), 4) < (W - 20)) ? 4 : (($mul(font.width(title), 3) < (W - 20)) ? 3 : 2));
      $K(s.text, s, [Math.floor(W / 2), 34, title, ch(g, "accent")], {shadow: [0, 0, 0], scale: sc, align: "center"});
      sub = $getattr(g.d, "SUBTITLE", "");
      $K(s.text, s, [Math.floor(W / 2), (34 + (10 * sc)), sub, ch(g, "text")], {shadow: [0, 0, 0], align: "center"});
      opts = self.options(g);
      bw = Math.min(260, (W - 40));
      y0 = (60 + (10 * sc));
      self.rects = $K(draw_buttons, null, [g, s, (($37) => {
        const $r = [];
        let t, v;
        for (const $38 of $37) {
          const $39 = $u($38);
          t = $39[0];
          v = $39[1];
          $r.push([t, v]);
        }
        return $r;
      })(opts), Math.floor((W - bw) / 2), y0, bw, 17], {gap: 4, cols: 1});
      $K(s.text, s, [Math.floor(W / 2), (H - 12), "A Grognard wargame", ch(g, "dim")], {align: "center"});
      return null;
    },
    key: function (g, k) {
      const self = this;
      let opts;
      opts = self.options(g);
      if ((k === "esc")) {
        g.quit = true;
      } else if ((k === "enter" || k === "space")) {
        g.title_choose($get($get(opts, 0), 1));
      } else if (($n.isdigit(k) && (($41) => (1 <= $41) && ($41 <= $b.len(opts)))($b.int(k)))) {
        g.title_choose($get($get(opts, ($b.int(k) - 1)), 1));
      }
      return null;
    },
    tap: function (g, x, y) {
      const self = this;
      let v;
      v = hit(self.rects, x, y);
      if ($T(v)) {
        g.sound.play("click");
        g.title_choose(v);
      }
      return null;
    },
  });
  $M.TitleMode = TitleMode;
  PlayMode = $class("PlayMode", Mode, {
    __init__: $f(function (g) {
      const self = this;
      self.g = g;
      self.sel = [];
      self.just_moved = false;
      self.cursor = null;
      self.reach = null;
      self.target = null;
      self.chosen = new $S();
      self.pending = null;
      self.undo = [];
      self.wait = 0.0;
      return null;
    }, ["g"]),
    human: function () {
      const self = this;
      let g;
      g = self.g;
      return ((g.controllers.get(g.e.side) === "human") && !$T(g.e.over));
    },
    selected_unit: function () {
      const self = this;
      let uid, u;
      for (const $42 of self.sel) {
        uid = $42;
        u = $get(self.g.e.units, uid);
        if ($T($attr(u, "alive"))) {
          return u;
        }
      }
      return null;
    },
    clear: function () {
      const self = this;
      self.sel = [];
      self.just_moved = false;
      self.reach = null;
      self.target = null;
      self.chosen = new $S();
      return null;
    },
    select: $f(function (units, moved = false) {
      const self = this;
      let g;
      g = self.g;
      self.sel = (($43) => {
        const $r = [];
        let u;
        for (const $44 of $43) {
          u = $44;
          $r.push(u.id);
        }
        return $r;
      })(units);
      self.just_moved = moved;
      self.reach = null;
      if (($T(units) && $T(self.human()) && $T(g.e.moving) && (($45) => {
        let u;
        for (const $46 of $45) {
          u = $46;
          if (!$eq(u.side, g.e.side)) return false;
        }
        return true;
      })(units))) {
        self.reach = self.group_reach(units);
      }
      g.dirty = true;
      return null;
    }, ["units", "moved"]),
    group_reach: function (units) {
      const self = this;
      let e, rs, hexes, r, out, h, n;
      e = self.g.e;
      rs = (($47) => {
        const $r = [];
        let u;
        for (const $48 of $47) {
          u = $48;
          $r.push(e.reachable(u));
        }
        return $r;
      })(units);
      if (!$T(rs)) {
        return null;
      }
      hexes = new $S($get(rs, 0));
      for (const $49 of $slice(rs, 1)) {
        r = $49;
        hexes = $bits("&=", hexes, new $S(r));
      }
      out = $d([]);
      for (const $50 of hexes) {
        h = $50;
        n = $add($b.sum((($51) => {
          const $r = [];
          let x;
          for (const $52 of $51) {
            x = $52;
            if (!(!$in(x, units))) continue;
            $r.push(x.stack);
          }
          return $r;
        })(e.at(h, $get(units, 0).side))), $b.sum((($53) => {
          const $r = [];
          let u;
          for (const $54 of $53) {
            u = $54;
            $r.push(u.stack);
          }
          return $r;
        })(units)));
        if ($le(n, e.stack_at(h))) {
          $set(out, h, $b.max((($55) => {
            const $r = [];
            let r;
            for (const $56 of $55) {
              r = $56;
              $r.push($get($get(r, h), 0));
            }
            return $r;
          })(rs)));
        }
      }
      return out;
    },
    stack_at: function (h, side = null) {
      const self = this;
      let g, e, vis, us;
      g = self.g;
      e = g.e;
      vis = e.visible(g.viewer());
      us = (($57) => {
        const $r = [];
        let u;
        for (const $58 of $57) {
          u = $58;
          if (!$in(u.id, vis)) continue;
          $r.push(u);
        }
        return $r;
      })(e.at(h, side));
      $n.sort(us, ((u) => [!$in(u.id, self.sel), $T(u.type.get("under")), u.supports, (-$attr(u, "attack") - u.defense), u.id]), null);
      return us;
    },
    STRIP_C: 22,
    STRIP_STEP: 26,
    strip: function () {
      const self = this;
      let g, u, e, vis, us, mx, my, mw, mh, w, h, x, y, sx, sy;
      g = self.g;
      u = self.selected_unit();
      if ((u == null)) {
        return [null, null];
      }
      e = g.e;
      vis = e.visible(g.viewer());
      us = (($59) => {
        const $r = [];
        let x;
        for (const $60 of $59) {
          x = $60;
          if (!$in(x.id, vis)) continue;
          $r.push(x);
        }
        return $r;
      })(e.at(u.hex));
      if (($b.len(us) < 2)) {
        return [null, null];
      }
      $n.sort(us, ((x) => [$T(x.type.get("under")), x.supports, (-$attr(x, "attack") - x.defense), x.id]), null);
      {
        const $61 = $attr(g.view, "rect");
        const $62 = $u($61);
        mx = $62[0];
        my = $62[1];
        mw = $62[2];
        mh = $62[3];
      }
      w = ((8 + $mul($b.len(us), self.STRIP_STEP)) - $sub(self.STRIP_STEP, self.STRIP_C));
      h = (self.STRIP_C + 9);
      { const $63 = (mx + 4), $64 = (($add(my, mh) - h) - 4);
        x = $63;
        y = $64;
      }
      {
        const $65 = g.view.to_screen(u.hex);
        const $66 = $u($65);
        sx = $66[0];
        sy = $66[1];
      }
      if (((((x - 20) <= sx) && (sx < ((x + w) + 20))) && (((y - 20) <= sy) && (sy < ((y + h) + 20))))) {
        x = (($add(mx, mw) - w) - 4);
      }
      return [us, [x, y, w, h]];
    },
    draw_strip: function (s) {
      const self = this;
      let g, us, r, x, y, w, h, e, counters, i, u, cx, cy, side, flags, spent;
      g = self.g;
      {
        const $67 = $n.strip(self);
        const $68 = $u($67);
        us = $68[0];
        r = $68[1];
      }
      if (!$T(us)) {
        return null;
      }
      {
        const $69 = r;
        const $70 = $u($69);
        x = $70[0];
        y = $70[1];
        w = $70[2];
        h = $70[3];
      }
      s.rect((x + 2), (y + 2), w, h, [0, 0, 0]);
      s.rect(x, y, w, h, ch(g, "panel"));
      s.bevel(x, y, w, h, ch(g, "light"), ch(g, "dark"));
      e = g.e;
      counters = $req("counters");
      { let $71n = 0; for (const $71 of us) {
        i = $71n++;
        u = $71;
        cx = ((x + 4) + $mul(i, self.STRIP_STEP));
        cy = (y + 4);
        side = $dict($get($attr(e, "sides"), u.side));
        if ($T(u.spec.get("colour"))) {
          $set(side, "colour", $get(u.spec, "colour"));
        }
        flags = [];
        if (($T(u.oos) && $eq(u.side, g.viewer()))) {
          $n.append(flags, "oos");
        }
        if ($T(u.disabled)) {
          $n.append(flags, "dis");
        }
        spent = $and(self.human(), () => ($eq(u.side, e.side) && $or($and(e.moving, () => ((u.mp <= 0) && (0 < u.max_mp))), () => ((e.phase === "combat") && $or(u.attacked, () => u.fired)))));
        s.blit($K(counters.counter, counters, [u, side, self.STRIP_C, g.style], {dim: spent, flags: $b.tuple(flags)}), cx, cy);
        if ($in(u.id, self.sel)) {
          s.frame((cx - 2), (cy - 2), (self.STRIP_C + 4), (self.STRIP_C + 4), ch(g, "accent"));
        }
      } }
      return null;
    },
    tap_strip: function (x, y) {
      const self = this;
      let us, r, rx, ry, rw, rh, i;
      {
        const $73 = $n.strip(self);
        const $74 = $u($73);
        us = $74[0];
        r = $74[1];
      }
      if (!$T(us)) {
        return false;
      }
      {
        const $75 = r;
        const $76 = $u($75);
        rx = $76[0];
        ry = $76[1];
        rw = $76[2];
        rh = $76[3];
      }
      if (!((($le(rx, x) && $lt(x, $add(rx, rw))) && ($le(ry, y) && $lt(y, $add(ry, rh)))))) {
        return false;
      }
      i = Math.floor(($sub(x, rx) - 4) / self.STRIP_STEP);
      if ((((0 <= i) && (i < $b.len(us))) && ((($sub(x, rx) - 4) - $mul(i, self.STRIP_STEP)) < self.STRIP_C))) {
        self.select([$get(us, i)]);
        self.g.sound.play("select");
      }
      return true;
    },
    buttons: function () {
      const self = this;
      let g, e, u, many, out, o;
      g = self.g;
      e = g.e;
      if ($T(e.over)) {
        return [["New game", "new"], ["Score", "score"]];
      }
      if (!($T(self.human()))) {
        return [[$fmt1("Speed: %s", $get($get(SPEEDS, g.speed), 0)), "speed"], ["Menu", "menu"]];
      }
      if ($T(self.pending)) {
        return [["Advance", "advance", $T(self.chosen)], ["Stay", "stay"]];
      }
      if ($T(e.moving)) {
        u = self.selected_unit();
        many = ((u != null) && ($b.len(e.at(u.hex, u.side)) > 1));
        out = [["Next unit", "next"], ["Undo", "undo", $T(self.undo)], ["Whole stack", "stack", ($T(many) ? ($b.len(self.sel) < 2) : many)]];
        if (((u != null) && $eq(u.side, e.side))) {
          out = $iadd(out, (($77) => {
            const $r = [];
            let label, k, why;
            for (const $78 of $77) {
              const $79 = $u($78);
              label = $79[0];
              k = $79[1];
              why = $79[2];
              $r.push([label, ("act:" + k), !$T(why)]);
            }
            return $r;
          })(e.actions(u)));
          if (($T($getattr(g.d, "BUILDS", null)) && $eq(e.phase, $get(e.phases, 0)) && $in(u.hex, e.build_sites(e.side)))) {
            $n.append(out, ["Build...", "build"]);
          }
        }
        return $add(out, [[($T(e.last_phase()) ? "End turn" : "End move"), "end"]]);
      }
      if ((self.target != null)) {
        o = self.planned_odds();
        return [["Attack!", "attack", ((o != null) && ($get(o, "final") >= 0))], ["Cancel", "cancel"]];
      }
      return [["Next target", "nexttarget", $T(e.targets())], [($T(e.last_phase()) ? "End turn" : "End combat"), "end"]];
    },
    order: function (v) {
      const self = this;
      let g, e, u, live;
      g = self.g;
      e = g.e;
      if ((v === "next")) {
        self.next_unit();
      } else if ((v === "undo")) {
        self.do_undo();
      } else if ((v === "stack")) {
        u = self.selected_unit();
        if ($T(u)) {
          self.select((($80) => {
            const $r = [];
            let x;
            for (const $81 of $80) {
              x = $81;
              if (!((x.mp > 0))) continue;
              $r.push(x);
            }
            return $r;
          })(e.at(u.hex, u.side)));
        }
      } else if ((v === "end")) {
        g.end_phase_request();
      } else if ((v === "build")) {
        u = self.selected_unit();
        if ($T(u)) {
          g.push(BuildMenu(u.hex));
        }
      } else if ($n.startswith(v, "act:")) {
        u = self.selected_unit();
        if (($T(u) && $T(e.act(u, $slice(v, 4))))) {
          self.undo = [];
          g.sound.play("select");
          g.after_engine();
          live = ($T($attr(u, "alive")) ? (($82) => {
            const $r = [];
            let x;
            for (const $83 of $82) {
              x = $83;
              $r.push(x);
            }
            return $r;
          })(e.at(u.hex, u.side)) : []);
          self.select(($T($attr(u, "alive")) ? [u] : $slice(live, null, 1)));
        }
      } else if ((v === "attack")) {
        self.attack();
      } else if ((v === "cancel")) {
        self.target = null;
        self.chosen = new $S();
      } else if ((v === "nexttarget")) {
        self.next_target();
      } else if ((v === "advance")) {
        self.do_advance();
      } else if ((v === "stay")) {
        self.pending = null;
      } else if ((v === "speed")) {
        g.speed = $modn((g.speed + 1), $b.len(SPEEDS));
        g.save_settings();
      } else if ((v === "menu")) {
        g.open_menu(0);
      } else if ((v === "new")) {
        g.to_title();
      } else if ((v === "score")) {
        g.show_score();
      }
      g.dirty = true;
      return null;
    },
    next_unit: function () {
      const self = this;
      let g, e, units, cur, ids, i;
      g = self.g;
      e = g.e;
      if ($T(e.moving)) {
        units = (($84) => {
          const $r = [];
          let u;
          for (const $85 of $84) {
            u = $85;
            if (!(((u.mp > 0) && !$T(u.moved)))) continue;
            $r.push(u);
          }
          return $r;
        })(e.alive(e.side));
      } else {
        units = (($86) => {
          const $r = [];
          let t, u;
          for (const $87 of $86) {
            t = $87;
            for (const $88 of e.attackers_for(t)) {
              u = $88;
              $r.push(u);
            }
          }
          return $r;
        })(e.targets());
      }
      units = $b.sorted((($89) => {
        const $r = new $D();
        let u;
        for (const $90 of $89) {
          u = $90;
          $r.set(u.id, u);
        }
        return $r;
      })(units).values(), ((u) => [$get(u.hex, 0), $get(u.hex, 1), u.id]), null);
      if (!$T(units)) {
        g.flash(($T(e.moving) ? "Every unit has moved." : "No attacks left to make."));
        return null;
      }
      cur = ($T(self.sel) ? $get(self.sel, 0) : null);
      ids = (($91) => {
        const $r = [];
        let u;
        for (const $92 of $91) {
          u = $92;
          $r.push(u.id);
        }
        return $r;
      })(units);
      i = ($in(cur, ids) ? $modn(($n.index(ids, cur) + 1), $b.len(ids)) : 0);
      self.select([$get(units, i)]);
      g.view.show($get(units, i).hex);
      return null;
    },
    next_target: function () {
      const self = this;
      let g, ts, i;
      g = self.g;
      ts = $b.sorted(g.e.targets(), null, null);
      if (!$T(ts)) {
        return null;
      }
      i = ($in(self.target, ts) ? $modn(($n.index(ts, self.target) + 1), $b.len(ts)) : 0);
      self.set_target($get(ts, i));
      g.view.show($get(ts, i));
      return null;
    },
    move_to: function (h) {
      const self = this;
      let g, e, units, before, rec, moved, fight, u, after, enemy;
      g = self.g;
      e = g.e;
      units = (($93) => {
        const $r = [];
        let i;
        for (const $94 of $93) {
          i = $94;
          if (!($T($attr($get(e.units, i), "alive")))) continue;
          $r.push($get(e.units, i));
        }
        return $r;
      })(self.sel);
      before = e.visible(g.viewer());
      rec = $d(["units", (($95) => {
        const $r = [];
        let u;
        for (const $96 of $95) {
          u = $96;
          $r.push([u.id, u.hex, u.mp, u.moved, u.started]);
        }
        return $r;
      })(units), "control", $dict(e.control), "msgs", $b.len(e.messages)]);
      moved = [];
      fight = null;
      for (const $97 of units) {
        u = $97;
        enemy = $in(h, e.enemy_hexes(u.side));
        e.last_overrun = null;
        if ((e.move(u, h) == null)) {
          break;
        }
        $n.append(moved, u);
        if ($T(enemy)) {
          fight = e.last_overrun;
          break;
        }
      }
      if (!$T(moved)) {
        g.sound.play("nope");
        return null;
      }
      if ($T(fight)) {
        self.undo = [];
        g.after_engine();
        $K(g.show_result, g, [fight], {mine: true});
        $K(self.select, self, [(($100) => {
          const $r = [];
          let u;
          for (const $101 of $100) {
            u = $101;
            if (!($T($attr(u, "alive")))) continue;
            $r.push(u);
          }
          return $r;
        })(moved)], {moved: true});
        return null;
      }
      $n.append(self.undo, rec);
      g.after_engine();
      after = e.visible(g.viewer());
      if ($T($sub(new $S(after), new $S(before)))) {
        self.undo = [];
        g.flash("Contact!");
      }
      $K(self.select, self, [moved], {moved: true});
      return null;
    },
    do_undo: function () {
      const self = this;
      let g, e, rec, uid, hx, mp, moved, started, u;
      g = self.g;
      e = g.e;
      if (!$T(self.undo)) {
        return null;
      }
      rec = $n.pop(self.undo);
      for (const $103 of $get(rec, "units")) {
        const $104 = $u($103);
        uid = $104[0];
        hx = $104[1];
        mp = $104[2];
        moved = $104[3];
        started = $104[4];
        u = $get(e.units, uid);
        { const $105 = hx, $106 = mp, $107 = moved, $108 = started;
          u.hex = $105;
          u.mp = $106;
          u.moved = $107;
          u.started = $108;
        }
      }
      e.control = $get(rec, "control");
      $dels(e.messages, $get(rec, "msgs"));
      e.changed();
      g.anims = [];
      self.select((($109) => {
        const $r = [];
        let uid, _;
        for (const $110 of $109) {
          const $111 = $u($110);
          uid = $111[0];
          _ = $111.slice(1);
          $r.push($get(e.units, uid));
        }
        return $r;
      })($get(rec, "units")));
      g.sound.play("click");
      return null;
    },
    set_target: function (h) {
      const self = this;
      let e;
      e = self.g.e;
      self.target = h;
      self.chosen = (($112) => {
        const $r = new $S();
        let u;
        for (const $113 of $112) {
          u = $113;
          $r.add(u.id);
        }
        return $r;
      })($add(e.attackers_for(h), e.supporters_for(h)));
      self.sel = [];
      self.reach = null;
      self.g.sound.play("select");
      return null;
    },
    planned_odds: function () {
      const self = this;
      let e, att, sup;
      e = self.g.e;
      if ((self.target == null)) {
        return null;
      }
      att = (($114) => {
        const $r = [];
        let u;
        for (const $115 of $114) {
          u = $115;
          if (!$in(u.id, self.chosen)) continue;
          $r.push(u);
        }
        return $r;
      })(e.attackers_for(self.target));
      sup = (($116) => {
        const $r = [];
        let u;
        for (const $117 of $116) {
          u = $117;
          if (!$in(u.id, self.chosen)) continue;
          $r.push(u);
        }
        return $r;
      })(e.supporters_for(self.target));
      if ((!$T(att) && !$T(sup))) {
        return $d(["att", 0, "dfn", 1, "col", -1, "shifts", [], "final", -1, "notes", [], "label", "-", "bombard", true]);
      }
      return e.odds(self.target, att, sup);
    },
    attack: function () {
      const self = this;
      let g, e, o, att, sup, target, res;
      g = self.g;
      e = g.e;
      o = self.planned_odds();
      if (((o == null) || ($get(o, "final") < 0))) {
        g.sound.play("nope");
        return null;
      }
      att = (($118) => {
        const $r = [];
        let u;
        for (const $119 of $118) {
          u = $119;
          if (!$in(u.id, self.chosen)) continue;
          $r.push(u);
        }
        return $r;
      })(e.attackers_for(self.target));
      sup = (($120) => {
        const $r = [];
        let u;
        for (const $121 of $120) {
          u = $121;
          if (!$in(u.id, self.chosen)) continue;
          $r.push(u);
        }
        return $r;
      })(e.supporters_for(self.target));
      target = self.target;
      self.target = null;
      self.chosen = new $S();
      res = e.resolve(target, att, sup);
      self.undo = [];
      g.after_engine();
      if ($T(res.get("advance"))) {
        self.pending = res;
        self.chosen = new $S();
      }
      $K(g.show_result, g, [res], {mine: true});
      return null;
    },
    do_advance: function () {
      const self = this;
      let g, e, res, units;
      g = self.g;
      e = g.e;
      res = self.pending;
      self.pending = null;
      units = (($123) => {
        const $r = [];
        let u;
        for (const $124 of $123) {
          u = $124;
          if (!$in(u.id, self.chosen)) continue;
          $r.push(u);
        }
        return $r;
      })($get(res, "advance"));
      e.advance(units, $get(res, "target"));
      self.chosen = new $S();
      g.after_engine();
      return null;
    },
    tap_map: function (h) {
      const self = this;
      let g, e, own, anyone, ids, here, fresh, cur, u, avail, nxt;
      g = self.g;
      e = g.e;
      if ((h == null)) {
        return null;
      }
      self.cursor = h;
      own = ($T(self.human()) ? self.stack_at(h, e.side) : []);
      if (($T(self.human()) && $T(self.pending))) {
        ids = (($125) => {
          const $r = new $S();
          let u;
          for (const $126 of $125) {
            u = $126;
            if (!($T($attr(u, "alive")))) continue;
            $r.add(u.id);
          }
          return $r;
        })($get(self.pending, "advance"));
        here = (($127) => {
          const $r = [];
          let u;
          for (const $128 of $127) {
            u = $128;
            if (!$in(u.id, ids)) continue;
            $r.push(u);
          }
          return $r;
        })(e.at(h));
        if ($T(here)) {
          for (const $129 of here) {
            u = $129;
            self.chosen = $bits("^=", self.chosen, new $S([u.id]));
          }
        } else if (($eq(h, $get(self.pending, "target")) && $T(self.chosen))) {
          self.do_advance();
        }
        return null;
      }
      if (($T(self.human()) && $T(e.moving))) {
        fresh = (($130) => {
          const $r = [];
          let u;
          for (const $131 of $130) {
            u = $131;
            if (!(!$in(u.id, self.sel))) continue;
            $r.push(u);
          }
          return $r;
        })(own);
        if (($T(self.sel) && $T(self.reach) && $in(h, self.reach) && !(($T(self.just_moved) && $T(fresh))))) {
          self.move_to(h);
          return null;
        }
        if ($T(own)) {
          cur = self.selected_unit();
          if (($T(cur) && $eq(cur.hex, h) && ($b.len(self.sel) === 1) && ($b.len(own) > 1))) {
            ids = (($132) => {
              const $r = [];
              let u;
              for (const $133 of $132) {
                u = $133;
                $r.push(u.id);
              }
              return $r;
            })(own);
            nxt = $get(own, $modn(($n.index(ids, cur.id) + 1), $b.len(own)));
            self.select([nxt]);
          } else {
            self.select([$get(own, 0)]);
          }
          g.sound.play("select");
          return null;
        }
      }
      if (($T(self.human()) && (e.phase === "combat"))) {
        if ((self.target != null)) {
          if ($eq(h, self.target)) {
            return null;
          }
          avail = (($134) => {
            const $r = new $S();
            let u;
            for (const $135 of $134) {
              u = $135;
              $r.add(u.id);
            }
            return $r;
          })($add(e.attackers_for(self.target), e.supporters_for(self.target)));
          here = (($136) => {
            const $r = [];
            let u;
            for (const $137 of $136) {
              u = $137;
              if (!$in(u.id, avail)) continue;
              $r.push(u);
            }
            return $r;
          })(e.at(h, e.side));
          if ($T(here)) {
            ids = (($138) => {
              const $r = new $S();
              let u;
              for (const $139 of $138) {
                u = $139;
                $r.add(u.id);
              }
              return $r;
            })(here);
            if ($T($bits("&", ids, self.chosen))) {
              self.chosen = $sub(self.chosen, ids);
            } else {
              self.chosen = $bits("|=", self.chosen, ids);
            }
            g.sound.play("click");
            return null;
          }
        }
        if ($in(h, e.targets())) {
          self.set_target(h);
          return null;
        }
        if (((self.target != null) && !$T(own))) {
          self.target = null;
          self.chosen = new $S();
          return null;
        }
      }
      anyone = self.stack_at(h);
      if ($T(anyone)) {
        cur = self.selected_unit();
        if (($T(cur) && $eq(cur.hex, h) && ($b.len(anyone) > 1))) {
          ids = (($140) => {
            const $r = [];
            let u;
            for (const $141 of $140) {
              u = $141;
              $r.push(u.id);
            }
            return $r;
          })(anyone);
          if ($in(cur.id, ids)) {
            self.select([$get(anyone, $modn(($n.index(ids, cur.id) + 1), $b.len(anyone)))]);
            return null;
          }
        }
        self.select([$get(anyone, 0)]);
      } else {
        $n.clear(self);
      }
      return null;
    },
    key: function (g, k) {
      const self = this;
      let e, v, x, y, w, h, u;
      e = g.e;
      v = g.view;
      {
        const $142 = $attr(v, "rect");
        const $143 = $u($142);
        x = $143[0];
        y = $143[1];
        w = $143[2];
        h = $143[3];
      }
      if ((k === "up")) {
        v.scroll(0, Math.floor(-h / 4));
      } else if ((k === "down")) {
        v.scroll(0, Math.floor(h / 4));
      } else if ((k === "left")) {
        v.scroll(Math.floor(-w / 4), 0);
      } else if ((k === "right")) {
        v.scroll(Math.floor(w / 4), 0);
      } else if ((k === "+" || k === "=")) {
        g.zoom(1);
      } else if ((k === "-")) {
        g.zoom(-1);
      } else if ((k === "?" || k === "f1" || k === "h")) {
        g.show_help();
      } else if ((k === "esc")) {
        if (((self.target != null) || $T(self.sel) || $T(self.pending))) {
          if ($T(self.pending)) {
            self.pending = null;
          }
          $n.clear(self);
        } else {
          g.open_menu(0);
        }
      } else if ((k === "l")) {
        g.show_log();
      } else if ((k === "t")) {
        g.show_charts();
      } else if ((k === "g")) {
        g.toggle_grid();
      } else if ((k === "p")) {
        g.toggle_style();
      } else if (((k === "m") && $T($getattr(g.d, "MUSIC", null)))) {
        g.toggle_music();
      } else if ((k === "c")) {
        g.find_selected();
      } else if (!($T(self.human()))) {
        if ((k === "space" || k === "enter")) {
          g.speed = ($b.len(SPEEDS) - 1);
        }
      } else if ($T(self.pending)) {
        if ((k === "enter" || k === "a")) {
          if ($T(self.chosen)) {
            self.do_advance();
          } else {
            self.pending = null;
          }
        } else if ((k === "s")) {
          self.pending = null;
        }
      } else if ((k === "n")) {
        self.order(($T(e.moving) ? "next" : "nexttarget"));
      } else if ((k === "u")) {
        self.do_undo();
      } else if ((k === "tab")) {
        u = self.selected_unit();
        if ($T(u)) {
          self.tap_map(u.hex);
        }
      } else if (((k === "a") && (self.target != null))) {
        self.attack();
      } else if (((k === "enter") && (self.target != null))) {
        self.attack();
      } else if ((k === "e" || k === "enter" || k === "space")) {
        g.end_phase_request();
      } else if (((k === "k") && $T(e.moving))) {
        self.order("stack");
      }
      g.dirty = true;
      return null;
    },
    tap: function (g, x, y) {
      const self = this;
      let wd, r;
      if ($T(g.anims)) {
        g.finish_anims();
      }
      if ((y < 13)) {
        g.tap_bar(x);
        return null;
      }
      if ($T(self.tap_strip(x, y))) {
        g.dirty = true;
        return null;
      }
      if ($T(g.view.inside(x, y))) {
        self.tap_map(g.view.at(x, y));
        g.dirty = true;
        return null;
      }
      {
        const $144 = g.layout.widget_at(x, y);
        const $145 = $u($144);
        wd = $145[0];
        r = $145[1];
      }
      if ($T(wd)) {
        wd.tap(g, x, y, r);
        g.dirty = true;
      }
      return null;
    },
    update: function (g, dt) {
      const self = this;
      let e, ai, _, act, shown;
      e = g.e;
      if (($T(e.over) || (g.controllers.get(e.side) !== "ai"))) {
        return null;
      }
      if (((g.top() !== self) || $T(g.anims_blocking()))) {
        return null;
      }
      self.wait = $sub(self.wait, dt);
      if ((self.wait > 0)) {
        return null;
      }
      ai = g.ai_for(e.side);
      for (let $146 = 0, $146e = 40; $146 < $146e; $146 += 1) {
        _ = $146;
        act = ai.next_action();
        shown = self.perform(ai, act);
        if (($T(shown) || $T(e.over) || (g.controllers.get(e.side) !== "ai"))) {
          break;
        }
      }
      self.wait = $get($get(SPEEDS, g.speed), 2);
      g.dirty = true;
      return null;
    },
    perform: function (ai, act) {
      const self = this;
      let g, e, viewer, u, seen, target, att, sup, res, adv;
      g = self.g;
      e = g.e;
      viewer = g.viewer();
      if (($get(act, 0) === "move")) {
        u = $get(e.units, $get(act, 1));
        seen = ((viewer == null) || $eq(u.side, viewer) || $in(u.id, e.visible(viewer)));
        e.move(u, $get(act, 2));
        seen = ($T(seen) ? seen : $in(u.id, e.visible(viewer)));
        if (($T(seen) && $T($attr(u, "alive")))) {
          self.sel = [u.id];
          self.reach = null;
          g.view.show(u.hex);
        }
        g.after_engine();
        return seen;
      }
      if ($in($get(act, 0), ["build", "act"])) {
        if (($get(act, 0) === "build")) {
          u = e.build($get(act, 1), $get(act, 2));
        } else {
          u = $get(e.units, $get(act, 1));
          e.act(u, $get(act, 2));
        }
        seen = ((viewer == null) || $eq(u.side, viewer));
        if (($T(seen) && $T($attr(u, "alive")))) {
          g.view.show(u.hex);
        }
        g.after_engine();
        return seen;
      }
      if (($get(act, 0) === "attack")) {
        target = $get(act, 1);
        att = (($147) => {
          const $r = [];
          let i;
          for (const $148 of $147) {
            i = $148;
            $r.push($get(e.units, i));
          }
          return $r;
        })($get(act, 2));
        sup = (($149) => {
          const $r = [];
          let i;
          for (const $150 of $149) {
            i = $150;
            $r.push($get(e.units, i));
          }
          return $r;
        })($get(act, 3));
        g.view.show(target);
        res = e.resolve(target, att, sup);
        adv = ai.choose_advance(res);
        if ($T(adv)) {
          e.advance((($151) => {
            const $r = [];
            let i;
            for (const $152 of $151) {
              i = $152;
              $r.push($get(e.units, i));
            }
            return $r;
          })(adv), target);
        }
        g.after_engine();
        $K(g.show_result, g, [res], {mine: false});
        return true;
      }
      $n.clear(self);
      e.end_phase();
      g.after_engine();
      return true;
    },
    draw: function (g, s) {
      const self = this;
      g.draw_play(s);
      return null;
    },
  });
  $M.PlayMode = PlayMode;
  MoveAnim = $class("MoveAnim", null, {
    blocking: true,
    __init__: $f(function (uid, path, per_hex) {
      const self = this;
      { const $154 = uid, $155 = path, $156 = per_hex;
        self.uid = $154;
        self.path = $155;
        self.per = $156;
      }
      self.t = 0.0;
      return null;
    }, ["uid", "path", "per_hex"]),
    get done() {
      const self = this;
      return $ge(self.t, $mul(self.per, ($b.len($attr(self, "path")) - 1)));
    },
    pos: function (view) {
      const self = this;
      let i, f, x0, y0, x1, y1;
      i = Math.min(Math.trunc((self.t / self.per)), ($b.len($attr(self, "path")) - 2));
      f = Math.min(1.0, ($sub(self.t, $mul(i, self.per)) / self.per));
      {
        const $157 = view.to_screen($get($attr(self, "path"), i));
        const $158 = $u($157);
        x0 = $158[0];
        y0 = $158[1];
      }
      {
        const $159 = view.to_screen($get($attr(self, "path"), (i + 1)));
        const $160 = $u($159);
        x1 = $160[0];
        y1 = $160[1];
      }
      return [$b.int($add(x0, $mul($sub(x1, x0), f))), $b.int($add(y0, $mul($sub(y1, y0), f)))];
    },
  });
  $M.MoveAnim = MoveAnim;
  Boom = $class("Boom", null, {
    blocking: true,
    __init__: $f(function (hx, dur = 0.6) {
      const self = this;
      { const $161 = hx, $162 = dur;
        self.hx = $161;
        self.dur = $162;
      }
      self.t = 0.0;
      return null;
    }, ["hx", "dur"]),
    get done() {
      const self = this;
      return $ge(self.t, self.dur);
    },
    draw: function (g, s) {
      const self = this;
      let sx, sy, f, x0, y0, x1, y1, rr, k, r, ang, math, px, py, c, sz;
      {
        const $163 = g.view.to_screen(self.hx);
        const $164 = $u($163);
        sx = $164[0];
        sy = $164[1];
      }
      f = (self.t / self.dur);
      {
        const $165 = g.view.clip();
        const $166 = $u($165);
        x0 = $166[0];
        y0 = $166[1];
        x1 = $166[2];
        y1 = $166[3];
      }
      s.set_clip(x0, y0, $sub(x1, x0), $sub(y1, y0));
      rr = random.Random(($b.int($mul(self.t, 20)) + $get(self.hx, 0)));
      for (let $167 = 0, $167e = 10; $167 < $167e; $167 += 1) {
        k = $167;
        r = (2 + $mul($mul(f, g.view.csize), 0.7));
        ang = $mul(rr.random(), 6.28);
        math = $req("math");
        px = $add(sx, $mul((math.cos(ang) * r), rr.random()));
        py = $add(sy, $mul((math.sin(ang) * r), rr.random()));
        c = ($modn(k, 2) ? mix("#fff0a0", "#c03010", f) : mix("#ffa020", "#404040", f));
        sz = Math.max(1, (Math.trunc((4 * (1 - f))) + 1));
        s.rect($b.int(px), $b.int(py), sz, sz, c);
      }
      s.set_clip();
      return null;
    },
  });
  $M.Boom = Boom;
  Popup = $class("Popup", null, {
    blocking: false,
    __init__: $f(function (hx, text, colour, dur = 1.6) {
      const self = this;
      { const $168 = hx, $169 = text, $170 = colour, $171 = dur;
        self.hx = $168;
        self.text = $169;
        self.colour = $170;
        self.dur = $171;
      }
      self.t = 0.0;
      return null;
    }, ["hx", "text", "colour", "dur"]),
    get done() {
      const self = this;
      return $ge(self.t, self.dur);
    },
    draw: function (g, s) {
      const self = this;
      let sx, sy, y, x0, y0, x1, y1;
      {
        const $172 = g.view.to_screen(self.hx);
        const $173 = $u($172);
        sx = $173[0];
        sy = $173[1];
      }
      y = Math.trunc(((sy - 14) - $mul(self.t, 10)));
      {
        const $174 = g.view.clip();
        const $175 = $u($174);
        x0 = $175[0];
        y0 = $175[1];
        x1 = $175[2];
        y1 = $175[3];
      }
      s.set_clip(x0, y0, $sub(x1, x0), $sub(y1, y0));
      $K(s.text, s, [sx, y, $attr(self, "text"), self.colour], {shadow: [0, 0, 0], align: "center"});
      s.set_clip();
      return null;
    },
  });
  $M.Popup = Popup;
  Game = $class("Game", null, {
    __init__: $f(function (gdef, sound, save_path = null, seed = null) {
      const self = this;
      self.d = gdef;
      self.sound = sound;
      self.title = gdef.TITLE;
      self.chrome = $dict(widgets.CHROME);
      self.chrome.update($getattr(gdef, "CHROME", $d([])));
      self.e = $K(Engine, null, [gdef], {seed: seed});
      self.rng = random.Random(seed);
      self.view = MapView(self);
      self.style = $getattr(gdef, "STYLE", "nato");
      self.measure = null;
      self.smooth_text = true;
      self.controllers = (($177) => {
        const $r = new $D();
        let s;
        for (const $178 of $177) {
          s = $178;
          $r.set(s, "human");
        }
        return $r;
      })($attr(self.e, "order"));
      self.skill = 1;
      self.speed = 1;
      self.ais = $d([]);
      self.memory = $d([]);
      self.portrait = false;
      self.screen = null;
      self.layout = null;
      self.dirty = true;
      self.quit = false;
      self.clock = 0.0;
      self.anims = [];
      self.banner = null;
      self.home = home_dir();
      self.save_path = ($T(save_path) ? save_path : $n.join(os.path, self.home, $fmt1(".%s.json", gdef.ID)));
      self.settings_path = ($get(os.path.splitext(self.save_path), 0) + "-settings.json");
      self.load_settings();
      self.mood_clock = 0.0;
      self.sound.set_tune(self.mood());
      self.sound.prepare_music($getattr(gdef, "MUSIC", null));
      self.play = PlayMode(self);
      self.modes = [$attr(self, "play"), TitleMode()];
      self.relayout();
      return null;
    }, ["gdef", "sound", "save_path", "seed"]),
    top: function () {
      const self = this;
      return $get(self.modes, -1);
    },
    get mode() {
      const self = this;
      return $get(self.modes, -1);
    },
    push: function (m) {
      const self = this;
      $n.append(self.modes, m);
      self.dirty = true;
      return null;
    },
    pop: function (m = null) {
      const self = this;
      if ((m == null)) {
        if (($b.len(self.modes) > 1)) {
          $n.pop(self.modes);
        }
      } else if ($in(m, self.modes)) {
        $n.remove(self.modes, m);
      }
      self.dirty = true;
      return null;
    },
    tell: $f(function (title, text, then = null, buttons = null, kw = new $D()) {
      const self = this;
      let done;
      done = (v) => {
        if ($T(then)) {
          then(v);
        }
        return null;
      };
      self.push($K(Dialog, null, [title, text, buttons, done], {}, kw));
      return null;
    }, ["title", "text", "then", "buttons"], true),
    flash: function (text, t = 1.6) {
      const self = this;
      self.banner = [text, t];
      self.dirty = true;
      return null;
    },
    viewer: function () {
      const self = this;
      let humans;
      humans = (($179) => {
        const $r = [];
        let s;
        for (const $180 of $179) {
          s = $180;
          if (!((self.controllers.get(s) === "human"))) continue;
          $r.push(s);
        }
        return $r;
      })($attr(self.e, "order"));
      if (($b.len(humans) === 1)) {
        return $get(humans, 0);
      }
      if (!$T(humans)) {
        return null;
      }
      return self.e.side;
    },
    thinking: function () {
      const self = this;
      return ((self.controllers.get(self.e.side) === "ai") && !$T(self.e.over));
    },
    ai_for: function (side) {
      const self = this;
      let ai;
      ai = self.ais.get(side);
      if ((ai == null)) {
        {
          const $181 = $K(ai_class(self.d), null, [self.e, side, $get($get(SKILLS, self.skill), 1)], {seed: self.rng.random()});
          ai = $181;
          $set(self.ais, side, $181);
        }
      }
      ai.skill = $get($get(SKILLS, self.skill), 1);
      return ai;
    },
    vp: function (side) {
      const self = this;
      let fn;
      fn = $getattr(self.d, "SCORE", null);
      return ($T(fn) ? fn(self.e, side) : self.e.vp(side));
    },
    title_choose: function (v) {
      const self = this;
      let sides, me, ctl;
      if ((v === "continue")) {
        if ($T(self.load())) {
          $n.pop(self);
          self.flash("Welcome back.");
        }
        return null;
      }
      if ((v === "help")) {
        self.show_help();
        return null;
      }
      if ((v === "quit")) {
        self.quit = true;
        return null;
      }
      sides = $attr(self.e, "order");
      if ($n.startswith(v, "play:")) {
        me = $slice(v, 5);
        ctl = (($182) => {
          const $r = new $D();
          let s;
          for (const $183 of $182) {
            s = $183;
            $r.set(s, ($eq(s, me) ? "human" : "ai"));
          }
          return $r;
        })(sides);
      } else if ((v === "hotseat")) {
        ctl = (($184) => {
          const $r = new $D();
          let s;
          for (const $185 of $184) {
            s = $185;
            $r.set(s, "human");
          }
          return $r;
        })(sides);
      } else {
        ctl = (($186) => {
          const $r = new $D();
          let s;
          for (const $187 of $186) {
            s = $187;
            $r.set(s, "ai");
          }
          return $r;
        })(sides);
      }
      self.new_game(ctl);
      return null;
    },
    new_game: function (controllers) {
      const self = this;
      let s, start, v, intro, mine, about, c;
      self.e = $K(Engine, null, [self.d], {seed: self.rng.randrange((1 << 30))});
      self.controllers = controllers;
      self.ais = $d([]);
      self.memory = $d([]);
      for (const $188 of $attr(self.e, "order")) {
        s = $188;
        $set(self.memory, s, ($T($getattr(self.d, "BRIEFING", true)) ? (($189) => {
          const $r = new $D();
          let u;
          for (const $190 of $189) {
            u = $190;
            if (!(!$eq(u.side, s))) continue;
            $r.set(u.id, u.hex);
          }
          return $r;
        })(self.e.alive()) : $d([])));
      }
      self.play = PlayMode(self);
      self.modes = [$attr(self, "play")];
      self.anims = [];
      self.e.events = [];
      self.view.arts = $d([]);
      self.relayout();
      start = $getattr(self.d, "START_HEX", null);
      v = self.viewer();
      if ($T(start)) {
        self.view.center_on(parse(start));
      } else {
        mine = ($T(v) ? self.e.alive(v) : self.e.alive());
        if ($T(mine)) {
          c = $get($b.sorted((($191) => {
            const $r = [];
            let u;
            for (const $192 of $191) {
              u = $192;
              $r.push(u.hex);
            }
            return $r;
          })(mine), null, null), Math.floor($b.len(mine) / 2));
          self.view.center_on(c);
        }
      }
      intro = $b.list($getattr(self.d, "INTRO", []));
      if ($T(v)) {
        about = $get($attr(self.e, "sides"), v).get("about");
        if ($T(about)) {
          $n.append(intro, $fmt("You command the %s. %s", [self.e.side_name(v), about]));
        }
      }
      if ($T(intro)) {
        $K(self.tell, self, [self.d.TITLE, intro], {buttons: [["Begin", "ok"]]});
      }
      self.after_engine();
      self.dirty = true;
      return null;
    },
    to_title: function () {
      const self = this;
      if ((!$T(self.e.over) && $T($attr(self, "play")) && (self.e.turn > 1))) {
        self.save();
      }
      self.modes = [$attr(self, "play"), TitleMode()];
      self.dirty = true;
      return null;
    },
    after_engine: function () {
      const self = this;
      let e, viewer, per, evs, ev, kind, u, out, txt, d, part, humans;
      e = self.e;
      viewer = self.viewer();
      per = $get($get(SPEEDS, self.speed), 1);
      { const $194 = e.events, $195 = [];
        evs = $194;
        e.events = $195;
      }
      for (const $196 of evs) {
        ev = $196;
        kind = $get(ev, 0);
        if ((kind === "move" || kind === "retreat")) {
          u = $get(e.units, $get(ev, 1));
          if (((viewer == null) || $eq(u.side, viewer) || $in(u.id, e.visible(viewer)))) {
            if (($b.len($get(ev, 2)) > 1)) {
              $n.append(self.anims, MoveAnim(u.id, $get(ev, 2), per));
              self.sound.play(u.sound);
            }
          }
        } else if ((kind === "combat")) {
          out = $get(ev, 2);
          $n.append(self.anims, Boom($get(ev, 1)));
          self.sound.play($or(out.get("sound"), () => ($T($get(out, "odds").get("bombard")) ? "boom" : "gun")));
          txt = $get($get(out, "result"), "text");
          if ($T(out.get("stood"))) {
            txt = $iadd(txt, " (stood)");
          }
          $n.append(self.anims, Popup($get(ev, 1), txt, rgb("#ffe060")));
        } else if ((kind === "die")) {
          if (($get(ev, 2) != null)) {
            $n.append(self.anims, Popup($get(ev, 2), "destroyed", rgb("#ff6040"), 2.0));
          }
        } else if ((kind === "sound")) {
          self.sound.play($get(ev, 1));
        } else if ((kind === "music")) {
          self.sound.sting($get(ev, 1));
        } else if ((kind === "popup")) {
          $n.append(self.anims, Popup($get(ev, 1), $get(ev, 2), rgb((($b.len(ev) > 3) ? $get(ev, 3) : "#e0c0ff")), 2.0));
        } else if ((kind === "turn")) {
          $attr(self, "play").undo = [];
          $n.clear($attr(self, "play"));
          {
            const $197 = e.date();
            const $198 = $u($197);
            d = $198[0];
            part = $198[1];
          }
          self.flash($fmt("%s %s: %s", [d, part, e.side_name($get(ev, 1))]), 2.2);
          self.sound.play("turn");
          humans = (($199) => {
            const $r = [];
            let s;
            for (const $200 of $199) {
              s = $200;
              if (!((self.controllers.get(s) === "human"))) continue;
              $r.push(s);
            }
            return $r;
          })($attr(e, "order"));
          if ((($b.len(humans) > 1) && $T(e.fog))) {
            self.push(Covering($fmt("%s %s", [d, part]), [$fmt1("The %s to move. Pass the screen over.", e.side_name($get(ev, 1)))], [["Ready", "ok"]]));
          }
          self.save();
        } else if ((kind === "phase")) {
          $attr(self, "play").undo = [];
          $n.clear($attr(self, "play"));
          self.flash($fmt("%s: %s", [e.side_name(e.side), $n.lower(e.phase_name())]));
        } else if ((kind === "capture")) {
          self.sound.play("select");
        } else if ((kind === "arrive")) {
        } else if ((kind === "build")) {
          u = $get(e.units, $get(ev, 1));
          if (((viewer == null) || $eq(u.side, viewer))) {
            self.sound.play("select");
            $n.append(self.anims, Popup($get(ev, 2), "built", rgb("#80e0ff")));
          }
        } else if ((kind === "over")) {
          self.sound.play("bugle");
          self.save();
          self.push(Dialog("The end", [e.result], [["New game", "new"], ["Look at the map", "look"]], ((v) => ((v === "new") ? self.to_title() : null))));
        }
      }
      self.remember();
      self.dirty = true;
      return null;
    },
    remember: function () {
      const self = this;
      let e, s, mem, vis, mine, u;
      e = self.e;
      for (const $201 of $attr(e, "order")) {
        s = $201;
        mem = self.memory.setdefault(s, $d([]));
        vis = e.visible(s);
        mine = (($202) => {
          const $r = [];
          let u;
          for (const $203 of $202) {
            u = $203;
            $r.push(u.hex);
          }
          return $r;
        })(e.alive(s));
        for (const $204 of e.units.values()) {
          u = $204;
          if ($eq(u.side, s)) {
            continue;
          }
          if (!($T($attr(u, "alive")))) {
            $n.pop(mem, u.id, null);
          } else if ($in(u.id, vis)) {
            $set(mem, u.id, u.hex);
          } else if (($in(u.id, mem) && (($205) => {
            let m;
            for (const $206 of $205) {
              m = $206;
              if ((distance($get(mem, u.id), m) <= 1)) return true;
            }
            return false;
          })(mine))) {
            $del(mem, u.id);
          }
        }
      }
      return null;
    },
    end_phase_request: function (warned = false) {
      const self = this;
      let e, warn, text;
      if (!($T($attr(self, "play").human()))) {
        return null;
      }
      e = self.e;
      warn = $getattr(self.d, "END_WARNING", null);
      text = (($T(warned) || !$T(warn)) ? null : warn(e));
      if ($T(text)) {
        $K(self.tell, self, ["Are you sure?", text], {then: ((v) => ((v === "end") && self.end_phase_request(true))), buttons: [["End anyway", "end"], ["Go back", "back"]]});
        return null;
      }
      if ($T($attr(self, "play").pending)) {
        $attr(self, "play").pending = null;
      }
      $n.clear($attr(self, "play"));
      e.end_phase();
      self.after_engine();
      return null;
    },
    show_result: $f(function (res, mine) {
      const self = this;
      let e, o, lines;
      e = self.e;
      o = $get(res, "odds");
      lines = [$fmt("%s at %s: %s.", [($T(res.get("overrun")) ? "Overrun" : ($T(o.get("bombard")) ? "Barrage" : "Attack")), e.place($get(res, "target")), $get(o, "label")])];
      if ($T(res.get("roll"))) {
        $n.append(lines, $fmt("The die rolls %d: %s.", [$get(res, "roll"), $get($get(res, "result"), "text")]));
      }
      $n.append(lines, $fmt("Attacker loses %d step%s, defender %d.", [$get(res, "alost"), (($get(res, "alost") === 1) ? "" : "s"), $get(res, "dlost")]));
      if ($T(res.get("disabled"))) {
        $n.append(lines, $fmt1("Disabled: %s.", $n.join(", ", (($208) => {
          const $r = [];
          let i;
          for (const $209 of $208) {
            i = $209;
            $r.push($get(e.units, i).name);
          }
          return $r;
        })($get(res, "disabled")))));
      }
      if ($T(res.get("stood"))) {
        $n.append(lines, "The defenders stand fast instead of retreating.");
      }
      if (($T(mine) && $T($attr(self, "play").pending))) {
        $n.append(lines, "The hex is empty: tap the units to advance into it, then Advance (or Stay).");
        self.push(Dialog("Combat", $n.join("\n", lines)));
      } else if ($T(mine)) {
        self.push(Dialog("Combat", $n.join("\n", lines)));
      } else {
        self.flash($add(($get(lines, 0) + " "), (($b.len(lines) > 1) ? $get(lines, 1) : "")), 2.5);
      }
      return null;
    }, ["res", "mine"]),
    anims_blocking: function () {
      const self = this;
      return (($210) => {
        let a;
        for (const $211 of $210) {
          a = $211;
          if ($T(a.blocking)) return true;
        }
        return false;
      })(self.anims);
    },
    finish_anims: function () {
      const self = this;
      self.anims = (($212) => {
        const $r = [];
        let a;
        for (const $213 of $212) {
          a = $213;
          if (!(!$T(a.blocking))) continue;
          $r.push(a);
        }
        return $r;
      })(self.anims);
      self.dirty = true;
      return null;
    },
    mood: function () {
      const self = this;
      let fn;
      fn = $getattr(self.d, "MOOD", null);
      if ($T(fn)) {
        return fn(self.e);
      }
      return ($in("main", $or($getattr(self.d, "MUSIC", null), () => $d([]))) ? "main" : null);
    },
    update: function (dt) {
      const self = this;
      let m, a, t;
      self.clock = $iadd(self.clock, dt);
      self.mood_clock = $sub(self.mood_clock, dt);
      if ((self.mood_clock <= 0)) {
        self.mood_clock = 0.5;
        self.sound.set_tune(self.mood());
      }
      self.sound.tick();
      if ($T(self.anims)) {
        for (const $214 of self.anims) {
          a = $214;
          a.t = $iadd(a.t, dt);
        }
        self.anims = (($215) => {
          const $r = [];
          let a;
          for (const $216 of $215) {
            a = $216;
            if (!(!$T(a.done))) continue;
            $r.push(a);
          }
          return $r;
        })(self.anims);
        self.dirty = true;
      }
      if ($T(self.banner)) {
        t = $sub($get(self.banner, 1), dt);
        self.banner = ((t > 0) ? [$get(self.banner, 0), t] : null);
        self.dirty = true;
      }
      for (const $217 of $b.list(self.modes)) {
        m = $217;
        m.update(self, dt);
      }
      if (($T($attr(self, "play").sel) && (Math.trunc(($sub(self.clock, dt) / 0.4)) !== Math.trunc((self.clock / 0.4))))) {
        self.dirty = true;
      }
      return null;
    },
    key: function (k) {
      const self = this;
      self.mode.key(self, k);
      self.dirty = true;
      return null;
    },
    tap: function (x, y) {
      const self = this;
      self.mode.tap(self, x, y);
      self.dirty = true;
      return null;
    },
    press: function (x, y) {
      const self = this;
      self._press = [x, y, x, y, false];
      return null;
    },
    drag: function (x, y) {
      const self = this;
      let p, x0, y0, lx, ly, dragging;
      p = $getattr(self, "_press", null);
      if (!$T(p)) {
        return null;
      }
      {
        const $218 = p;
        const $219 = $u($218);
        x0 = $219[0];
        y0 = $219[1];
        lx = $219[2];
        ly = $219[3];
        dragging = $219[4];
      }
      if ((!$T(dragging) && (($b.abs($sub(x, x0)) + $b.abs($sub(y, y0))) > 6) && (self.top() === $attr(self, "play")) && $T(self.view.inside(x0, y0)))) {
        dragging = true;
      }
      if ($T(dragging)) {
        self.view.scroll($sub(lx, x), $sub(ly, y));
        self.dirty = true;
      }
      self._press = [x0, y0, x, y, dragging];
      return null;
    },
    release: function (x, y) {
      const self = this;
      let p;
      p = $getattr(self, "_press", null);
      self._press = null;
      if (($T(p) && $T($get(p, 4)))) {
        return null;
      }
      self.tap(x, y);
      return null;
    },
    wheel: function (dx, dy) {
      const self = this;
      if ((self.top() === $attr(self, "play"))) {
        self.view.scroll($mul(dx, 30), $mul(dy, 30));
        self.dirty = true;
      }
      return null;
    },
    menus: function () {
      const self = this;
      let p, e, human;
      p = $attr(self, "play");
      e = self.e;
      human = p.human();
      return [["Game", [["New game", $attr(self, "to_title")], ["Save", (!$T(e.over) ? $attr(self, "save_now") : null)], ["Load saved game", ($T(self.has_save()) ? $attr(self, "load_now") : null)], ["-", null], ["Quit", $attr(self, "quit_now")]]], ["View", $add([["Zoom in   +", (() => self.zoom(1))], ["Zoom out   -", (() => self.zoom(-1))], ["Hex grid   G", $attr(self, "toggle_grid")], [$fmt1("Counters: %s   P", ((self.style === "pictures") ? "pictures" : "NATO")), $attr(self, "toggle_style")], [$fmt1("Text: %s", ($T(self.smooth_text) ? "smooth" : "pixels")), ($T(self.measure) ? $attr(self, "toggle_text") : null)], ["Find selected   C", $attr(self, "find_selected")]], ((self.screen == null) ? [[(!$T(self.portrait) ? "Upright screen" : "Wide screen"), $attr(self, "toggle_portrait")]] : []))], ["Orders", [["End phase   E", ($T(human) ? $attr(self, "end_phase_request") : null)], ["Next unit   N", (($T(human) && $T(e.moving)) ? (() => p.order("next")) : null)], ["Next target   N", (($T(human) && (e.phase === "combat")) ? (() => p.order("nexttarget")) : null)], ["Undo move   U", ($T(p.undo) ? $attr(p, "do_undo") : null)], ["-", null], ["Turn record", $attr(self, "show_turn_track")], ["Score", $attr(self, "show_score")], ["Log   L", $attr(self, "show_log")]]], ["Options", $add($add([[$fmt1("Computer: %s", $get($get(SKILLS, self.skill), 0)), $attr(self, "cycle_skill")], [$fmt1("Speed: %s", $get($get(SPEEDS, self.speed), 0)), $attr(self, "cycle_speed")], [$fmt1("Sound: %s", ($T(self.sound.on) ? "on" : "off")), $attr(self, "toggle_sound")]], ($T($getattr(self.d, "MUSIC", null)) ? [[$fmt1("Music: %s   M", ($T(self.sound.music_on) ? "on" : "off")), $attr(self, "toggle_music")]] : [])), [["Sides...", $attr(self, "choose_sides")]])], ["Help", [["How to play   ?", $attr(self, "show_help")], ["Charts   T", $attr(self, "show_charts")], [$fmt1("About %s", self.d.TITLE), $attr(self, "show_about")]]]];
    },
    bar_items: function () {
      const self = this;
      let x, out, i, name, _, w;
      x = 6;
      out = [];
      { let $220n = 0; for (const $220 of self.menus()) {
        i = $220n++;
        const $221 = $u($220);
        name = $221[0];
        _ = $221[1];
        w = font.width(name);
        $n.append(out, [(x - 4), ((x + w) + 4), i]);
        x = (x + (w + 14));
      } }
      return out;
    },
    tap_bar: function (x) {
      const self = this;
      let x0, x1, i;
      for (const $222 of self.bar_items()) {
        const $223 = $u($222);
        x0 = $223[0];
        x1 = $223[1];
        i = $223[2];
        if (($le(x0, x) && $lt(x, x1))) {
          self.open_menu(i);
          return null;
        }
      }
      return null;
    },
    open_menu: function (i) {
      const self = this;
      let ms, x0;
      ms = self.menus();
      if (!$T(ms)) {
        return null;
      }
      x0 = $get((($224) => {
        const $r = [];
        let b;
        for (const $225 of $224) {
          b = $225;
          $r.push($get(b, 0));
        }
        return $r;
      })(self.bar_items()), i);
      self.push(DropMenu(i, x0, $get($get(ms, i), 1)));
      return null;
    },
    zoom: function (d) {
      const self = this;
      self.view.set_zoom($add($attr(self.view, "zoom"), d));
      self.save_settings();
      self.dirty = true;
      return null;
    },
    toggle_grid: function () {
      const self = this;
      self.view.grid = !$T(self.view.grid);
      self.view.arts = $d([]);
      self.save_settings();
      return null;
    },
    toggle_text: function () {
      const self = this;
      self.smooth_text = !$T(self.smooth_text);
      self.save_settings();
      return null;
    },
    toggle_style: function () {
      const self = this;
      self.style = ((self.style === "nato") ? "pictures" : "nato");
      self.save_settings();
      return null;
    },
    toggle_portrait: function () {
      const self = this;
      self.portrait = !$T(self.portrait);
      self.relayout();
      return null;
    },
    toggle_sound: function () {
      const self = this;
      self.sound.on = !$T(self.sound.on);
      self.save_settings();
      return null;
    },
    toggle_music: function () {
      const self = this;
      self.sound.music_on = !$T(self.sound.music_on);
      self.flash($fmt1("Music %s", ($T(self.sound.music_on) ? "on" : "off")));
      self.save_settings();
      return null;
    },
    cycle_skill: function () {
      const self = this;
      self.skill = $modn((self.skill + 1), $b.len(SKILLS));
      self.save_settings();
      return null;
    },
    cycle_speed: function () {
      const self = this;
      self.speed = $modn((self.speed + 1), $b.len(SPEEDS));
      self.save_settings();
      return null;
    },
    find_selected: function () {
      const self = this;
      let u;
      u = $attr(self, "play").selected_unit();
      if ($T(u)) {
        self.view.center_on(u.hex);
      }
      self.dirty = true;
      return null;
    },
    quit_now: function () {
      const self = this;
      if (!$T(self.e.over)) {
        self.save();
      }
      self.quit = true;
      return null;
    },
    save_now: function () {
      const self = this;
      self.save();
      self.flash("Game saved.");
      return null;
    },
    load_now: function () {
      const self = this;
      if ($T(self.load())) {
        self.flash("Game loaded.");
      }
      return null;
    },
    choose_sides: function () {
      const self = this;
      let e, opts, pick;
      e = self.e;
      opts = (($226) => {
        const $r = [];
        let s;
        for (const $227 of $226) {
          s = $227;
          $r.push([$fmt("%s: %s", [e.side_name(s), (($get(self.controllers, s) === "ai") ? "computer" : "player")]), s]);
        }
        return $r;
      })($attr(e, "order"));
      pick = (v) => {
        if ($in(v, self.controllers)) {
          $set(self.controllers, v, (($get(self.controllers, v) === "ai") ? "human" : "ai"));
          $n.clear($attr(self, "play"));
          self.choose_sides();
        }
        return null;
      };
      self.push(Dialog("Sides", "Tap a side to switch it between you and the computer.", $add(opts, [["Done", "_done"]]), pick));
      return null;
    },
    show_help: function () {
      const self = this;
      let pages;
      pages = $b.list(HELP);
      pages = $iadd(pages, $b.list($getattr(self.d, "HELP", [])));
      self.push($K(Dialog, null, ["How to play", pages], {width: 440}));
      return null;
    },
    show_about: function () {
      const self = this;
      let pages;
      pages = $or($b.list($getattr(self.d, "INTRO", [])), () => [self.d.TITLE]);
      self.push($K(Dialog, null, [self.d.TITLE, pages], {width: 440}));
      return null;
    },
    show_log: function () {
      const self = this;
      let lines;
      lines = self.e.log(self.viewer(), 24);
      self.push($K(Dialog, null, ["Log", $or($n.join("\n", lines), () => "Nothing yet.")], {width: 460}));
      return null;
    },
    show_score: function () {
      const self = this;
      let e, lines, secret, s, held, h, o;
      e = self.e;
      lines = [];
      secret = $and($getattr(self.d, "HIDDEN_SCORE", false), () => (!$T(e.over) && (self.viewer() != null)));
      for (const $228 of $attr(e, "order")) {
        s = $228;
        if (($T(secret) && !$eq(s, self.viewer()))) {
          continue;
        }
        $n.append(lines, $fmt("%s: %d VP", [e.side_name(s), self.vp(s)]));
      }
      $n.append(lines, "");
      for (const $229 of $attr(e, "order")) {
        s = $229;
        $n.append(lines, $fmt("%s steps lost: %d", [e.side_name(s, "adj"), $get(e.lost, s)]));
        if ($T(e.exited.get(s))) {
          $n.append(lines, $fmt("%s steps exited: %d", [e.side_name(s, "adj"), $get(e.exited, s)]));
        }
      }
      held = $d([]);
      for (const $230 of e.board.objectives.items()) {
        const $231 = $u($230);
        h = $231[0];
        o = $231[1];
        $n.append(held.setdefault(e.control.get(h), []), $fmt("%s (%d)", [$get(o, "name"), $get(o, "vp")]));
      }
      for (const $232 of $attr(e, "order")) {
        s = $232;
        if ($T(held.get(s))) {
          $n.append(lines, $fmt("%s %s: %s", [e.side_name(s), e.verb(s, "hold"), $n.join(", ", $get(held, s))]));
        }
      }
      if ($T(e.over)) {
        lines = $iadd(lines, ["", e.result]);
      }
      self.push($K(Dialog, null, ["Score", $n.join("\n", lines)], {width: 440}));
      return null;
    },
    show_turn_track: function () {
      const self = this;
      let e, lines, t, d, part, w, arr, mark;
      e = self.e;
      lines = [];
      for (let $233 = 1, $233e = (e.turns + 1); $233 < $233e; $233 += 1) {
        t = $233;
        {
          const $234 = e.date(t);
          const $235 = $u($234);
          d = $235[0];
          part = $235[1];
        }
        w = $get(e.weather(t), "name");
        arr = (($236) => {
          const $r = [];
          let u;
          for (const $237 of $236) {
            u = $237;
            if (!(((u.arrive === t) && $T(u.entry) && ($eq(u.side, self.viewer()) || (self.viewer() == null))))) continue;
            $r.push(u.name);
          }
          return $r;
        })(e.units.values());
        mark = ((t === e.turn) ? ">" : " ");
        $n.append(lines, $fmt("%s %2d  %s %s, %s%s", [mark, t, d, part, w, ($T(arr) ? (". Arriving: " + $n.join(", ", arr)) : "")]));
      }
      self.push($K(Dialog, null, ["Turn record", $n.join("\n", lines)], {width: 500}));
      return null;
    },
    show_charts: function () {
      const self = this;
      self.push(Charts());
      return null;
    },
    relayout: function () {
      const self = this;
      self.layout = Layout(self, self.portrait, self.screen);
      self.view.set_rect(self.layout.map);
      self.dirty = true;
      return null;
    },
    set_screen: function (size, portrait) {
      const self = this;
      if ((!$eq(size, self.screen) || !$eq(portrait, self.portrait))) {
        self.screen = size;
        self.portrait = portrait;
        self.relayout();
      }
      return null;
    },
    frame: function () {
      const self = this;
      let L, s;
      L = self.layout;
      if (((L == null) || !$eq(L.portrait, self.portrait) || ($T(self.screen) && !$eq([L.W, L.H], self.screen)))) {
        self.relayout();
      }
      s = self.render();
      self.dirty = false;
      return s;
    },
    render: function () {
      const self = this;
      let L, s, smooth, first, i, m;
      L = self.layout;
      s = Surface(L.W, L.H, ch(self, "bg"));
      smooth = $and(self.smooth_text, () => (self.measure != null));
      font.set_metrics(($T(smooth) ? self.measure : null));
      if ($T(smooth)) {
        s.texts = [];
      }
      first = 0;
      { let $238n = 0; for (const $238 of self.modes) {
        i = $238n++;
        m = $238;
        if ($T(m.covers)) {
          first = i;
        }
      } }
      for (const $239 of $slice(self.modes, first)) {
        m = $239;
        m.draw(self, s);
      }
      return s;
    },
    draw_bar: function (s) {
      const self = this;
      let L, x, y, w, h, x0, x1, i, name, _, t;
      L = self.layout;
      {
        const $240 = L.bar;
        const $241 = $u($240);
        x = $241[0];
        y = $241[1];
        w = $241[2];
        h = $241[3];
      }
      s.rect(x, y, w, h, ch(self, "bar"));
      for (const $242 of $b.zip(self.bar_items(), self.menus())) {
        const $243 = $u($242);
        const $244 = $u($243[0]);
        x0 = $244[0];
        x1 = $244[1];
        i = $244[2];
        const $245 = $u($243[1]);
        name = $245[0];
        _ = $245[1];
        s.text((x0 + 4), (y + 2), name, ch(self, "bar_text"));
      }
      t = self.d.TITLE;
      $K(s.text, s, [(w - 6), (y + 2), t, ch(self, "dim")], {align: "right"});
      return null;
    },
    draw_play: function (s) {
      const self = this;
      let e, p, v, viewer, h, o, hook, moving, vis, shown, dims, us, occupied, text, a, x, y, w, wd, r, u, hx, lit, avail, uid, here, lines, bh, bw, bx, by, i, ln;
      e = self.e;
      p = $attr(self, "play");
      v = self.view;
      viewer = self.viewer();
      self.draw_bar(s);
      v.draw_base(s);
      if (($T(p.reach) && $T(p.human()))) {
        {
          const $247 = $attr(v, "rect");
          const $248 = $u($247);
          x = $248[0];
          y = $248[1];
          w = $248[2];
          h = $248[3];
        }
        s.darken(x, y, w, h, 0.7);
        u = p.selected_unit();
        shown = new $S(v.visible_hexes());
        for (const $249 of $add($b.list(p.reach), ($T(u) ? [u.hex] : []))) {
          hx = $249;
          if ($in(hx, shown)) {
            v.restore(s, hx);
          }
        }
        lit = $getattr(self.d, "REACH", null);
        if ($T(lit)) {
          for (const $250 of p.reach) {
            hx = $250;
            if ($in(hx, shown)) {
              v.tint(s, hx, lit, 0.3);
            }
          }
        }
        if ($T(u)) {
          for (const $251 of p.reach) {
            hx = $251;
            if (($in(hx, shown) && $in(hx, e.enemy_hexes(u.side)))) {
              v.outline(s, hx, rgb("#ff3010"), 2);
            }
          }
        }
      }
      if (($T(p.human()) && (e.phase === "combat") && !$T(p.pending))) {
        for (const $252 of e.targets()) {
          h = $252;
          if (!$eq(h, p.target)) {
            v.tint(s, h, "#ff2000", 0.25);
          }
        }
      }
      if ((p.target != null)) {
        v.tint(s, p.target, "#ff2000", 0.45);
        avail = $add(e.attackers_for(p.target), e.supporters_for(p.target));
        for (const $253 of avail) {
          u = $253;
          v.outline(s, u.hex, ($in(u.id, p.chosen) ? rgb("#40ff40") : rgb("#808080")), 2);
        }
        v.outline(s, p.target, rgb("#ff3010"), 2);
      }
      if ($T(p.pending)) {
        v.outline(s, $get(p.pending, "target"), rgb("#ffd040"), 2);
        for (const $254 of $get(p.pending, "advance")) {
          u = $254;
          if ($T($attr(u, "alive"))) {
            v.outline(s, u.hex, ($in(u.id, p.chosen) ? rgb("#40ff40") : rgb("#a0a0a0")), 2);
          }
        }
      }
      if (((p.cursor != null) && (p.target == null) && !$T(p.sel))) {
        v.outline(s, p.cursor, rgb("#ffffff"), 1);
      }
      for (const $255 of e.board.objectives.items()) {
        const $256 = $u($255);
        h = $256[0];
        o = $256[1];
        v.flag(s, h, e.control.get(h), $get(o, "vp"));
      }
      hook = $getattr(self.d, "DRAW_MAP", null);
      if ($T(hook)) {
        hook(self, s);
      }
      moving = (($257) => {
        const $r = new $S();
        let a;
        for (const $258 of $257) {
          a = $258;
          if (!$isa(a, MoveAnim)) continue;
          $r.add(a.uid);
        }
        return $r;
      })(self.anims);
      vis = e.visible(viewer);
      shown = new $S(v.visible_hexes());
      dims = new $S();
      if ($T(p.human())) {
        for (const $259 of e.alive(e.side)) {
          u = $259;
          if ((($T(e.moving) && ((u.mp <= 0) && (0 < u.max_mp))) || ((e.phase === "combat") && ($T(u.attacked) || $T(u.fired))))) {
            dims.add(u.id);
          }
        }
      }
      if ((viewer != null)) {
        for (const $260 of self.memory.get(viewer, $d([])).items()) {
          const $261 = $u($260);
          uid = $261[0];
          h = $261[1];
          u = $get(e.units, uid);
          if (($in(uid, vis) || !$in(h, shown) || !($T($attr(u, "alive"))))) {
            continue;
          }
          if ((($262) => {
            let x;
            for (const $263 of $262) {
              x = $263;
              if ($in(x.id, vis)) return true;
            }
            return false;
          })(e.at(h))) {
            continue;
          }
          $K(v.draw_stack, v, [s, h, [u]], {ghost: true});
        }
      }
      for (const $265 of e.where().items()) {
        const $266 = $u($265);
        h = $266[0];
        us = $266[1];
        if (!$in(h, shown)) {
          continue;
        }
        here = (($267) => {
          const $r = [];
          let u;
          for (const $268 of $267) {
            u = $268;
            if (!(!$in(u.id, moving))) continue;
            $r.push(u);
          }
          return $r;
        })(p.stack_at(h));
        if ($T(here)) {
          $K(v.draw_stack, v, [s, h, here], {sel: new $S(p.sel), dims: dims});
        }
      }
      occupied = (($270) => {
        const $r = new $S();
        let h;
        for (const $271 of $270) {
          h = $271;
          if (!($T(p.stack_at(h)))) continue;
          $r.add(h);
        }
        return $r;
      })(shown);
      for (const $272 of e.board.labels) {
        const $273 = $u($272);
        h = $273[0];
        text = $273[1];
        if ($in(h, shown)) {
          v.label(s, h, text, $in(h, occupied));
        }
      }
      for (const $274 of self.anims) {
        a = $274;
        if ($isa(a, MoveAnim)) {
          u = $get(e.units, a.uid);
          if (($T($attr(u, "alive")) || (u.hex == null))) {
            {
              const $275 = a.pos(v);
              const $276 = $u($275);
              x = $276[0];
              y = $276[1];
            }
            v.counter_at(s, u, x, y);
          }
        } else {
          a.draw(self, s);
        }
      }
      p.draw_strip(s);
      {
        const $277 = $attr(v, "rect");
        const $278 = $u($277);
        x = $278[0];
        y = $278[1];
        w = $278[2];
        h = $278[3];
      }
      s.frame((x - 1), (y - 1), (w + 2), (h + 2), ch(self, "dark"));
      if ($T(self.banner)) {
        text = $get(self.banner, 0);
        lines = font.wrap(text, (w - 40));
        bh = (6 + (11 * $b.len(lines)));
        bw = ($b.max((($279) => {
          const $r = [];
          let ln;
          for (const $280 of $279) {
            ln = $280;
            $r.push(font.width(ln));
          }
          return $r;
        })(lines)) + 20);
        { const $281 = (x + Math.floor((w - bw) / 2)), $282 = (y + 8);
          bx = $281;
          by = $282;
        }
        s.rect(bx, by, bw, bh, ch(self, "panel"));
        s.bevel(bx, by, bw, bh, ch(self, "light"), ch(self, "dark"));
        { let $283n = 0; for (const $283 of lines) {
          i = $283n++;
          ln = $283;
          $K(s.text, s, [(x + Math.floor(w / 2)), ((by + 4) + (11 * i)), ln, ch(self, "accent")], {align: "center"});
        } }
      }
      for (const $285 of self.layout.items) {
        const $286 = $u($285);
        wd = $286[0];
        r = $286[1];
        wd.draw(self, s, r);
      }
      return null;
    },
    has_save: function () {
      const self = this;
      return os.path.exists(self.save_path);
    },
    save_on_leaving: function () {
      const self = this;
      if ((!$T(self.quit) && !$T(self.e.over) && !((($287) => {
        let m;
        for (const $288 of $287) {
          m = $288;
          if ($isa(m, TitleMode)) return true;
        }
        return false;
      })(self.modes)))) {
        self.save();
      }
      return null;
    },
    save: function (path = null) {
      const self = this;
      let d, tmp, fh;
      d = $d(["version", 1, "engine", self.e.to_json(), "controllers", self.controllers, "memory", (($289) => {
        const $r = new $D();
        let s, m;
        for (const $290 of $289) {
          const $291 = $u($290);
          s = $291[0];
          m = $291[1];
          $r.set(s, (($292) => {
            const $r = new $D();
            let uid, h;
            for (const $293 of $292) {
              const $294 = $u($293);
              uid = $294[0];
              h = $294[1];
              $r.set(uid, hid(h));
            }
            return $r;
          })(m.items()));
        }
        return $r;
      })(self.memory.items()), "ai", (($295) => {
        const $r = new $D();
        let s, ai;
        for (const $296 of $295) {
          const $297 = $u($296);
          s = $297[0];
          ai = $297[1];
          $r.set(s, (($298) => {
            const $r = new $D();
            let uid, h;
            for (const $299 of $298) {
              const $300 = $u($299);
              uid = $300[0];
              h = $300[1];
              $r.set(uid, hid(h));
            }
            return $r;
          })(ai.memory.items()));
        }
        return $r;
      })(self.ais.items()), "view", [$attr(self.view, "zoom"), self.view.cx, self.view.cy]]);
      try {
        tmp = (($T(path) ? path : self.save_path) + ".tmp");
        fh = $open(tmp, "w");
        json.dump(d, fh);
        fh.close();
        os.replace(tmp, ($T(path) ? path : self.save_path));
      } catch ($e) {
        if (!$caught($e, ["OSError"])) throw $e;
      }
      return null;
    },
    load: function (path = null) {
      const self = this;
      let s, mem, z, cx, cy, fh, e, ai, d;
      try {
        fh = $open(($T(path) ? path : self.save_path));
        d = json.load(fh);
        fh.close();
        e = Engine(self.d);
        e.from_json($get(d, "engine"));
      } catch ($e) {
        if (!$caught($e, ["OSError", "ValueError", "KeyError", "TypeError"])) throw $e;
        self.flash("No saved game could be read.");
        return false;
      }
      self.e = e;
      self.controllers = $get(d, "controllers");
      self.memory = (($301) => {
        const $r = new $D();
        let s, m;
        for (const $302 of $301) {
          const $303 = $u($302);
          s = $303[0];
          m = $303[1];
          $r.set(s, (($304) => {
            const $r = new $D();
            let uid, h;
            for (const $305 of $304) {
              const $306 = $u($305);
              uid = $306[0];
              h = $306[1];
              $r.set(uid, parse(h));
            }
            return $r;
          })(m.items()));
        }
        return $r;
      })(d.get("memory", $d([])).items());
      self.ais = $d([]);
      for (const $307 of d.get("ai", $d([])).items()) {
        const $308 = $u($307);
        s = $308[0];
        mem = $308[1];
        ai = self.ai_for(s);
        ai.memory = (($309) => {
          const $r = new $D();
          let uid, h;
          for (const $310 of $309) {
            const $311 = $u($310);
            uid = $311[0];
            h = $311[1];
            $r.set(uid, parse(h));
          }
          return $r;
        })(mem.items());
      }
      self.play = PlayMode(self);
      self.modes = [$attr(self, "play")];
      self.anims = [];
      self.e.events = [];
      {
        const $312 = d.get("view", [$attr(self.view, "zoom"), 0, 0]);
        const $313 = $u($312);
        z = $313[0];
        cx = $313[1];
        cy = $313[2];
      }
      self.view.zoom = z;
      self.relayout();
      { const $314 = cx, $315 = cy;
        self.view.cx = $314;
        self.view.cy = $315;
      }
      self.view.clamp();
      if ($T(e.over)) {
        self.flash(e.result, 4);
      }
      self.dirty = true;
      return true;
    },
    load_settings: function () {
      const self = this;
      let fh, d;
      try {
        fh = $open(self.settings_path);
        d = json.load(fh);
        fh.close();
      } catch ($e) {
        if (!$caught($e, ["OSError", "ValueError"])) throw $e;
        return null;
      }
      self.view.zoom = d.get("zoom", $attr(self.view, "zoom"));
      self.style = d.get("style", self.style);
      self.smooth_text = d.get("smooth_text", true);
      self.view.grid = d.get("grid", true);
      self.speed = d.get("speed", self.speed);
      self.skill = d.get("skill", self.skill);
      if (!($T(d.get("sound", true)))) {
        self.sound.on = false;
      }
      if (!($T(d.get("music", true)))) {
        self.sound.music_on = false;
      }
      return null;
    },
    save_settings: function () {
      const self = this;
      let fh;
      try {
        fh = $open(self.settings_path, "w");
        json.dump($d(["zoom", $attr(self.view, "zoom"), "style", self.style, "smooth_text", self.smooth_text, "grid", self.view.grid, "speed", self.speed, "skill", self.skill, "sound", self.sound.on, "music", self.sound.music_on]), fh);
        fh.close();
      } catch ($e) {
        if (!$caught($e, ["OSError"])) throw $e;
      }
      return null;
    },
  });
  $M.Game = Game;
  BuildMenu = $class("BuildMenu", Mode, {
    __init__: $f(function (hx) {
      const self = this;
      self.hx = hx;
      self.rects = [];
      return null;
    }, ["hx"]),
    rows: function (g) {
      const self = this;
      let e, Unit, out, kind, b, probe;
      e = g.e;
      Unit = $req("units").Unit;
      out = [];
      for (const $316 of $getattr(g.d, "BUILDS", $d([])).items()) {
        const $317 = $u($316);
        kind = $317[0];
        b = $317[1];
        probe = Unit($dict($get(b, "unit"), $d(["side", e.side, "id", "?"])), e.types);
        $n.append(out, [kind, b, probe, e.build_reason(kind, self.hx)]);
      }
      return out;
    },
    box: function (g, n) {
      const self = this;
      let W, H, w, h;
      { const $318 = g.layout.W, $319 = g.layout.H;
        W = $318;
        H = $319;
      }
      w = Math.min(420, (W - 16));
      h = Math.min((H - 20), ((24 + $mul(n, 24)) + 26));
      return [Math.floor((W - w) / 2), Math.floor((H - h) / 2), w, h];
    },
    draw: function (g, s) {
      const self = this;
      let e, rows, x, y, w, h, yy, tw, i, kind, b, probe, why, note;
      e = g.e;
      rows = self.rows(g);
      {
        const $320 = self.box(g, $b.len(rows));
        const $321 = $u($320);
        x = $321[0];
        y = $321[1];
        w = $321[2];
        h = $321[3];
      }
      s.rect((x + 4), (y + 4), w, h, [0, 0, 0]);
      s.rect(x, y, w, h, ch(g, "panel"));
      s.bevel(x, y, w, h, ch(g, "light"), ch(g, "dark"), 2);
      s.rect((x + 2), (y + 2), (w - 4), 14, ch(g, "bar"));
      $K(s.text, s, [(x + Math.floor(w / 2)), (y + 4), fit($fmt1("Build at %s", e.place(self.hx)), (w - 120)), ch(g, "bar_text")], {align: "center"});
      $K(s.text, s, [($add(x, w) - 8), (y + 4), $fmt("%s %d", [$getattr(g.d, "RESOURCE", "Points"), $get(e.treasury, e.side)]), ch(g, "accent")], {align: "right"});
      self.rects = [];
      yy = (y + 22);
      tw = ((w - 24) - 62);
      { let $324n = 0; for (const $324 of rows) {
        i = $324n++;
        const $325 = $u($324);
        kind = $325[0];
        b = $325[1];
        probe = $325[2];
        why = $325[3];
        if (((yy + 22) > ($add(y, h) - 24))) {
          break;
        }
        self.rects = $iadd(self.rects, draw_buttons(g, s, [["Build", kind, !$T(why)]], (x + 10), (yy + 2), 56, 15));
        s.text((x + 74), yy, fit($fmt("%d. %s  (%d)   %s", [(i + 1), b.get("name", kind), b.get("cost", 0), probe.values()]), tw), (!$T(why) ? ch(g, "text") : ch(g, "dim")));
        note = b.get("about", "");
        if (($T(why) && !($n.startswith(why, "costs")))) {
          note = ($add($n.upper($slice(why, null, 1)), $slice(why, 1)) + ".");
        }
        s.text((x + 74), (yy + 10), fit(note, tw), (($T(why) && !($n.startswith(why, "costs"))) ? ch(g, "red") : ch(g, "dim")));
        yy = (yy + 24);
      } }
      self.rects = $iadd(self.rects, draw_buttons(g, s, [["Done", "_done"]], (x + Math.floor((w - 90) / 2)), ($add(y, h) - 22), 90, 15));
      return null;
    },
    build: function (g, kind) {
      const self = this;
      let u;
      u = g.e.build(kind, self.hx);
      if ((u == null)) {
        g.sound.play("nope");
        return null;
      }
      g.after_engine();
      $attr(g, "play").select([u]);
      return null;
    },
    key: function (g, k) {
      const self = this;
      let rows, i;
      if ((k === "esc" || k === "enter" || k === "space" || k === "d")) {
        $n.pop(g, self);
      } else if ($n.isdigit(k)) {
        rows = self.rows(g);
        i = ($b.int(k) - 1);
        if (((0 <= i) && (i < $b.len(rows)))) {
          self.build(g, $get($get(rows, i), 0));
        }
      }
      return null;
    },
    tap: function (g, x, y) {
      const self = this;
      let v;
      v = hit(self.rects, x, y);
      if ((v === "_done")) {
        g.sound.play("click");
        $n.pop(g, self);
      } else if ((v != null)) {
        self.build(g, v);
      }
      g.dirty = true;
      return null;
    },
  });
  $M.BuildMenu = BuildMenu;
  Charts = $class("Charts", Mode, {
    __init__: $f(function () {
      const self = this;
      self.rects = [];
      return null;
    }, []),
    draw: function (g, s) {
      const self = this;
      let e, W, H, w, h, x, y, cols, cw, tx, ty, i, c, r, row, yy, key, ln, swatch, classes, mc, used, name, extra, k, sp, res, t, sh, good, bad, col;
      e = g.e;
      { const $326 = g.layout.W, $327 = g.layout.H;
        W = $326;
        H = $327;
      }
      { const $328 = Math.min(620, (W - 8)), $329 = Math.min(440, (H - 20));
        w = $328;
        h = $329;
      }
      { const $330 = Math.floor((W - w) / 2), $331 = Math.floor((H - h) / 2);
        x = $330;
        y = $331;
      }
      s.rect((x + 4), (y + 4), w, h, [0, 0, 0]);
      s.rect(x, y, w, h, ch(g, "panel"));
      s.bevel(x, y, w, h, ch(g, "light"), ch(g, "dark"), 2);
      s.rect((x + 2), (y + 2), (w - 4), 14, ch(g, "bar"));
      $K(s.text, s, [(x + Math.floor(w / 2)), (y + 4), "Combat results and terrain", ch(g, "bar_text")], {align: "center"});
      cols = $attr(e, "columns");
      cw = Math.min(48, Math.floor((w - 40) / $b.len(cols)));
      tx = (x + 10);
      ty = (y + 22);
      s.text(tx, ty, "Die", ch(g, "dim"));
      { let $333n = 0; for (const $333 of cols) {
        i = $333n++;
        c = $333;
        $K(s.text, s, [(((tx + 30) + (i * cw)) + Math.floor(cw / 2)), ty, c, ch(g, "accent")], {align: "center"});
      } }
      { let $335n = 0; for (const $335 of e.table) {
        r = $335n++;
        row = $335;
        yy = ((ty + 12) + (r * 11));
        s.text((tx + 6), yy, $b.str((r + 1)), ch(g, "accent"));
        { let $336n = 0; for (const $336 of row) {
          i = $336n++;
          res = $336;
          good = $or($get(res, "d"), () => $or($get(res, "de"), () => $get(res, "retreat")));
          bad = $or($get(res, "a"), () => $get(res, "ae"));
          col = (($T(good) && !$T(bad)) ? rgb("#80e080") : (($T(bad) && !$T(good)) ? rgb("#ff8060") : ch(g, "text")));
          $K(s.text, s, [(((tx + 30) + (i * cw)) + Math.floor(cw / 2)), yy, $get(res, "text"), col], {align: "center"});
        } }
      } }
      yy = ((ty + 16) + ($b.len(e.table) * 11));
      key = ($n.join(" ", crt_key(e)) + "  Odds round down; terrain and other shifts move the column.");
      for (const $338 of font.wrap(key, (w - 20))) {
        ln = $338;
        s.text(tx, yy, ln, ch(g, "dim"));
        yy = (yy + 10);
      }
      yy = (yy + 6);
      swatch = $req("terrain").swatch;
      classes = $b.sorted((($339) => {
        const $r = new $S();
        let t, mc;
        for (const $340 of $339) {
          t = $340;
          for (const $341 of t.get("move", $d([]))) {
            mc = $341;
            $r.add(mc);
          }
        }
        return $r;
      })(e.board.T.values()), null, null);
      s.text((tx + 22), yy, "Terrain", ch(g, "accent"));
      { let $342n = 0; for (const $342 of classes) {
        i = $342n++;
        mc = $342;
        s.text(((tx + 150) + (i * 48)), yy, mc, ch(g, "accent"));
      } }
      s.text(((tx + 150) + ($b.len(classes) * 48)), yy, "Defence", ch(g, "accent"));
      yy = (yy + 12);
      used = $b.sorted(new $S(e.board.hexes.values()), ((n) => $get(e.board.T, n).get("z", 0)), null);
      for (const $343 of used) {
        name = $343;
        t = $get(e.board.T, name);
        if ((yy > ((y + h) - 40))) {
          break;
        }
        s.blit(swatch(t, 10), (tx + 6), yy);
        s.text((tx + 22), yy, $get(t, "name"), ch(g, "text"));
        { let $344n = 0; for (const $344 of classes) {
          i = $344n++;
          mc = $344;
          c = t.get("move", $d([])).get(mc);
          s.text(((tx + 150) + (i * 48)), yy, (((c == null) || $T(t.get("impassable"))) ? "-" : $fmt1("%g", c)), ch(g, "text"));
        } }
        sh = t.get("shift", 0);
        s.text(((tx + 150) + ($b.len(classes) * 48)), yy, ($T(sh) ? $fmt1("%+d", sh) : "-"), ch(g, "text"));
        yy = (yy + 11);
      }
      extra = [];
      for (const $345 of e.board.Rd.items()) {
        const $346 = $u($345);
        k = $346[0];
        sp = $346[1];
        if ((($347) => {
          let v;
          for (const $348 of $347) {
            v = $348;
            if ($eq(v, k)) return true;
          }
          return false;
        })(e.board.roads.values())) {
          $n.append(extra, $fmt("%s: %s", [$get(sp, "name"), $n.join(", ", (($349) => {
            const $r = [];
            let m, c;
            for (const $350 of $349) {
              const $351 = $u($350);
              m = $351[0];
              c = $351[1];
              if (!((c != null))) continue;
              $r.push($fmt("%s %g", [m, c]));
            }
            return $r;
          })($get(sp, "cost").items()))]));
        }
      }
      for (const $352 of e.board.S.items()) {
        const $353 = $u($352);
        k = $353[0];
        sp = $353[1];
        if ((($354) => {
          let v;
          for (const $355 of $354) {
            v = $355;
            if ($eq(v, k)) return true;
          }
          return false;
        })(e.board.rivers.values())) {
          $n.append(extra, $fmt("%s: crossing +%s%s", [$get(sp, "name"), $n.join("/", (($356) => {
            const $r = [];
            let c;
            for (const $357 of $356) {
              c = $357;
              $r.push(((c == null) ? "-" : $fmt1("%g", c)));
            }
            return $r;
          })($get(sp, "cost").values())), ($T(sp.get("halve")) ? ", attacks across at half" : "")]));
        }
      }
      for (const $358 of extra) {
        ln = $358;
        if ((yy > ((y + h) - 30))) {
          break;
        }
        s.text((tx + 6), yy, fit(ln, (w - 24)), ch(g, "dim"));
        yy = (yy + 10);
      }
      self.rects = draw_buttons(g, s, [["Close", "close"]], ((x + Math.floor(w / 2)) - 40), ((y + h) - 20), 80, 15);
      return null;
    },
    key: function (g, k) {
      const self = this;
      if ((k === "esc" || k === "enter" || k === "space" || k === "t")) {
        $n.pop(g, self);
      }
      return null;
    },
    tap: function (g, x, y) {
      const self = this;
      $n.pop(g, self);
      return null;
    },
  });
  $M.Charts = Charts;
  crt_key = (e) => {
    let rs, out;
    rs = (($359) => {
      const $r = [];
      let row, r;
      for (const $360 of $359) {
        row = $360;
        for (const $361 of row) {
          r = $361;
          $r.push(r);
        }
      }
      return $r;
    })(e.table);
    out = [];
    if ((($362) => {
      let r;
      for (const $363 of $362) {
        r = $363;
        if ($T($get(r, "a"))) return true;
      }
      return false;
    })(rs)) {
      $n.append(out, "A1, A2: the attacker loses steps.");
    }
    if ((($364) => {
      let r;
      for (const $365 of $364) {
        r = $365;
        if ($T($get(r, "d"))) return true;
      }
      return false;
    })(rs)) {
      $n.append(out, "D1, D2: the defender does.");
    }
    if ((($366) => {
      let r;
      for (const $367 of $366) {
        r = $367;
        if ($T($get(r, "retreat"))) return true;
      }
      return false;
    })(rs)) {
      $n.append(out, "R: the defender retreats.");
    }
    if ((($368) => {
      let r;
      for (const $369 of $368) {
        r = $369;
        if (($get(r, "text") === "EX")) return true;
      }
      return false;
    })(rs)) {
      $n.append(out, "EX: both lose one.");
    }
    if ((($370) => {
      let r;
      for (const $371 of $370) {
        r = $371;
        if ($T(r.get("disable"))) return true;
      }
      return false;
    })(rs)) {
      $n.append(out, "D: disabled; it can't move or fire in its next turn, and a second D destroys it.");
    }
    if ((($372) => {
      let r;
      for (const $373 of $372) {
        r = $373;
        if ($T($get(r, "de"))) return true;
      }
      return false;
    })(rs)) {
      $n.append(out, $fmt1("%s: destroyed.", $n.join("/", $b.sorted((($374) => {
        const $r = new $S();
        let r;
        for (const $375 of $374) {
          r = $375;
          if (!($T($get(r, "de")))) continue;
          $r.add($get(r, "text"));
        }
        return $r;
      })(rs), null, null))));
    }
    if ((($376) => {
      let r;
      for (const $377 of $376) {
        r = $377;
        if ($T($get(r, "ae"))) return true;
      }
      return false;
    })(rs)) {
      $n.append(out, "AE: the attackers are destroyed.");
    }
    return out;
  };
  $M.crt_key = crt_key;
  HELP = ["Grognard games are played on a map of hexagons with counters for units, as on a table top. Each turn every side moves, then attacks. The panels show the date and weather, the score, the objectives and whose phase it is. The bar at the top has the menus.", "MOVING. Tap one of your units to select it: the hexes it can reach light up. Tap one to move there. A unit that has just moved stays selected, but tapping another of your units then picks that one up; to stack a unit onto friends, select it first, then tap them. Each unit has movement points; terrain costs more or less to enter, and roads are quickest. A unit that moves next to an enemy unit (into its zone of control) must stop, unless a friendly unit is already there. Selecting a stack shows all its units in a strip in the corner of the map: tap one to pick it, or Whole stack to move them together. Undo takes back a move until you meet the enemy. End move goes on to combat.", "FIGHTING. In the combat phase, enemy hexes you can attack are shaded red. Tap one: every unit that can join in is picked (outlined in green). Tap a hex of your units to leave them out or put them back. Artillery can join from a distance (its range is on the counter in brackets). The panel shows the odds, the shifts for terrain and the like, and what each roll of the die would do. Attack! rolls it.", "RESULTS are taken in steps: most units can lose one and fight on weaker (a light band across the top of the counter), and are destroyed when they lose their last. A defender forced back that can't retreat loses another step instead. If a hex is emptied, the attackers may advance into it. Each unit attacks once a turn, and each hex can be attacked once.", "SUPPLY. A unit that can't trace a line back to its side's supply (free of the enemy and their zones of control) is out of supply: a red corner on its counter. It moves at half speed and attacks at half strength. The enemy only shows when your units are near (fog of war): where you last saw them is marked with a ?.", "KEYS. Arrows scroll; + and - zoom; N next unit (or target); U undo; E or Space ends the phase; A or Enter attacks; Esc cancels or opens the menus; C finds the selected unit; T shows the combat and terrain charts; L the log; G the hex grid; P counter pictures; M the music (in a game that has some); ? this help. Drag the map to scroll it, or use the arrows on the panel."];
  $M.HELP = HELP;
},
grognard($req, $M) {
  let os, sys, parse, hid, Widget, widget, pattern, symbol, ICONS, icon, Painter, default_icon, icon_image, play_out;
  os = $req("os");
  $M.os = os;
  $M.sys = sys;
  parse = $req("hexgrid").parse;
  hid = $req("hexgrid").hid;
  $M.parse = parse;
  $M.hid = hid;
  Widget = $req("widgets").Widget;
  widget = $req("widgets").widget;
  $M.Widget = Widget;
  $M.widget = widget;
  pattern = $req("terrain").pattern;
  $M.pattern = pattern;
  symbol = $req("counters").symbol;
  $M.symbol = symbol;
  ICONS = $d([]);
  $M.ICONS = ICONS;
  icon = (name) => {
    let reg;
    reg = (fn) => {
      $set(ICONS, name, fn);
      return fn;
    };
    return reg;
  };
  $M.icon = icon;
  Painter = $class("Painter", null, {
    __init__: $f(function (n) {
      const self = this;
      let Pen;
      Pen = $req("counters").Pen;
      self.n = n;
      self.pen = Pen(n, n);
      return null;
    }, ["n"]),
    fill: function (c) {
      const self = this;
      let rgb;
      rgb = $req("gfx").rgb;
      self.pen.rect(0, 0, self.n, self.n, rgb(c));
      return null;
    },
    rect: function (x, y, w, h, c) {
      const self = this;
      let rgb;
      rgb = $req("gfx").rgb;
      self.pen.rect(x, y, w, h, rgb(c));
      return null;
    },
    disc: function (cx, cy, r, c) {
      const self = this;
      let rgb;
      rgb = $req("gfx").rgb;
      $K(self.pen.oval, self.pen, [cx, cy, r, r, rgb(c)], {fill: rgb(c)});
      return null;
    },
    line: function (x0, y0, x1, y1, c, width = 1) {
      const self = this;
      let rgb, n, h, i, t, x, y;
      rgb = $req("gfx").rgb;
      c = rgb(c);
      n = (Math.trunc(Math.max($b.abs($sub(x1, x0)), $b.abs($sub(y1, y0)))) + 1);
      h = (width / 2);
      for (let $2 = 0, $2e = (n + 1); $2 < $2e; $2 += 1) {
        i = $2;
        t = (i / n);
        x = $add(x0, $mul($sub(x1, x0), t));
        y = $add(y0, $mul($sub(y1, y0), t));
        self.pen.rect(Math.trunc(((x - h) + 0.5)), Math.trunc(((y - h) + 0.5)), $max2(1, width), $max2(1, width), c);
      }
      return null;
    },
    image: function () {
      const self = this;
      return self.pen.image();
    },
  });
  $M.Painter = Painter;
  default_icon = icon("grognard")((p, n) => {
    let math, cs, y, c, x, inside;
    math = $req("math");
    p.fill("#2a3a5a");
    cs = (() => {
      const $r = [];
      let a;
      for (let $4 = 0, $4e = 360; $4 < $4e; $4 += 60) {
        a = $4;
        $r.push([((n / 2) + $mul($mul(math.cos(math.radians(a)), n), 0.48)), ((n / 2) + $mul($mul(math.sin(math.radians(a)), n), 0.48))]);
      }
      return $r;
    })();
    for (let $5 = 0, $5e = n; $5 < $5e; $5 += 1) {
      y = $5;
      for (let $6 = 0, $6e = n; $6 < $6e; $6 += 1) {
        x = $6;
        inside = (() => {
          let i;
          for (let $8 = 0, $8e = 6; $8 < $8e; $8 += 1) {
            i = $8;
            if (!(($sub($mul($sub($get($get(cs, $modn((i + 1), 6)), 0), $get($get(cs, i), 0)), (y - $get($get(cs, i), 1))), $mul($sub($get($get(cs, $modn((i + 1), 6)), 1), $get($get(cs, i), 1)), (x - $get($get(cs, i), 0)))) >= 0))) return false;
          }
          return true;
        })();
        if ($T(inside)) {
          p.rect(x, y, 1, 1, "#9cbf68");
        }
      }
    }
    c = $mul(n, 0.3);
    p.rect(((n / 2) - c), ((n / 2) - c), $mul(2, c), $mul(2, c), "#a2acb4");
    p.rect(((n / 2) - $mul(c, 0.6)), ((n / 2) - $mul(c, 0.5)), $mul(c, 1.2), $mul(c, 0.8), "#ffffff");
    p.line(((n / 2) - $mul(c, 0.6)), ((n / 2) - $mul(c, 0.5)), ((n / 2) + $mul(c, 0.6)), ((n / 2) + $mul(c, 0.3)), "#000000", Math.max(1, Math.floor(n / 40)));
    p.line(((n / 2) - $mul(c, 0.6)), ((n / 2) + $mul(c, 0.3)), ((n / 2) + $mul(c, 0.6)), ((n / 2) - $mul(c, 0.5)), "#000000", Math.max(1, Math.floor(n / 40)));
    return null;
  });
  $M.default_icon = default_icon;
  icon_image = (gdef, n = 64) => {
    let fn, p;
    fn = $or(ICONS.get($getattr(gdef, "ICON", "grognard")), () => $get(ICONS, "grognard"));
    p = Painter(n);
    fn(p, n);
    return p.image();
  };
  $M.icon_image = icon_image;
  play_out = $f((gdef, seed = 0, skill = 1.0, turns = null, log = null) => {
    let Engine, ai_class, e, AI, ais, n, act, res, adv;
    Engine = $req("rules").Engine;
    ai_class = $req("ai").ai_class;
    e = $K(Engine, null, [gdef], {seed: seed});
    AI = ai_class(gdef);
    ais = (($9) => {
      const $r = new $D();
      let i, s;
      for (const $10 of $9) {
        const $11 = $u($10);
        i = $11[0];
        s = $11[1];
        $r.set(s, $K(AI, null, [e, s], {skill: skill, seed: $add($mul(seed, 7), i)}));
      }
      return $r;
    })($b.enumerate($attr(e, "order")));
    n = 0;
    while ((!$T(e.over) && ((turns == null) || $le(e.turn, turns)))) {
      act = $get(ais, e.side).next_action();
      if (($get(act, 0) === "move")) {
        if ((e.move($get(e.units, $get(act, 1)), $get(act, 2)) == null)) {
          throw $err("RuntimeError", $fmt("the computer tried an illegal move: %r", [act]));
        }
      } else if (($get(act, 0) === "build")) {
        if ((e.build($get(act, 1), $get(act, 2)) == null)) {
          throw $err("RuntimeError", $fmt("the computer tried an illegal build: %r", [act]));
        }
      } else if (($get(act, 0) === "act")) {
        if (!($T(e.act($get(e.units, $get(act, 1)), $get(act, 2))))) {
          throw $err("RuntimeError", $fmt("the computer tried an illegal order: %r", [act]));
        }
      } else if (($get(act, 0) === "attack")) {
        res = e.resolve($get(act, 1), (($12) => {
          const $r = [];
          let i;
          for (const $13 of $12) {
            i = $13;
            $r.push($get(e.units, i));
          }
          return $r;
        })($get(act, 2)), (($14) => {
          const $r = [];
          let i;
          for (const $15 of $14) {
            i = $15;
            $r.push($get(e.units, i));
          }
          return $r;
        })($get(act, 3)));
        adv = $get(ais, e.side).choose_advance(res);
        e.advance((($16) => {
          const $r = [];
          let i;
          for (const $17 of $16) {
            i = $17;
            $r.push($get(e.units, i));
          }
          return $r;
        })(adv), $get(act, 1));
      } else {
        e.end_phase();
      }
      e.events = [];
      n = (n + 1);
      if ((n > 50000)) {
        throw $err("RuntimeError", "the game never ended");
      }
    }
    if ((log != null)) {
      $n.extend(log, e.log());
    }
    return e;
  }, ["gdef", "seed", "skill", "turns", "log"]);
  $M.play_out = play_out;
},
};
