#!/usr/bin/env python3
"""Plays the role-playing games in Python and in the browser version's
JavaScript, from the same random numbers, and says where they first differ.

    python3 tools/check_tilerpg.py [what] [--seeds 1,2] [game ...]

what is tiles (every tile, and samples of the sounds and tunes), play (keys,
taps and talk at random, then a visit to every place there is), tested (the
games' own tests, in both), or all.  Needs node; opens no windows, makes no
noise, and leaves the saved games alone.  Python's sets are made to keep the
order things were put in, as the JavaScript ones do (see check_grognard.py).
"""
import ast
import base64
import concurrent.futures
import contextlib
import importlib.util
import io
import os
import random
import re
import shutil
import subprocess
import sys
import tempfile
import time
import traceback
import types
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True
import check_grognard as check  # noqa: E402
import port_grognard  # noqa: E402
import port_tilerpg as port  # noqa: E402

SOURCE = os.environ.get("TILERPGS", port.SOURCE)
KINDS = {"tiles": 1, "play": 3, "tested": 1}      # and how many seeds of each
STEPS, VISITS = 150, 26
# Ghost Gambit thinks for so many milliseconds: here, so many moves ahead instead.
SET = {"ghostgambit": {"GLANCE": (2, None), "STARE": (3, None)}}


class Seeded(random.Random):
    """Where a game asks for numbers nobody can foresee, some that both have."""
    asked = 0

    def __init__(self, seed=None):
        if seed is None:
            Seeded.asked += 1
            seed = 5000 + Seeded.asked
        super().__init__(seed)


class Loader(check.Loader):
    def get_data(self, path):
        data = super().get_data(path)
        return port.words(data.decode()).encode() if path == self.path else data


class Finder:
    @staticmethod
    def find_spec(name, path=None, target=None):
        if name.split(".")[0] != "tilerpg":
            return None
        p = os.path.join(SOURCE, *name.split("."))
        if name == "tilerpg":
            return importlib.util.spec_from_file_location(name, p + "/__init__.py", loader=Loader(name, p + "/__init__.py"), submodule_search_locations=[p])
        return importlib.util.spec_from_file_location(name, p + ".py", loader=Loader(name, p + ".py"))


class Quiet:
    """No sound, but the switches for it."""

    def __init__(self):
        self.muted = self.music_off = False
        self.tune = None

    def begin(self): pass
    def tick(self): pass
    def play(self, name): pass
    def stop_music(self): pass


class NoVoice:
    cmd, off = "voice", False
    def ready(self): return not self.off
    def stop(self): pass
    def speak(self, text): pass


class NoPad:
    def __init__(self):
        import queue
        self.events = queue.Queue()


def pack_bits(b):
    return base64.b64encode(bytes(sum((b[i + k] and 1) << k for k in range(8) if i + k < len(b)) for i in range(0, len(b), 8))).decode()


def unpack_bits(s, n):
    b = base64.b64decode(s)
    if len(b) != (n + 7) // 8:
        raise ValueError("bad map")
    return bytearray(b[i >> 3] >> (i & 7) & 1 for i in range(n))


def load(game, folder):
    """The game, over the engine, with what a test shouldn't touch taken away."""
    sys.meta_path.insert(0, Finder)
    random.Random = Seeded
    import tilerpg.core as core
    core.pack_bits, core.unpack_bits, core.ANDROID, core.HOME_DIR = pack_bits, unpack_bits, False, folder
    import tilerpg.game as engine
    import tilerpg.sound as sound
    loader = Loader(game, os.path.join(SOURCE, game))
    mod = importlib.util.module_from_spec(importlib.util.spec_from_loader(game, loader))
    loader.exec_module(mod)
    mod.SAVE_FILE = os.path.join(folder, "save.json")
    engine.Gamepad, mod.Sound = NoPad, Quiet
    if hasattr(mod, "Voice"):
        mod.Voice = NoVoice
    return mod, engine, sound


