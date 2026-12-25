#!/usr/bin/env python3
"""Plays the games in Python and in the browser version's JavaScript, from the
same random numbers, and says where they first differ.

    python3 tools/check_grognard.py [what] [--seeds 1,2] [game ...]

what is play (computer against computer), screens (keys and taps, with every
picture compared), paint (the map, the panels, the charts), sounds, or all.
Needs node; opens no windows.  Python's sets come out in an order that is its
own business, so here they are made to keep the order things were put in, as
the JavaScript ones do.
"""
import ast
import collections.abc
import concurrent.futures
import importlib.machinery
import importlib.util
import os
import subprocess
import sys
import tempfile
import time
import traceback
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True
import port_grognard as port  # noqa: E402

SOURCE = os.environ.get("GROGNARD", port.SOURCE)
KINDS = ["play", "screens", "paint", "sounds"]


class OrderedSet(collections.abc.MutableSet):
    def __init__(self, it=()):
        self.d = dict.fromkeys(it)

    def __contains__(self, x):
        return x in self.d

    def __iter__(self):
        return iter(self.d)

    def __len__(self):
        return len(self.d)

    def add(self, x):
        self.d.setdefault(x)

    def discard(self, x):
        self.d.pop(x, None)

    def update(self, *its):
        for it in its:
            for x in it:
                self.add(x)

    def union(self, *its):
        out = OrderedSet(self)
        out.update(*its)
        return out

    def __and__(self, o):
        return OrderedSet(x for x in self if x in o)

    def __or__(self, o):
        return self.union(o)

    def __sub__(self, o):
        return OrderedSet(x for x in self if x not in o)

    def __xor__(self, o):
        return (self - o) | (o - self)

    def __iand__(self, o):
        self.d = (self & o).d
        return self

    def __ixor__(self, o):
        self.d = (self ^ o).d
        return self

    def __hash__(self):
        return hash(frozenset(self.d))

    def __repr__(self):
        return "{%s}" % ", ".join(map(repr, self))


class Sets(ast.NodeTransformer):
    def call(self, arg, node):
        return ast.copy_location(ast.Call(ast.Name("OrderedSet", ast.Load()), [arg], []), node)

    def visit_Set(self, n):
        self.generic_visit(n)
        return self.call(ast.List(n.elts, ast.Load()), n)

    def visit_SetComp(self, n):
        self.generic_visit(n)
        return self.call(ast.ListComp(n.elt, n.generators), n)

    def visit_Name(self, n):
        return ast.copy_location(ast.Name("OrderedSet", n.ctx), n) if n.id in ("set", "frozenset") else n


class Loader(importlib.machinery.SourceFileLoader):
    def get_code(self, fullname):
        tree = ast.fix_missing_locations(Sets().visit(ast.parse(self.get_data(self.path))))
        return compile(tree, self.path, "exec")

    def exec_module(self, module):
        module.OrderedSet = OrderedSet
        super().exec_module(module)


class Finder:
    @staticmethod
    def find_spec(name, path=None, target=None):
        if name != "grognard" and not name.startswith("grognard."):
            return None
        rel = name.split(".")
        p = os.path.join(SOURCE, *rel)
        if len(rel) == 1:
            return importlib.util.spec_from_file_location(name, os.path.join(p, "__init__.py"), loader=Loader(name, os.path.join(p, "__init__.py")), submodule_search_locations=[p])
        return importlib.util.spec_from_file_location(name, p + ".py", loader=Loader(name, p + ".py")) if os.path.exists(p + ".py") else None


def load(name, path):
    loader = Loader(name, path)
    mod = importlib.util.module_from_spec(importlib.util.spec_from_loader(name, loader))
    loader.exec_module(mod)
    return mod


