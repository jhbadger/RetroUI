#!/usr/bin/env python3
"""Plays the dungeon crawlers in Python and in the browser version's
JavaScript, from the same random numbers, and says where they first differ.

    python3 tools/check_blobber.py [what] [--seeds 1,2] [game ...]

what is things (every picture, pattern, word, sound and tune), places (every
level, shop, person and guardian), play (keys and taps at random), stories (the
games' own tests of their stories), or all.  Every screen is compared, pixel for
pixel.  Needs node; opens no windows, makes no noise, and leaves the saved games
alone.  Python's sets are made to keep the order things were put in, as the
JavaScript ones do (see check_grognard.py).
"""
import ast
import builtins
import concurrent.futures
import importlib.util
import os
import random
import re
import shutil
import subprocess
import sys
import tempfile
import time
import traceback
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True
import check_grognard as check  # noqa: E402
import port_grognard  # noqa: E402
import port_blobber as port  # noqa: E402

SOURCE = os.path.abspath(os.environ.get("BLOBBERRPG", port.SOURCE))
KINDS = {"things": 1, "places": 1, "play": 4, "stories": 1}      # and how many seeds of each
STEPS = 600
NOW = 1766666666


class Loader(check.Loader):
    def get_data(self, path):
        return port.words(super().get_data(path).decode()).encode()


class Finder:
    @staticmethod
    def find_spec(name, path=None, target=None):
        p = os.path.join(SOURCE, *name.split("."))
        if name == "blobber":
            return importlib.util.spec_from_file_location(name, p + "/__init__.py", loader=Loader(name, p + "/__init__.py"), submodule_search_locations=[p])
        for p in (p, p + ".py", os.path.join(SOURCE, "tests", name + ".py")):
            if name not in ("util", "tests") and os.path.isfile(p):
                return importlib.util.spec_from_file_location(name, p, loader=Loader(name, p))


