"""What check_appleblossom.py plays, in Python and (ported) in JavaScript: the
same villages and days from the same numbers, telling everything that happens.
mod is the game, as a module; digest makes a short number of a long text."""
import random


def spelled(x):
    """Everything in what is saved, as text both languages write alike."""
    if x is None:
        return '-'
    if isinstance(x, str):
        return x
    if isinstance(x, (list, tuple)):
        return '[%s]' % ' '.join([spelled(v) for v in x])
    if isinstance(x, dict):
        return '{%s}' % ' '.join(['%s=%s' % (k, spelled(x[k])) for k in x])
    return '%.3f' % x


class FakeScreen:
    """Remembers what is drawn, instead of drawing it."""

    def __init__(self, w, h, digest):
        self.w, self.h, self.digest = w, h, digest
        self.cells, self.over, self.layers, self.mark = {}, [], {}, ''

    def picture(self, rows):
        return self.digest('/'.join([' '.join([c or '.' for c in r]) for r in rows]))

    def size(self):
        return self.w, self.h

    def make_image(self, rows, z=1):
        # (thousands are made as the game starts, and only some looked at)
        return {'rows': rows, 'z': z}

    def paint_image(self, img, rows):
        img['rows'] = rows

    def zoom_image(self, img, z):
        return {'rows': img['rows'], 'z': z}

    def zoom_into(self, big, img, z):
        big['rows'] = img['rows']
        big['z'] = z

    def seen(self, img):
        return '%d*%d' % (self.picture(img['rows']), img['z'])

    def measure(self, font, s):
        return len(s) * font.size * 6 // 10

    def metrics(self, font):
        return font.size, font.size + 3

    def text_box(self, s, font, x=0, y=0, width=None):
        if not s:
            return None
        most, n = 0, 0
        for line in s.split('\n'):
            w = self.measure(font, line)
            n += 1
            if width and w > width:
                n += w // int(width)
                w = int(width)
            most = max(most, w)
        return int(x), int(y), int(x) + most, int(y) + n * (font.size + 3)

    def text_size(self, s, font, width=None):
        bb = self.text_box(s, font, width=width)
        if not bb:
            return 0, self.metrics(font)[1]
        return bb[2] - bb[0], bb[3] - bb[1]

    def grid_build(self, cols, rows, ox, oy, ts, layers=3):
        self.cells, self.layers = {}, {}
        self.mark = ''
        self.note('grid', 'grid %d %d %d %d %d' % (cols, rows, ox, oy, ts))

    def grid_set(self, index, layer, img):
        self.cells[(index, layer)] = img

    def cursor(self, rect):
        self.mark = '' if rect is None else spelled(rect)

    def effect(self, x, y, img):
        self.note('fx', 'fx %d %d %s' % (x, y, 'gone' if img is None else self.seen(img)))

    def note(self, layer, text):
        self.layers.setdefault(layer, []).append(text)

    def clear(self, layer='overlay'):
        self.layers.pop(layer, None)

    def has(self, layer):
        return bool(self.layers.get(layer))

    def lift(self, layer):
        self.note('lifts', layer)

    def text(self, x, y, text='', font=None, fill=None, anchor='center', width=0, justify='left', layer='overlay'):
        self.note(layer, 'text %.1f %.1f %s %s %s %s %.1f %s' % (x, y, text, font and spelled(font), fill, anchor, width or 0, justify))

    def rect(self, x0, y0, x1, y1, fill='', outline=None, width=1, layer='overlay'):
        self.note(layer, 'rect %.1f %.1f %.1f %.1f %s %s %d' % (x0, y0, x1, y1, fill, outline, width))

    def oval(self, x0, y0, x1, y1, fill='', outline=None, width=1, layer='overlay'):
        self.note(layer, 'oval %.1f %.1f %.1f %.1f %s %s %d' % (x0, y0, x1, y1, fill, outline, width))

    def line(self, x0, y0, x1, y1, fill=None, width=1, layer='overlay'):
        self.note(layer, 'line %.1f %.1f %.1f %.1f %s %d' % (x0, y0, x1, y1, fill, width))

    def polygon(self, points, fill=None, outline='', width=1, smooth=False, layer='overlay'):
        self.note(layer, 'polygon %s %s %s %d' % (spelled(points), fill, outline, width))

    def image(self, x, y, image=None, anchor='center', layer='overlay'):
        self.note(layer, 'image %.1f %.1f %s %s' % (x, y, self.seen(image), anchor))

    def listen(self, game):
        pass

    def look(self):
        """What is on show, in a few numbers and words."""
        cells = []
        for i, n in sorted(self.cells):
            img = self.cells[(i, n)]
            if img is not None:
                if 'told' not in img or img['told'] is not img['rows']:
                    img['told'] = img['rows']
                    img['sum'] = self.seen(img)
                cells.append('%d.%d.%s' % (i, n, img['sum']))
        out = 'map %d %s | %s' % (self.digest(' '.join(cells)), self.mark, ' / '.join(self.layers.get('overlay', [])))
        for k in ('weather', 'fx', 'lifts', 'grid'):
            out += ' | %d' % self.digest(' '.join(self.layers.get(k, [])))
        self.layers.pop('fx', None)
        self.layers.pop('lifts', None)
        return out


