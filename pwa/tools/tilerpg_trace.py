"""What check_tilerpg.py plays, in Python and (ported) in JavaScript: the same
games from the same numbers, telling everything that happens.  mod is the game,
as a module; digest makes a short number of a long text; stop is told of what
went wrong, and carries on."""
import random


class FakeScreen:
    """Remembers what is drawn, instead of drawing it."""

    def __init__(self, w, h, digest):
        self.w, self.h, self.digest = w, h, digest
        self.cells, self.over, self.sprites, self.tiles = {}, [], [], {}

    def size(self):
        return self.w, self.h

    def load_tiles(self, tiles):
        self.tiles = {}
        self.add_tiles(tiles)

    def add_tiles(self, tiles):
        for n in tiles:
            self.tiles[n] = tiles[n]
            self.over.append('tile %s %d' % (n, picture(tiles[n], self.digest)))

    def set_scale(self, s):
        self.over.append('scale %d' % s)

    def grid(self, cols, rows, ox, oy, ts):
        self.cells = {}
        self.over.append('grid %d %d %d %d %d' % (cols, rows, ox, oy, ts))

    def cell(self, idx, layer, name):
        if name is not None and (name[1:] if name[0] == '~' else name) not in self.tiles:
            self.over.append('NO TILE ' + name)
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
        return max([self.measure(font, s) for s in lines]), len(lines) * self.linespace(font)

    def map_image(self, rows, z, x, y):
        self.over.append('map %d %d %d %d' % (z, x, y, picture(rows, self.digest)))

    def look(self):
        cells = ' '.join(['%d.%d.%s' % (i, n, self.cells[(i, n)]) for i, n in sorted(self.cells)])
        over = ' / '.join(self.over)
        out = '%d | %d %s | %s' % (self.digest(cells), self.digest(over), ' '.join(over.split(' ')[:90]), ' / '.join(self.sprites))
        self.sprites = []
        return out


def picture(rows, digest):
    return digest('/'.join([' '.join([c or '-' for c in r]) for r in rows]))


