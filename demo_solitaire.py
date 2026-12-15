#!/usr/bin/env python3
"""RetroUI demo: Klondike solitaire.

Drag cards (or runs of face-up cards) between piles, click the stock to deal,
double-click a card to send it to a foundation.  The table is painted with the
current theme's desktop pattern and colours, so the game re-skins live when
you pick another theme from the Theme menu.

    python3 demo_solitaire.py [theme]
    python3 demo_solitaire.py --build-app [DIR]  # macOS "Solitaire.app"
"""

import random
import tkinter as tk

import retroui as ru
from retroui import draw as d

SUITS = "♠♥♦♣"
MONO_SUITS = "♠♡♢♣"                # 1-bit themes: hollow red suits
RED = (1, 2)                       # indices of the red suits

# app icon: a spade and a heart
ICON = ru.Icon.pixel_art([
    "KKKKKKKKK........",
    "KWWWWWWWK........",
    "KWWWWWWWK........",
    "KWWWKWWWKKKKKKKKK",
    "KWWKKKWWKWWWWWWWK",
    "KWKKKKKWKWWWWWWWK",
    "KWKKKKKWKWWWWWWWK",
    "KWKKWKKWKWRRWRRWK",
    "KWWWKWWWKWRRRRRWK",
    "KWWKKKWWKWRRRRRWK",
    "KWWWWWWWKWWRRRWWK",
    "KWWWWWWWKWWWRWWWK",
    "KKKKKKKKKWWWWWWWK",
    "........KWWWWWWWK",
    "........KWWWWWWWK",
    "........KKKKKKKKK",
], {"K": (0, 0, 0), "W": (255, 255, 255), "R": (200, 30, 40)},
    plate=((40, 150, 80), (20, 100, 50)))
RANKS = {1: "A", 11: "J", 12: "Q", 13: "K"}

CW, CH = 60, 84                    # card size
GAP = 10                           # gap between columns
MARGIN = 10
DOWN_OFF, UP_OFF = 6, 20           # tableau fan offsets (face down / face up)
WASTE_FAN = 14                     # draw-three waste fan offset
BACK_PATTERN = ("#...#...", ".#.#.#.#", "..#...#.", ".#.#.#.#")


def rank_text(r):
    return RANKS.get(r, str(r))


def is_mono(theme):
    """True for black-and-white / greyscale themes (System 6, NeXTSTEP)."""
    for v in theme.colors.values():
        if isinstance(v, str) and v.startswith("#") and len(v) == 7:
            if not (v[1:3] == v[3:5] == v[5:7]):
                return False
    return True