class FakeShell:
    """A window that isn't there, with a clock that goes when it is told to."""

    def __init__(self, screen, tell, tall):
        self.screen, self.tell, self.tall = screen, tell, tall
        self.jobs, self.now, self.serial = [], 0, 0
        self.typed, self.gone = '', False
        self.status = self.clock_text = self.cond = self.panel = ''

    def screen_height(self):
        return 1000

    def window_size(self):
        return (500, 900) if self.tall else (1100, 800)

    def build(self, game, buttons, big):
        self.tell('buttons %s %d' % (' '.join([b[1] for b in buttons]), big))
        return self.screen

    def listen(self, game):
        pass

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

    def show_entry(self, prompt=None, text=None, select=False, focus=False, box=None, font=None):
        self.typed = text or ''
        self.tell('entry %s %s %d %d %s %s' % (prompt, text, select, focus, spelled(box), spelled(font)))

    def move_entry(self, box):
        self.tell('entry to %s' % spelled(box))

    def hide_entry(self, prompt=None):
        self.typed = ''

    def take_entry(self):
        t, self.typed = self.typed, ''
        return t

    def type_into_entry(self, char):
        self.typed = char

    def focus_play(self):
        pass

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

    def close(self):
        self.gone = True


KEYS = ['Up', 'Down', 'Left', 'Right', 'Up', 'Down', 'Left', 'Right', 'w', 'a', 's', 'd', 'space', 'space', 'e', 'q', 'Q', '1', '2', '3', '4', '5', '6', '7',
        '8', 'i', 'z', 'f', 'j', 'm', 'question', 'v', 'b', 'plus', 'minus', 'Escape', 'Escape', 'Return', 'Return', 'Tab', 'KP_8', 'x']
WORDS = ['name', 'job', 'news', 'help', 'gift', 'buy', 'chat', '1', '2', '3', 'favourite', 'fishing', 'sorry', 'grandmother', 'lily', '', 'bye', 'squeeze', 'pip', 'share',
         'dance', 'change', 'kiss', 'chore', 'wear', 'wing', 'about', 'recipe', 'mine', 'love', 'rowan', 'farm']