def play_python(game, what, seed, out):
    sys.meta_path.insert(0, Finder)
    lines = []
    start = time.time()
    try:
        mod = load(game, os.path.join(SOURCE, game))
        trace = load("trace", os.path.join(HERE, "grognard_trace.py"))
        def tell(s):
            lines.append(s)
        if what == "play":
            trace.play(mod, seed, 1, tell)
        elif what == "screens":
            trace.screens(mod, seed, 160, os.path.join(tempfile.mkdtemp(), "save.json"), tell, zlib.crc32)
        elif what == "paint":
            trace.paint(mod, tell, zlib.crc32)
        else:
            trace.sounds(mod, tell)
    except Exception:
        lines.append("STOPPED " + traceback.format_exc())
    lines.append("ms %d" % (1000 * (time.time() - start)))
    with open(os.path.join(out, game + ".py.txt"), "w") as fh:
        fh.write("\n".join(lines) + "\n")


def ported_trace(folder):
    names, _ = port.games(SOURCE)
    trees = {}
    for m in port.ENGINE:
        with open(os.path.join(SOURCE, "grognard", m + ".py")) as fh:
            trees[m] = ast.parse(fh.read())
    with open(os.path.join(HERE, "grognard_trace.py")) as fh:
        tree = ast.parse(fh.read())
    methods, called = port.survey(list(trees.values()) + [tree])
    text = "export default function ($req, $M) {\n%s\n}\n" % port.Porter("trace", tree, methods, called).run()
    path = os.path.join(folder, "trace.mjs")
    with open(path, "w") as fh:
        fh.write(port.imports(text, "file://" + os.path.join(port.OUT, "py.js")) + text)
    return path


def same(a, b):
    return a.replace("[", "(").replace("]", ")").replace(",)", ")") == b.replace("[", "(").replace("]", ")").replace(",)", ")")


def check(game, what, seed, trace):
    out = tempfile.mkdtemp(prefix="grognard-check-")
    subprocess.run([sys.executable, __file__, "--one", game, what, str(seed), out], check=True)
    subprocess.run(["node", os.path.join(HERE, "check_grognard.mjs"), trace, out, what, str(seed), game], check=True)
    with open(os.path.join(out, game + ".py.txt")) as fh:
        a = fh.read().split("\n")
    with open(os.path.join(out, game + ".js.txt")) as fh:
        b = fh.read().split("\n")
    times = "%s / %s" % (a[-2], b[-2])
    a, b = a[:-2], b[:-2]
    different = [i for i in range(max(len(a), len(b))) if i >= len(a) or i >= len(b) or not same(a[i], b[i])]
    stopped = [x for x in a + b if x.startswith("STOPPED")]
    if not different and not stopped:
        return True, "%-12s %-8s %d  the same, %d lines, %s" % (game, what, seed, len(a), times)
    i = different[0] if different else len(a) - 1
    show = "\n".join("   py %s\n   js %s" % (a[j] if j < len(a) else "(end)", b[j] if j < len(b) else "(end)") for j in range(max(0, i - 2), i + 2))
    return False, "%-12s %-8s %d  DIFFERENT at line %d (%d of %d lines)  %s\n%s" % (game, what, seed, i, len(different), len(a), out, show)


def main(args):
    if args[:1] == ["--one"]:
        play_python(args[1], args[2], int(args[3]), args[4])
        return 0
    seeds = [1]
    if "--seeds" in args:
        i = args.index("--seeds")
        seeds = [int(s) for s in args[i + 1].split(",")]
        del args[i:i + 2]
    whats = [a for a in args if a in KINDS] or KINDS
    games = [a for a in args if a not in KINDS + ["all"]] or port.games(SOURCE)[0]
    trace = ported_trace(tempfile.mkdtemp(prefix="grognard-check-"))
    jobs = [(g, w, s, trace) for w in whats for g in games for s in (seeds if w in ("play", "screens") else [1])]
    bad = 0
    with concurrent.futures.ThreadPoolExecutor(max(1, (os.cpu_count() or 4) - 2)) as pool:
        for ok, text in pool.map(lambda j: check(*j), jobs):
            print(text, flush=True)
            bad += not ok
    print("%d of %d differ" % (bad, len(jobs)) if bad else "All %d the same." % len(jobs))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
