#!/usr/bin/env python3
"""RetroUI demo: Mines, a mine-sweeping puzzle.

Clear the field without stepping on a mine.  Click a square to uncover it;
a number tells you how many of its eight neighbours hide a mine.  Mark the
squares you think are mined with a right-click (or Shift-click, or
Control-click on a one-button mouse).  Clicking an uncovered number whose
mines are all marked uncovers the rest of its neighbours.  The first square
you uncover is never a mine.  The board, counters and buttons are drawn by
the current theme, so the game re-skins live from the Theme menu.

    python3 demo_mines.py [theme]
    python3 demo_mines.py --build-app [DIR]     # macOS "Mines.app"
"""

import random
import tkinter as tk

import retroui as ru
from retroui import draw as d

# app icon: a mine on a grid of squares
ICON = ru.Icon.pixel_art([
    "WWWWWWWWWWWWWWWW",
    "WGGGGGGWGGGGGGGK",
    "WGGGGGGWGGGGKGGK",
    "WGGGGGKKKGGKGGGK",
    "WGGGGKKKKKKGGGGK",
    "WGGGKKKWKKKKGGGK",
    "WGGKKKWWKKKKKGGK",
    "WGGGKKKKKKKKGGGK",
    "WGGGGKKKKKKGGGGK",
    "WGGGGGKKKKGGGGGK",
    "WGGGGKGGKGGKGGGK",
    "WGGGGGGGGGGGGGGK",
    "WGGGGGGGGGGGGGGK",
    "WGGGGGGGGGGGGGGK",
    "WGGGGGGGGGGGGGGK",
    "WKKKKKKKKKKKKKKK",
], {"K": (0, 0, 0), "W": (255, 255, 255), "G": (180, 180, 180)},
    plate=((230, 90, 70), (160, 40, 30)))
APP_OPTIONS = dict(name="Mines", icon=ICON)

# (key, menu label, columns, rows, mines)
LEVELS = [
    ("beginner", "Beginner", 9, 9, 10),
    ("intermediate", "Intermediate", 16, 16, 40),
    ("expert", "Expert", 30, 16, 99),
]
CELL = 20                     # square size in pixels
MAX_W, MAX_H = 40, 24         # largest custom board

# number colours (colour themes); 1-bit themes draw every number in black
NUMBER_COLORS = {1: "#1f3fbf", 2: "#1d7a1d", 3: "#c62020", 4: "#2a1a7a",
                 5: "#7a2a10", 6: "#107a7a", 7: "#202020", 8: "#606060"}
HIDDEN_PATTERN = ("#...", "....", "..#.", "....")


def is_mono(theme):
    """True for black-and-white / greyscale themes (System 6, NeXTSTEP...)."""
    for v in theme.colors.values():
        if isinstance(v, str) and v.startswith("#") and len(v) == 7:
            if not (v[1:3] == v[3:5] == v[5:7]):
                return False
    return True