class FakeShell:
    """A window that isn't there, with a clock that goes when it is told to."""

    def __init__(self, screen, tell, tall):
        self.screen, self.tell, self.tall = screen, tell, tall
        self.jobs, self.now, self.serial = [], 0, 0
        self.tap_guard = 0
        self.typed = ''
        self.gone = self.asking = self.saying = False
        self.game = None
        self.btn = {}
        self.status = self.clock_text = self.cond = self.panel = ''
        self.rr = random.Random(5)

    def screen_height(self):
        return 1000

    def window_size(self):
        return (500, 900) if self.tall else (1100, 800)

    def build(self, game, buttons, big):
        self.game = game
        self.tell('buttons %s' % ' '.join([b[1] for b in buttons]))
        for b in buttons:
            self.btn[b[0]] = Label()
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

    def after_idle(self, fn, *args):
        return self.after(0, fn, *args)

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
            self.now = max(self.now, job[0])
            fn = job[2]
            fn(*job[3])
        self.now = end

    def dialog_shrunk(self):
        return False

    def close(self):
        self.gone = True

    # The dialogs: somebody fiddles with them, and says who they'll be.

    def ask_form(self, title, form, done):
        rr = self.rr
        if self.asking:
            return
        self.asking = True
        self.tell('form %s: %s' % (title, form['heading'][0]))
        who = {}
        for f in form['fields']:
            if f['kind'] in ('choice', 'radios'):
                who[f['key']] = f['default']
        who['name'] = form.get('name') or ''
        who['sex'] = form.get('sex', '')
        for turn in range(6):
            self.settle_form(form, who)
            n = turn % 3
            if form.get('sexes') and rr.random() < 0.4:
                who['sex'] = rr.choice(form['sexes'])[0]
            for f in form['fields']:
                if f['kind'] == 'points':
                    for k in f['keys']:
                        f['bump'](k, rr.choice([-1, 1]))
                elif f['kind'] == 'checks' and f['items']:
                    item = rr.choice(f['items'])
                    if item[2]:
                        f['toggle'](item[0])
                elif f['kind'] == 'radios':
                    who[f['key']] = rr.choice(f['values'])[0]
                elif f['kind'] == 'choice' and rr.random() < 0.5:
                    who[f['key']] = rr.choice(self.values(f, who))
            for label, fn in form.get('actions', ()):
                if n:
                    new = fn(dict(who))
                    self.tell('%s: %s' % (label, flat(new)))
                    if isinstance(new, str):
                        who['name'] = new
                    elif new is not None:
                        who.update(new)
        self.settle_form(form, who)
        for tries in range(60):
            wrong = form['check'](who) if form.get('check') else None
            if not wrong:
                break
            self.tell('wrong: %s' % wrong)
            if not who['name']:
                who['name'] = 'Sam'
            for f in form['fields']:
                if f['kind'] == 'points':
                    f['bump'](rr.choice(f['keys']), rr.choice([-1, 1]))
                elif f['kind'] == 'checks' and f['items']:
                    item = rr.choice(f['items'])
                    if item[2]:
                        f['toggle'](item[0])
        self.asking = False
        self.tell('is %s' % flat(who))
        done(who)

    def values(self, f, who):
        v = f['values']
        return v(who) if callable(v) else v

    def settle_form(self, form, who):
        if form.get('renamed'):
            new = form['renamed'](who)
            if new is not None:
                who['name'] = new
        for f in form['fields']:
            kind = f['kind']
            if kind == 'choice':
                vs = self.values(f, who)
                if who[f['key']] not in vs:
                    who[f['key']] = vs[0]
                self.tell('  %s: %s' % (f['label'], ', '.join(vs)))
            elif kind == 'points':
                self.tell('  %s: %s' % (f['label'], ', '.join([f['line'](k) for k in f['keys']])))
            elif kind == 'checks':
                self.tell('  %s: %s' % (f['label'], ', '.join(['%s%s%s' % (i[1], '' if i[2] else ' (no)', '*' if f['on'](i[0]) else '') for i in f['items']])))
            elif kind == 'text':
                self.tell('  %s' % f['fn'](who))
        if form.get('preview'):
            self.tell('  picture %d' % picture(form['preview'](who), self.screen.digest))
        for part in form['sheet'](who):
            self.tell('  | %s %s' % (part[0], part[1]))

    def ask_hero(self, title, form, done):
        rr = self.rr
        self.tell('hero %s %s %s' % (title, form['sex'], form.get('heading')))
        sex, bg = form['sex'], form['background']
        att = form.get('attracted')
        for turn in range(5):
            name = form['suggest'](sex)
            chars = form['roll'](bg)
            got = form['sheet'](bg, sex, att, chars)
            self.tell('%s %s %s %s: %s' % (name, sex, bg, flat(chars), flat(got)))
            if turn < 4:
                sex = rr.choice(['M', 'F'])
                bg = rr.choice([b for b in form['backgrounds']])
                if att is not None:
                    att = rr.choice(['M', 'F'])
        done((name, sex, att, bg, chars))

    def ask_agent(self, title, form, done):
        self.ask_hero(title, form, done)

    def ask_pony(self, title, form, done):
        rr = self.rr
        self.tell('pony %s: %s' % (title, form['name']()))
        who = {'name': form['name'](), 'sex': form['sex'], 'look': 0, 'base': {e: form['start'] for e in form['essences']}}
        for key, label, values, first in form['groups']:
            who[key] = first
        for turn in range(5):
            for key, label, values, first in form['groups']:
                who[key] = rr.choice(values)
            who['look'] = rr.randrange(form['n_looks'])
            who['sex'] = rr.choice(form['sexes'])[0]
            self.tell(flat(form['looks'](who)))
            self.tell(flat(form['sheet'](who)))
        done(who)


class Label:
    def __init__(self):
        self.text = ''

    def configure(self, text):
        self.text = text


def callable(v):
    return not isinstance(v, (list, tuple, dict))


def flat(x):
    """Anything, spelled out."""
    if x is None:
        return '-'
    if x is True or x is False:
        return 'yes' if x else 'no'
    if isinstance(x, str):
        return x
    if isinstance(x, (int, float)):
        return '%.4g' % x if x != int(x) else '%d' % x
    if isinstance(x, dict):
        return '{%s}' % ', '.join(['%s: %s' % (flat(k), flat(x[k])) for k in x])
    if isinstance(x, (list, tuple)):
        return '[%s]' % ', '.join([flat(v) for v in x])
    return '{%s}' % ', '.join([flat(v) for v in x])


class Key:
    def __init__(self, keysym):
        self.keysym, self.state = keysym, 0


class Tap:
    def __init__(self, x, y):
        self.x, self.y = x, y


KEYS = ['Up', 'Down', 'Left', 'Right', 'Up', 'Down', 'Left', 'Right', 'w', 'a', 's', 'd', 'space', 'Return', 'Return', '1', '2', '3', '4', 'Escape', 'plus', 'minus',
        'KP_8', 'Tab', 'BackSpace']
WORDS = ['name', 'job', 'news', 'help', 'buy', 'sell', 'hello', 'bye', '1', '2', '', 'work', 'past', 'kiss', 'sorry', 'where', 'house', 'love', 'secret', 'how are you']
NEVER = ['New game', 'Quit', 'Other games', 'Start again', 'Zoom in', 'Zoom out', 'Bigger text', 'Smaller text']