def play_python(game, what, seed, folder):
    lines, start = [], time.time()
    sys.meta_path.insert(0, Finder)
    # Python's own hash of a word is another every time, and the time never the same
    builtins.hash = lambda x, real=hash: zlib.crc32(x.encode()) if isinstance(x, str) else real(x)
    time.time = lambda: NOW
    # (the games make their art ahead for so many milliseconds at a time: a clock that
    # goes on by as much at every look gets both languages equally far)
    looks = iter(range(10 ** 9))
    time.perf_counter = lambda: next(looks) * 0.002

    def digest(x):
        return zlib.crc32(x.encode() if isinstance(x, str) else x)

    def stop(what, e):
        if os.environ.get("WHY"):
            sys.stderr.write("py %s: %s\n" % (what, "".join(traceback.format_exception(e))))
    try:
        import blobber
        blobber.home_dir = lambda: folder
        random.seed(5)
        trace = check.load("util", os.path.join(HERE, "blobber_trace.py"))
        sys.modules["util"] = trace
        gd = importlib.import_module(game)
        trace.NOTE.update(fresh=lambda: tempfile.mkdtemp(dir=folder) + "/", clear=lambda: None)
        if what == "things":
            trace.things(gd, lines.append, digest)
        elif what == "places":
            trace.places(gd, lines.append, digest, stop)
        elif what == "play":
            trace.play(gd, seed, STEPS, lines.append, digest, stop)
        else:
            trace.stories(gd, importlib.import_module("scenarios").for_game(game), lines.append, digest, stop)
    except Exception:
        lines.append("STOPPED " + traceback.format_exc())
    lines.append("ms %d" % (1000 * (time.monotonic() - BEGAN)))
    with open(os.path.join(folder, "py.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")


BEGAN = time.monotonic()


class Tests(port.Porter):
    """The tests need some Python that the games don't."""

    def s_Import(self, s):
        s.names = [a for a in s.names if a.name not in ("tempfile", "importlib", "collections")]
        super().s_Import(s)

    def x_Call(self, e):
        text = ast.unparse(e)
        if text.startswith("tempfile.mkdtemp("):
            return "\"\""
        if text.startswith("importlib.import_module("):
            return "$req(%s)" % self.expr(e.args[0])
        if text.startswith("isinstance(") and isinstance(e.args[1], ast.Attribute):
            return "$isa(%s, %s)" % (self.expr(e.args[0]), self.expr(e.args[1]))
        if text.startswith("collections.Counter("):
            return "$counter(%s)" % self.expr(e.args[0])
        return super().x_Call(e)

    def s_Assign(self, s):
        # a method put in place of a class's own
        if ast.unparse(s.targets[0]).startswith("Surface."):
            return self.put("%s = $method(%s);" % (ast.unparse(s.targets[0]), self.expr(s.value)))
        super().s_Assign(s)

    def x_BinOp(self, e):
        if "collections.Counter" in ast.unparse(e.right):
            return "$plus(%s, %s)" % (self.expr(e.left), self.expr(e.right))
        return super().x_BinOp(e)


HELP = """
const $method = (fn) => { const own = function (...a) { return fn(this, ...a); }; own.$names = fn.$names?.slice(1) ?? $names.text; return own; };
const $names = { text: ["x", "y", "s", "color", "shadow", "scale", "align"] };
const $counter = (list) => { const d = new $D(); for (const x of list) d.set(x, d.get(x, 0) + 1); return d; };
const $plus = (a, b) => { const d = new $D(a.items()); for (const [k, n] of b.items()) d.set(k, d.get(k, 0) + n); return d; };
"""


def build(folder):
    """The trace and the story checks, as JavaScript."""
    rows = port.games(SOURCE)
    trees = {m: port.tree(SOURCE, m) for m in dict.fromkeys(port.ENGINE + [m for g, _, _ in rows for m in port.needs(SOURCE, g)])}
    for m, path in (("util", os.path.join(HERE, "blobber_trace.py")), ("scenarios", os.path.join(SOURCE, "tests", "scenarios.py"))):
        with open(path, encoding="utf-8") as fh:
            trees[m] = ast.parse(fh.read())
    methods, called = port.survey(trees)
    port.Porter.uses_os = port.Porter.uses_os | {"scenarios"}
    # (what only the tests change, the games don't look for)
    lib = "file://" + os.path.join(port_grognard.OUT, "py.js")
    for m in ("util", "scenarios"):
        text = HELP + "export default function ($req, $M) {\n  const $shell = $req(\"shell\");\n%s\n}\n" % Tests(m, trees[m], methods, called).run()
        with open(os.path.join(folder, m + ".mjs"), "w", encoding="utf-8") as fh:
            fh.write(port_grognard.imports(text, lib) + text)


def compare(game, what, seed, work):
    folder = tempfile.mkdtemp(prefix="blobber-check-")
    subprocess.run([sys.executable, __file__, "--one", game, what, str(seed), folder], check=True)
    subprocess.run(["node", "--stack-size=4000", os.path.join(HERE, "check_blobber.mjs"), work, folder, game, what, str(seed), str(STEPS), str(NOW)], check=True)
    a, b = [open(os.path.join(folder, n + ".txt"), encoding="utf-8").read().split("\n") for n in ("py", "js")]
    times = "%s / %s" % (a[-2], b[-2])
    a, b = a[:-2], b[:-2]
    different = [i for i in range(max(len(a), len(b))) if i >= len(a) or i >= len(b) or a[i] != b[i]]
    head = "%-12s %-7s %2d" % (game, what, seed)
    bad = [x for x in a + b if re.match(r"STOPPED|\d+ .* NO$", x)]
    if not different and not bad:
        shutil.rmtree(folder)
        return True, "%s  the same, %d lines (%d OOPS), %s" % (head, len(a), sum(x.startswith("OOPS") for x in a), times)
    i = different[0] if different else len(a) - 1
    show = "\n".join("   py %s\n   js %s" % (a[j][:1200] if j < len(a) else "(end)", b[j][:1200] if j < len(b) else "(end)") for j in range(max(0, i - 2), i + 1))
    return False, "%s  DIFFERENT at line %d (%d of %d; %d bad)  %s  %s\n%s" % (head, i, len(different), len(a), len(bad), folder, times, show)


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
    work, bad = tempfile.mkdtemp(prefix="blobber-check-"), 0
    build(work)
    jobs = [(g, w, s) for w in whats for g in games for s in (seeds if seeds and w == "play" else range(1, KINDS[w] + 1))]
    jobs.sort(key=lambda j: (j[1] != "places", j[1] != "stories", j[0][:8] != "sunshine"))      # (the longest first)
    with concurrent.futures.ThreadPoolExecutor(max(1, (os.cpu_count() or 4) - 2)) as pool:
        for ok, text in pool.map(lambda j: compare(*j, work), jobs):
            print(text, flush=True)
            bad += not ok
    if not bad:
        shutil.rmtree(work)
    print("%d of %d differ" % (bad, len(jobs)) if bad else "All %d the same." % len(jobs))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
