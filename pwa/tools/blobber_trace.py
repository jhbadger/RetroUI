"""What check_blobber.py plays, in Python and (ported) in JavaScript: the same
games from the same numbers, telling everything that happens.  gd is the game,
as a module; digest makes a short number of bytes or a text; stop is told of what
went wrong, and carries on.  It stands in for tests/util.py as well, for the
games' own story checks (tests/scenarios.py)."""
import random

from blobber import art, font, music, sound, textures
from blobber.combat import CombatMode
from blobber.game import Game
from blobber.talk import answer, talk
from blobber.town import enter_shop
from blobber.modes import SheetMode
from blobber.rules import ITEMS
from blobber.words import WORDS, w

NOTE = {'game': None, 'fresh': None, 'clear': None}


class Silent:
    on = False
    available = False

    def play(self, name):
        pass


def new_game(gd, seed=1, strong=False):
    g = Game(gd, Silent(), save_path=NOTE['fresh']() + 'save.json')
    g.rng = random.Random(seed)
    g.new_game()
    g.modes = g.modes[:1]
    if strong:
        for c in g.party:
            c.level = 12
            c.maxhp = c.hp = 300
            c.maxsp = c.sp = 80
    NOTE['game'] = g
    return g


def in_combat(g):
    return any(isinstance(m, CombatMode) for m in g.modes)


def fight_out(g, limit=3000):
    g.key('enter')
    n = 0
    while in_combat(g) and n < limit:
        m = g.mode
        g.key('1' if type(m).__name__ == 'Menu' and m.title.startswith('Fight') else 'enter')
        n += 1
    for _ in range(5):
        g.key('enter')
    g.modes = g.modes[:1]


def who(c):
    return '%s %s %s L%d xp%d hp%d/%d sp%d/%d %s %s %s' % (
        c.name, c.race, c.cls, c.level, c.xp, c.hp, c.maxhp, c.sp, c.maxsp, c.status, ' '.join(c.pack),
        ' '.join(['%s=%s' % (k, c.equip[k]) for k in sorted(c.equip)]))


def state(g, digest):
    st = g.st
    if st is None:
        return 'no game, %s' % type(g.mode).__name__
    return '%s | %s %d,%d %d gold %d steps %d | %s | %s | %s' % (
        ' '.join([type(m).__name__ for m in g.modes]), st.level, st.x, st.y, st.facing, st.gold, st.steps,
        digest(' / '.join([who(c) for c in g.party])), ' '.join(sorted([k for k in st.flags if st.flags[k]])[-6:]),
        ' / '.join([line for line, _ in g.log[-3:]]))


def look(g, digest):
    g.dirty = True
    s = g.frame()
    return '%dx%d %d' % (s.w, s.h, digest(s.buf))


def play(gd, seed, steps, tell, digest, stop):
    """Random keys and taps, as a careless player."""
    rng = random.Random(seed)
    g = new_game(gd, seed, strong=seed % 2 == 0)
    if seed > 1:
        lid = rng.choice(list(g.levels))
        L = g.levels[lid]
        g.st.level = lid
        g.st.x, g.st.y = rng.choice([(x, y) for y in range(L.h) for x in range(L.w)
                                     if not L.sq(x, y).get('solid') and not L.sq(x, y).get('block')])
    keys = (['up'] * 12 + ['left', 'right', 'down', 'q', 'e'] * 2 +
            ['enter', 'space', 'esc', '1', '2', '3', '4', '5', '6', 'c', 'm', 'f', 'y', 'n', 'a', 'b', 't', 'd', 'backspace', '?', 'w', 's',
             'x', 'z', '0', '9', '8', '7'])
    for i in range(steps):
        try:
            if rng.random() < 0.35:
                fw, fh = (360, 676) if g.portrait else (640, 400)
                if rng.random() < 0.2:
                    g.frame()
                x, y = rng.randrange(fw), rng.randrange(fh)
                did = 'tap %d %d' % (x, y)
                g.tap(x, y)
            else:
                did = rng.choice(keys)
                if did == 'esc' and rng.random() < 0.7:
                    did = 'enter'
                g.key(did)
            if rng.random() < 0.3:
                g.update(0.8)
        except Exception as e:
            stop(did, e)
            tell('OOPS')
        if rng.random() < 0.02:
            g.portrait = not g.portrait
        g.quit = False
        tell('%d %s: %s' % (i, did, state(g, digest)))
        if i % 10 == 0:
            tell('  ' + look(g, digest))
    tell('next %.9f' % g.rng.random())