# --------------------------------------------------------------------------
# The game (no Tk here, so it can be tested on its own)
# --------------------------------------------------------------------------
class Minefield:
    """A ``w`` by ``h`` field with ``mines`` mines.

    The mines are laid on the first :meth:`reveal`, away from that square
    (and its neighbours too, when there is room), so the first click is safe.
    ``marks`` are the player's notes: "flag" or "?" by (x, y).
    ``state`` is "ready", "playing", "won" or "lost".
    """

    def __init__(self, w=9, h=9, mines=10, rng=None):
        self.w, self.h = w, h
        self.n_mines = max(1, min(mines, w * h - 1))
        self.rng = rng or random.Random()
        self.mines = set()
        self.revealed = set()
        self.marks = {}
        self.state = "ready"
        self.exploded = None

    # geometry ----------------------------------------------------------------
    def inside(self, x, y):
        return 0 <= x < self.w and 0 <= y < self.h

    def neighbours(self, x, y):
        return [(x + dx, y + dy) for dy in (-1, 0, 1) for dx in (-1, 0, 1)
                if (dx or dy) and self.inside(x + dx, y + dy)]

    def count(self, x, y):
        """Mines next to (x, y)."""
        return sum(1 for p in self.neighbours(x, y) if p in self.mines)

    # setup ---------------------------------------------------------------------
    def lay_mines(self, safe):
        everywhere = [(x, y) for y in range(self.h) for x in range(self.w)]
        keep_clear = {safe, *self.neighbours(*safe)}
        spots = [p for p in everywhere if p not in keep_clear]
        if len(spots) < self.n_mines:          # crowded board: only the square itself
            spots = [p for p in everywhere if p != safe]
        self.mines = set(self.rng.sample(spots, self.n_mines))

    @property
    def over(self):
        return self.state in ("won", "lost")

    @property
    def mines_left(self):
        """Mines minus flags (what the counter shows; can go negative)."""
        return self.n_mines - sum(1 for m in self.marks.values() if m == "flag")

    # moves ---------------------------------------------------------------------
    def reveal(self, x, y):
        """Uncover a square.  Returns the squares that were uncovered."""
        if self.over or not self.inside(x, y) or (x, y) in self.revealed:
            return []
        if self.marks.get((x, y)) == "flag":
            return []
        if self.state == "ready":
            self.lay_mines((x, y))
            self.state = "playing"
        if (x, y) in self.mines:
            self.state = "lost"
            self.exploded = (x, y)
            self.revealed.add((x, y))
            return [(x, y)]
        opened, todo = [], [(x, y)]
        while todo:
            p = todo.pop()
            if p in self.revealed or self.marks.get(p) == "flag":
                continue
            self.revealed.add(p)
            self.marks.pop(p, None)
            opened.append(p)
            if self.count(*p) == 0:
                todo.extend(q for q in self.neighbours(*p) if q not in self.revealed)
        self._check_win()
        return opened

    def chord(self, x, y):
        """On an uncovered number with that many flags around it, uncover
        every other neighbour.  Returns the squares uncovered."""
        if self.over or (x, y) not in self.revealed:
            return []
        n = self.count(x, y)
        around = self.neighbours(x, y)
        flags = sum(1 for p in around if self.marks.get(p) == "flag")
        if n == 0 or flags != n:
            return []
        opened = []
        for p in around:
            if p not in self.revealed and self.marks.get(p) != "flag":
                opened += self.reveal(*p)
                if self.state == "lost":
                    break
        return opened

    def toggle_mark(self, x, y, question=True):
        """Cycle a hidden square: blank -> flag -> ? -> blank."""
        if self.over or (x, y) in self.revealed or not self.inside(x, y):
            return None
        cur = self.marks.get((x, y))
        nxt = {None: "flag", "flag": "?" if question else None, "?": None}[cur]
        if nxt is None:
            self.marks.pop((x, y), None)
        else:
            self.marks[(x, y)] = nxt
        return nxt

    def _check_win(self):
        if self.state == "playing" and len(self.revealed) == self.w * self.h - len(self.mines):
            self.state = "won"
            for p in self.mines:                 # flag the rest, as a courtesy
                self.marks[p] = "flag"