class Klondike:
    """Game state.  Cards are (rank, suit) tuples; tableau cards carry a
    face-up flag as a third element."""

    def __init__(self, draw_three=False):
        self.draw_three = draw_three
        self.new_game()

    def new_game(self):
        deck = [(r, s) for s in range(4) for r in range(1, 14)]
        random.shuffle(deck)
        self.tableau = []
        for i in range(7):
            col = [deck.pop() + (False,) for _ in range(i + 1)]
            col[-1] = col[-1][:2] + (True,)
            self.tableau.append(col)
        self.stock = deck
        self.waste = []
        self.found = [[] for _ in range(4)]
        self.score = 0
        self.moves = 0
        self.history = []

    # undo ------------------------------------------------------------------
    def snapshot(self):
        return ([list(c) for c in self.tableau], list(self.stock), list(self.waste),
                [list(f) for f in self.found], self.score, self.moves)

    def push(self):
        self.history.append(self.snapshot())
        del self.history[:-200]

    def undo(self):
        if not self.history:
            return False
        (self.tableau, self.stock, self.waste, self.found,
         self.score, self.moves) = self.history.pop()
        return True

    # rules -----------------------------------------------------------------
    @staticmethod
    def stacks_on(card, target):
        """Can ``card`` go on tableau card ``target`` (None = empty column)?"""
        if target is None:
            return card[0] == 13
        return (target[2] and target[0] == card[0] + 1
                and (card[1] in RED) != (target[1] in RED))

    def foundation_for(self, card):
        """Index of the foundation that accepts ``card``, or None."""
        for i, f in enumerate(self.found):
            if (not f and card[0] == 1) or (f and f[-1][1] == card[1] and f[-1][0] == card[0] - 1):
                return i
        return None

    def fits_foundation(self, card, i):
        f = self.found[i]
        return (not f and card[0] == 1) or (f and f[-1][1] == card[1] and f[-1][0] == card[0] - 1)

    # actions ---------------------------------------------------------------
    def deal(self):
        if not self.stock and not self.waste:
            return False
        self.push()
        if self.stock:
            n = 3 if self.draw_three else 1
            for _ in range(min(n, len(self.stock))):
                self.waste.append(self.stock.pop())
        else:
            self.stock = list(reversed(self.waste))
            self.waste = []
            self.score = max(0, self.score - (20 if self.draw_three else 100))
        self.moves += 1
        return True

    def pick(self, src):
        """Cards that would move if dragged from ``src`` (pile, index)."""
        kind, i, j = src
        if kind == "waste" and self.waste:
            return [self.waste[-1]]
        if kind == "found" and self.found[i]:
            return [self.found[i][-1]]
        if kind == "tab" and 0 <= j < len(self.tableau[i]) and self.tableau[i][j][2]:
            return [c[:2] for c in self.tableau[i][j:]]
        return []

    def can_move(self, src, dst):
        cards = self.pick(src)
        if not cards or src[:2] == dst[:2]:
            return False
        kind, i = dst[:2]
        if kind == "found":
            return len(cards) == 1 and self.fits_foundation(cards[0], i)
        if kind == "tab":
            col = self.tableau[i]
            return self.stacks_on(cards[0], col[-1] if col else None)
        return False

    def move(self, src, dst):
        if not self.can_move(src, dst):
            return False
        self.push()
        cards = self.pick(src)
        kind, i, j = src
        if kind == "waste":
            self.waste.pop()
            self.score += 10 if dst[0] == "found" else 5
        elif kind == "found":
            self.found[i].pop()
            self.score = max(0, self.score - 15)
        else:
            del self.tableau[i][j:]
            if dst[0] == "found":
                self.score += 10
            col = self.tableau[i]
            if col and not col[-1][2]:
                col[-1] = col[-1][:2] + (True,)
                self.score += 5
        if dst[0] == "found":
            self.found[dst[1]].append(cards[0])
        else:
            self.tableau[dst[1]].extend(c + (True,) for c in cards)
        self.moves += 1
        return True

    def auto_target(self, src):
        """Foundation that the top card at ``src`` can go to."""
        cards = self.pick(src)
        if len(cards) != 1:
            return None
        i = self.foundation_for(cards[0])
        return None if i is None else ("found", i, 0)

    def won(self):
        return all(len(f) == 13 for f in self.found)

    def solvable_now(self):
        """Everything is face up and dealt: the rest can be played automatically."""
        return (not self.stock and not self.waste
                and all(c[2] for col in self.tableau for c in col))


