"""What check_penultimate.py plays, in Python and (ported) in JavaScript: the
same worlds and games from the same numbers, telling everything that happens.
mod is the game, as a module; digest makes a short number of a long text."""
import random


class FakeScreen:
    """Remembers what is drawn, instead of drawing it."""

    def __init__(self, w, h, digest):
        self.w, self.h, self.digest = w, h, digest
        self.cells, self.over, self.sprites = {}, [], []

    def size(self):
        return self.w, self.h

    def load_tiles(self):
        return self.avg

    def set_scale(self, s):
        self.over.append('scale %d' % s)

    def grid(self, cols, rows, ox, oy, ts):
        self.cells = {}
        self.over.append('grid %d %d %d %d %d' % (cols, rows, ox, oy, ts))

    def cell(self, idx, layer, name):
        self.cells[(idx, layer)] = name

    def sprite(self, which, x, y, name):
        self.sprites.append('%s %d %d %s' % (which, x, y, name))

    def clear_overlay(self):
        self.over = []

    def rect(self, x0, y0, x1, y1, fill='', outline='', width=1):
        self.over.append('rect %.1f %.1f %.1f %.1f %s %s %d' % (x0, y0, x1, y1, fill, outline, width))

    def text(self, x, y, text, font, fill, anchor='center', justify='left'):
        self.over.append('text %.1f %.1f %s %s %d %s %s %s %s' % (x, y, text, font[0], font[1], font[2], fill, anchor, justify))

    def measure(self, font, s):
        return len(s) * font[1] * 6 // 10

    def linespace(self, font):
        return font[1] + 3

    def text_size(self, text, font):
        lines = text.split('\n')
        return max(self.measure(font, s) for s in lines), len(lines) * self.linespace(font)

    def map_image(self, rows, z, x, y):
        self.over.append('map %d %d %d %d' % (z, x, y, self.digest(' '.join([' '.join(r) for r in rows]))))

    def look(self):
        cells = ' '.join(['%d.%d.%s' % (i, n, self.cells[(i, n)]) for i, n in sorted(self.cells)])
        out = '%d | %s | %s' % (self.digest(cells), ' / '.join(self.over), ' / '.join(self.sprites))
        self.sprites = []
        return out


class FakeShell:
    """A window that isn't there, with a clock that goes when it is told to."""

    def __init__(self, screen, tell, hero, tall):
        self.screen, self.tell, self.hero, self.tall = screen, tell, hero, tall
        self.jobs, self.now, self.serial = [], 0, 0
        self.tap_guard = 0
        self.typed = ''
        self.gone = False

    def screen_height(self):
        return 1000

    def window_size(self):
        return (500, 900) if self.tall else (1100, 800)

    def build(self, game, buttons, big):
        self.tell('buttons %s' % ' '.join([b[1] for b in buttons]))
        return self.screen

    def set_ui_scale(self, u):
        self.tell('ui %.4f' % u)

    def arrange(self, tall, w):
        self.tell('arrange %d %d' % (tall, w))

    def set_status(self, text):
        self.status = text

    def set_clock(self, text):
        self.clock_text = text

    def set_condition(self, text):
        self.cond = text

    def set_panel(self, first, second=None):
        self.panel = ';'.join(first) + ('' if second is None else ' || ' + ';'.join(second))

    def log_add(self, text, tag=None):
        self.tell('log %s: %s' % (tag, text))

    def log_clear(self):
        self.tell('log cleared')

    def show_entry(self, focus):
        self.tell('entry')

    def set_prompt(self, text):
        self.tell('prompt %s' % text)

    def hide_entry(self):
        self.typed = ''

    def take_entry(self):
        t, self.typed = self.typed, ''
        return t

    def after(self, ms, fn, *args):
        self.serial += 1
        self.jobs.append((self.now + ms, self.serial, fn, args))
        return self.serial

    def cancel(self, job):
        self.jobs = [j for j in self.jobs if j[1] != job]

    def run(self, ms):
        end = self.now + ms
        while True:
            due = [(j[0], j[1]) for j in self.jobs if j[0] <= end]
            if not due:
                break
            first = min(due)
            job = [j for j in self.jobs if j[1] == first[1]][0]
            self.jobs = [j for j in self.jobs if j[1] != first[1]]
            self.now = job[0]
            fn = job[2]
            fn(*job[3])
        self.now = end

    def ask_hero(self, default, done):
        self.tell('hero? %s' % default)
        done(self.hero)

    def dialog_shrunk(self):
        return False

    def close(self):
        self.gone = True


class Key:
    def __init__(self, keysym):
        self.keysym, self.state = keysym, 0


class Tap:
    def __init__(self, x, y):
        self.x, self.y = x, y


def spot(p):
    return '%d,%d' % (p[0], p[1])