# --------------------------------------------------------------------------
# The board
# --------------------------------------------------------------------------
class Board(tk.Canvas):
    """Draws a Minefield with the current theme and turns clicks into moves."""

    def __init__(self, master, game, on_move):
        super().__init__(master, highlightthickness=0, bd=0)
        self.game = game
        self.on_move = on_move
        self.question = True
        self._pressed = None          # squares drawn pushed in while the button is down
        self._hidden_img = None
        ru.attach(self)
        self.bind("<ButtonPress-1>", self._press)
        self.bind("<B1-Motion>", self._press)
        self.bind("<ButtonRelease-1>", self._release)
        self.bind("<Shift-ButtonPress-1>", self._mark)
        self.bind("<Control-ButtonPress-1>", self._mark)
        self.bind("<ButtonPress-2>", self._button2)
        self.bind("<ButtonPress-3>", self._mark)
        self.apply_theme(ru.get_theme())

    def new(self, game):
        self.game = game
        self._pressed = None
        self.resize()
        self.redraw()

    def resize(self):
        g = self.game
        self.configure(width=g.w * CELL + 7, height=g.h * CELL + 7)

    # theme -----------------------------------------------------------------
    def apply_theme(self, theme):
        c = theme.colors
        self.mono = is_mono(theme)
        self.ink = c["fg"]
        self.edge = c["border"]
        self.face = c["face"]
        self.light = c["light"]
        self.shade = c["shade"]
        self.open_bg = c["field"] if self.mono else c["window"]
        if not self.mono and self.open_bg.lower() == self.face.lower():
            self.open_bg = c["field"] if c["field"].lower() != self.face.lower() else "#dcdcdc"
        if self.light.lower() == self.face.lower() and not self.mono:
            self.light = "#ffffff"
        fam = theme.font("ui").actual("family")
        self.f_num = (fam, -14, "bold")
        self.f_mark = (fam, -13, "bold")
        self.flag_color = self.ink if self.mono else "#d01010"
        self.boom_color = self.ink if self.mono else "#e03030"
        self._hidden_img = None
        self.configure(bg=c["window"])
        self.resize()
        self.redraw()

    def hidden_image(self):
        """Tiled fill for covered squares on 1-bit themes."""
        if self._hidden_img is None:
            s = CELL - 2
            img = tk.PhotoImage(width=s, height=s)
            ph, pw = len(HIDDEN_PATTERN), len(HIDDEN_PATTERN[0])
            rows = []
            for y in range(s):
                row = HIDDEN_PATTERN[y % ph]
                rows.append("{" + " ".join(self.edge if row[x % pw] == "#" else self.light
                                           for x in range(s)) + "}")
            img.put(" ".join(rows), to=(0, 0))
            self._hidden_img = img
        return self._hidden_img

    # geometry ----------------------------------------------------------------
    ORIGIN = 4

    def cell_at(self, x, y):
        cx, cy = (x - self.ORIGIN) // CELL, (y - self.ORIGIN) // CELL
        return (cx, cy) if self.game.inside(cx, cy) else None

    def cell_box(self, cx, cy):
        x, y = self.ORIGIN + cx * CELL, self.ORIGIN + cy * CELL
        return x, y, x + CELL - 1, y + CELL - 1

    # painting ------------------------------------------------------------------
    def redraw(self):
        d.clear(self)
        g = self.game
        w, h = g.w * CELL, g.h * CELL
        o = self.ORIGIN
        # a sunken well round the field
        d.bevel(self, o - 3, o - 3, o + w + 2, o + h + 2, self.shade, self.light)
        d.frame(self, o - 1, o - 1, o + w, o + h, self.edge)
        for cy in range(g.h):
            for cx in range(g.w):
                self.draw_cell(cx, cy)

    def draw_cell(self, cx, cy):
        g = self.game
        tag = "c%d_%d" % (cx, cy)
        self.delete(tag)
        x1, y1, x2, y2 = self.cell_box(cx, cy)
        p = (cx, cy)
        mark = g.marks.get(p)
        shown = p in g.revealed or (g.state == "lost" and p in g.mines and mark != "flag")
        pushed = self._pressed is not None and p in self._pressed and mark != "flag"
        tags = (tag,)
        if shown or pushed:
            bg = self.boom_color if p == g.exploded else self.open_bg
            d.fill(self, x1, y1, x2, y2, bg, tags)
            d.hline(self, x1, x2, y2, self.shade, tags)
            d.vline(self, x2, y1, y2, self.shade, tags)
            if not shown:
                return
            if p in g.mines:
                self.draw_mine(x1, y1, tags, self.open_bg if p == g.exploded else None)
                return
            n = g.count(cx, cy)
            if n:
                ink = self.ink if self.mono else NUMBER_COLORS[n]
                self.create_text((x1 + x2) // 2 + 1, (y1 + y2) // 2 + 1, text=str(n),
                                 font=self.f_num, fill=ink, tags=tags)
            return
        # covered square
        if self.mono:
            d.fill(self, x1, y1, x2, y2, self.light, tags)
            self.create_image(x1 + 1, y1 + 1, image=self.hidden_image(), anchor="nw", tags=tags)
            d.frame(self, x1, y1, x2, y2, self.edge, tags=tags)
        else:
            d.fill(self, x1, y1, x2, y2, self.face, tags)
            d.bevel(self, x1, y1, x2, y2, self.light, self.edge, tags)
            d.bevel(self, x1 + 1, y1 + 1, x2 - 1, y2 - 1, self.light, self.shade, tags)
        if mark == "flag":
            wrong = g.state == "lost" and p not in g.mines
            self.draw_flag(x1, y1, tags)
            if wrong:                     # a flag on a safe square: cross it out
                self.create_line(x1 + 3, y1 + 3, x2 - 2, y2 - 2, fill=self.ink, width=2, tags=tags)
                self.create_line(x2 - 2, y1 + 3, x1 + 3, y2 - 2, fill=self.ink, width=2, tags=tags)
        elif mark == "?":
            self.create_text((x1 + x2) // 2 + 1, (y1 + y2) // 2 + 1, text="?",
                             font=self.f_mark, fill=self.ink, tags=tags)

    def draw_flag(self, x, y, tags):
        ink = self.ink
        d.vline(self, x + 10, y + 4, y + 14, ink, tags)        # pole
        d.fill(self, x + 6, y + 14, x + 14, y + 15, ink, tags)  # foot
        self.create_polygon(x + 10, y + 3, x + 10, y + 10, x + 4, y + 6.5,
                            fill=self.flag_color, outline=self.flag_color, tags=tags)

    def draw_mine(self, x, y, tags, ring=None):
        ink = self.ink
        cx, cy = x + 10, y + 10
        d.disc(self, cx - 5, cy - 5, cx + 5, cy + 5, ink, tags=tags)
        d.hline(self, cx - 7, cx + 7, cy, ink, tags)
        d.vline(self, cx, cy - 7, cy + 7, ink, tags)
        for sx, sy in ((-5, -5), (5, -5), (-5, 5), (5, 5)):
            d.fill(self, cx + sx - (sx < 0), cy + sy - (sy < 0),
                   cx + sx - (sx < 0), cy + sy - (sy < 0), ink, tags)
        glint = ring or ("#ffffff" if not self.mono else self.light)
        d.fill(self, cx - 3, cy - 3, cx - 2, cy - 2, glint, tags)

    # mouse ---------------------------------------------------------------------
    def _press_set(self, p):
        """Squares to draw pushed in while the button is held at ``p``."""
        g = self.game
        if p is None or g.over:
            return None
        if p in g.revealed:                      # about to chord: show the neighbours
            return {q for q in g.neighbours(*p) if q not in g.revealed}
        return {p}

    def _show_pressed(self, cells):
        old, self._pressed = self._pressed or set(), cells
        for p in old | (cells or set()):
            self.draw_cell(*p)

    def _press(self, e):
        if e.state & 0x0005:                      # shift / control: handled by _mark
            return
        self._armed = True
        self._show_pressed(self._press_set(self.cell_at(e.x, e.y)))

    def _release(self, e):
        armed, self._armed = getattr(self, "_armed", False), False
        p = self.cell_at(e.x, e.y)
        self._show_pressed(None)
        if not armed or p is None or self.game.over:
            return
        g = self.game
        opened = g.chord(*p) if p in g.revealed else g.reveal(*p)
        self.after_move(opened)

    def _button2(self, e):
        # Aqua sends the right button as Button-2; X11's Button-2 is the middle one
        if self.tk.call("tk", "windowingsystem") == "aqua":
            return self._mark(e)
        p = self.cell_at(e.x, e.y)
        if p is not None:
            self.after_move(self.game.chord(*p))

    def _mark(self, e):
        self._armed = False                 # the button's release mustn't uncover it
        self._show_pressed(None)
        p = self.cell_at(e.x, e.y)
        if p is None or self.game.over or p in self.game.revealed:
            return "break"
        self.game.toggle_mark(*p, question=self.question)
        self.draw_cell(*p)
        self.on_move("mark")
        return "break"

    def after_move(self, opened):
        g = self.game
        if g.over:
            self.redraw()
        else:
            for p in opened:
                self.draw_cell(*p)
        self.on_move("move")


