"""What check_grognard.py plays, in Python and (ported) in JavaScript: the
same games from the same numbers, telling everything that happens."""
import random

from grognard.ai import ai_class
from grognard.game import Game
from grognard.gfx import Surface
from grognard.rules import Engine
from grognard.sound import Silent
from grognard import sound
from grognard import icon_image

KEYS = ['enter', 'n', 'n', 'n', 'e', 'space', 'u', 'tab', 'k', 'a', 's', 'up', 'down', 'left', 'right', '+', '-', '?', 'esc', 'esc', 'l', 't',
        'g', 'p', 'c', '1', '2', 'd', 'x']


def play(gdef, seed, skill, tell):
    """Computer against computer."""
    e = Engine(gdef, seed=seed)
    cls = ai_class(gdef)
    ais = {s: cls(e, s, skill, seed * 7 + i) for i, s in enumerate(e.order)}
    n = 0
    said = 0
    while not e.over and n < 50000:
        act = ais[e.side].next_action()
        tell('%d %s %s %r' % (e.turn, e.side, e.phase, act))
        if act[0] == 'move':
            tell('%r' % (e.move(e.units[act[1]], act[2]),))
        elif act[0] == 'build':
            tell('%s' % (e.build(act[1], act[2]) is not None))
        elif act[0] == 'act':
            tell('%s' % e.act(e.units[act[1]], act[2]))
        elif act[0] == 'attack':
            res = e.resolve(act[1], [e.units[i] for i in act[2]], [e.units[i] for i in act[3]])
            tell('%s %d %s %d %d' % (res['odds']['label'], res['roll'], res['result']['text'], res['alost'], res['dlost']))
            e.advance([e.units[i] for i in ais[e.side].choose_advance(res)], act[1])
        else:
            e.end_phase()
        for m in e.log(None, None)[said:]:
            tell(m)
        said = len(e.log(None, None))
        e.events = []
        n += 1
    tell('%s: %s' % (e.winner, e.result))
    for s in e.order:
        tell('%s %d %d' % (s, e.vp(s), e.lost[s]))


def look(g, tell, digest):
    s = g.frame()
    tell('%d x %d: %s' % (s.w, s.h, digest(s.buf)))
    for x, y, t, col, shadow, scale in s.texts or ():
        tell('%d %d %s %r %d' % (x, y, t, col, int(scale * 10)))


def screens(gdef, seed, steps, path, tell, digest):
    """The game on screen, with somebody leaning on the keys."""
    rr = random.Random(seed)
    g = Game(gdef, Silent(), path, seed)
    if seed % 2:
        g.measure = lambda s, scale: len(s) * 6 * scale
    look(g, tell, digest)
    sides = g.e.order
    g.title_choose(['hotseat', 'play:' + sides[0], 'play:' + sides[-1], 'watch'][seed % 4])
    g.speed = 2
    for i in range(steps):
        g.frame()  # (buttons are where they were last drawn)
        k = rr.random()
        if k < 0.35:
            key = rr.choice(KEYS)
            tell('key %s' % key)
            g.key(key)
        elif k < 0.6 and g.play.human() and g.e.alive(g.e.side):
            # somewhere useful: a unit, a hex in reach, a target
            hexes = list(g.play.reach or ()) + sorted(g.e.targets()) + [u.hex for u in g.e.alive(g.e.side)][:12]
            h = rr.choice(hexes)
            g.view.show(h)
            x, y = g.view.to_screen(h)
            tell('tap %r' % (h,))
            g.tap(x, y)
        elif k < 0.72:
            rects = getattr(g.mode, 'rects', None) or [r for w, _ in g.layout.items for r in getattr(w, 'rects', [])]
            if rects:
                r = rr.choice(rects)
                tell('button %s' % r[4])
                if r[4] != 'quit':
                    g.tap((r[0] + r[2]) // 2, (r[1] + r[3]) // 2)
        elif k < 0.85:
            x, y = rr.randint(0, g.layout.W - 1), rr.randint(0, g.layout.H - 1)
            tell('at %d %d' % (x, y))
            g.press(x, y)
            if rr.random() < 0.3:
                g.drag(x + 20, y - 30)
            g.release(x, y)
        elif k < 0.87:
            g.set_screen(*rr.choice([((640, 480), False), ((360, 640), True), ((900, 600), False)]))
        elif k < 0.89:
            g.save()
            tell('loaded %s' % g.load())
        for _ in range(rr.randint(1, 4)):
            g.update(0.1)
        g.quit = False
        tell('%d %s %s %d' % (g.e.turn, g.e.side, g.e.phase, len(g.modes)))
        if i % 4 == 0:
            look(g, tell, digest)
    look(g, tell, digest)
    for m in g.e.log(None, None):
        tell(m)


def paint(gdef, tell, digest):
    """The map and the panels at every zoom, both ways up, and the icon."""
    from grognard.widgets import WIDGETS
    g = Game(gdef, Silent(), 'paint.json', 1)
    g.title_choose('watch')
    g.modes = [g.play]
    for z in range(3):
        g.view.set_zoom(z)
        look(g, tell, digest)
        s = g.view.art().get()
        tell('map %d %d %s' % (s.w, s.h, digest(s.buf)))
    for show in (g.show_help, g.show_log, g.show_score, g.show_turn_track, g.show_about, g.show_charts):
        show()
        look(g, tell, digest)
        g.key('esc')
    s = Surface(200, 200)
    s.blit(icon_image(gdef, 128), 5, 5)
    tell('icon %s' % digest(s.buf))
    tell('%r' % (sorted(WIDGETS),))


def sounds(gdef, tell):
    """The effects and the tunes, a few numbers from each."""
    for name in sound.EFFECTS:
        w = sound.EFFECTS[name]()
        tell('%s %d %.6f %.6f' % (name, len(w), w[len(w) // 3], sum(abs(v) for v in w)))
    for name, tune in (getattr(gdef, 'MUSIC', None) or {}).items():
        w = sound.render_tune(tune)
        tell('%s %d %.6f %.6f' % (name, len(w), w[len(w) // 3], sum(abs(v) for v in w)))
