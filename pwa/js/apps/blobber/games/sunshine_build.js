// Written by tools/port_blobber.py from the Python Blobber's sunshine_build.py: change that instead.
import { $D, $K, $T, $add, $attr, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $get, $getattr, $gt, $le, $lt, $max2, $min2, $modn, $mul, $n, $set, $setattr, $sub, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let font, Mode, TextInput, draw_buttons, hit_button, RX, RY, RW, RH, rgb, Character, WardrobeMode, copy_of, R, P, STATS, GOLD, TXT, DIM, BAD, SEL, COL, ROWS, BuildMode, create;
  font = $req("font");
  $M.font = font;
  Mode = $req("game").Mode;
  TextInput = $req("game").TextInput;
  draw_buttons = $req("game").draw_buttons;
  hit_button = $req("game").hit_button;
  RX = $req("game").RX;
  RY = $req("game").RY;
  RW = $req("game").RW;
  RH = $req("game").RH;
  $M.Mode = Mode;
  $M.TextInput = TextInput;
  $M.draw_buttons = draw_buttons;
  $M.hit_button = hit_button;
  $M.RX = RX;
  $M.RY = RY;
  $M.RW = RW;
  $M.RH = RH;
  rgb = $req("gfx").rgb;
  $M.rgb = rgb;
  Character = $req("rules").Character;
  $M.Character = Character;
  WardrobeMode = $req("wardrobe").WardrobeMode;
  copy_of = $req("wardrobe").copy_of;
  $M.WardrobeMode = WardrobeMode;
  $M.copy_of = copy_of;
  R = $req("sunshine_rules");
  $M.R = R;
  P = $req("sunshine_rules").P;
  STATS = $req("sunshine_rules").STATS;
  $M.P = P;
  $M.STATS = STATS;
  GOLD = rgb("#ffd860");
  $M.GOLD = GOLD;
  TXT = rgb("#e8dcc0");
  $M.TXT = TXT;
  DIM = rgb("#9a8e78");
  $M.DIM = DIM;
  BAD = rgb("#ff9a80");
  $M.BAD = BAD;
  SEL = rgb("#4a3c26");
  $M.SEL = SEL;
  COL = [20, 210, 440];
  $M.COL = COL;
  ROWS = 18;
  $M.ROWS = ROWS;
  BuildMode = $class("BuildMode", Mode, {
    full: true,
    __init__: $f(function (c, done, cancel, new$ = false) {
      const self = this;
      self.orig = c;
      self.c = copy_of(c);
      { const $1 = done, $2 = cancel, $3 = new$;
        self.done = $1;
        self.cancel = $2;
        self.new = $3;
      }
      self.floor = ($T(new$) ? $d([]) : $dict((($4) => {
        const $r = new $D();
        let k, _;
        for (const $5 of $4) {
          const $6 = $u($5);
          k = $6[0];
          _ = $6[1];
          $r.set(k, $getattr(c, k));
        }
        return $r;
      })(STATS), c.pow));
      self.left = $add((($7) => {
        const $r = [];
        let k, _;
        for (const $8 of $7) {
          const $9 = $u($8);
          k = $9[0];
          _ = $9[1];
          $r.push(["stat", k]);
        }
        return $r;
      })(STATS), (($10) => {
        const $r = [];
        let p;
        for (const $11 of $10) {
          p = $11;
          if (!($T($get($get(P, p), "skill")))) continue;
          $r.push(["pow", p]);
        }
        return $r;
      })(P));
      self.right = (($12) => {
        const $r = [];
        let p;
        for (const $13 of $12) {
          p = $13;
          if (!(!($T($get($get(P, p), "skill"))))) continue;
          $r.push(["pow", p]);
        }
        return $r;
      })(P);
      { const $14 = 0, $15 = [0, 0], $16 = 0;
        self.col = $14;
        self.sel = $15;
        self.top = $16;
      }
      { const $17 = [], $18 = [];
        self.rows = $17;
        self.btns = $18;
      }
      return null;
    }, ["c", "done", "cancel", "new"]),
    points: function () {
      const self = this;
      return $sub(R.budget(self.c), R.cost(self.c));
    },
    list: function () {
      const self = this;
      return ((self.col === 0) ? self.left : self.right);
    },
    draw: function (g, s) {
      const self = this;
      let c, left, y, n, kind, k, d, plus, a, b, name, text, price, line;
      c = self.c;
      R.refresh(c);
      s.rect(8, 8, 624, 266, rgb("#1e1a16"));
      s.bevel(8, 8, 624, 266, rgb("#8a7a5a"), rgb("#0a0806"), 2);
      $K(s.text, s, [$get(COL, 0), 16, c.name, GOLD], {scale: 2});
      s.text($get(COL, 1), 22, $fmt("%s %s, %s", [c.race, $n.lower(c.cls), R.title(c)]), DIM);
      left = self.points();
      $K(s.text, s, [620, 16, $fmt1("%d CP", left), ((left >= 0) ? GOLD : BAD)], {scale: 2, align: "right"});
      self.rows = [];
      y = 40;
      { let $21n = 0; for (const $21 of self.left) {
        n = $21n++;
        const $22 = $u($21);
        kind = $22[0];
        k = $22[1];
        if ((n === $b.len(STATS))) {
          s.text($get(COL, 0), (y + 4), "Skills", GOLD);
          y = (y + 16);
        }
        self.row(s, 0, n, kind, k, y);
        y = (y + font.LINE);
      } }
      self.top = $max2(0, $b.min([self.top, $get(self.sel, 1), ($b.len(self.right) - ROWS)]));
      if (($get(self.sel, 1) >= (self.top + ROWS))) {
        self.top = (($get(self.sel, 1) - ROWS) + 1);
      }
      y = 40;
      for (let $23 = self.top, $23e = Math.min($b.len(self.right), (self.top + ROWS)); $23 < $23e; $23 += 1) {
        n = $23;
        self.row(s, 1, n, ...$get(self.right, n), y);
        y = (y + font.LINE);
      }
      if ($T(self.top)) {
        s.text(($get(COL, 2) - 14), 30, font.UP, DIM);
      }
      if (((self.top + ROWS) < $b.len(self.right))) {
        s.text(($get(COL, 2) - 14), y, font.DOWN, DIM);
      }
      y = 40;
      {
        const $24 = R.punch_dice(c);
        const $25 = $u($24);
        d = $25[0];
        plus = $25[1];
      }
      for (const $26 of [["Hits To Kill", $b.str(c.maxhp)], ["Power Points", $b.str(c.maxsp)], ["PP back a round", $fmt1("%.1f", R.regen(c))], ["Punch", R.dice(d, plus)], ["To hit", $fmt1("%+d", R.to_hit(c))], ["Hittability", $b.str(R.hittability(c))], ["Off every blow", $b.str(R.inv(c))], ["The Whip", $b.str(R.whip_bonus(c, ($T(g.st) ? g : null)))]]) {
        const $27 = $u($26);
        a = $27[0];
        b = $27[1];
        s.text($get(COL, 2), y, a, TXT);
        $K(s.text, s, [620, y, b, GOLD], {align: "right"});
        y = (y + font.LINE);
      }
      y = (y + 8);
      {
        const $29 = $get(self.list(), $get(self.sel, self.col));
        const $30 = $u($29);
        kind = $30[0];
        k = $30[1];
      }
      name = ((kind === "stat") ? $get($dict(STATS), k) : $get($get(P, k), "name"));
      text = ((kind === "stat") ? $get(R.STAT_TEXT, k) : $get($get(P, k), "text"));
      s.text($get(COL, 2), y, name, GOLD);
      y = (y + font.LINE);
      price = ((kind === "stat") ? "2 CP a point." : $fmt("%d CP%s.", [$get($get(P, k), "cost"), (($get($get(P, k), "max") === 1) ? "" : $fmt(", then %d each, up to %d", [$get($get(P, k), "more"), $get($get(P, k), "max")]))]));
      for (const $31 of font.wrap($add((text + " "), price), 180)) {
        line = $31;
        s.text($get(COL, 2), y, line, TXT);
        y = (y + font.LINE);
      }
      self.btns = draw_buttons(s, [["-10", ","], ["-1", "left"], ["+1", "right"], ["+10", "."], [($T(self.col) ? "Skills" : "Powers"), "tab"], ["Cancel", "esc"], ["Done", "enter"]], 20, 254, 600);
      return null;
    },
    row: function (s, col, n, kind, k, y) {
      const self = this;
      let c, x, wide, v;
      c = self.c;
      x = $get(COL, col);
      wide = ((col === 0) ? 176 : 208);
      if (($eq(self.col, col) && $eq($get(self.sel, col), n))) {
        s.rect((x - 4), (y - 1), (wide + 8), font.LINE, SEL);
      }
      if ((kind === "stat")) {
        v = $getattr(c, k);
        s.text(x, y, $get($dict(STATS), k), TXT);
        $K(s.text, s, [((x + wide) - 44), y, $b.str(v), GOLD], {align: "right"});
        $K(s.text, s, [(x + wide), y, $b.str($mul(v, 2)), DIM], {align: "right"});
      } else {
        v = c.pow.get(k, 0);
        s.text(x, y, $get($get(P, k), "name"), ($T(v) ? TXT : DIM));
        if ($T(v)) {
          $K(s.text, s, [((x + wide) - 44), y, (($get($get(P, k), "max") === 1) ? "yes" : $fmt("%d%s", [v, $get($get(P, k), "unit")])), GOLD], {align: "right"});
        }
        $K(s.text, s, [(x + wide), y, $b.str(($T(v) ? R.levels_cost(k, v) : $get($get(P, k), "cost"))), DIM], {align: "right"});
      }
      $n.append($attr(self, "rows"), [col, n, (x - 4), (y - 1), ((x + wide) + 4), ($add(y, font.LINE) - 1)]);
      return null;
    },
    change: function (g, d) {
      const self = this;
      let kind, k, c, plain, new$, step, top, cur, low;
      {
        const $36 = $get(self.list(), $get(self.sel, self.col));
        const $37 = $u($36);
        kind = $37[0];
        k = $37[1];
      }
      c = self.c;
      plain = (c.race === "Adventuress");
      if ((kind === "stat")) {
        top = ($T(plain) ? 20 : 150);
        { const $38 = $getattr(c, k), $39 = self.floor.get(k, 3);
          cur = $38;
          low = $39;
        }
      } else {
        top = (($T(plain) && !($T($get($get(P, k), "skill")))) ? 0 : $get($get(P, k), "max"));
        { const $40 = c.pow.get(k, 0), $41 = self.floor.get(k, 0);
          cur = $40;
          low = $41;
        }
      }
      new$ = $max2(low, $min2($max2(top, low), $add(cur, d)));
      step = ($gt(new$, cur) ? 1 : -1);
      while (!$eq(new$, cur)) {
        self.put(kind, k, new$);
        if (((step < 0) || (self.points() >= 0))) {
          g.sound.play("menu");
          return null;
        }
        new$ = (new$ - step);
      }
      self.put(kind, k, cur);
      g.sound.play("bump");
      return null;
    },
    put: function (kind, k, v) {
      const self = this;
      if ((kind === "stat")) {
        $setattr(self.c, k, v);
      } else if ($T(v)) {
        $set(self.c.pow, k, v);
      } else {
        $n.pop(self.c.pow, k, null);
      }
      return null;
    },
    key: function (g, k) {
      const self = this;
      let n, c, key, _;
      n = $b.len(self.list());
      if ((k === "up" || k === "w")) {
        $set(self.sel, self.col, $modn(($get(self.sel, self.col) - 1), n));
      } else if ((k === "down" || k === "s")) {
        $set(self.sel, self.col, $modn(($get(self.sel, self.col) + 1), n));
      } else if ((k === "left" || k === "a" || k === "-")) {
        self.change(g, -1);
      } else if ((k === "right" || k === "d" || k === "+" || k === "=")) {
        self.change(g, 1);
      } else if ((k === "," || k === "<")) {
        self.change(g, -10);
      } else if ((k === "." || k === ">")) {
        self.change(g, 10);
      } else if ((k === "tab" || k === "space")) {
        self.col = (1 - self.col);
      } else if ((k === "esc")) {
        $n.pop(g, self);
        self.cancel();
      } else if ((k === "enter")) {
        if ((self.points() < 0)) {
          g.sound.play("bump");
          g.tell($fmt1("She is %d Character Points over. Something has to go.", -(self.points())));
          return null;
        }
        c = self.orig;
        for (const $42 of STATS) {
          const $43 = $u($42);
          key = $43[0];
          _ = $43[1];
          $setattr(c, key, $getattr(self.c, key));
        }
        c.pow = self.c.pow;
        R.refresh(c);
        if ($T(self.new)) {
          { const $44 = c.maxhp, $45 = c.maxsp;
            c.hp = $44;
            c.sp = $45;
          }
        }
        $n.pop(g, self);
        g.sound.play("level");
        self.done();
      }
      return null;
    },
    click: function (g, x, y) {
      const self = this;
      let b, col, n, x0, y0, x1, y1;
      b = hit_button(self.btns, x, y);
      if ($T(b)) {
        self.key(g, b);
        return null;
      }
      for (const $46 of $attr(self, "rows")) {
        const $47 = $u($46);
        col = $47[0];
        n = $47[1];
        x0 = $47[2];
        y0 = $47[3];
        x1 = $47[4];
        y1 = $47[5];
        if ((($le(x0, x) && $lt(x, x1)) && ($le(y0, y) && $lt(y, y1)))) {
          if ($eq([self.col, $get(self.sel, col)], [col, n])) {
            self.change(g, 1);
          }
          self.col = col;
          $set(self.sel, col, n);
        }
      }
      return null;
    },
  });
  BuildMode.$made.$class = BuildMode;
  BuildMode.$called = "BuildMode";
  $M.BuildMode = BuildMode;
  create = $f((g, back, view, name) => {
    let got_name, got_origin, build, dress;
    got_name = (nm) => {
      $K(g.ask, g, ["Where do her powers come from?", (($49) => {
        const $r = [];
        let o;
        for (const $50 of $49) {
          o = $50;
          $r.push([$fmt("%s\t%d CP", [o, $get($get(R.ORIGINS, o), "cp")]), o]);
        }
        return $r;
      })(R.ORIGINS), ((o) => got_origin(nm, o))], {on_cancel: back, view: view, place: name});
      return null;
    };
    got_origin = (nm, origin) => {
      let kinds;
      kinds = $b.list(R.KINDS);
      $K(g.ask, g, ["What kind of heroine?", kinds, ((k) => build(nm, origin, k)), $add(($get($get(R.ORIGINS, origin), "text") + "\n\n"), $n.join("\n", (($52) => {
        const $r = [];
        let k;
        for (const $53 of $52) {
          k = $53;
          $r.push($fmt("%s: %s", [k, $get($get(R.KINDS, k), "text")]));
        }
        return $r;
      })(kinds)))], {on_cancel: back, view: view, place: name});
      return null;
    };
    build = (nm, origin, kind) => {
      let c;
      c = Character.roll_new(nm, origin, kind, g.rng);
      c.look = $d(["build", "statuesque", "skin", "#f0c8a8", "hair", "#5a3420", "hairdo", "long", "eyes", "#3868d0", "emblem", "star"]);
      g.push($K(BuildMode, null, [c, (() => dress(c)), back], {new: true}));
      return null;
    };
    dress = (c) => {
      let gifts, ITEMS, SLOT_OF, iid, slot;
      gifts = $add($get($get(R.KINDS, c.cls), "gear"), $get(R.ORIGINS, c.race).get("gifts", []));
      ITEMS = $req("rules").ITEMS;
      SLOT_OF = $req("rules").SLOT_OF;
      for (const $54 of gifts) {
        iid = $54;
        slot = $get(SLOT_OF, $get($get(ITEMS, iid), "kind"));
        if ($T(c.equip.get(slot))) {
          $n.append(g.st.wardrobe, $get(c.equip, slot));
        }
        $set(c.equip, slot, iid);
      }
      if (($b.len(g.party) < 6)) {
        $n.append(g.party, c);
        g.say($fmt1("%s joins the Squad!", c.name));
        g.push($K(WardrobeMode, null, [($b.len(g.party) - 1)], {title: "First costume", only: true, then: back}));
      } else {
        $n.append(g.st.roster, c);
        g.say($fmt1("%s waits at the beach house.", c.name));
        back();
      }
      return null;
    };
    g.push($K(TextInput, null, ["A New Recruit", "What does she call herself?", got_name], {maxlen: 14, on_cancel: back, view: view}));
    return null;
  }, ["g", "back", "view", "name"]);
  $M.create = create;
}