class Player:
    """Somebody leaning on the keys, and tapping, and typing."""

    def __init__(self, mod, seed, tell, digest, size, tall):
        random.seed(seed)
        self.rr = random.Random(seed * 1000 + 7)
        self.mod, self.tell, self.digest, self.size, self.tall = mod, tell, digest, size, tall
        self.wary = False       # of parting with anybody
        self.start()

    def start(self):
        screen = FakeScreen(self.size[0], self.size[1], self.digest)
        self.shell = FakeShell(screen, self.tell, self.tall)
        self.g = self.mod.Game(self.shell)
        self.shell.run(60)
        self.g.fit()
        self.look()

    def look(self):
        g, s = self.g, self.shell
        self.tell('%s; %s; %s; %s' % (s.status, s.clock_text, s.cond, s.panel))
        self.tell(s.screen.look())
        if g.p:
            self.tell('p %s' % spelled(g.p))
            self.tell('st %s' % ' '.join(['%s:%s' % (k, spelled(g.st[k]) if k in ('pos', 'day', 'minute', 'area', 'facing', 'weather') else
                                                     self.digest(spelled(g.st[k]))) for k in g.st]))
            self.tell('folk %s' % ' '.join(['%s,%s,%d,%d,%d' % (n.vid, n.where, n.x, n.y, n.hidden) for n in g.npcs.values()]))

    def key(self, k):
        self.tell('key ' + k)
        self.g.on_key(self.mod.Key(k, k if len(k) == 1 else '', False, False))

    def hero(self):
        """Whoever turns up."""
        rr, g = self.rr, self.g
        for _ in range(30):
            if not g.creating:
                return
            n = rr.random()
            if g.creating['typing']:
                self.shell.typed = rr.choice(['Ann  Smith', '', 'A very long name indeed, too long'])
                if n < 0.2:
                    g.on_entry_escape()
                else:
                    g.on_entry()
            elif n < 0.3:
                g.tapped(rr.randrange(self.size[0]), rr.randrange(self.size[1]))
            elif n < 0.4:
                g.pad_direction(rr.choice([(0, 1), (0, -1), (1, 0), (-1, 0)]))
            else:
                self.key(rr.choice(['Up', 'Down', 'Down', 'Left', 'Right', 'Return']))
            self.look()
        if g.creating:
            g.creator_commit()
            g.creating['sel'] = len(g.creator_rows()) - 2
            g.creator_activate()

    def step(self):
        rr, g, s = self.rr, self.g, self.shell
        n = rr.random()
        if g.creating:
            self.hero()
        elif g.naming is not None:
            s.typed = rr.choice(['Daisy  May', '', 'Rover'])
            if n < 0.3:
                g.on_entry_escape()
            else:
                g.on_entry()
        elif g.talk and not g.scene and n < 0.3:
            s.typed = rr.choice(WORDS)
            self.tell('typed ' + s.typed)
            g.on_entry()
        elif g.menu and n < 0.8:
            i = rr.randrange(len(g.menu['items']))
            if self.wary and g.menu['items'][i][0][:4] in ('Dism', 'Come'):
                i = 0
            self.tell('pick %d %s' % (i, g.menu['items'][i][0]))
            g.menu_pick(i)
        elif n < 0.15:
            x, y = rr.randrange(self.size[0]), rr.randrange(self.size[1])
            self.tell('tap %d %d' % (x, y))
            g.tapped(x, y)
        elif n < 0.2:
            b = rr.choice(['a', 'b', 'x', 'y', 'lb', 'rb', 'view', 'start'])
            self.tell('pad ' + b)
            g.pad_button(b)
        else:
            self.key(rr.choice(KEYS))
        s.run(rr.choice([10, 200, 2000]))
        self.look()

    def settle(self):
        """Out of whatever is going on, answering scenes as they come."""
        g = self.g
        for _ in range(80):
            if g.creating:
                self.hero()
            elif g.naming is not None:
                g.on_entry_escape()
            elif g.scene and g.menu:
                g.menu_pick(self.rr.randrange(len(g.menu['items'])))
            else:
                break
        g.menu = g.overlay = g.walking = None
        g.aim = False
        g.end_talk()
        self.shell.run(400)

    def picks(self, n):
        """Says yes to things, at random."""
        g = self.g
        for _ in range(n):
            if g.creating or g.naming is not None or g.menu or g.talk:
                if g.menu and g.menu['title'] == 'Apple Blossom Village':
                    break
                self.step()
        self.settle()

    def rich(self):
        g = self.g
        p = g.p
        p['gold'] = max(p['gold'], 30000)
        p['energy'], p['magic'] = p['max_energy'], p['max_magic']

    def laden(self):
        """Everything there is to own."""
        g, mod = self.g, self.mod
        g.p['items'] = {}
        for i in mod.ITEMS:
            g.p['items'][i] = 6
        for m in ('wood', 'stone', 'fiber', 'hay'):
            g.p['items'][m] = 400
        for t in mod.TOOLS:
            if t not in g.p['tools']:
                g.p['tools'].append(t)

    def loved(self, all_=False):
        for f in self.g.st['friends'].values():
            f['pts'] = 2500 if all_ else self.rr.randrange(2600)
            f['met'] = True

    def built(self):
        g, mod = self.g, self.mod
        for k in sorted(mod.ON_ORDER):
            g.build_on_farm(k)
        g.p['extension'] = True
        g.build_extension()
        g.p['wing'] = True
        g.build_extension()
        for _ in range(3):
            g.add_cow()
            g.add_sheep()
            g.add_horse()
            g.add_rabbit()
            g.add_chicken()
        for k in ('cat', 'dog', 'cat'):
            g.add_pet(k)
        g.layout()

    def place(self, key, x, y):
        """To somewhere, whatever stands between."""
        g = self.g
        self.settle()
        if g.mine and key != 'mine':
            g.mine = None
        g.area = g.areas[key]
        g.st['pos'] = [x, y]
        g.layout()

    def into(self, x, y):
        """Walks into a square from one beside it."""
        g, mod = self.g, self.mod
        a = g.area
        for dx, dy in mod.DIRS:
            if a.inside(x - dx, y - dy) and a.grid[y - dy][x - dx] in mod.WALKABLE:
                g.st['pos'] = [x - dx, y - dy]
                self.tell('into %d,%d %s' % (x, y, a.grid[y][x]))
                g.move(dx, dy)
                return True
        return False

    def rooms(self):
        """Every room, and everything in it."""
        g, mod = self.g, self.mod
        for key in list(g.areas):
            if key in ('valley', 'mine', 'loo'):
                continue
            a = g.areas[key]
            self.place(key, a.entry[0], a.entry[1])
            self.look()
            met = {}
            for y in range(a.h):
                for x in range(a.w):
                    t = a.grid[y][x]
                    if met.get(t, 0) >= 2 or t in ('floor', 'boards', 'logfloor', 'exit'):
                        continue
                    met[t] = met.get(t, 0) + 1
                    self.place(key, a.entry[0], a.entry[1])
                    self.rich()
                    g.p['energy'] = 60
                    if self.into(x, y):
                        self.look()
                        self.picks(4)
                        self.look()

    def creatures(self):
        """Everybody who lives with you, a few times over."""
        g = self.g
        for pen, key in (('chickens', 'coop'), ('cows', 'barn'), ('horses', 'stable'), ('rabbits', 'hutch')):
            for i in range(len(g.st[pen])):
                self.place(key, g.areas[key].entry[0], g.areas[key].entry[1])
                if i >= len(g.st[pen]):
                    break
                self.rich()
                fn = {'chickens': g.chicken_menu, 'cows': g.cow_menu, 'horses': g.horse_menu, 'rabbits': g.rabbit_menu}[pen]
                fn(i)
                self.look()
                self.picks(4)
                self.look()
            self.place(key, g.areas[key].entry[0], g.areas[key].entry[1])
            g.trough_menu(key)
            self.picks(4)
        for i in range(len(g.st['pets'])):
            c = g.st['pets'][i]
            where = c['where']
            if where in g.areas:
                self.place(where, g.areas['cabin'].entry[0] if where == 'cabin' else 30, g.areas['cabin'].entry[1] if where == 'cabin' else 30)
                g.pet_menu(i)
                self.picks(4)
                self.look()

    def beside(self, n):
        """Next to somebody, on open ground."""
        g = self.g
        x, y = self.mod.OUT_SPOTS['plaza'] if 'plaza' in self.mod.OUT_SPOTS else list(self.mod.OUT_SPOTS.values())[0]
        self.place('valley', x, y)
        n.where, n.x, n.y, n.hidden = 'valley', x + 1, y, False
        n.path = []
        g.face(1, 0)
        g.layout()

    def folk(self, vids, steps):
        g = self.g
        for vid in vids:
            self.rich()
            self.beside(g.npcs[vid])
            g.start_talk(g.npcs[vid])
            self.look()
            for _ in range(steps):
                if not (g.talk or g.menu):
                    self.settle()
                    self.beside(g.npcs[vid])
                    g.start_talk(g.npcs[vid])
                self.step()
            self.settle()

    def spells(self, vids, spells):
        """The wand, on people: there, about it, and back."""
        g = self.g
        for vid in vids:
            for sp in spells:
                for turn in range(2):
                    self.rich()
                    n = g.npcs[vid]
                    if n.where == 'carried':
                        break
                    self.beside(n)
                    self.tell('zap %s %s' % (vid, sp))
                    g.aim_spell(sp, (1, 0))
                    self.look()
                    self.picks(3)
                    self.beside(n)
                    g.face(1, 0)
                    g.start_talk(n)
                    self.look()
                    self.picks(3)
                    if turn == 0 and self.rr.random() < 0.3:
                        self.beside(n)
                        g.p['hand'] = self.rr.choice(['leash', 'axe', 'watering can', 'fertilizer', 'shears'])
                        g.use_tool()
                        for d in ((-1, 0), (0, 1), (0, 1), (1, 0)):
                            g.move(d[0], d[1])
                        self.look()
                        self.picks(2)

    def wild(self, floors):
        """Down the mine and up the tower."""
        g, mod = self.g, self.mod
        spells = list(mod.SPELLS)
        for floor in floors:
            self.settle()
            self.rich()
            g.enter_mine(floor)
            self.look()
            for i in range(6):
                if g.area.key != 'mine' or not g.mine or not g.mine['mobs']:
                    break
                self.rich()
                mob = g.mine['mobs'][self.rr.randrange(len(g.mine['mobs']))]
                x, y = mob.x, mob.y
                if not self.into(x, y):
                    continue
                self.shell.run(400)
                self.look()
                if i % 2:
                    sp = self.rr.choice(spells)
                    g.p['spell'] = sp
                    self.tell('zap %s %s' % (mob.kind, sp))
                    if mob in g.mine['mobs']:
                        g.zap_mob(mob, sp)
                    self.look()
                    self.settle()
                    if g.mine and g.changed_at(x, y) and self.into(x, y):
                        self.look()
                        self.picks(4)
                        self.look()
                else:
                    for _ in range(25):
                        self.rich()
                        if not g.mine or mob not in g.mine['mobs']:
                            break
                        g.attack(mob)
                        self.shell.run(400)
                    self.look()
            for want in ('chest', 'vein', 'crystal', 'pedestal', 'ktunnel', 'stair'):
                if g.area.key != 'mine':
                    break
                spots = [(x, y) for y in range(g.area.h) for x in range(g.area.w) if want in g.area.grid[y][x]]
                for x, y in spots[:2]:
                    if g.area.key == 'mine' and self.into(x, y):
                        self.look()
                        self.picks(3)
            for _ in range(6):
                self.rich()
                if g.area.key == 'mine':
                    self.step()
            self.settle()
            if g.area.key == 'mine':
                g.leave_mine()
                self.look()

    def home(self):
        """The maids and children of the house."""
        g = self.g
        for m in list(g.mmaids()):
            m['love'] = 0
            for k in ('pts', 'hearts'):
                if k in m:
                    m[k] = self.rr.randrange(2600)
            self.place('cabin', g.areas['cabin'].entry[0], g.areas['cabin'].entry[1])
            self.rich()
            g.mmaid_menu(m)
            self.look()
            for _ in range(8):
                if g.talk or g.menu:
                    self.step()
            self.settle()
        for k in list(g.kids()):
            self.place('cabin', g.areas['cabin'].entry[0], g.areas['cabin'].entry[1])
            g.kid_menu(k)
            self.look()
            self.picks(5)

    def farm(self, n):
        """Tools, on whatever is about the place."""
        g, mod, rr = self.g, self.mod, self.rr
        x0, y0, x1, y1 = mod.FARM
        for _ in range(n):
            x, y = rr.randrange(x0 + 1, x1 - 1), rr.randrange(y0 + 1, y1 - 1)
            self.place('valley', x, y)
            self.rich()
            g.p['hand'] = rr.choice(g.hand_list())
            self.tell('hold %s at %d,%d' % (g.p['hand'], x, y))
            d = rr.choice(mod.DIRS)
            g.face(d[0], d[1])
            g.use_tool()
            self.look()
            self.picks(3)
            g.move(d[0], d[1])
            self.picks(3)
            self.look()

    def night(self):
        g = self.g
        self.settle()
        self.rich()
        if g.mine:
            g.mine = None
        self.place('cabin', g.areas['cabin'].entry[0], g.areas['cabin'].entry[1] - 1)
        g.sleep()
        self.look()
        self.picks(3)


