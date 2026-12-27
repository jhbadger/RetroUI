#!/usr/bin/env python3
"""Draws the valley and plays it in the Python Apple Blossom Village and in the browser
version's JavaScript, from the same random numbers, and says where they differ.

    python3 tools/check_appleblossom.py [tiles | asked | play | sounds] [--seeds 1,2]

Needs node; opens no windows, makes no noise, and leaves the saved game alone.
Python's sets are made to keep the order things were put in, as the JavaScript
ones do (see check_grognard.py).
"""
import ast
import concurrent.futures
import os
import random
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
import port_appleblossom as port  # noqa: E402

SOURCE = os.environ.get("APPLEBLOSSOM", port.SOURCE)
KINDS = {"tiles": 4, "asked": 4, "play": 8, "sounds": 1}      # and how many seeds of each


def digest(text):
    return zlib.crc32(text.encode())


class Quiet:
    """No sound, but the switches for it."""

    def __init__(self):
        self.muted = self.music_off = False
        self.tune = None

    def begin(self): pass
    def tick(self): pass
    def play(self, name): pass
    def stop_music(self): pass


class NoPad:
    def __init__(self):
        import queue
        self.events = queue.Queue()


def play_python(what, seed, folder):
    lines, start = [], time.time()
    try:
        mod = check.load("appleblossom", SOURCE)
        trace = check.load("trace", os.path.join(HERE, "appleblossom_trace.py"))
        for old, new in port.WORDS:                     # the help says what is so in a browser
            mod.HELP = mod.HELP.replace(old, new)
        if what == "tiles":
            trace.tiles(mod, seed, lines.append, digest)
        elif what in ("asked", "play"):
            mod.SAVE_FILE = os.path.join(folder, "save.json")
            mod.Sound, mod.Gamepad, mod.ANDROID = Quiet, NoPad, False
            chance = random.Random      # (a farmer to begin with is anybody's guess, so here it is the same guess)
            random.Random = lambda seed=None: chance(5 if seed is None else seed)
            if what == "asked":
                trace.asked(mod, seed, lines.append, digest)
            else:
                trace.play(mod, seed, 240, lines.append, digest)
        else:
            sound = object.__new__(mod.Sound)
            made = []
            sound.write = lambda name, buf: made.append((name, buf))
            sound.synthesize_music = lambda: None
            random.seed(seed)
            sound.synthesize()
            made += [(n, mod.render_tune(mod.MUSIC[n])) for n in mod.MUSIC]
            for name, buf in made:
                lines.append("%s %d %s" % (name, len(buf), " ".join("%.5f" % (abs(v) + 1e-9) for v in buf[::97])))
    except Exception:
        lines.append("STOPPED " + traceback.format_exc())
    lines.append("ms %d" % (1000 * (time.time() - start)))
    with open(os.path.join(folder, "py.txt"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")


def ported_trace(folder):
    game = port.tree_of(SOURCE)
    with open(os.path.join(HERE, "appleblossom_trace.py"), encoding="utf-8") as fh:
        tree = ast.parse(fh.read())
    # everything is called by the names both use, so the game is ported again with it
    methods, called = port.survey([game, tree])
    text = "export const modules = {\n%s,\n%s,\n};\n" % (port.ported("appleblossom", game, methods, called), port.ported("trace", tree, methods, called))
    path = os.path.join(folder, "trace.mjs")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(port_grognard.imports(text, "file://" + os.path.join(port_grognard.OUT, "py.js")) + text)
    return path


def compare(what, seed, trace):
    folder = tempfile.mkdtemp(prefix="appleblossom-check-")
    subprocess.run([sys.executable, __file__, "--one", what, str(seed), folder], check=True)
    subprocess.run(["node", os.path.join(HERE, "check_appleblossom.mjs"), trace, folder, what, str(seed)], check=True)
    a, b = [open(os.path.join(folder, n + ".txt"), encoding="utf-8").read().split("\n") for n in ("py", "js")]
    times = "%s / %s" % (a[-2], b[-2])
    a, b = a[:-2], b[:-2]
    different = [i for i in range(max(len(a), len(b))) if i >= len(a) or i >= len(b) or a[i] != b[i]]
    if not different and not any(x.startswith("STOPPED") for x in a):
        shutil.rmtree(folder)
        return True, "%-7s %3d  the same, %d lines, %s" % (what, seed, len(a), times)
    i = different[0] if different else len(a) - 1
    show = "\n".join("   py %s\n   js %s" % (a[j][:800] if j < len(a) else "(end)", b[j][:800] if j < len(b) else "(end)") for j in range(max(0, i - 3), i + 2))
    return False, "%-7s %3d  DIFFERENT at line %d (%d of %d)  %s\n%s" % (what, seed, i, len(different), len(a), folder, show)


def main(args):
    if args[:1] == ["--one"]:
        play_python(args[1], int(args[2]), args[3])
        return 0
    seeds = None
    if "--seeds" in args:
        i = args.index("--seeds")
        seeds = [int(s) for s in args[i + 1].split(",")]
        del args[i:i + 2]
    work = tempfile.mkdtemp(prefix="appleblossom-check-")
    trace, bad = ported_trace(work), 0
    jobs = [(k, s) for k in (args or KINDS) for s in seeds or range(1, KINDS[k] + 1)]
    with concurrent.futures.ThreadPoolExecutor(max(1, (os.cpu_count() or 4) - 2)) as pool:
        for ok, text in pool.map(lambda j: compare(*j, trace), jobs):
            print(text, flush=True)
            bad += not ok
    if not bad:
        shutil.rmtree(work)
    print("%d of %d differ" % (bad, len(jobs)) if bad else "All %d the same." % len(jobs))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