class Table(tk.Canvas):
    """The card table: draws the game with the current theme and handles the mouse."""

    def __init__(self, master, game, on_change):
        super().__init__(master, highlightthickness=0, bd=0,
                         width=MARGIN * 2 + 7 * CW + 6 * GAP, height=470)
        self.game = game
        self.on_change = on_change
        self._back = None
        self._drag = None           # dict while the mouse button is down
        self._finishing = False
        ru.attach(self)
        self.apply_theme(ru.get_theme())
        self.bind("<Configure>", lambda e: self.redraw())
        self.bind("<ButtonPress-1>", self._press)
        self.bind("<B1-Motion>", self._motion)
        self.bind("<ButtonRelease-1>", self._release)
        self.bind("<Double-Button-1>", self._double)

    # theme -----------------------------------------------------------------
    def apply_theme(self, theme):
        col = theme.colors
        self.mono = is_mono(theme)
        self.ink = col["border"]
        self.red = col["fg"] if self.mono else "#c01818"
        self.back_fg = col["accent"]
        self.back_bg = col["light"] if self.mono else col["field"]
        if self.back_fg.lower() == self.back_bg.lower():
            self.back_fg = col["border"]
        self.slot = col["light"] if self.mono else col["shade"]
        f = theme.font("ui")
        fam = f.actual("family")
        self.f_small = (fam, -13, "bold")
        self.f_big = (fam, -30)
        self._back = None
        self.redraw()

    def back_image(self, w, h):
        if self._back is None:
            pat, ph, pw = BACK_PATTERN, len(BACK_PATTERN), len(BACK_PATTERN[0])
            img = tk.PhotoImage(width=w, height=h)
            rows = []
            for y in range(h):
                row = pat[y % ph]
                rows.append("{" + " ".join(self.back_fg if row[x % pw] == "#" else self.back_bg
                                           for x in range(w)) + "}")
            img.put(" ".join(rows), to=(0, 0))
            self._back = img
        return self._back

    # geometry ----------------------------------------------------------------
    def origin(self):
        total = 7 * CW + 6 * GAP
        return max(MARGIN, (self.winfo_width() - total) // 2), MARGIN

    def col_x(self, i):
        return self.origin()[0] + i * (CW + GAP)

    def top_y(self):
        return self.origin()[1]

    def tab_y(self):
        return self.top_y() + CH + 16

    def fan(self, col):
        """Per-card y offsets for a tableau column, squeezed to fit the window."""
        avail = max(CH, self.winfo_height() - self.tab_y() - MARGIN) - CH
        downs = sum(1 for c in col[:-1] if not c[2])
        ups = max(0, len(col) - 1 - downs)
        dn, up = DOWN_OFF, UP_OFF
        if downs * dn + ups * up > avail and ups:
            up = max(8, (avail - downs * dn) // ups)
        if downs * dn + ups * up > avail and downs:
            dn = max(2, (avail - ups * up) // downs)
        ys, y = [], 0
        for c in col:
            ys.append(y)
            y += up if c[2] else dn
        return ys

    def waste_xs(self):
        g = self.game
        x = self.col_x(1)
        n = min(3, len(g.waste)) if g.draw_three else min(1, len(g.waste))
        return [x + k * WASTE_FAN for k in range(n)]

    def pile_rect(self, kind, i):
        """Rectangle that counts as a drop target for a pile."""
        if kind == "found":
            x, y = self.col_x(3 + i), self.top_y()
            return x, y, x + CW, y + CH
        x, y = self.col_x(i), self.tab_y()
        col = self.game.tableau[i]
        bottom = y + (self.fan(col)[-1] if col else 0) + CH
        return x, y, x + CW, bottom

    def hit(self, x, y):
        """(kind, i, j) of the card under the pointer, or None."""
        g = self.game
        sx, ty = self.col_x(0), self.top_y()
        if sx <= x < sx + CW and ty <= y < ty + CH:
            return ("stock", 0, 0)
        xs = self.waste_xs()
        if xs and xs[-1] <= x < xs[-1] + CW and ty <= y < ty + CH:
            return ("waste", 0, len(g.waste) - 1)
        for i in range(4):
            fx = self.col_x(3 + i)
            if fx <= x < fx + CW and ty <= y < ty + CH:
                return ("found", i, len(g.found[i]) - 1)
        for i, col in enumerate(g.tableau):
            cx = self.col_x(i)
            if not (cx <= x < cx + CW):
                continue
            ys = self.fan(col)
            for j in range(len(col) - 1, -1, -1):
                top = self.tab_y() + ys[j]
                if top <= y < top + CH:
                    return ("tab", i, j)
            if not col and self.tab_y() <= y < self.tab_y() + CH:
                return ("tab", i, -1)
        return None

    # painting ------------------------------------------------------------------
    def card_shape(self, x, y, fill, tags):
        c = 3
        pts = (x + c, y, x + CW - c, y, x + CW, y + c, x + CW, y + CH - c,
               x + CW - c, y + CH, x + c, y + CH, x, y + CH - c, x, y + c)
        return self.create_polygon(pts, fill=fill, outline=self.ink, width=1, tags=tags)

    def draw_card(self, x, y, card, up=True, tags=()):
        if not up:
            self.card_shape(x, y, self.back_bg, tags)
            self.create_image(x + 4, y + 4, image=self.back_image(CW - 7, CH - 7),
                              anchor="nw", tags=tags)
            return
        self.card_shape(x, y, "#ffffff", tags)
        r, s = card
        ink = self.red if s in RED else "#000000"
        suit = (MONO_SUITS if self.mono else SUITS)[s]
        label = rank_text(r) + suit
        self.create_text(x + 5, y + 4, text=label, font=self.f_small, fill=ink,
                         anchor="nw", tags=tags)
        self.create_text(x + CW - 5, y + CH - 3, text=label, font=self.f_small,
                         fill=ink, anchor="se", tags=tags)
        big = rank_text(r) if r > 10 else suit
        self.create_text(x + CW // 2, y + CH // 2 + 4, text=big, font=self.f_big,
                         fill=ink, anchor="center", tags=tags)

    def draw_slot(self, x, y, text=""):
        d.frame(self, x, y, x + CW, y + CH, self.slot)
        if text:
            self.create_text(x + CW // 2, y + CH // 2, text=text, font=self.f_big,
                             fill=self.slot)

    def redraw(self, hide=None):
        """Repaint the table; ``hide`` = (kind, i, j) cards being dragged."""
        g = self.game
        w, h = self.winfo_width(), self.winfo_height()
        if w < 2:
            return
        ru.get_theme().paint_desktop(self, w, h)
        ty = self.top_y()
        # stock
        x = self.col_x(0)
        if g.stock:
            self.draw_card(x, ty, None, up=False)
        else:
            self.draw_slot(x, ty, "↻" if g.waste else "")
        # waste
        if g.waste:
            shown = g.waste[-len(self.waste_xs()):]
            for k, (cx, card) in enumerate(zip(self.waste_xs(), shown)):
                last = k == len(shown) - 1
                if last and hide and hide[0] == "waste":
                    if len(g.waste) > len(shown) and len(shown) == 1:
                        self.draw_card(cx, ty, g.waste[-2])
                    continue
                self.draw_card(cx, ty, card)
        # foundations
        for i, f in enumerate(g.found):
            fx = self.col_x(3 + i)
            cards = f[:-1] if hide and hide[:2] == ("found", i) else f
            if cards:
                self.draw_card(fx, ty, cards[-1])
            else:
                self.draw_slot(fx, ty, "A" if not f else "")
        # tableau
        for i, col in enumerate(g.tableau):
            cx = self.col_x(i)
            ys = self.fan(col)
            stop = hide[2] if hide and hide[:2] == ("tab", i) else len(col)
            if not col or stop == 0:
                self.draw_slot(cx, self.tab_y(), "K" if not col else "")
            for j in range(stop):
                card = col[j]
                self.draw_card(cx, self.tab_y() + ys[j], card[:2], card[2])

    # mouse --------------------------------------------------------------------
    def _press(self, e):
        if self._finishing:
            return
        src = self.hit(e.x, e.y)
        self._drag = None
        if src is None:
            return
        if src[0] == "stock":
            if self.game.deal():
                self.changed()
            return
        cards = self.game.pick(src)
        if not cards:
            return
        if src[0] == "tab":
            ox, oy = self.col_x(src[1]), self.tab_y() + self.fan(self.game.tableau[src[1]])[src[2]]
        elif src[0] == "waste":
            ox, oy = self.waste_xs()[-1], self.top_y()
        else:
            ox, oy = self.col_x(3 + src[1]), self.top_y()
        self._drag = dict(src=src, cards=cards, x0=e.x, y0=e.y, ox=ox, oy=oy,
                          dx=e.x - ox, dy=e.y - oy, moving=False, lx=e.x, ly=e.y)

    def _motion(self, e):
        dr = self._drag
        if not dr:
            return
        if not dr["moving"]:
            if abs(e.x - dr["x0"]) + abs(e.y - dr["y0"]) < 4:
                return
            dr["moving"] = True
            self.redraw(hide=dr["src"])
            x, y = e.x - dr["dx"], e.y - dr["dy"]
            for k, card in enumerate(dr["cards"]):
                self.draw_card(x, y + k * UP_OFF, card, tags=("drag",))
            dr["lx"], dr["ly"] = e.x, e.y
            return
        self.move("drag", e.x - dr["lx"], e.y - dr["ly"])
        dr["lx"], dr["ly"] = e.x, e.y

    def _release(self, e):
        dr, self._drag = self._drag, None
        if not dr or not dr["moving"]:
            return
        x1, y1 = e.x - dr["dx"], e.y - dr["dy"]
        best, area = None, 0
        targets = [("found", i, 0) for i in range(4)] + [("tab", i, 0) for i in range(7)]
        for t in targets:
            rx1, ry1, rx2, ry2 = self.pile_rect(*t[:2])
            ow = min(x1 + CW, rx2) - max(x1, rx1)
            oh = min(y1 + CH, ry2) - max(y1, ry1)
            if ow > 0 and oh > 0 and ow * oh > area and self.game.can_move(dr["src"], t):
                best, area = t, ow * oh
        if best is not None:
            self.game.move(dr["src"], best)
            self.changed()
        else:
            self.redraw()

    def _double(self, e):
        if self._finishing:
            return
        src = self.hit(e.x, e.y)
        if src is None or src[0] == "stock":
            return
        if src[0] == "tab" and src[2] != len(self.game.tableau[src[1]]) - 1:
            return
        dst = self.game.auto_target(src)
        if dst is not None:
            self.game.move(src, dst)
            self.changed()

    # game flow -------------------------------------------------------------------
    def changed(self):
        self.redraw()
        self.on_change()
        if self.game.solvable_now() and not self.game.won() and not self._finishing:
            self.after(250, self.auto_finish)

    def auto_finish(self):
        """Play every remaining card to the foundations, one at a time."""
        g = self.game
        self._finishing = True
        for i, col in enumerate(g.tableau):
            if col:
                src = ("tab", i, len(col) - 1)
                dst = g.auto_target(src)
                if dst is not None:
                    g.move(src, dst)
                    self.redraw()
                    self.on_change()
                    self.after(60, self.auto_finish)
                    return
        self._finishing = False
        self.on_change()


# --------------------------------------------------------------------------
def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win95"), icon=ICON)
    game = Klondike()
    win = ru.RWindow(app, "Solitaire", size=(520, 520), menubar=True)
    status = tk.StringVar()

    def update_status():
        g = game
        status.set("Score: %d    Moves: %d    Stock: %d" % (g.score, g.moves, len(g.stock)))
        undo_state = "normal" if g.history else "disabled"
        game_m.entryconfigure("Undo", state=undo_state)
        if g.won() and not table._finishing and not getattr(table, "_announced", False):
            table._announced = True
            win.after(100, lambda: congratulate())

    def congratulate():
        if ru.alert("You won in %d moves with a score of %d!\n\nDeal again?"
                    % (game.moves, game.score), ("Not Now", "Deal"), title="Solitaire",
                    icon="note", default=1, cancel=0, parent=win) == "Deal":
            new_game()

    def new_game():
        game.new_game()
        table._announced = False
        table.redraw()
        update_status()

    def undo():
        if not table._finishing and game.undo():
            table._announced = False
            table.redraw()
            update_status()

    def set_draw():
        game.draw_three = draw_var.get() == 3
        new_game()

    bar = win.menubar
    apple = bar.add_menu(ru.APPLE)
    apple.add_command("About Solitaire…", command=lambda: ru.about(
        "Klondike Solitaire", version=ru.__version__,
        text="A RetroUI demo.\n\nDrag cards between piles, click the stock to deal, "
             "double-click a card to move it to a foundation.", parent=win))
    game_m = bar.add_menu("Game")
    game_m.add_command("New Game", accelerator="Cmd+N", command=new_game)
    game_m.add_command("Undo", accelerator="Cmd+Z", command=undo)
    game_m.add_separator()
    draw_var = tk.IntVar(value=1)
    game_m.add_radiobutton("Draw One", draw_var, 1, command=set_draw)
    game_m.add_radiobutton("Draw Three", draw_var, 3, command=set_draw)
    game_m.add_separator()
    game_m.add_command("Quit", accelerator="Cmd+Q", command=app.quit)

    theme_var = tk.StringVar(value=ru.get_theme().name)
    theme_m = bar.add_menu("Theme")
    for name, title in ru.available_themes():
        theme_m.add_radiobutton(title, theme_var, name, command=lambda n=name: ru.set_theme(n, save=True))
    bar.bind_accelerators(win)

    table = Table(win.body, game, update_status)
    table.pack(fill="both", expand=True)
    ru.RLabel(win.body, textvariable=status, font_key="small", anchor="w").pack(
        fill="x", padx=8, pady=(2, 4))
    update_status()
    win.fit()
    app.mainloop()


if __name__ == "__main__":
    import sys
    if ru.handle_app_args(sys.argv[1:], __file__, name="Solitaire", icon=ICON):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