def play_python(game, what, seed, folder):
    lines, start = [], time.time()
    try:
        mod, engine, sound = load(game, folder)
        trace = check.load("trace", os.path.join(HERE, "tilerpg_trace.py"))
        def digest(s):
            return zlib.crc32(s.encode())

        def stop(what, e):
            if os.environ.get("WHY"):
                sys.stderr.write("py %s: %s\n" % (what, "".join(traceback.format_exception(e))))
        shell = [types.SimpleNamespace(now=0)]
        clock = types.SimpleNamespace(time=lambda: 1000 + shell[0].now / 1000, monotonic=lambda: 1000 + shell[0].now / 1000)
        if what == "tested":
            say = mod.Game.say

            def telling(self, text, tag=None):
                lines.append("%s: %s" % (tag, text))
                return say(self, text, tag)
            mod.Game.say = telling
            random.seed(1)
            with contextlib.redirect_stdout(io.StringIO()):
                mod.selftest()
        elif what == "play":
            for m in (mod, engine):
                if hasattr(m, "time"):
                    m.time = clock
            for k, v in SET.get(game, {}).items():
                setattr(mod, k, v)
            trace.play(mod, seed, STEPS, VISITS, lines.append, digest, stop, lambda s: shell.__setitem__(0, s))
        else:
            trace.tiles(mod, lines.append, digest)
            maker, made = object.__new__(sound.Sound), []
            maker.write = lambda name, buf: made.append((name, buf))
            maker.synthesize_music = lambda: None
            random.seed(seed)
            maker.synthesize()
            made += [(n, sound.render_tune(mod.MUSIC[n])) for n in mod.MUSIC]
            for name, buf in made:
                lines.append("%s %d %s" % (name, len(buf), " ".join("%.5f" % (abs(v) + 1e-9) for v in buf[::997])))
    except Exception:
        lines.append("STOPPED " + traceback.format_exc())
    lines.append("ms %d" % (1000 * (time.time() - start)))
    with open(os.path.join(folder, "py.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")


class Tests(port.Porter):
    """A game's own tests need some Python that the games don't."""

    def s_Assert(self, s):
        if ast.unparse(s.test).endswith("== g.show_phone"):
            return      # (a method, asked for twice, is two things in JavaScript)
        self.put("if (!%s) throw $err(\"AssertionError\", %s);" % (self.wrapped(self.truth(s.test)), "\"%s line %d \" + $b.repr(%s)" % (self.module, s.lineno, self.expr(s.msg) if s.msg else "null")))

    def s_ClassDef(self, s):
        super().s_ClassDef(s)
        if any(getattr(x, "name", "") == "__getattr__" for x in s.body):
            self.put("%s = $ghost(%s);" % (s.name, s.name))

    def x_Lambda(self, e):
        if not e.args.kwarg:
            return super().x_Lambda(e)
        kw, e.args.kwarg = e.args.kwarg.arg, None
        old, self.scope = self.scope, port_grognard.Scope(self.scope, [kw, e.args.vararg.arg, *[a.arg for a in e.args.args]])
        body = self.expr(e.body)
        params = self.params(e.args)
        self.scope = old
        return "$f((%s) => { const %s = $rest(%s); return %s; }, %s, \"last\")" % (params, kw, e.args.vararg.arg, body, port_grognard.js([a.arg for a in e.args.args]))

    def s_With(self, s):
        for x in s.body:    # (a look at the saved game)
            self.statement(x)

    def x_Call(self, e):
        text = ast.unparse(e)
        if text == "json.load(f)":
            return "$req(\"shell\").load_saved()"
        if text.startswith("json.loads(json.dumps("):
            return "$json(%s)" % self.expr(e.args[0].args[0])
        if text.startswith("os.remove("):
            return "$req(\"shell\").forget_saved()"
        if text.startswith(("os.path.", "tempfile.")):
            return "\"\""
        if isinstance(e.func, ast.Attribute) and e.func.attr == "__new__":
            return "new %s.$made()" % self.expr(e.args[0])
        if isinstance(e.func, ast.Name) and e.func.id == "print":
            return "null"
        out = super().x_Call(e)
        return "$ghosted(%s)" % out if out.startswith("{ __getattr__") else out


GHOST = """
const $ghosted = (o) => new Proxy(o, { get: (o, k) => (k in o || typeof k !== "string" ? o[k] : Object.assign(o.__getattr__.length > 1 ? o.__getattr__(o, k) : o.__getattr__(k), { $names: [], $rest: true })) });
const $ghost = (C) => (...a) => $ghosted(C(...a));
"""


def test_build(job):
    """A game with its tests, as a module; or the trace."""
    game, folder = job
    engine = [port.engine_tree(SOURCE, m) for m in port.ENGINE]
    if game == "trace":
        with open(os.path.join(HERE, "tilerpg_trace.py"), encoding="utf-8") as fh:
            tree = ast.parse(fh.read())
        methods, called = port.survey(engine + [port.game_tree(SOURCE, g, port.asked_for(engine)) for g, _, _ in port.games(SOURCE)] + [tree])
    else:
        tree = port.game_tree(SOURCE, game, port.asked_for(engine), ["selftest"])
        methods, called = port.survey(engine + [tree])
    text = "export default function ($req, $M) {\n%s%s\n}\n" % ("" if game == "trace" else "$req(\"shell\").use($M);\n", Tests(game, tree, methods, called).run())
    lib = "file://" + os.path.join(port_grognard.OUT, "py.js")
    with open(os.path.join(folder, game + ".mjs"), "w", encoding="utf-8") as fh:
        fh.write(port_grognard.imports(text, lib) + "import { fromText, toText } from \"%s\";\nimport { worded } from \"file://%s/shell.js\";\nconst $json = (x) => fromText(toText(worded(x)));\n" % (lib, port.OUT) + GHOST + text)


def plain(x):
    x = re.sub(r"\blc:\d+:", "lc:", x.replace(",)", ")"))
    return ", ".join(sorted(x[9:-1].split(", "))) if x.startswith("  flags [") else x


def compare(game, what, seed, work):
    folder = tempfile.mkdtemp(prefix="tilerpg-check-")
    subprocess.run([sys.executable, __file__, "--one", game, what, str(seed), folder], check=True)
    subprocess.run(["node", "--stack-size=4000", os.path.join(HERE, "check_tilerpg.mjs"), work, folder, game, what, str(seed), str(STEPS), str(VISITS)], check=True)
    a, b = [open(os.path.join(folder, n + ".txt"), encoding="utf-8").read().split("\n") for n in ("py", "js")]
    times = "%s / %s" % (a[-2], b[-2])
    # (one-tuples look like lists there, and the ids of things are Python's own)
    a, b = [[plain(x) for x in t[:-2]] for t in (a, b)]
    different = [i for i in range(max(len(a), len(b))) if i >= len(a) or i >= len(b) or a[i] != b[i]]
    head = "%-12s %-7s %2d" % (game, what, seed)
    if not different and not any(x.startswith("STOPPED") for x in a):
        shutil.rmtree(folder)
        return True, "%s  the same, %d lines (%d OOPS), %s" % (head, len(a), sum(x.startswith("OOPS") for x in a), times)
    i = different[0] if different else len(a) - 1
    show = "\n".join("   py %s\n   js %s" % (a[j][:1200] if j < len(a) else "(end)", b[j][:1200] if j < len(b) else "(end)") for j in range(max(0, i - 3), i + 1))
    return False, "%s  DIFFERENT at line %d (%d of %d)  %s\n%s" % (head, i, len(different), len(a), folder, show)


def main(args):
    if args[:1] == ["--one"]:
        play_python(args[1], args[2], int(args[3]), args[4])
        return 0
    seeds = None
    if "--seeds" in args:
        i = args.index("--seeds")
        seeds = [int(s) for s in args[i + 1].split(",")]
        del args[i:i + 2]
    whats = [a for a in args if a in KINDS] or KINDS
    games = [a for a in args if a not in [*KINDS, "all"]] or [g for g, _, _ in port.games(SOURCE)]
    work, bad = tempfile.mkdtemp(prefix="tilerpg-check-"), 0
    many = max(1, (os.cpu_count() or 4) - 2)
    with concurrent.futures.ProcessPoolExecutor(many) as pool:
        list(pool.map(test_build, [(g, work) for g in ["trace"] + (games if "tested" in whats else [])]))
    # the longest first, so that they aren't waited for at the end
    jobs = sorted([(g, w, s) for w in whats for g in games for s in (seeds if seeds and w == "play" else range(1, KINDS[w] + 1))], key=lambda j: (j[1] != "tested" or j[0] not in ("ghostgambit", "sametuesday", "handmedowns"), j[1] == "tiles"))
    with concurrent.futures.ThreadPoolExecutor(many) as pool:
        for ok, text in pool.map(lambda j: compare(*j, work), jobs):
            print(text, flush=True)
            bad += not ok
    if not bad:
        shutil.rmtree(work)
    print("%d of %d differ" % (bad, len(jobs)) if bad else "All %d the same." % len(jobs))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