def of_area(a, tell, digest):
    tell('%s: %d by %d, start %s, map %d' % (a.name, a.w, a.h, spot(a.start), digest('/'.join([' '.join(r) for r in a.grid]))))
    tell('items %s traps %s errands %s' % (' '.join([spot(k) + a.items[k] for k in sorted(a.items)]), ' '.join([spot(t) for t in sorted(a.traps)]),
                                           ' '.join([spot(k) + a.errand_chests[k] for k in sorted(a.errand_chests)])))
    for m in a.mobs:
        shop = '' if m.shop is None else '%s %s %s' % (m.shop['kind'], m.shop['title'], ' '.join(m.shop.get('stock', [])))
        tell('  %s %s %s %d,%d hp %d %d-%d def %d lvl %d xp %d %s | %s | %s | %s | %s' % (
            m.tile, m.name, m.title, m.x, m.y, m.hp, m.dmg[0], m.dmg[1], m.defense, m.level, m.xp, m.traits, m.greet,
            ' '.join(['%s=%s' % (k, m.talk[k]) for k in m.talk]), shop, m.quest))


def worlds(mod, seed, tell, digest):
    """A whole world: the land, every town, the castle, every dungeon."""
    random.seed(seed)
    w = mod.build_world(seed)
    tell('%s, castle %s, map %d' % (w['realm'], spot(w['castle']), digest('/'.join([' '.join(r) for r in w['grid']]))))
    tell('inukshuks %s' % ' '.join([spot(p) for p in w['inukshuks']]))
    for t in w['towns']:
        tell('town %s %d,%d' % (t['name'], t['x'], t['y']))
    for d in w['dungeons']:
        tell('dungeon %s %d,%d %s %s %s %s' % (d['name'], d['x'], d['y'], d['theme'], d['boss'], d['boss_type'], d['artifact']))
    for q in w['side']:
        tell('errand %s: %s (%d xp) %s' % (q['id'], mod.errand_text(w, q), q['xp'], ' '.join(sorted(q))))
    for i in range(len(w['towns'])):
        of_area(mod.make_town(w, i), tell, digest)
        here = (w['towns'][i]['x'], w['towns'][i]['y'])
        for r in mod.town_rumours(w, here):
            tell('  ' + r)
    of_area(mod.make_castle(w), tell, digest)
    for i, d in enumerate(w['dungeons']):
        for level in range(1, d['levels'] + 1):
            of_area(mod.make_dungeon_level(w, i, level, set()), tell, digest)


KEYS = ['Up', 'Down', 'Left', 'Right', 'Up', 'Down', 'Left', 'Right', 'w', 'a', 's', 'd', 'space', 'f', 'c', 'p', 'm', 'j', 'l', 'question', 'Return',
        'Return', 'Return', '1', '2', '3', 'Escape', 'Escape', 'plus', 'minus', 'v', 'b', 'KP_8', 'Tab', 'BackSpace', 'n']
WORDS = ['name', 'job', 'news', 'help', 'buy', '1', '2', '3', '4', 'quest', 'moose', 'sorry', 'level', 'hockey', '', 'bye', 'mapl', 'joke', 'heal', 'brit']