class Player:
    """Somebody leaning on the keys, and tapping, and typing."""

    def __init__(self, mod, seed, tell, digest, stop, clock, size, tall):
        random.seed(seed)
        self.rr = random.Random(seed * 1000 + 7)
        self.mod, self.tell, self.digest, self.stop, self.clock = mod, tell, digest, stop, clock
        self.size, self.tall = size, tall
        self.oops = 0
        self.start()

    def start(self):
        screen = FakeScreen(self.size[0], self.size[1], self.digest)
        self.shell = FakeShell(screen, self.tell, self.tall)
        self.clock(self.shell)
        self.g = self.mod.Game(self.shell)
        self.shell.run(60)
        self.g.fit()
        self.shell.run(400)
        self.look()

    def look(self):
        g, s = self.g, self.shell
        self.tell('at random %d' % self.rr.randrange(10 ** 6))
        if not getattr(g, 'area', None):
            self.tell('nowhere yet')
            return
        self.tell('%s; %s; %s; %s' % (s.status, s.clock_text, s.cond, s.panel))
        self.tell('%s at %d,%d, turn %s, %s %s %s' % (flat(g.area.key), g.pos[0], g.pos[1], flat(g.turn), g.overlay, 'talk' if g.talk else '', s.screen.look()))
        self.tell(str(self.digest(' '.join(['%s %s %d,%d' % (m.name, g.mob_tile(m), m.x, m.y) for m in g.area.mobs]))))

    def saved(self):
        """All there is to know of the game."""
        g = self.g
        if not getattr(g, 'area', None) or not g.can_save():
            return None
        d = g.saved_game()
        for k in d:
            self.tell('  %s %s' % (k, ' '.join(flat(d[k]).split(' ')[:150])))
        return d

    def attempt(self, what, fn):
        """Do it; and if it can't be done, so be it, so long as both can't."""
        try:
            fn()
        except Exception as e:
            self.oops += 1
            self.stop(what, e)
            self.tell('OOPS ' + what)
            self.g.busy = False
            self.g.menu = self.g.overlay = self.g.talk = self.g.aim = None

    def key(self, k):
        self.tell('key ' + k)
        self.g.on_key(Key(k))

    def step(self):
        rr, g, s = self.rr, self.g, self.shell
        n = rr.random()
        if g.talk and n < 0.4:
            s.typed = rr.choice(WORDS)
            self.tell('typed ' + s.typed)
            g.on_entry()
        elif g.menu and n < 0.7:
            self.pick()
        elif n < 0.15:
            x, y = rr.randrange(self.size[0]), rr.randrange(self.size[1])
            self.tell('tap %d %d' % (x, y))
            g.tapped(Tap(x, y))
        elif n < 0.2:
            b = rr.choice(['a', 'b', 'x', 'y', 'lb', 'rb', 'view', 'start'])
            self.tell('pad ' + b)
            g.pad_button(b)
        elif n < 0.4 and getattr(g, 'area', None):
            self.key(rr.choice(sorted(g.key_actions())))
        else:
            self.key(rr.choice(KEYS))
        s.run(rr.choice([10, 200, 2000]))
        self.look()

    def pick(self, last=False):
        """One of what a menu offers."""
        g = self.g
        items = [i for i in range(len(g.menu['items'])) if g.menu['items'][i][0] not in NEVER]
        i = self.rr.choice(items) if items and not last else len(g.menu['items']) - 1
        self.tell('picks %s of %s' % (g.menu['items'][i][0], '; '.join([it[0] for it in g.menu['items']])))
        g.menu_pick(i)

    def settle(self, n):
        """See through whatever has come up."""
        g, rr = self.g, self.rr
        for i in range(n):
            if g.menu:
                self.pick(i > n - 3)
            elif g.talk:
                self.shell.typed = rr.choice(WORDS)
                g.on_entry()
            elif g.overlay:
                self.key(rr.choice(['space', 'Return', 'Return', 'Down', '1', '2', 'Escape', 'x']))
            elif g.aim:
                self.key(rr.choice(['Up', 'Down', 'Left', 'Right']))
            else:
                break
            self.shell.run(700)
            self.look()
        if g.talk:
            g.end_talk()
        g.menu = g.overlay = g.aim = None

    def reset(self, saved):
        g = self.g
        g.menu = g.overlay = g.talk = g.aim = g.walking = None
        g.busy = False
        g.restore(saved)
        g.menu = g.overlay = g.talk = g.aim = None
        g.layout()

    def beside(self, x, y):
        """A step that would take you to x, y: where from, and which way."""
        a, g = self.g.area, self.g
        for dx, dy in self.dirs:
            p = (x - dx, y - dy)
            if a.inside(p[0], p[1]) and not a.mob_at(p[0], p[1]) and p not in a.links and g.can_stand(p[0], p[1]):
                return p, (dx, dy)
        return None

    dirs = ((0, -1), (0, 1), (-1, 0), (1, 0))

    def poke(self, x, y, patience):
        g = self.g
        got = self.beside(x, y)
        if got is None:
            return
        at, d = got
        g.pos = [at[0], at[1]]
        self.tell('poke %d,%d %s' % (x, y, g.area.grid[y][x]))
        g.move(d[0], d[1])
        self.shell.run(700)
        self.look()
        self.settle(patience)

    def spots(self, area):
        """Some of everything a place has to walk into."""
        rr = self.rr
        out = []
        for name in ('items', 'hidden', 'loot', 'traps', 'signs', 'searchable', 'things'):
            v = getattr(area, name, None)
            if v:
                ks = sorted([k for k in v if isinstance(k, (list, tuple)) and len(k) == 2])
                rr.shuffle(ks)
                out += ks[:3]
        kinds = {}
        for y in range(area.h):
            for x in range(area.w):
                kinds.setdefault(area.grid[y][x], []).append((x, y))
        for k in sorted(kinds):
            out += rr.sample(kinds[k], min(2, len(kinds[k])))
        return out

    def visit(self, key, budget):
        """One place, and some of what can be done there; the ways on from it."""
        g, rr = self.g, self.rr
        area = g.get_area(key)
        found = []
        self.tell('visit %s' % flat(key))
        if g.area is not area:
            g.enter(area, area.start)
            self.shell.run(700)
        self.look()
        for m in list(area.mobs)[:budget]:
            self.back(area)
            if g.area is area and m in area.mobs:
                self.attempt('meets ' + m.name, lambda: self.poke(m.x, m.y, 9))
        spots = self.spots(area)
        self.tell(flat(spots))
        for x, y in spots[:budget * 2]:
            self.back(area)
            if g.area is area:
                self.attempt('tries', lambda: self.poke(x, y, 6))
        self.tell(' '.join(sorted(g.key_actions())))
        for k in sorted(g.key_actions()):
            if rr.random() < 0.35:
                self.back(area)
                self.attempt('key ' + k, lambda: self.press(k))
        links = sorted(area.links)
        self.tell(flat(links))
        rr.shuffle(links)
        for x, y in links:
            if rr.random() < 0.5:
                self.back(area)
                self.attempt('goes', lambda: self.poke(x, y, 5))
                found.append(g.area.key)
        for k in sorted(g.cache):
            found.append(k)
        return found

    def press(self, k):
        self.key(k)
        self.shell.run(700)
        self.look()
        self.settle(8)

    def back(self, area):
        g = self.g
        if g.talk:
            g.end_talk()
        g.menu = g.overlay = g.talk = g.aim = g.walking = None
        g.busy = False
        g.flights = []
        if g.area is not area:
            self.attempt('back', lambda: g.enter(area, area.start))
            self.shell.run(700)


