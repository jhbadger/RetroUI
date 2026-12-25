// Written by tools/port_blobber.py from the Python Blobber's sunshine_combat.py: change that instead.
import { $D, $K, $S, $T, $add, $attr, $b, $class, $d, $dict, $eq, $f, $fmt, $fmt1, $ge, $get, $getattr, $gt, $iadd, $in, $le, $lt, $max2, $min2, $mul, $n, $or, $set, $setattr, $slice, $sub, $super, $u } from "../../grognard/py.js";
export default function ($req, $M) {
  const $shell = $req("shell");
  let rules, CombatMode, called, cap, Menu, INK_HI, ITEMS, Foe, Group, roll, WardrobeMode, w, R, P, lv, ATTACKS, COMBINES, COMBINE_POWERS, Crook, Gang, State, mental, quick, BabesCombat, use_on;
  rules = $req("rules");
  $M.rules = rules;
  CombatMode = $req("combat").CombatMode;
  called = $req("combat").called;
  cap = $req("combat").cap;
  $M.CombatMode = CombatMode;
  $M.called = called;
  $M.cap = cap;
  Menu = $req("game").Menu;
  INK_HI = $req("game").INK_HI;
  $M.Menu = Menu;
  $M.INK_HI = INK_HI;
  ITEMS = $req("rules").ITEMS;
  Foe = $req("rules").Foe;
  Group = $req("rules").Group;
  roll = $req("rules").roll;
  $M.ITEMS = ITEMS;
  $M.Foe = Foe;
  $M.Group = Group;
  $M.roll = roll;
  WardrobeMode = $req("wardrobe").WardrobeMode;
  $M.WardrobeMode = WardrobeMode;
  w = $req("words").w;
  $M.w = w;
  R = $req("sunshine_rules");
  $M.R = R;
  P = $req("sunshine_rules").P;
  lv = $req("sunshine_rules").lv;
  $M.P = P;
  $M.lv = lv;
  ATTACKS = ["blast", "big", "brain", "suck", "blind", "illus", "minds", "machines"];
  $M.ATTACKS = ATTACKS;
  COMBINES = ["punch", "hay"];
  $M.COMBINES = COMBINES;
  COMBINE_POWERS = ["blast", "brain"];
  $M.COMBINE_POWERS = COMBINE_POWERS;
  Crook = $class("Crook", Foe, {
    __init__: $f(function (kind, rng) {
      const self = this;
      $super(Crook, "__init__").call(self, kind, rng);
      self.off = 0;
      self.dazed = 0;
      return null;
    }, ["kind", "rng"]),
  });
  Crook.$made.$class = Crook;
  Crook.$called = "Crook";
  $M.Crook = Crook;
  Gang = $class("Gang", Group, {
    __init__: $f(function (kind, n, dist, rng) {
      const self = this;
      $super(Gang, "__init__").call(self, kind, 0, dist, rng);
      self.foes = (() => {
        const $r = [];
        let _;
        for (let $2 = 0, $2e = n; $2 < $2e; $2 += 1) {
          _ = $2;
          $r.push(Crook(kind, rng));
        }
        return $r;
      })();
      return null;
    }, ["kind", "n", "dist", "rng"]),
  });
  Gang.$made.$class = Gang;
  Gang.$called = "Gang";
  $M.Gang = Gang;
  State = $class("State", null, {
    __init__: $f(function () {
      const self = this;
      self.ff = false;
      self.invis = false;
      self.grown = 0;
      self.cover = false;
      self.off = 0;
      self.out = 0;
      self.frac = 0.0;
      self.talked = new $S();
      self.twice = false;
      self.blunder = false;
      self.combine = false;
      return null;
    }, []),
  });
  State.$made.$class = State;
  State.$called = "State";
  $M.State = State;
  mental = (c) => {
    return $get($get(R.table("iq", c.iq), 1), 0);
  };
  $M.mental = mental;
  quick = (c) => {
    return (Math.floor(c.dx / 10) - $mul(2, c.extra.get("stiff", 0)));
  };
  $M.quick = quick;
  BabesCombat = $class("BabesCombat", CombatMode, {
    place: "Super Battle!",
    __init__: $f(function (g, groups, on_win = null, can_run = true, fled_back = false) {
      const self = this;
      let c;
      $super(BabesCombat, "__init__").call(self, g, groups, on_win, can_run, fled_back);
      self.groups = (($3) => {
        const $r = [];
        let grp;
        for (const $4 of $3) {
          grp = $4;
          $r.push(Gang(grp.kind, $b.len(grp.foes), grp.dist, g.rng));
        }
        return $r;
      })(self.groups);
      self.hs = $d([]);
      self.combined = [];
      self.pool = null;
      for (const $5 of g.party) {
        c = $5;
        if ((c.status === "asleep")) {
          c.status = "ok";
        }
      }
      return null;
    }, ["g", "groups", "on_win", "can_run", "fled_back"]),
    h: function (c) {
      const self = this;
      return self.hs.setdefault(c.name, State());
    },
    round_menu: function (g) {
      const self = this;
      let s, opts;
      self.phase = "menu";
      self.orders = $d([]);
      for (const $6 of self.hs.values()) {
        s = $6;
        {
          const $7 = false;
          s.twice = $7;
          s.blunder = $7;
          s.combine = $7;
        }
      }
      opts = [["Fight!", "fight"], ["Same again", "again", $T($getattr(self, "last", null))], ["Everyone just punches", "punch"], ["Run for it", "run", self.can_run]];
      g.push($K(Menu, null, ["Fight or run?", opts, ((v) => self.chose(g, v))], {text: ("You face:\n" + self.groups_text()), view: $attr(self, "draw_view"), place: self.place}));
      return null;
    },
    chose: function (g, v) {
      const self = this;
      let i, c, able, quick, top, old;
      if ((v === "fight")) {
        self.order(g, 0);
      } else if ((v === "again" || v === "punch")) {
        { let $8n = 0; for (const $8 of g.party) {
          i = $8n++;
          c = $8;
          if (!($T($attr(c, "able")))) {
            continue;
          }
          old = ((v === "again") ? $getattr(self, "last", $d([])).get(i) : null);
          $set(self.orders, i, ($T(old) ? old : self.easy(g, i)));
          { const $9 = ($T(old) && $in(c.name, self.combined));
            self.h(c).combine = $9;
          }
        } }
        self.go(g);
      } else {
        able = g.able();
        quick = ($b.sum((($10) => {
          const $r = [];
          let c;
          for (const $11 of $10) {
            c = $11;
            $r.push(c.dx);
          }
          return $r;
        })(able)) / Math.max(1, $b.len(able)));
        top = $b.max((($12) => {
          const $r = [];
          let _, grp;
          for (const $13 of $12) {
            const $14 = $u($13);
            _ = $14[0];
            grp = $14[1];
            $r.push($get(grp.m, "level"));
          }
          return $r;
        })(self.live_groups()));
        if ((g.rng.randint(1, 100) <= Math.max(15, Math.min(90, ((55 + quick) - $mul(top, 4)))))) {
          self.start_play(g, [["The Squad makes a tactical withdrawal!", null]], "fled");
        } else {
          self.start_play(g, $add([["The way is cut off!", null]], $K(self.simulate, self, [g], {party_acts: false})), null);
        }
      }
      return null;
    },
    easy: function (g, i) {
      const self = this;
      let c, reach, p, live;
      c = $get(g.party, i);
      reach = self.reach(g, c, i);
      if (!$T(reach)) {
        for (const $16 of ["blast", "brain"]) {
          p = $16;
          live = (($17) => {
            const $r = [];
            let gi, grp;
            for (const $18 of $17) {
              const $19 = $u($18);
              gi = $19[0];
              grp = $19[1];
              if (!(!(((p === "brain") && $T(grp.m.get("robot")))))) continue;
              $r.push(gi);
            }
            return $r;
          })(self.live_groups());
          if (($T(lv(c, p)) && $T(live) && $ge(c.sp, $mul(self.cost(c, p), 2)))) {
            return ["power", p, $get(live, 0)];
          }
        }
        return ["cover"];
      }
      return ["punch", $get($get(reach, 0), 0)];
    },
    go: function (g) {
      const self = this;
      self.last = $dict(self.orders);
      self.combined = (($20) => {
        const $r = [];
        let c;
        for (const $21 of $20) {
          c = $21;
          if (!($T(self.h(c).combine))) continue;
          $r.push(c.name);
        }
        return $r;
      })(g.party);
      self.start_play(g, self.simulate(g), null);
      return null;
    },
    rank: function (g, c) {
      const self = this;
      let able;
      able = (($22) => {
        const $r = [];
        let o;
        for (const $23 of $22) {
          o = $23;
          if (!($T($attr(o, "able")))) continue;
          $r.push(o);
        }
        return $r;
      })(g.party);
      return ($in(c, able) ? $n.index(able, c) : 9);
    },
    reach: function (g, c, i = null) {
      const self = this;
      let wp, far;
      wp = $or(R.weapon(c), () => $d([]));
      far = $or(wp.get("range"), () => $or(lv(c, "flight"), () => $or(lv(c, "acro"), () => (self.h(c).grown > 4))));
      return (($24) => {
        const $r = [];
        let gi, grp;
        for (const $25 of $24) {
          const $26 = $u($25);
          gi = $26[0];
          grp = $26[1];
          if (!(($T(far) || ((grp.dist <= 10) && (self.rank(g, c) < 3))))) continue;
          $r.push([gi, grp]);
        }
        return $r;
      })(self.live_groups());
    },
    cost: function (c, p) {
      const self = this;
      let n;
      n = lv(c, p);
      return $d(["blast", n, "big", $mul(n, 3), "brain", $mul(n, 3), "suck", 4, "blind", 10, "illus", 15, "minds", 25, "machines", 5, "ff", 0, "invis", 10, "growth", $mul(5, n), "costume", 5, "heal", 2]).get(p, 0);
    },
    dice_for: function (c, p) {
      const self = this;
      let each, n, extra;
      each = ((p === "blast") ? 1 : 3);
      n = $min2(lv(c, p), Math.floor(c.sp / each));
      extra = ($T(n) ? $or(R.weapon(c), () => $d([])).get("focus", 0) : 0);
      return [n, $mul(n, each), $add(n, extra)];
    },
    order: function (g, i, sel = 0) {
      const self = this;
      let c, s, reach, wp, gun, near, opts, back, done, pick, text, up, gi, grp, team;
      i = self.next_able(g, i);
      if ((i == null)) {
        self.go(g);
        return null;
      }
      c = $get(g.party, i);
      s = self.h(c);
      reach = self.reach(g, c, i);
      wp = $or(R.weapon(c), () => $d([]));
      gun = wp.get("range");
      near = $T(reach);
      opts = [[$fmt("%s\t%s", [(!$T(gun) ? cap($n.rstrip(wp.get("verb", "Punch"), "s")) : $fmt1("Shoot (%s)", $get(wp, "shot"))), ($T(gun) ? "0" : "2")]), "punch", near], ["Haymaker\t3", "hay", ($T(near) ? ((c.sp >= 3) && !$T(gun)) : near)], ["Off-balance them\t1", "trip", ($T(near) ? (c.sp >= 1) : near)], ["Love Tap\t2", "tap", ($T(near) ? ((c.sp >= 2) && (($27) => {
        let _, grp;
        for (const $28 of $27) {
          const $29 = $u($28);
          _ = $29[0];
          grp = $29[1];
          if ($T(grp.m.get("mook"))) return true;
        }
        return false;
      })(reach)) : near)], [$fmt1("The Whip (%d)\t2", R.whip_bonus(c, g, s.grown)), "whip", ((c.sp >= 2) && (($30) => {
        let gi, grp;
        for (const $31 of $30) {
          const $32 = $u($31);
          gi = $32[0];
          grp = $32[1];
          if ((!$in(gi, s.talked) && !($T(grp.m.get("robot"))))) return true;
        }
        return false;
      })(self.live_groups()))], ["Take cover\t0", "cover"]];
      if ($T(self.powers(c))) {
        $n.append(opts, ["Powers...", "powers"]);
      }
      if ((($33) => {
        let iid;
        for (const $34 of $33) {
          iid = $34;
          if ($T(self.usable(iid))) return true;
        }
        return false;
      })(c.pack)) {
        $n.append(opts, ["Use something...", "use"]);
      }
      $n.append(opts, [$fmt1("Do It Twice: %s\t3", ($T(s.twice) ? "YES" : "no")), "twice", (c.sp >= 5)]);
      $n.append(opts, [$fmt1("Combine attacks: %s\t2", ($T(s.combine) ? "YES" : "no")), "combine", $or(s.combine, () => (c.sp >= 4))]);
      $n.append(opts, [$fmt("Blunder Point (%d of %d): %s", [c.bp, R.MAX_BP, ($T(s.blunder) ? "YES" : "no")]), "blunder", $or(s.blunder, () => $lt(c.bp, R.MAX_BP))]);
      back = () => {
        let j;
        j = ($T(i) ? self.next_able(g, (i - 1), -1) : null);
        if ((j == null)) {
          self.round_menu(g);
        } else {
          $n.pop(self.orders, j, null);
          self.order(g, j);
        }
        return null;
      };
      done = (order) => {
        $set(self.orders, i, order);
        self.order(g, (i + 1));
        return null;
      };
      pick = (v) => {
        let groups;
        if ((v === "punch" || v === "hay" || v === "trip" || v === "tap" || v === "whip")) {
          groups = reach;
          if ((v === "tap")) {
            groups = (($35) => {
              const $r = [];
              let x;
              for (const $36 of $35) {
                x = $36;
                if (!($T($get(x, 1).m.get("mook")))) continue;
                $r.push(x);
              }
              return $r;
            })(reach);
          } else if ((v === "whip")) {
            groups = (($37) => {
              const $r = [];
              let x;
              for (const $38 of $37) {
                x = $38;
                if (!((!$in($get(x, 0), s.talked) && !($T($get(x, 1).m.get("robot")))))) continue;
                $r.push(x);
              }
              return $r;
            })(self.live_groups());
          }
          if (($b.len(groups) === 1)) {
            done([v, $get($get(groups, 0), 0)]);
          } else {
            self.choose_group(g, i, groups, ((gi) => done([v, gi])));
          }
        } else if ((v === "cover")) {
          done(["cover"]);
        } else if ((v === "powers")) {
          self.choose_power(g, i, done);
        } else if ((v === "use")) {
          self.choose_item(g, i, (($39) => {
            const $r = [];
            let j, iid;
            for (const $40 of $39) {
              const $41 = $u($40);
              j = $41[0];
              iid = $41[1];
              if (!($T(self.usable(iid)))) continue;
              $r.push(j);
            }
            return $r;
          })($b.enumerate(c.pack)));
        } else if ((v === "twice")) {
          s.twice = !$T(s.twice);
          self.order(g, i, 0);
        } else if ((v === "combine")) {
          s.combine = !$T(s.combine);
          self.order(g, i, 0);
        } else if ((v === "blunder")) {
          s.blunder = !$T(s.blunder);
          self.order(g, i, 0);
        }
        return null;
      };
      text = self.groups_text();
      up = (($42) => {
        const $r = [];
        let t, on;
        for (const $43 of $42) {
          const $44 = $u($43);
          t = $44[0];
          on = $44[1];
          if (!$T(on)) continue;
          $r.push(t);
        }
        return $r;
      })([["forcefield up", s.ff], ["invisible", s.invis], [$fmt1("%d feet tall", (6 + Math.floor($mul(11, s.grown) / 2))), s.grown], ["off balance", s.off]]);
      if ($T(up)) {
        text = $iadd(text, $fmt1("\n(%s)", $n.join(", ", up)));
      }
      for (const $45 of self.live_groups()) {
        const $46 = $u($45);
        gi = $46[0];
        grp = $46[1];
        team = (($47) => {
          const $r = [];
          let j;
          for (const $48 of $47) {
            j = $48;
            if (!((!$eq(j, i) && $eq(self.joins(g, j), gi)))) continue;
            $r.push($get(g.party, j).name);
          }
          return $r;
        })(self.orders);
        if ($T(team)) {
          text = $iadd(text, $fmt("\nCombining on the %s: %s.", [(($b.len(grp.alive) === 1) ? $get(grp.m, "name") : $get(grp.m, "plural")), $n.join(", ", team)]));
        }
      }
      g.push($K(Menu, null, [$fmt1("%s's turn", c.name), opts, pick], {text: text, on_cancel: back, view: $attr(self, "draw_view"), place: self.place, roster_sel: i, sel: sel}));
      return null;
    },
    powers: function (c) {
      const self = this;
      return (($49) => {
        const $r = [];
        let p;
        for (const $50 of $49) {
          p = $50;
          if (!($T(lv(c, p)))) continue;
          $r.push(p);
        }
        return $r;
      })($add(ATTACKS, ["heal", "ff", "growth", "invis", "costume"]));
    },
    choose_power: function (g, i, done) {
      const self = this;
      let c, s, live, robots, people, opts, p, pick, name, cost, ok, n, d;
      c = $get(g.party, i);
      s = self.h(c);
      live = self.live_groups();
      robots = (($51) => {
        let _, grp;
        for (const $52 of $51) {
          const $53 = $u($52);
          _ = $53[0];
          grp = $53[1];
          if ($T(grp.m.get("robot"))) return true;
        }
        return false;
      })(live);
      people = (($54) => {
        let _, grp;
        for (const $55 of $54) {
          const $56 = $u($55);
          _ = $56[0];
          grp = $56[1];
          if (!($T(grp.m.get("robot")))) return true;
        }
        return false;
      })(live);
      opts = [];
      for (const $57 of self.powers(c)) {
        p = $57;
        { const $58 = $get($get(P, p), "name"), $59 = self.cost(c, p);
          name = $58;
          cost = $59;
        }
        ok = $ge(c.sp, cost);
        if ((p === "blast" || p === "big" || p === "brain")) {
          {
            const $60 = self.dice_for(c, p);
            const $61 = $u($60);
            n = $61[0];
            cost = $61[1];
            d = $61[2];
          }
          name = $fmt("%s %dd6", [name, d]);
          ok = (n > 0);
        }
        if ((p === "brain" || p === "minds")) {
          ok = ($T(ok) ? people : ok);
        } else if ((p === "illus")) {
          ok = ($T(ok) ? people : ok);
        } else if ((p === "machines")) {
          ok = ($T(ok) ? robots : ok);
        } else if ((p === "ff")) {
          name = $iadd(name, ($T(s.ff) ? ": drop it" : ": raise it"));
          cost = Math.floor((lv(c, "ff") + 1) / 2);
        } else if ((p === "growth")) {
          name = $iadd(name, ($T(s.grown) ? ": shrink back" : ""));
          cost = ($T(s.grown) ? 0 : cost);
          ok = $or(s.grown, () => ok);
        } else if ((p === "invis")) {
          name = $iadd(name, ($T(s.invis) ? ": stop" : ""));
        }
        $n.append(opts, [$fmt("%s\t%d", [name, cost]), p, $T(ok)]);
      }
      pick = (p) => {
        let groups;
        if ((p === "heal")) {
          self.choose_ally(g, i, ((t) => done(["power", p, t])), "Heal whom?");
          return null;
        }
        if ((p === "costume")) {
          c.sp = (c.sp - 5);
          g.push($K(WardrobeMode, null, [i], {title: "Costume Change!", only: true, then: (() => self.order(g, i))}));
          return null;
        }
        if ((p === "ff" || p === "invis" || p === "growth")) {
          done(["power", p, null]);
          return null;
        }
        groups = (($62) => {
          const $r = [];
          let x;
          for (const $63 of $62) {
            x = $63;
            if (!((((p !== "machines") || $T($get(x, 1).m.get("robot"))) && (!(p === "brain" || p === "minds" || p === "illus") || !($T($get(x, 1).m.get("robot"))))))) continue;
            $r.push(x);
          }
          return $r;
        })(self.live_groups());
        if (($b.len(groups) === 1)) {
          done(["power", p, $get($get(groups, 0), 0)]);
        } else {
          self.choose_group(g, i, groups, ((gi) => done(["power", p, gi])));
        }
        return null;
      };
      g.push($K(Menu, null, [$fmt1("%s's powers", c.name), opts, pick], {text: $fmt("%d of %d Power Points.", [c.sp, c.maxsp]), on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    choose_ally: function (g, i, then, title = "On whom?") {
      const self = this;
      g.push($K(Menu, null, [title, (($64) => {
        const $r = [];
        let j, c;
        for (const $65 of $64) {
          const $66 = $u($65);
          j = $66[0];
          c = $66[1];
          $r.push([$fmt("%s\t%d/%d", [c.name, c.hp, c.maxhp]), j]);
        }
        return $r;
      })($b.enumerate(g.party)), then], {on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    usable: function (iid) {
      const self = this;
      return $in(ITEMS.get(iid, $d([])).get("use"), ["heal", "points", "salts", "evergreen", "thaw"]);
    },
    choose_item: function (g, i, usable) {
      const self = this;
      let c, pick;
      c = $get(g.party, i);
      pick = (j) => {
        let iid;
        iid = $get(c.pack, j);
        if ($in($get($get(ITEMS, iid), "use"), ["heal", "salts", "thaw"])) {
          self.choose_ally(g, i, ((t) => self.give_order(g, i, ["use", iid, t])), "For whom?");
        } else {
          self.give_order(g, i, ["use", iid, i]);
        }
        return null;
      };
      g.push($K(Menu, null, [$fmt1("%s uses", c.name), (($67) => {
        const $r = [];
        let j;
        for (const $68 of $67) {
          j = $68;
          $r.push([$get($get(ITEMS, $get(c.pack, j)), "name"), j]);
        }
        return $r;
      })(usable), pick], {on_cancel: (() => self.order(g, i)), view: $attr(self, "draw_view"), place: self.place, roster_sel: i}));
      return null;
    },
    give_order: function (g, i, order) {
      const self = this;
      $set(self.orders, i, order);
      self.order(g, (i + 1));
      return null;
    },
    joins: function (g, i) {
      const self = this;
      let o;
      o = self.orders.get(i);
      if ((!$T(o) || !($T(self.h($get(g.party, i)).combine)))) {
        return null;
      }
      if ($in($get(o, 0), COMBINES)) {
        return $get(o, 1);
      }
      if ((($get(o, 0) === "power") && $in($get(o, 1), COMBINE_POWERS))) {
        return $get(o, 2);
      }
      return null;
    },
    teams: function (g) {
      const self = this;
      let by, i, c, gi;
      by = $d([]);
      { let $69n = 0; for (const $69 of g.party) {
        i = $69n++;
        c = $69;
        gi = ($T($attr(c, "able")) ? self.joins(g, i) : null);
        if ((gi != null)) {
          $n.append(by.setdefault(gi, []), i);
        }
      } }
      return (($70) => {
        const $r = [];
        let t;
        for (const $71 of $70) {
          t = $71;
          if (!((($b.len(t) > 1) || $T(self.h($get(g.party, $get(t, 0))).twice)))) continue;
          $r.push(t);
        }
        return $r;
      })(by.values());
    },
    team_act: function (g, team, beats) {
      const self = this;
      let paid, missed, i, pool, c, radio, names;
      team = (($72) => {
        const $r = [];
        let i;
        for (const $73 of $72) {
          i = $73;
          if (!($T($attr($get(g.party, i), "able")))) continue;
          $r.push(i);
        }
        return $r;
      })(team);
      paid = (($74) => {
        const $r = [];
        let i;
        for (const $75 of $74) {
          i = $75;
          if (!(($get(g.party, i).sp >= 4))) continue;
          $r.push(i);
        }
        return $r;
      })(team);
      if (($b.len(paid) < (($b.len(team) > 1) ? 2 : 1))) {
        paid = [];
      }
      missed = [];
      for (const $76 of paid) {
        i = $76;
        c = $get(g.party, i);
        c.sp = (c.sp - 2);
        radio = ((($77) => {
          let it;
          for (const $78 of $77) {
            it = $78;
            if ($T(it.get("radio"))) return true;
          }
          return false;
        })(R.worn(c)) ? 2 : 0);
        if ((!($T(self.h(c).blunder)) && (g.rng.randint(1, 20) > Math.min(19, ((c.level + 10) + radio))))) {
          $n.append(missed, c.name);
        }
      }
      if (($T(paid) && !$T(missed))) {
        names = (($79) => {
          const $r = [];
          let i;
          for (const $80 of $79) {
            i = $80;
            $r.push($get(g.party, i).name);
          }
          return $r;
        })(paid);
        $n.append(beats, [$fmt("%s: \"%s!\"", [$n.join(" and ", $add($mul([$n.join(", ", $slice(names, null, -1))], ($b.len(names) > 1)), $slice(names, -1))), g.rng.choice(["Together", "Now", "Sunshine Squad, GO", "On three. Three"])]), ["sound", "level"]]);
        self.pool = [];
      } else if ($T(missed)) {
        $n.append(beats, [$fmt("%s %s a beat behind. So much for teamwork.", [$n.join(" and ", missed), (($b.len(missed) === 1) ? "is" : "are")]), null]);
      }
      for (const $81 of paid) {
        i = $81;
        self.pc_act(g, i, beats, []);
      }
      { const $82 = self.pool, $83 = null;
        pool = $82;
        self.pool = $83;
      }
      if ($T(pool)) {
        self.land(pool, beats);
      }
      for (const $84 of team) {
        i = $84;
        if (!$in(i, paid)) {
          self.pc_act(g, i, beats, []);
        }
      }
      return null;
    },
    land: function (pool, beats) {
      const self = this;
      let done, c, grp, gi, f, dmg, ignore, blows, _, took;
      done = $d([]);
      for (const $85 of pool) {
        const $86 = $u($85);
        c = $86[0];
        grp = $86[1];
        gi = $86[2];
        f = $86[3];
        dmg = $86[4];
        ignore = $86[5];
        $n.append(done.setdefault($b.id(f), []), [c, grp, gi, f, dmg, ignore]);
      }
      for (const $87 of done.values()) {
        blows = $87;
        {
          const $88 = $get(blows, 0);
          const $89 = $u($88);
          _ = $89[0];
          grp = $89[1];
          gi = $89[2];
          f = $89[3];
          _ = $89[4];
          _ = $89[5];
        }
        if ((f.hp <= 0)) {
          continue;
        }
        took = self.harm(null, null, grp, gi, f, $b.sum((($90) => {
          const $r = [];
          let b;
          for (const $91 of $90) {
            b = $91;
            $r.push($get(b, 4));
          }
          return $r;
        })(blows)), beats, $fmt("%s takes it%s:", [cap(called(grp.m)), (($b.len(blows) > 1) ? " all at once" : "")]), $b.max((($92) => {
          const $r = [];
          let b;
          for (const $93 of $92) {
            b = $93;
            $r.push($get(b, 5));
          }
          return $r;
        })(blows)));
        self.reel(grp, f, took, beats);
      }
      return null;
    },
    simulate: $f(function (g, party_acts = true) {
      const self = this;
      let rng, beats, i, c, acts, gi, grp, _, who, a, b, s, back, what, price, teams, t, busy, f;
      rng = g.rng;
      beats = [];
      self.pre_round = (($94) => {
        const $r = new $D();
        let i, c;
        for (const $95 of $94) {
          const $96 = $u($95);
          i = $96[0];
          c = $96[1];
          $r.set(i, [c.hp, c.status, c.sp]);
        }
        return $r;
      })($b.enumerate(g.party));
      { let $97n = 0; for (const $97 of g.party) {
        i = $97n++;
        c = $97;
        s = self.h(c);
        s.cover = false;
        if (!$T(c.alive)) {
          {
            const $98 = false;
            s.ff = $98;
            s.invis = $98;
          }
          s.grown = 0;
          continue;
        }
        back = $add(R.regen(c), $b.sum((($99) => {
          const $r = [];
          let it;
          for (const $100 of $99) {
            it = $100;
            $r.push(it.get("regen", 0));
          }
          return $r;
        })(R.worn(c))));
        s.frac = $iadd(s.frac, back);
        c.sp = $min2(c.maxsp, (c.sp + $b.int(s.frac)));
        s.frac = (s.frac - $b.int(s.frac));
        if (($T(lv(c, "regen")) && $lt(c.hp, c.maxhp))) {
          c.hp = $min2(c.maxhp, $add(c.hp, lv(c, "regen")));
        }
        for (const $101 of [["ff", Math.floor((lv(c, "ff") + 1) / 2)], ["invis", 10]]) {
          const $102 = $u($101);
          what = $102[0];
          price = $102[1];
          if ($T($getattr(s, what))) {
            if (($lt(c.sp, price) || (c.status !== "ok"))) {
              $setattr(s, what, false);
              $n.append(beats, [$fmt("%s's %s gives out.", [c.name, $n.lower($get($get(P, what), "name"))]), null]);
            } else {
              c.sp = $sub(c.sp, price);
            }
          }
        }
        $n.append(beats, ["", self.snap(g, i)]);
      } }
      acts = [];
      if ($T(party_acts)) {
        teams = self.teams(g);
        for (const $103 of teams) {
          t = $103;
          $n.append(acts, [$b.min((($104) => {
            const $r = [];
            let i;
            for (const $105 of $104) {
              i = $105;
              $r.push($sub($add(quick($get(g.party, i)), rng.randint(1, 10)), ($get($get(self.orders, i), 0) === "hay")));
            }
            return $r;
          })(t)), 2, t, null]);
        }
        busy = (($106) => {
          const $r = [];
          let t, i;
          for (const $107 of $106) {
            t = $107;
            for (const $108 of t) {
              i = $108;
              $r.push(i);
            }
          }
          return $r;
        })(teams);
        { let $109n = 0; for (const $109 of g.party) {
          i = $109n++;
          c = $109;
          if (($T($attr(c, "able")) && $in(i, self.orders) && !$in(i, busy))) {
            $n.append(acts, [$sub($add(quick(c), rng.randint(1, 10)), ($get($get(self.orders, i), 0) === "hay")), 0, i, null]);
            if (($get($get(self.orders, i), 0) === "cover")) {
              self.h(c).cover = true;
            }
          }
        } }
      }
      { let $110n = 0; for (const $110 of self.groups) {
        gi = $110n++;
        grp = $110;
        for (const $111 of grp.alive) {
          f = $111;
          for (let $112 = 0, $112e = grp.m.get("acts", 1); $112 < $112e; $112 += 1) {
            _ = $112;
            $n.append(acts, [(Math.floor($get(grp.m, "ac") / 2) + rng.randint(1, 10)), 1, gi, f]);
          }
        }
      } }
      $n.sort(acts, ((a) => -$get(a, 0)), null);
      for (const $113 of acts) {
        const $114 = $u($113);
        _ = $114[0];
        who = $114[1];
        a = $114[2];
        b = $114[3];
        if ((who === 0)) {
          self.pc_act(g, a, beats, []);
        } else if ((who === 2)) {
          self.team_act(g, a, beats);
        } else {
          self.foe_act(g, a, b, beats, []);
        }
        if ((!((($115) => {
          let grp;
          for (const $116 of $115) {
            grp = $116;
            if ($T(grp.alive)) return true;
          }
          return false;
        })(self.groups)) || !((($117) => {
          let c;
          for (const $118 of $117) {
            c = $118;
            if ($T($attr(c, "able"))) return true;
          }
          return false;
        })(g.party)))) {
          break;
        }
      }
      { let $119n = 0; for (const $119 of g.party) {
        i = $119n++;
        c = $119;
        s = self.h(c);
        s.off = Math.max(0, (s.off - 1));
        {
          const $120 = false;
          s.twice = $120;
          s.blunder = $120;
          s.combine = $120;
        }
        if ((c.status === "asleep")) {
          s.out = (s.out - 1);
          if ((s.out <= 0)) {
            c.status = "ok";
            $n.append(beats, [$fmt1("%s shakes her head and gets up.", c.name), self.snap(g, i)]);
          }
        }
      } }
      for (const $121 of self.groups) {
        grp = $121;
        for (const $122 of grp.alive) {
          f = $122;
          f.dazed = Math.max(0, (f.dazed - 1));
          f.off = Math.max(0, (f.off - 1));
        }
        if (($T(grp.alive) && (grp.dist > 10) && !($T(grp.m.get("range"))))) {
          grp.dist = (grp.dist - 10);
        }
      }
      return beats;
    }, ["g", "party_acts"]),
    target: $f(function (g, c, gi, anyone = false) {
      const self = this;
      let ok, grp;
      ok = ($T(anyone) ? $dict(self.live_groups()) : $dict(self.reach(g, c)));
      grp = ($in(gi, ok) ? $get(self.groups, gi) : null);
      if (((grp == null) || !$T(grp.alive))) {
        for (const $123 of ok.items()) {
          const $124 = $u($123);
          gi = $124[0];
          grp = $124[1];
          if ($T(grp.alive)) {
            return [gi, grp];
          }
        }
        return [null, null];
      }
      return [gi, grp];
    }, ["g", "c", "gi", "anyone"]),
    hits: function (g, c, f, m, plus = 0) {
      const self = this;
      let s, r;
      s = self.h(c);
      if ($T(s.blunder)) {
        return true;
      }
      r = g.rng.randint(1, 20);
      return ((r === 20) || ((r !== 1) && ((($add($sub($add($add(r, R.to_hit(c)), plus), s.off), f.off) + ($T(f.dazed) ? 3 : 0)) + R.grown_hit(s.grown)) >= R.need(c.level, $get(m, "ac")))));
    },
    harm: function (g, c, grp, gi, f, dmg, beats, text, ignore = 0) {
      const self = this;
      let armour;
      if ((self.pool != null)) {
        $n.append(self.pool, [c, grp, gi, f, dmg, ignore]);
        $n.append(beats, [($n.rstrip($n.rstrip(text, ":")) + "..."), ["sound", "hit"]]);
        return 0;
      }
      armour = $get(grp.m, "inv");
      armour = ((ignore === 2) ? 0 : ($T(ignore) ? Math.floor(armour / 2) : armour));
      dmg = $max2(0, $sub($add(dmg, f.off), armour));
      f.off = 0;
      f.hp = $sub(f.hp, dmg);
      if (!$T(dmg)) {
        $n.append(beats, [(text + " It just bounces off."), ["miss"]]);
        return 0;
      }
      $n.append(beats, [$fmt("%s %d points.", [text, dmg]), ["foe", gi]]);
      if ((f.hp <= 0)) {
        self.kill(grp, gi, f, beats);
      }
      return dmg;
    },
    kill: function (grp, gi, f, beats) {
      const self = this;
      let m;
      f.hp = 0;
      $n.append(self.kills, grp.kind);
      m = grp.m;
      $n.append(beats, [$fmt("The %s %s", [$get(m, "name"), $or(m.get("death"), () => ($T(m.get("robot")) ? "falls to bits!" : "is out cold!"))]), null]);
      if (!$T(grp.alive)) {
        $n.append(beats, ["", ["gone", gi]]);
      }
      return null;
    },
    pc_act: function (g, i, beats, _) {
      const self = this;
      let c, s, o, times, r;
      c = $get(g.party, i);
      if ((!($T($attr(c, "able"))) || !$in(i, self.orders))) {
        return null;
      }
      s = self.h(c);
      o = $get(self.orders, i);
      times = 1;
      if ($T(s.blunder)) {
        c.bp = (c.bp + 1);
        $n.append(beats, [$fmt1("%s throws caution, and dignity, to the wind!", c.name), ["sound", "level"]]);
      }
      if (($T(s.twice) && (c.sp >= 3) && !$in($get(o, 0), ["hay", "cover"]))) {
        c.sp = (c.sp - 3);
        r = g.rng.randint(1, 20);
        if (($T(s.blunder) || ((r < 20) && $le(r, c.dx)))) {
          times = 2;
          $n.append(beats, [$fmt1("%s Does It Twice!", c.name), null]);
        } else {
          $n.append(beats, [$fmt1("%s tries to do two things at once, and can't.", c.name), null]);
        }
      }
      for (let $125 = 0, $125e = times; $125 < $125e; $125 += 1) {
        _ = $125;
        if (($T($attr(c, "able")) && (($126) => {
          let grp;
          for (const $127 of $126) {
            grp = $127;
            if ($T(grp.alive)) return true;
          }
          return false;
        })(self.groups))) {
          self.do(g, i, c, s, o, beats);
          $n.append(beats, ["", self.snap(g, i)]);
        }
      }
      return null;
    },
    do: function (g, i, c, s, o, beats) {
      const self = this;
      let rng, what, gi, grp;
      rng = g.rng;
      what = $get(o, 0);
      if ((what === "cover")) {
        $n.append(beats, [$fmt1("%s takes cover.", c.name), null]);
      } else if ((what === "power")) {
        self.use_power(g, i, c, s, $get(o, 1), $get(o, 2), beats);
      } else if ((what === "use")) {
        self.use_thing(g, i, c, $get(o, 1), $get(o, 2), beats);
      } else if ((what === "whip")) {
        self.whip(g, c, s, $get(o, 1), beats);
      } else {
        {
          const $128 = self.target(g, c, $get(o, 1));
          const $129 = $u($128);
          gi = $129[0];
          grp = $129[1];
        }
        if ((grp == null)) {
          $n.append(beats, [$fmt1("%s has nobody within reach.", c.name), null]);
          return null;
        }
        self.strike(g, c, s, what, gi, grp, rng, beats);
      }
      return null;
    },
    strike: function (g, c, s, what, gi, grp, rng, beats) {
      const self = this;
      let m, f, wp, who, price, weary, plus, d, dmg, verb, done, odds;
      m = grp.m;
      f = $b.max(grp.alive, ((x) => [x.off, -x.hp]), null);
      wp = $or(R.weapon(c), () => $d([]));
      if ($gt(wp.get("muscles", 0), c.st)) {
        wp = $d([]);
      }
      who = called(m);
      if (((what === "punch") && $T(wp.get("range")))) {
        if ($T(self.hits(g, c, f, m))) {
          self.harm(g, c, grp, gi, f, roll($get(wp, "shot"), rng), beats, $fmt("%s %s %s:", [c.name, $get(wp, "verb"), who]));
        } else {
          $n.append(beats, [$fmt("%s misses %s.", [c.name, who]), ["miss"]]);
        }
        return null;
      }
      price = $get($d(["punch", 2, "hay", 3, "trip", 1, "tap", 2]), what);
      weary = $lt(c.sp, price);
      c.sp = $max2(0, $sub(c.sp, price));
      plus = 0;
      if ((what === "hay")) {
        if (($T(s.blunder) || (rng.randint(1, 20) <= (c.level + 8)))) {
          plus = 1;
        } else {
          $n.append(beats, [$fmt1("%s winds up, and up, and falls over.", c.name), ["miss"]]);
          return null;
        }
      }
      if (!($T(self.hits(g, c, f, m, plus)))) {
        $n.append(beats, [$fmt("%s swings at %s and misses.", [c.name, who]), ["miss"]]);
        return null;
      }
      if ((what === "trip")) {
        f.off = (f.off + (3 + wp.get("trip", 0)));
        $n.append(beats, [$fmt("%s knocks %s off balance!", [c.name, who]), ["sound", "hit"]]);
        return null;
      }
      if ((what === "tap")) {
        odds = $min2(95, $sub($sub($add(f.hp, $mul($get(m, "level"), 8)), wp.get("tap", 0)), $mul(c.level, 4)));
        if (($T(s.blunder) || $gt(rng.randint(1, 100), odds))) {
          $n.append(beats, [$fmt("%s taps %s, ever so gently, on the chin.", [c.name, who]), ["foe", gi]]);
          self.kill(grp, gi, f, beats);
        } else {
          $n.append(beats, [$fmt("%s taps %s on the chin. It only annoys.", [c.name, who]), ["miss"]]);
        }
        return null;
      }
      {
        const $130 = R.punch_dice(c, s.grown);
        const $131 = $u($130);
        d = $131[0];
        plus = $131[1];
      }
      if (($T(R.weapon(c)) && !$T(wp))) {
        d = $sub(d, R.weapon(c).get("d6", 0));
      }
      dmg = $max2(1, roll(R.dice(d, plus), rng));
      if ($T(weary)) {
        dmg = Math.floor((dmg + 1) / 2);
      }
      verb = wp.get("verb", ($T(lv(c, "claws")) ? "claws" : "punches"));
      if ((what === "hay")) {
        dmg = $mul(dmg, 2);
        verb = "brings up a haymaker from the floor at";
      }
      done = self.harm(g, c, grp, gi, f, dmg, beats, $fmt("%s %s %s:", [c.name, verb, who]), lv(c, "claws"));
      self.reel(grp, f, done, beats);
      return null;
    },
    reel: function (grp, f, done, beats) {
      const self = this;
      if (((done >= 25) && (f.hp > 0) && !($T(grp.m.get("unique"))))) {
        f.dazed = $max2(f.dazed, 1);
        $n.append(beats, ["They go through the nearest wall, and need a moment.", ["sound", "trap"]]);
      }
      return null;
    },
    whip: function (g, c, s, gi, beats) {
      const self = this;
      let grp, m, mine, theirs, line, name, f, n;
      {
        const $133 = $K(self.target, self, [g, c, gi], {anyone: true});
        const $134 = $u($133);
        gi = $134[0];
        grp = $134[1];
      }
      if ((grp == null)) {
        return null;
      }
      c.sp = Math.max(0, (c.sp - 2));
      s.talked.add(gi);
      m = grp.m;
      mine = $add(R.whip_bonus(c, g, s.grown), g.rng.randint(1, 6));
      theirs = ($add($add($get(m, "brains"), $mul($get(m, "level"), 2)), g.rng.randint(1, 6)) + $b.len(grp.alive));
      if ($T(s.blunder)) {
        mine = $max2(mine, (theirs * 2));
      }
      line = g.rng.choice(["Does your mother know where you are?", "You, with the hair. Sit down.", "I have had a very long day.", "Is THAT what you wore to a robbery?", "Crime does not pay, and neither does that tie.", "There's an easy way, and there's a fun way."]);
      $n.append(beats, [$fmt("%s cracks the Whip: \"%s\"", [c.name, line]), ["sound", "menu"]]);
      name = (($b.len(grp.alive) === 1) ? $get(m, "name") : $get(m, "plural"));
      if (((mine >= (theirs * 3)) && !($T(m.get("unique"))))) {
        for (const $135 of $b.list(grp.alive)) {
          f = $135;
          f.hp = 0;
          $n.append(self.kills, grp.kind);
        }
        $n.append(beats, [$fmt1("The %s put their hands up and apologise.", name), ["foe", gi]]);
        $n.append(beats, ["", ["gone", gi]]);
      } else if ((mine >= theirs)) {
        n = (((mine >= (theirs * 2)) && !($T(m.get("unique")))) ? g.rng.randint(1, 3) : 1);
        for (const $136 of grp.alive) {
          f = $136;
          f.dazed = $max2(f.dazed, (n + 1));
        }
        $n.append(beats, [$fmt("The %s %s.", [name, ((n === 1) ? "can only stare" : "stand there with nothing to say at all")]), null]);
      } else {
        $n.append(beats, [$fmt("The %s %s unmoved.", [name, (($b.len(grp.alive) === 1) ? "is" : "are")]), null]);
      }
      return null;
    },
    use_power: function (g, i, c, s, p, tgt, beats) {
      const self = this;
      let rng, cost, gi, grp, m, name, edge, n, top, f, _, pay, d, col, what, foes, dmg, r, hit;
      rng = g.rng;
      cost = self.cost(c, p);
      if ((p === "ff")) {
        s.ff = !$T(s.ff);
        if ($T(s.ff)) {
          c.sp = Math.max(0, (c.sp - Math.floor((lv(c, "ff") + 1) / 2)));
        }
        $n.append(beats, [$fmt("%s's forcefield %s.", [c.name, ($T(s.ff) ? "shimmers into being" : "winks out")]), ["spell", "#60c0ff"]]);
        return null;
      }
      if (((p === "growth") && $T(s.grown))) {
        s.grown = 0;
        $n.append(beats, [$fmt1("%s shrinks back to her own size.", c.name), null]);
        return null;
      }
      if (((p === "invis") && $T(s.invis))) {
        s.invis = false;
        $n.append(beats, [$fmt1("%s reappears.", c.name), null]);
        return null;
      }
      if ($lt(c.sp, ((p === "heal") ? 2 : ((p === "blast" || p === "big" || p === "brain") ? 1 : cost)))) {
        $n.append(beats, [w("too_few", c.name), null]);
        return null;
      }
      if ((p === "growth")) {
        c.sp = $sub(c.sp, cost);
        s.grown = lv(c, "growth");
        $n.append(beats, [$fmt("%s GROWS! %d feet, and the ceiling had better watch itself.", [c.name, (6 + Math.floor($mul(11, s.grown) / 2))]), ["spell", "#80e060", "level"]]);
        return null;
      }
      if ((p === "invis")) {
        c.sp = $sub(c.sp, cost);
        s.invis = true;
        $n.append(beats, [$fmt1("%s fades from sight.", c.name), ["spell", "#a0a0ff"]]);
        return null;
      }
      if ((p === "heal")) {
        self.heal(g, c, tgt, beats);
        return null;
      }
      {
        const $138 = $K(self.target, self, [g, c, tgt], {anyone: true});
        const $139 = $u($138);
        gi = $139[0];
        grp = $139[1];
      }
      if ((grp == null)) {
        return null;
      }
      m = grp.m;
      if ((($T(m.get("robot")) && (p === "brain" || p === "minds" || p === "illus")) || ((p === "machines") && !($T(m.get("robot")))))) {
        $n.append(beats, [$fmt1("%s's power finds nothing to take hold of.", c.name), null]);
        return null;
      }
      name = (($b.len(grp.alive) === 1) ? $get(m, "name") : $get(m, "plural"));
      if ((p === "blast" || p === "big" || p === "brain")) {
        {
          const $140 = self.dice_for(c, p);
          const $141 = $u($140);
          _ = $141[0];
          pay = $141[1];
          d = $141[2];
        }
        c.sp = $sub(c.sp, pay);
        {
          const $142 = $get($d(["blast", ["#ffe060", "lets fly at"], "big", ["#ffa040", "lets go everything at"], "brain", ["#d070ff", "thinks very hard at"]]), p);
          const $143 = $u($142);
          col = $143[0];
          what = $143[1];
        }
        $n.append(beats, [$fmt("%s %s the %s!", [c.name, what, name]), ["spell", col]]);
        foes = ((p === "big") ? grp.alive : [$b.max(grp.alive, ((x) => [x.off, -x.hp]), null)]);
        for (const $144 of $b.list(foes)) {
          f = $144;
          if ((p === "brain")) {
            r = rng.randint(1, 20);
            hit = $or(s.blunder, () => ((r === 20) || (($add(r, mental(c)) + 4) >= R.need(c.level, $get($get(R.table("iq", $get(m, "brains")), 1), 1)))));
          } else {
            hit = self.hits(g, c, f, m, ((p === "big") ? 2 : 0));
          }
          if ($T(hit)) {
            self.harm(g, c, grp, gi, f, roll(R.dice(d), rng), beats, $fmt1("%s takes", cap(called(m))), ((p === "brain") ? 2 : 0));
          } else {
            $n.append(beats, [$fmt1("%s is missed.", cap(called(m))), ["miss"]]);
          }
        }
        return null;
      }
      c.sp = $sub(c.sp, cost);
      if ((p === "suck")) {
        f = $b.max(grp.alive, ((x) => x.hp), null);
        dmg = $mul(roll("4d6", rng), ($T(m.get("robot")) ? 2 : 1));
        f.hp = $sub(f.hp, dmg);
        c.sp = $min2(c.maxsp, (c.sp + Math.floor(dmg / 2)));
        $n.append(beats, [$fmt("%s drains %s: %d points.", [c.name, called(m), dmg]), ["spell", "#60ffff"]]);
        if ((f.hp <= 0)) {
          self.kill(grp, gi, f, beats);
        }
        return null;
      }
      edge = $sub($add(mental(c), c.level), $mul($get(m, "level"), 2));
      if ((p === "minds" || p === "machines")) {
        f = $b.min(grp.alive, ((x) => -x.hp), null);
        if ((!($T(m.get("unique"))) && ($T(s.blunder) || (rng.randint(1, 20) <= (13 + edge))))) {
          $n.append(beats, [$fmt("%s %s %s, and it walks off the job.", [c.name, ((p === "machines") ? "talks sweetly to the circuits of" : "looks deep into the eyes of"), called(m)]), ["spell", "#ff80ff"]]);
          f.hp = 0;
          $n.append(self.kills, grp.kind);
          if (!$T(grp.alive)) {
            $n.append(beats, ["", ["gone", gi]]);
          }
        } else {
          $n.append(beats, [$fmt1("%s shakes it off.", cap(called(m))), null]);
        }
        return null;
      }
      n = 0;
      top = ((p === "blind") ? 2 : 3);
      for (const $145 of grp.alive) {
        f = $145;
        if (($T(s.blunder) || (rng.randint(1, 20) <= (($T(m.get("unique")) ? 10 : 16) + edge)))) {
          f.dazed = $max2(f.dazed, (1 + rng.randint(1, ($T(m.get("unique")) ? 1 : top))));
          n = (n + 1);
        }
      }
      $n.append(beats, [$fmt("%s %s", [c.name, ((p === "blind") ? "goes off like a flashbulb!" : "fills the room with things that are not there!")]), ["spell", ((p === "blind") ? "#ffffff" : "#b060ff")]]);
      $n.append(beats, [(n ? $fmt("%d of them %s.", [n, ((p === "blind") ? "can see nothing but spots" : "fight the shadows")]) : "Nobody is taken in."), null]);
      return null;
    },
    heal: function (g, c, tgt, beats) {
      const self = this;
      let n, t, each, amount;
      n = lv(c, "heal");
      t = $get(g.party, tgt);
      each = ((n >= 3) ? 1 : 2);
      if (((t.status === "stoned") || ((t.status === "dead") && (n < 2)))) {
        $n.append(beats, [$fmt("%s is past what %s can do.", [t.name, c.name]), null]);
        return null;
      }
      amount = $b.min([(15 + $mul(10, n)), Math.floor(c.sp / each), $sub(t.maxhp, t.hp)]);
      if (((t.status === "asleep") || (t.status === "dead"))) {
        t.status = "ok";
        self.h(t).out = 0;
        amount = $max2(1, amount);
      }
      c.sp = $max2(0, $sub(c.sp, $mul(amount, each)));
      t.hp = $min2(t.maxhp, $add(t.hp, amount));
      $n.append(beats, [$fmt("%s lays a hand on %s: %d HTK.", [c.name, ((t === c) ? "herself" : t.name), amount]), ["spell", "#70ff90", "heal"]]);
      $n.append(beats, ["", self.snap(g, tgt)]);
      return null;
    },
    use_thing: function (g, i, c, iid, tgt, beats) {
      const self = this;
      let t, text;
      if (!$in(iid, c.pack)) {
        $n.append(beats, [$fmt1("%s can't find it.", c.name), null]);
        return null;
      }
      t = $get(g.party, tgt);
      text = use_on(g, c, t, iid);
      if ($T($attr(t, "able"))) {
        self.h(t).out = 0;
      }
      $n.append(beats, [text, ["sound", "heal"]]);
      $n.append(beats, ["", self.snap(g, tgt)]);
      return null;
    },
    hurt: function (g, i, dmg, beats, text) {
      const self = this;
      let c, s, shield, before, lost, took, rip, r, over;
      c = $get(g.party, i);
      s = self.h(c);
      shield = ($T(s.ff) ? lv(c, "ff") : 0);
      before = $add(c.sp, c.hp);
      lost = R.take(c, $add(dmg, s.off), shield);
      s.off = 0;
      took = $sub($sub(before, c.sp), c.hp);
      text = $fmt("%s %s", [text, (!$T(took) ? "It bounces off." : $fmt1("%d points.", took))]);
      rip = R.tear(c, took, g.rng);
      if ($T(rip)) {
        text = $iadd(text, $fmt1(" There goes the %s!", rip));
      }
      if ((c.hp <= 0)) {
        c.hp = 0;
        c.status = "dead";
        $n.append(beats, [text, ["hurt", i, 0, "dead", c.sp]]);
        $n.append(beats, [$fmt1("%s goes down!", c.name), ["sound", "die"]]);
        return true;
      }
      if ($T(lost)) {
        r = g.rng.randint(1, 100);
        over = ($sub(r, c.hp) - 30);
        if ((over > 0)) {
          c.status = "asleep";
          s.out = Math.min(3, (1 + Math.floor(over / 12)));
          $n.append(beats, [text, ["hurt", i, c.hp, c.status, c.sp]]);
          $n.append(beats, [$fmt1("%s is knocked cold!", c.name), null]);
          return false;
        }
      }
      $n.append(beats, [text, ($T(took) ? ["hurt", i, c.hp, c.status, c.sp] : ["miss"])]);
      return false;
    },
    foe_act: function (g, gi, f, beats, _) {
      const self = this;
      let grp, m, rng, up, targets, i, c, s, verb, r, hard, took, dmg;
      grp = $get(self.groups, gi);
      m = grp.m;
      rng = g.rng;
      if ((f.hp <= 0)) {
        return null;
      }
      if ($T(f.dazed)) {
        return null;
      }
      up = (($146) => {
        const $r = [];
        let i, c;
        for (const $147 of $146) {
          const $148 = $u($147);
          i = $148[0];
          c = $148[1];
          if (!($T($attr(c, "able")))) continue;
          $r.push(i);
        }
        return $r;
      })($b.enumerate(g.party));
      if (!$T(up)) {
        return null;
      }
      if (($T(m.get("all")) && $le(rng.randint(1, 100), $get($get(m, "all"), 0)))) {
        $n.append(beats, [$fmt("%s %s", [($T(m.get("proper")) ? $get(m, "name") : ("The " + $get(m, "name"))), $get($get(m, "all"), 2)]), ["spell", "#ff8040", "trap"]]);
        for (const $149 of up) {
          i = $149;
          c = $get(g.party, i);
          dmg = roll($get($get(m, "all"), 1), rng);
          if ($T(rules.save(c, "breath", rng))) {
            dmg = Math.floor(dmg / 2);
          }
          self.hurt(g, i, dmg, beats, $fmt1("%s:", c.name));
        }
        return null;
      }
      if (((grp.dist > 10) && !($T(m.get("range"))))) {
        return null;
      }
      targets = ($T(m.get("range")) ? up : $slice(up, null, 3));
      i = rng.choice(targets);
      c = $get(g.party, i);
      s = self.h(c);
      verb = ($T(m.get("range")) ? m.get("shoots", "shoots at") : m.get("verb", "swings at"));
      r = rng.randint(1, 20);
      hard = (((R.hittability(c) + ($T(s.cover) ? 5 : 0)) + ($T(s.invis) ? 8 : 0)) - Math.floor((s.grown + 1) / 3));
      if (((r === 20) || ((r !== 1) && $ge($sub($add($add(r, s.off), m.get("hit", 5)), f.off), R.need($get(m, "level"), hard))))) {
        took = self.hurt(g, i, roll($get(m, "dmg"), rng), beats, $fmt("%s %s %s:", [cap(called(m)), verb, c.name]));
        if ((!$T(took) && $T(m.get("hold")) && $le(rng.randint(1, 100), $get(m, "hold")))) {
          s.off = (s.off + 3);
          $n.append(beats, [$fmt1("%s is thrown off balance.", c.name), null]);
        }
      } else {
        $n.append(beats, [$fmt("%s %s %s and misses.", [cap(called(m)), verb, c.name]), ["miss"]]);
      }
      return null;
    },
    win: function (g) {
      const self = this;
      let c, tired;
      $super(BabesCombat, "win").call(self, g);
      for (const $150 of g.party) {
        c = $150;
        $n.pop(c.extra, "aided", null);
      }
      self.shown = (($151) => {
        const $r = [];
        let t;
        for (const $152 of $151) {
          t = $152;
          $r.push($n.replace($n.replace(t, "The foes are vanquished.", "Justice, and good tailoring, prevail."), "survivor", "heroine"));
        }
        return $r;
      })(self.shown);
      tired = (($153) => {
        const $r = [];
        let c;
        for (const $154 of $153) {
          c = $154;
          if (!((c.status === "dead"))) continue;
          $r.push(c.name);
        }
        return $r;
      })(g.party);
      if ($T(tired)) {
        g.say($fmt1("%s needs bringing round.", $n.join(" and ", tired)), INK_HI);
      }
      return null;
    },
  });
  BabesCombat.$made.$class = BabesCombat;
  BabesCombat.$called = "BabesCombat";
  $M.BabesCombat = BabesCombat;
  use_on = (g, c, t, iid) => {
    let it, use, on, n;
    it = $get(ITEMS, iid);
    use = $get(it, "use");
    if ((((t.status === "dead") && !($T(it.get("revive")))) || ((t.status === "stoned") && (use !== "thaw")))) {
      return $fmt("%s is past the help of %s.", [t.name, $get(it, "name")]);
    }
    $n.remove(c.pack, iid);
    on = ((t === c) ? "" : $fmt1(" on %s", t.name));
    if ((use === "points")) {
      n = $b.int($get(it, "amount"));
      t.sp = $min2(t.maxsp, $add(t.sp, n));
      return $fmt("%s %s the %s%s: %d PP.", [c.name, $get(it, "verb"), $get(it, "name"), on, n]);
    }
    if ((use === "thaw")) {
      $n.pop(t.extra, "stiff", null);
      if ((t.status === "stoned")) {
        { const $155 = "ok", $156 = $max2(1, t.hp);
          t.status = $155;
          t.hp = $156;
        }
      }
      return $fmt("%s %s the %s%s. %s can move again.", [c.name, $get(it, "verb"), $get(it, "name"), on, t.name]);
    }
    if ((use === "salts")) {
      if ((t.status === "asleep")) {
        t.status = "ok";
      }
      return $fmt("%s %s the %s%s. Phew!", [c.name, $get(it, "verb"), $get(it, "name"), on]);
    }
    if ((use === "evergreen")) {
      { const $157 = t.maxhp, $158 = t.maxsp;
        t.hp = $157;
        t.sp = $158;
      }
      t.status = "ok";
      if ((iid !== "evergreen")) {
        return $fmt("%s %s the %s, and feels marvellous.", [c.name, $get(it, "verb"), $get(it, "name")]);
      }
      $set(t.extra, "evergreen", (t.extra.get("evergreen", 0) + 1));
      return $fmt1("%s swallows the capsule, and feels seventeen.", c.name);
    }
    n = roll($get(it, "amount"), g.rng);
    t.status = "ok";
    t.hp = $min2(t.maxhp, $add(t.hp, n));
    return $fmt("%s %s the %s%s: %d HTK.", [c.name, $get(it, "verb"), $get(it, "name"), on, n]);
  };
  $M.use_on = use_on;
}