def places(gd, tell, digest, stop):
    """Every level, person, shop and guardian there is, seen both ways up."""
    g = new_game(gd)
    for lid, L in g.levels.items():
        g.st.level = lid
        g.st.x, g.st.y = next((x, y) for y in range(L.h) for x in range(L.w) if not L.sq(x, y).get('solid'))
        for facing in range(4):
            g.st.facing = facing
            tell('%s %d %s' % (lid, facing, look(g, digest)))
        g.portrait = True
        tell('%s upright %s' % (lid, look(g, digest)))
        g.portrait = False
    for i in range(len(g.party)):
        g.push(SheetMode(i))
        tell('sheet %d %s' % (i, look(g, digest)))
        for k in ['down', 'c', 'down', 'right', 'c', 'v', 'o', 'esc']:
            g.key(k)
            tell('  %s %s' % (k, look(g, digest)))
        g.modes = g.modes[:1]
    for k in ['m', 'esc', '?', 'c']:
        g.key(k)
        tell('%s %s' % (k, look(g, digest)))
        g.modes = g.modes[:1]
    for lid, L in g.levels.items():
        for ch, sq in L.legend.items():
            if not (sq.get('shop') or sq.get('talk') or sq.get('fight')):
                continue
            g = new_game(gd, strong=True)
            g.st.gold += 1000
            g.st.level = lid
            g.st.x, g.st.y = L.find(ch)
            if sq.get('shop'):
                enter_shop(g, sq)
                for k in ['1', '1', 'esc', '2', '1', 'esc', '3', '1', '1', 'esc', '4', 'enter']:
                    g.key(k)
                    tell('%s %s %s: %s %s' % (lid, ch, k, look(g, digest), state(g, digest)))
            elif sq.get('talk'):
                npc = sq['talk']
                talk(g, sq)
                tell('%s %s %s' % (lid, ch, look(g, digest)))
                for again in (0, 1):
                    for k in list(npc.get('topics', {})) + ['xyzzy']:
                        tell('%s: %s' % (k, answer(g, npc, k.lower())))
                    for t in npc.get('topics', {}).values():
                        if isinstance(t, dict):
                            need = t.get('needs') or t.get('takes')
                            if need and not again and need in ITEMS:
                                g.give_party(need)
                            elif need and not again:
                                g.set_flag(need)
                tell(state(g, digest))
            else:
                g.start_combat(list(sq['fight']))
                tell('%s %s %s' % (lid, ch, look(g, digest)))
                fight_out(g)
                tell('fought %s %s' % (state(g, digest), look(g, digest)))


def things(gd, tell, digest):
    """Every picture and pattern, the words, the sounds and the tunes."""
    for n in art.names():
        img = art.get(n)
        tell('%s %dx%d %d' % (n, img.w, img.h, digest(' '.join(['%d:%d' % (x, digest(b)) for r in img.rows for x, b in r]))))
    for n in textures.names():
        tell('%s %d' % (n, digest(b''.join([bytes(c) for c in textures.get(n)]))))
    tell('letters %d' % digest(' '.join([str(font.width(chr(i))) for i in range(32, 383)])))
    g = Game(gd, Silent())
    tell('saved as %s, %s' % (g.save_path.split('/')[-1], g.slot_path(3).split('/')[-1]))
    for k in sorted(WORDS):
        tell('%s: %s, %s, %s' % (k, w(k), w(k, 3), w(k, 'Pip', 4)))
    for name in sound.EFFECTS:
        heard(name, sound.EFFECTS[name](), tell)
    for name in g.tunes:
        heard(name, music.render(g.tunes[name]), tell)


def heard(name, samples, tell):
    tell('%s %d %s' % (name, len(samples), ' '.join(['%.4f' % (abs(v) + 1e-7) for v in samples[::499]])))


class Test:
    """What unittest.TestCase is to the story checks."""

    def __init__(self, tell):
        self.tell = tell
        self.n = 0

    def that(self, ok, what):
        self.n += 1
        self.tell('%d %s %s' % (self.n, what, 'yes' if ok else 'NO'))

    def assertTrue(self, a, why=None):
        self.that(bool(a), 'true')

    def assertFalse(self, a, why=None):
        self.that(not a, 'false')

    def assertEqual(self, a, b, why=None):
        self.that(a == b, 'equal')

    def assertNotEqual(self, a, b, why=None):
        self.that(a != b, 'not equal')

    def assertIn(self, a, b, why=None):
        self.that(a in b, 'in')

    def assertNotIn(self, a, b, why=None):
        self.that(a not in b, 'not in')

    def assertIs(self, a, b, why=None):
        self.that(a is b, 'is')

    def assertIsNot(self, a, b, why=None):
        self.that(a is not b, 'is not')

    def assertIsNone(self, a, why=None):
        self.that(a is None, 'none')

    def assertIsInstance(self, a, b, why=None):
        self.that(isinstance(a, b), 'a')

    def assertGreater(self, a, b, why=None):
        self.that(a > b, 'greater')

    def assertGreaterEqual(self, a, b, why=None):
        self.that(a >= b, 'greater or equal')

    def assertLess(self, a, b, why=None):
        self.that(a < b, 'less')

    def assertLessEqual(self, a, b, why=None):
        self.that(a <= b, 'less or equal')


def stories(gd, checks, tell, digest, stop):
    for name, fn in checks:
        tell('-- ' + name)
        random.seed(1)
        NOTE['clear']()
        try:
            fn(Test(tell), gd)
        except Exception as e:
            stop(name, e)
            tell('OOPS')
        g = NOTE['game']
        tell('%s %s next %.9f' % (state(g, digest), look(g, digest), g.rng.random()))