def play(mod, seed, steps, tell, digest):
    """A new farm and nobody helping; then everything there is, by turns."""
    size = (700, 520) if seed % 2 else (480, 610)
    p = Player(mod, seed, tell, digest, size, seed % 2 == 0)
    p.hero()
    for _ in range(steps):
        p.step()
    p.settle()
    vids = list(mod.VILLAGERS)
    p.laden()
    p.loved()
    p.built()
    p.rooms()
    p.creatures()
    p.farm(steps // 8)
    some = [v for i, v in enumerate(vids) if (i + seed) % 4 == 0]
    p.folk(some, 14)
    p.loved(True)
    p.folk(some[:3], 25)
    spells = list(mod.SPELLS)
    for i, v in enumerate(some):
        p.spells([v], [spells[(i * 3 + k + seed) % len(spells)] for k in range(3)])
    floors = list(range(1, 16)) + list(range(mod.TOWER + 1, mod.TOWER_TOP + 1))
    p.wild([f for i, f in enumerate(floors) if (i + seed) % 3 == 0])
    # (each seed starts from another part of the year)
    p.g.st['day'] = (seed * 17) % 112
    for i in range(steps // 10):
        p.night()
        p.home()
        p.laden()
        if i == 3:
            p.g.settle_npcs()
            p.g.st['friends'][vids[seed % len(vids)]]['status'] = 'dating'
        if i == 5 and p.g.mmaids():
            m = p.g.mmaids()[0]
            m['status'] = 'married'
            p.g.kid_born()
        p.farm(4)
        p.folk([vids[(i * 5 + seed) % len(vids)]], 6)
        if i % 4 == 0:
            p.spells([vids[(i * 7 + seed) % len(vids)]], [spells[(i + seed) % len(spells)]])
    # what was saved comes back the same
    p.settle()
    p.g.quit()
    tell('closed %s' % p.shell.gone)
    p.start()
    for _ in range(steps // 4):
        p.step()


def tiles(mod, seed, tell, digest):
    """Every tile in every light, every portrait, every room and floor."""
    def of(rows):
        return digest('/'.join([' '.join([c or '.' for c in r]) for r in rows]))
    shaded, avg, sprites = mod.shaded_tiles(seed % 4)
    for k in shaded:
        tell('%s %d %s' % (k, of(shaded[k]), avg.get(k)))
    tell(' '.join(sprites))
    for vid, v in mod.VILLAGERS.items():
        for expr in mod.EXPRESSIONS:
            looks = [v['look'], mod.swap_look(v['look'])]
            if v['look'].get('age') != 'child':
                looks.append(mod.maid_look(v['look']))
            tell('%s %s %s' % (vid, expr, ' '.join(['%d' % of(mod.portrait(k, expr)) for k in looks])))
    for kind in mod.MONSTER_MAIDS:
        tell('%s %d' % (kind, of(mod.portrait(mod.monster_maid_look(kind), 'happy'))))
    for built in ((), sorted(mod.ON_ORDER)):
        grid, labels = mod.make_valley(seed, built)
        tell('valley %d' % digest('/'.join([' '.join(r) for r in grid])))
    for key in mod.ROOMS:
        tell('%s %s' % (key, spelled(list(mod.make_room(key)))))
    for f in list(range(1, mod.MINE_FLOORS + 1)) + list(range(mod.TOWER + 1, mod.TOWER_TOP + 1)):
        g, up, down, mobs, chests = mod.make_mine_floor(seed, f)
        tell('floor %d %d %s %s %s %s' % (f, digest('/'.join([' '.join(r) for r in g])), spelled(up), spelled(down), spelled(mobs), spelled(chests)))


def asked(mod, seed, tell, digest):
    """What takes a player months to come to, and chance may never: each asked for by name."""
    size = (700, 520) if seed % 2 else (480, 610)
    p = Player(mod, seed, tell, digest, size, seed % 2 == 0)
    g, rr = p.g, p.rr
    p.wary = True
    p.hero()
    p.settle()
    vids = list(mod.VILLAGERS)
    grown = [v for v in vids if mod.VILLAGERS[v]['look'].get('age') != 'child']
    p.laden()
    p.loved(True)
    p.built()

    def calls(jobs):
        for name, args in jobs:
            p.rich()
            tell('call %s' % name)
            # (some of it makes no sense just then, and both should say so)
            try:
                getattr(g, name)(*args)
                p.shell.run(400)
                p.look()
                p.picks(4)
            except Exception:
                tell('refused')
                g.scene = g.menu = None
                p.settle()

    def noon():
        g.st['minute'] = 12 * 60
        g.settle_npcs()

    # everything in the valley, once or twice, in business hours
    met = {}
    a = g.areas['valley']
    for y in range(a.h):
        for x in range(a.w):
            t = a.grid[y][x]
            if met.get(t, 0) >= 2 or t in mod.WALKABLE:
                continue
            p.place('valley', x, y)
            noon()
            if p.into(x, y):
                met[t] = met.get(t, 0) + 1
                p.look()
                p.picks(4)
                if g.area.key != 'valley' and g.area.key != 'mine':
                    g.leave_room()
                    p.look()
    # the monster maids, one by one
    kinds = list(mod.MONSTER_MAIDS)
    kinds = [k for i, k in enumerate(kinds) if i % 2 == seed % 2]
    for kind in kinds:
        p.settle()
        g.enter_mine(1 + rr.randrange(3))
        x, y = g.pos()
        g.floor_state(g.mine['floor'])['changed']['%d,%d' % (x, y - 1)] = {'spell': 'maidify', 'kind': kind, 'day': -1, 'pit': 0, 'colour': None}
        g.invite_maid(x, y - 1)
        p.look()
        m = g.mmaids()[-1]
        m['pts'] = 2500
        p.place('cabin', g.areas['cabin'].entry[0], g.areas['cabin'].entry[1])
        for turn in range(3):
            m['kissed'], m['gift_day'], m['week'] = None, -1, 0
            calls([('mmaid_menu', (m,)), ('mmaid_chat', (m,)), ('mm_kiss', (m,)), ('mm_give', (m, rr.choice(list(mod.ITEMS))))])
        calls([('mmaid_chores', (m,)), ('mm_teach', (m,)), ('squeeze_mmaid', (m,))])
        for chore in mod.MAID_CHORES:
            if chore:
                m['chore'] = chore
                calls([('mmaid_chore', (m, chore))])
        calls([('comp_start', (m,))])
        g.enter_mine(2)
        for _ in range(8):
            p.rich()
            d = rr.choice(mod.DIRS)
            g.move(d[0], d[1])
            p.look()
        p.settle()
        if g.companion()[1]:
            calls([('comp_swap', (m,)), ('comp_home', (m,))])
        g.leave_mine()
        if kind != kinds[-1]:
            calls([('mmaid_gone', (m,))])
    m = g.mmaids()[-1]
    p.laden()
    p.place('cabin', g.areas['cabin'].entry[0], g.areas['cabin'].entry[1])
    calls([('mm_bouquet', (m,)), ('mm_pendant', (m,)), ('mm_wedding', (m,))])
    m['status'] = 'married'
    g.st['spouse'] = 'mm:%d' % m['id']
    calls([('mm_spouse_morning', (m,)), ('try_baby', ()), ('kid_born', ()), ('mmaid_menu', (m,))])
    for age in (0, 5, 30, 60):
        k = g.kids()[0]
        g.st['day'] = k['born'] + age
        for _ in range(3):
            calls([('kid_menu', (k,)), ('kid_chatter', (k,)), ('kid_love', (k,)), ('squeeze_kid', (k,))])
        p.night()
    m['status'] = None
    # the angel in the square
    g.st['auriel_came'] = True
    p.laden()
    x, y = mod.AURIEL_SPOT
    p.place('valley', x, y + 1)
    noon()
    for _ in range(3):
        calls([('auriel_menu', ()), ('auriel_chat', ()), ('auriel_shop', ())])
    p.settle()
    # outhouses
    for vid in grown[seed % 5:seed % 5 + 3]:
        n = g.npcs[vid]
        x, y = mod.OUT_SPOTS['plaza'] if 'plaza' in mod.OUT_SPOTS else list(mod.OUT_SPOTS.values())[seed]
        p.place('valley', x, y + 1)
        n.where, n.x, n.y, n.hidden = 'valley', x, y, False
        noon()
        n.where, n.x, n.y, n.hidden = 'valley', x, y, False
        if not g.loo(vid):
            g.st['loos'].append(vid)
        g.st['loo_state'][vid] = {'pit': 9, 'grime': 5, 'decor': [], 'tipped': True}
        p.laden()
        calls([('loo_bump', (n,)), ('right_loo', (vid,)), ('knock_loo', (vid,)), ('decorate_menu', (vid,)), ('empty_pit', (vid,)), ('clean_loo', (vid,)), ('use_loo', (vid,))])
        for _ in range(3):
            if g.area.key == 'loo':
                calls([('read_almanac', ()), ('gazette', ()), ('carving', ()), ('do_business', ()), ('use_hole', (2, 1))])
        if g.area.key == 'loo':
            g.leave_room()
        p.look()
    # shops, sweethearts, dates, stories
    for vid in vids:
        p.beside(g.npcs[vid])
        noon()
        p.beside(g.npcs[vid])
        if mod.VILLAGERS[vid]['shop']:
            g.start_talk(g.npcs[vid])
            if g.talk:
                p.settle()
                for _ in range(3):
                    p.laden()
                    calls([('start_talk', (g.npcs[vid],)), ('shop_menu', (vid,))])
        calls([('start_talk', (g.npcs[vid],)), ('read_mail', ()), ('tell_story', (vid,)), ('light_lantern', (vid,)), ('enter_menu', (vid,)), ('read_board', ())])
    loves = [v for v in vids if mod.VILLAGERS[v]['romance']]
    for vid in loves[seed % 4::4]:
        f = g.st['friends'][vid]
        for other in g.st['friends'].values():
            other['status'] = None
        g.st['spouse'] = None
        p.beside(g.npcs[vid])
        g.p['items']['blossom bouquet'] = g.p['items']['blossom pendant'] = 3
        calls([('start_talk', (g.npcs[vid],)), ('bouquet', (vid,)), ('go_on_date', (vid,)), ('pendant', (vid,)), ('wedding', ()), ('spouse_morning', ()), ('kiss_maid', (vid,))])
        f['status'] = None
        g.st['spouse'] = None
    # maids, and what they wear and do
    for vid in grown[seed % 7::7]:
        n = g.npcs[vid]
        if not g.maid(vid):
            p.beside(n)
            calls([('maidify', (n,))])
        for kind in mod.OUTFITS:
            calls([('put_on', (vid, kind))])
        calls([('uniform_menu', (vid,)), ('maid_wear', (vid,)), ('kiss_maid', (vid,)), ('chore_menu', (vid,))])
        for chore in mod.MAID_CHORES:
            if chore:
                p.laden()
                calls([('set_chore', (vid, chore)), ('do_chore', (vid, chore))])
    # crops of every kind, ripe; machines, and trees
    x0, y0 = mod.FARM[0] + 4, mod.FARM[1] + 6
    spots = [(x, y) for y in range(y0, y0 + 9) for x in range(x0, x0 + 14) if a.grid[y][x] in mod.TILLABLE]
    p.laden()
    i = 0
    for c in mod.CROPS:
        x, y = spots[i]
        i += 1
        g.st['debris'].pop('%d,%d' % (x, y), None)
        g.st['soil']['%d,%d' % (x, y)] = [1, c, 60, 0]
        g.st.setdefault('care', {})['%d,%d' % (x, y)] = [6, 6 - i % 3, 0]
        p.place('valley', x, y)
        g.pick_crop('%d,%d' % (x, y), g.st['soil']['%d,%d' % (x, y)])
        p.look()
    for kind in mod.MACHINES:
        for turn in range(2):
            x, y = spots[i]
            i += 1
            k = '%d,%d' % (x, y)
            for d in ('debris', 'soil', 'forage'):
                g.st[d].pop(k, None)
            p.place('valley', x, y)
            p.laden()
            calls([('place_machine', (k, kind))])
            if k in g.st['machines']:
                calls([('machine_menu', (k,))])
                p.night()
                p.night()
                p.night()
                if k in g.st['machines']:
                    calls([('machine_menu', (k,))])
                    if g.st['machines'].get(k, {}).get('out'):
                        calls([('collect_machine', (k,))])
    for kind in mod.FRUIT_TREES:
        x, y = spots[i]
        i += 1
        k = '%d,%d' % (x, y)
        g.st['orchard'][k] = {'kind': kind, 'day': 0, 'fruit': 3}
        p.place('valley', x, y)
        calls([('fruit_tree_bump', (k,)), ('fell_fruit_tree_menu', (k,))])
    # everything left lying about
    for d in ('pat', 'horse', 'rabbit', 'hen'):
        x, y = spots[i]
        i += 1
        g.st['droppings']['%d,%d' % (x, y)] = d
        p.place('valley', x, y)
        calls([('scoop', ('%d,%d' % (x, y),))])
    p.place('valley', spots[0][0], spots[0][1])
    for t in ('river', 'pond', 'water'):
        for _ in range(4):
            calls([('fish', (t,))])
            p.shell.run(4000)
    calls([('crush_crystal', ()), ('ship_menu', ()), ('sell_rabbits_menu', ('all',)) if g.st['rabbits'] else ('ship_menu', ()), ('fly_home', ())])
    for i in range(len(g.st['pets'])):
        calls([('pet_pet', (i,)), ('pet_gift', (g.st['pets'][i],))])
    for n in list(g.p['items'])[seed % 9::9]:
        calls([('item_menu', (n,))])
    # every festival, morning to night
    for season, dom in sorted(mod.FESTIVALS):
        p.settle()
        g.st['day'] = season * mod.SEASON_DAYS + dom - 2
        p.night()
        p.folk([rr.choice(vids), rr.choice(vids)], 6)
        g.st['minute'] = 20 * 60
        g.settle_npcs()
        p.folk([rr.choice(vids), rr.choice(vids), rr.choice(vids)], 6)
    # and up too late
    p.settle()
    p.place('valley', spots[0][0], spots[0][1])
    g.wait_for(mod.BEDTIME - g.st['minute'] + 5)
    p.look()