def play(mod, seed, steps, visits, tell, digest, stop, clock):
    """At random for a while; then round every place there is, each time from
    a game saved earlier, with some hours gone by."""
    size = (700, 520) if seed % 2 else (480, 610)
    p = Player(mod, seed, tell, digest, stop, clock, size, seed % 2 == 0)
    for i in range(steps):
        p.attempt('step', p.step)
    p.shell.run(3000)
    if not getattr(p.g, 'area', None):
        p.g.new_game()
        p.shell.run(100)
    p.settle(10)
    p.g.new_game()
    p.shell.run(100)
    p.settle(10)
    first = p.saved()
    p.reset(first)
    seen, todo = [], [p.g.area.key]
    places = 0
    while places < visits:
        if not todo:        # round again, later in the week
            todo = list(seen)
            seen = []
            for i in range(3):
                minutes = p.rr.randrange(60, 900)
                p.attempt('time', lambda: p.g.pass_time(minutes))
                p.shell.run(100)
                p.attempt('settle', lambda: p.settle(6))
            again = p.saved()
            if again is not None:
                first = again
        key = todo.pop(0)
        if key in seen:
            continue
        seen.append(key)
        places += 1
        more = []
        try:
            p.reset(first)
            more = p.visit(key, 7)
        except Exception as e:
            stop('visit', e)
            tell('OOPS visit')
        for k in more:
            if k not in seen and k not in todo:
                todo.append(k)
        p.saved()
    # what was saved comes back the same
    p.attempt('quit', p.g.quit)
    tell('closed %s' % p.shell.gone)
    p.start()
    p.saved()
    for i in range(steps // 4):
        p.attempt('step', p.step)
    tell('%d could not be done' % p.oops)


def tiles(mod, tell, digest):
    """Every tile, and some of every tune."""
    random.seed(1)
    ts = mod.all_tiles()
    for n in ts:
        tell('%s %d' % (n, picture(ts[n], digest)))
    tell(flat(sorted(mod.SPRITES)))