class Player:
    """Somebody leaning on the keys, and tapping, and typing."""

    def __init__(self, mod, seed, tell, digest, avg, size, tall):
        random.seed(seed)
        self.rr = random.Random(seed * 1000 + 7)
        self.mod, self.tell, self.digest = mod, tell, digest
        cls = ['Fighter', 'Mage', 'Ranger'][seed % 3]
        self.avg, self.size, self.tall, self.cls = avg, size, tall, cls
        self.start()

    def start(self):
        screen = FakeScreen(self.size[0], self.size[1], self.digest)
        screen.avg = self.avg
        self.shell = FakeShell(screen, self.tell, ('Gord  the Great', self.cls), self.tall)
        self.g = self.mod.Game(self.shell)
        self.shell.run(60)
        self.g.fit()
        self.look()

    def look(self):
        g, s = self.g, self.shell
        self.tell('%s; %s; %s; %s' % (s.status, s.clock_text, s.cond, s.panel))
        self.tell('%d at %s, %s, turn %d, %s' % (len(g.area.mobs), spot(g.pos), g.area.kind, g.turn, s.screen.look()))
        self.tell(' '.join(['%s %d,%d %d' % (m.tile, m.x, m.y, m.hp) for m in g.area.mobs]))

    def step(self):
        rr, g, s = self.rr, self.g, self.shell
        n = rr.random()
        if g.talk and n < 0.6:
            s.typed = rr.choice(WORDS)
            self.tell('typed ' + s.typed)
            g.on_entry()
        elif n < 0.15:
            x, y = rr.randrange(self.size[0]), rr.randrange(self.size[1])
            self.tell('tap %d %d' % (x, y))
            g.tapped(Tap(x, y))
        elif n < 0.2:
            b = rr.choice(['a', 'b', 'x', 'y', 'lb', 'rb', 'view', 'start'])
            self.tell('pad ' + b)
            g.pad_button(b)
        else:
            k = rr.choice(KEYS)
            self.tell('key ' + k)
            g.on_key(Key(k))
        s.run(rr.choice([10, 200, 2000]))
        self.look()

    def rich(self):
        p = self.g.p
        p['gold'] += 3000
        p['xp'] += 400
        p['maxhp'] = p['hp'] = 400
        p['pucks'] += 50
        p['mp'] = 40

    def tour(self, steps):
        """To every place there is, with means enough to live."""
        g, mod = self.g, self.mod
        for i in range(5):
            self.go('town', i, steps)
            for m in list(g.area.mobs)[:12]:
                self.rich()
                g.overlay = g.menu = g.aim = None
                if g.talk or g.busy or not g.area.inside(m.x, m.y) or m not in g.area.mobs:
                    continue
                g.start_talk(m)
                self.look()
                for w in ['name', 'help', 'help', 'buy', '3', 'buy', '1', 'buy', '2', 'buy', '4']:
                    if g.talk:
                        self.shell.typed = w
                        g.on_entry()
                if g.talk:
                    g.end_talk()
                self.shell.run(500)
        g.p['spells'] = list(mod.SPELLS)
        for i in range(6):
            if i == 5:
                g.flags.add('final_quest')
                g.p['weapon'] = 'Maple Blade'
            for level in range(1, g.world['dungeons'][i]['levels'] + 1):
                self.go('dungeon', i, 0)
                area = g.get_area(('dungeon', i, level))
                g.enter(area, area.start, 'stairs')
                self.look()
                self.poke(area)
                for _ in range(steps):
                    self.rich()
                    self.step()
                if g.area is area and level == g.world['dungeons'][i]['levels']:
                    for m in [m for m in area.mobs if m.boss]:
                        g.overlay = g.menu = g.talk = g.aim = None
                        g.p['str'] = 60
                        for _ in range(60):
                            self.rich()
                            if m in area.mobs and not g.busy:
                                g.attack(m)
                                self.shell.run(500)
                        g.p['str'] = 12
                self.look()
            self.lord(['quest', 'level', 'moos', 'name', 'bye'])
        for page in g.feast_pages():
            self.tell(page)

    def poke(self, area):
        """Steps on (or into) some of everything a dungeon has."""
        g = self.g
        spots = sorted(area.traps)[:2] + sorted(area.items)[:2]
        for want in ['slick', 'pool', 'lava', 'chest', 'gate']:
            spots += [(x, y) for y in range(area.h) for x in range(area.w) if area.grid[y][x] == want][:2]
        for x, y in spots:
            beside = [d for d in self.mod.DIRS if area.grid[y - d[1]][x - d[0]] == 'dfloor' and not area.mob_at(x - d[0], y - d[1])]
            if g.area is not area or not beside:
                continue
            self.rich()
            g.overlay = g.menu = g.talk = g.aim = None
            g.busy = False
            dx, dy = beside[0]
            g.pos = [x - dx, y - dy]
            self.tell('poke %d,%d %s' % (x, y, area.grid[y][x]))
            g.move(dx, dy)
            self.shell.run(500)
            self.look()

    def lord(self, words):
        g = self.g
        g.overlay = g.menu = g.talk = g.aim = None
        g.busy = False
        g.enter(g.get_area(('castle',)), (16, 6))
        g.start_talk([m for m in g.area.mobs if m.lord][0])
        for w in words:
            if g.talk:
                self.shell.typed = w
                g.on_entry()
                self.look()
        g.overlay = None
        g.journal()
        g.blueberry()
        self.look()
        g.on_key(Key('space'))
        self.look()
        g.overlay = None

    def go(self, kind, i, steps):
        g = self.g
        g.overlay = g.menu = g.talk = g.aim = None
        g.busy = False
        if g.area.kind != 'world':
            g.leave_to_world()
        sites = g.world['sites']
        x, y = [k for k in sites if tuple(sites[k]) == (kind, i)][0]
        g.pos = [x, y]
        self.tell('to %s %d' % (kind, i))
        g.enter_site(kind, i)
        self.look()
        for _ in range(steps):
            self.rich()
            self.step()


def play(mod, seed, steps, tell, digest, avg):
    """Out in the world with nothing, till dead and beyond; then everywhere."""
    size = (700, 520) if seed % 2 else (480, 610)
    p = Player(mod, seed, tell, digest, avg, size, seed % 2 == 0)
    for _ in range(steps):
        p.step()
    p.tour(steps // 12)
    # what was saved comes back the same
    p.g.p['hp'] = max(1, p.g.p['hp'])
    p.g.quit()
    tell('closed %s' % p.shell.gone)
    p.start()
    for _ in range(steps // 4):
        p.step()