# --------------------------------------------------------------------------
# The window
# --------------------------------------------------------------------------
def load_best():
    best = ru.load_config().get("mines_best")
    return best if isinstance(best, dict) else {}


def ask_custom(parent, w, h, n):
    """Ask for a custom field; returns (w, h, mines) or None."""
    win = ru.RWindow(parent.app, title="Custom Field", size=(10, 10), kind="dialog",
                     resizable=False, modal=True, owner=parent)
    win.body.configure(padx=16, pady=14)
    out = {"v": None}
    form = ru.RFrame(win.body)
    form.pack()
    entries = []
    for row, (label, value) in enumerate((("Width:", w), ("Height:", h), ("Mines:", n))):
        ru.RLabel(form, text=label, anchor="e").grid(row=row, column=0, sticky="e",
                                                     padx=(0, 8), pady=3)
        e = ru.REntry(form, width=6)
        e.insert(0, str(value))
        e.grid(row=row, column=1, sticky="w", pady=3)
        entries.append(e)
    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(12, 0))

    def ok():
        try:
            cw, ch, cn = (int(e.get()) for e in entries)
        except ValueError:
            win.bell()
            return
        cw, ch = max(2, min(MAX_W, cw)), max(2, min(MAX_H, ch))
        out["v"] = (cw, ch, max(1, min(cn, cw * ch - 1)))
        win.destroy()

    ru.RButton(row, text="OK", default=True, min_width=60, command=ok).pack(side="right", padx=(8, 0))
    ru.RButton(row, text="Cancel", min_width=60, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(parent)
    entries[0].focus_set()
    entries[0].select_range(0, "end")
    win.wait_window()
    return out["v"]


class MinesWindow:
    def __init__(self, app):
        self.app = app
        cfg = ru.load_config()
        self.level = cfg.get("mines_level", "beginner")
        self.custom = tuple(cfg.get("mines_custom", (20, 12, 40)))
        self.elapsed = 0
        self._tick = None
        self.win = win = ru.RWindow(app, "Mines", size=(240, 300), menubar=True,
                                    resizable=False)
        self.build_menus()

        top = ru.RFrame(win.body)
        top.pack(fill="x", padx=8, pady=(8, 4))
        self.mines_var = tk.StringVar()
        self.time_var = tk.StringVar()
        ru.RLabel(top, textvariable=self.mines_var, anchor="w", width=9).pack(side="left")
        ru.RLabel(top, textvariable=self.time_var, anchor="e", width=9).pack(side="right")
        self.new_btn = ru.RButton(top, text="New Game", command=self.new_game)
        self.new_btn.pack(side="top")

        self.board = Board(win.body, Minefield(*self.size()), self.moved)
        self.board.question = cfg.get("mines_marks", True)
        self.marks_var.set(1 if self.board.question else 0)
        self.board.pack(padx=8, pady=4)
        self.status = tk.StringVar()
        ru.RLabel(win.body, textvariable=self.status, font_key="small", anchor="w").pack(
            fill="x", padx=8, pady=(0, 4))
        self.new_game()

    def size(self):
        for key, _, w, h, n in LEVELS:
            if key == self.level:
                return w, h, n
        return self.custom

    # ---- menus ---------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Mines…", command=lambda: ru.about(
            "Mines", version=ru.__version__,
            text="A RetroUI demo.\n\nUncover every square that isn't a mine.  Numbers "
                 "count the mines next to a square.  Right-click (or Shift-click) to "
                 "plant a flag; click a number whose mines are flagged to clear "
                 "round it.", parent=self.win))
        g = bar.add_menu("Game")
        g.add_command("New Game", accelerator="Cmd+N", command=self.new_game)
        g.add_separator()
        self.level_var = tk.StringVar(value=self.level)
        for key, label, w, h, n in LEVELS:
            g.add_radiobutton("%s  (%d×%d, %d)" % (label, w, h, n), self.level_var, key,
                              command=lambda k=key: self.set_level(k))
        g.add_radiobutton("Custom…", self.level_var, "custom", command=self.set_custom)
        g.add_separator()
        self.marks_var = tk.IntVar(value=1)
        g.add_checkbutton("Marks (?)", self.marks_var, command=self.set_marks)
        g.add_command("Best Times…", command=self.show_best)
        g.add_separator()
        g.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    def set_level(self, key):
        self.level = key
        ru.save_config(mines_level=key)
        self.new_game()

    def set_custom(self):
        got = ask_custom(self.win, *self.custom)
        if got is None:
            self.level_var.set(self.level)
            return
        self.custom = got
        self.level = "custom"
        ru.save_config(mines_level="custom", mines_custom=list(got))
        self.new_game()

    def set_marks(self):
        self.board.question = bool(self.marks_var.get())
        ru.save_config(mines_marks=self.board.question)

    # ---- game flow ------------------------------------------------------------
    def new_game(self):
        self.stop_clock()
        self.elapsed = 0
        self.board.new(Minefield(*self.size()))
        self.win.fit()
        self.update_counters()
        self.status.set("Click any square to start.")

    def start_clock(self):
        if self._tick is None:
            self._tick = self.win.after(1000, self.tick)

    def stop_clock(self):
        if self._tick is not None:
            self.win.after_cancel(self._tick)
            self._tick = None

    def tick(self):
        self._tick = None
        if self.board.game.state == "playing":
            self.elapsed = min(999, self.elapsed + 1)
            self.update_counters()
            self._tick = self.win.after(1000, self.tick)

    def update_counters(self):
        g = self.board.game
        self.mines_var.set("Mines: %d" % g.mines_left)
        self.time_var.set("Time: %d" % self.elapsed)

    def moved(self, what):
        g = self.board.game
        if g.state == "playing":
            self.start_clock()
            self.status.set("%d squares to go." % (g.w * g.h - g.n_mines - len(g.revealed)))
        self.update_counters()
        if g.state == "lost":
            self.stop_clock()
            self.status.set("Boom!  Click New Game to try again.")
        elif g.state == "won":
            self.stop_clock()
            self.status.set("Cleared in %d seconds!" % self.elapsed)
            self.win.after(150, self.won)

    def won(self):
        if self.level == "custom":
            return
        best = load_best()
        old = best.get(self.level)
        if old and old.get("time", 999) <= self.elapsed:
            return
        name = ru.ask_string("A new best time for %s: %d seconds!\n\nYour name:"
                             % (dict((k, l) for k, l, *_ in LEVELS)[self.level], self.elapsed),
                             title="Mines", initial=ru.load_config().get("mines_name", ""),
                             parent=self.win)
        if name is None:
            return
        best[self.level] = {"time": self.elapsed, "name": name.strip() or "Anonymous"}
        ru.save_config(mines_best=best, mines_name=name.strip())
        self.show_best()

    def show_best(self):
        best = load_best()
        lines = []
        for key, label, *_ in LEVELS:
            b = best.get(key)
            lines.append("%s:  %s" % (label, "%d seconds, %s" % (b["time"], b["name"])
                                      if b else "–"))
        ans = ru.alert("Best times\n\n" + "\n".join(lines), ("Reset", "OK"), title="Mines",
                       icon="note", default=1, cancel=1, parent=self.win)
        if ans == "Reset" and best and ru.confirm("Forget all the best times?", title="Mines",
                                                  yes="Reset", parent=self.win):
            ru.save_config(mines_best={})


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win31"), icon=ICON)
    MinesWindow(app)
    app.mainloop()


if __name__ == "__main__":
    import sys
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
