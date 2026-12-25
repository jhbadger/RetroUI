#!/usr/bin/env python3
"""Writes js/apps/blobber/ from the Python dungeon crawlers in the blobberrpg folder.

    python3 tools/port_blobber.py [../blobberrpg]

The engine they share becomes engine.js, and each game's script, with each
module that belongs to games rather than the engine, a file in games/, by way of
port_grognard.py's translator; index.js lists the games, with what the README
says of each, a picture of its icon, which game it follows and which files it needs.  What the engine
has for the desktop (windows, sound players, packaging) is left out:
js/apps/blobber.js has the browser's own, and blobber/shell.js the pieces of
Python that only these games use, as the module "shell".

Like port_grognard.py, this stops with the line number at any Python it doesn't
know.  tools/check_blobber.py checks the result against Python.
"""
import ast
import concurrent.futures
import importlib
import multiprocessing
import os
import re
import sys
import zlib

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import port_grognard as port  # noqa: E402
import port_tilerpg  # noqa: E402

OUT = os.path.join(port.PWA, "js", "apps", "blobber")
SOURCE = os.path.expanduser("~/lib/src/blobberrpg")

ENGINE = ["art", "carry", "combat", "doll", "figures", "font", "game", "gfx", "layout", "modes", "music", "paint", "rules", "sound", "talk", "textures",
          "town", "view", "wardrobe", "words", "world"]
# How the engine's sound module makes the effects; playing them is the browser's business.
SOUND = {"math", "random", "RATE", "_env", "tone", "noise", "seq", "mixdown", "EFFECTS"}
PYTHON = {"math", "random", "re"}                       # modules that py.js has
SHELL = {"json", "os", "time", "zlib", "operator"}      # and shell.js
# What the games say that isn't so in a browser, where quitting one goes back to the list.
WORDS = [("    'quit':         'Quit',", "    'quit':         'Other games',"),
         ("('Save and quit', 'quit')", "('Other games', 'quit')"),
         ("the game menu (save, sound, quit)", "the game menu (save, sound, other games)")]


def words(text):
    for old, new in WORDS:
        text = text.replace(old, new)
    return text


class Tidy(ast.NodeTransformer):
    """Puts what the translator doesn't know into words that it does."""

    def visit_FunctionDef(self, n):
        self.generic_visit(n)
        a = n.args
        if a.kwonlyargs:        # def f(*x, n=1): from what came by name
            if a.kwarg or not a.vararg:
                sys.exit("%s, line %d: arguments only by name" % (n.name, n.lineno))
            a.kwarg = ast.arg("_by_name")
            n.body[:0] = [ast.parse("%s = _by_name.get(%r, %s)" % (k.arg, k.arg, ast.unparse(d))).body[0] for k, d in zip(a.kwonlyargs, a.kw_defaults)]
            a.kwonlyargs, a.kw_defaults = [], []
        return n

    def visit_Call(self, n):
        self.generic_visit(n)
        if isinstance(n.func, ast.Attribute) and n.func.attr == "encode" and not n.args:
            return n.func.value
        return n


class Porter(port_tilerpg.Porter):
    ours, outside = {}, {}      # the modules there are; module -> its names that others change

    def shell(self, what, *args):
        return "$shell.%s(%s)" % (what, ", ".join(args))

    def s_Import(self, s):
        for a in s.names:
            if a.name in ("sys", "blobber", "tkinter") or a.name == "os" and self.module not in self.uses_os:
                continue
            n = a.asname or a.name
            if a.name not in PYTHON | SHELL and a.name not in self.ours:
                self.fail(s, "import")
            self.imported.add(n)
            self.put("%s = %s;" % (port.name(n), "$shell.%s" % a.name if a.name in SHELL else "$req(%s)" % port.js(a.name)))

    uses_os = {"game", "carry", "sunshine_squad"}

    def s_ImportFrom(self, s):
        module = (s.module or "").replace("blobber.", "")
        if module == "blobber":
            module = ""
        for a in s.names:
            n = port.name(a.asname or a.name)
            if a.name == "home_dir":
                self.put("%s = $shell.home_dir;" % n)
            elif module:
                if module not in self.ours:
                    self.fail(s, "import")
                self.put("%s = $req(%s).%s;" % (n, port.js(module), a.name))
            else:
                if a.name not in ENGINE:
                    self.fail(s, "import")
                self.imported.add(a.asname or a.name)
                self.put("%s = $req(%s);" % (n, port.js(a.name)))

    def x_Name(self, e):
        if e.id in self.outside.get(self.module, ()):
            s = self.scope
            while s and e.id not in s.names:
                s = s.parent
            if s and s.kind == "module":
                return "$M." + e.id
        return super().x_Name(e)

    def x_Dict(self, e):
        if None not in e.keys:
            return super().x_Dict(e)
        parts, run = [], ast.Dict([], [])
        for k, v in zip(e.keys + [None], e.values + [None]):
            if k is not None:
                run.keys.append(k)
                run.values.append(v)
                continue
            if run.keys:
                parts.append(super().x_Dict(run))
                run = ast.Dict([], [])
            if v is not None:
                parts.append(self.expr(v))
        return "$dict(%s)" % ", ".join(parts)

    def format(self, a, b):
        # what came as *args, which there must be the right number of
        if isinstance(b, ast.Name) and b.id == "args":
            return self.shell("fill", self.expr(a), "args")
        return super().format(a, b)

    def x_BinOp(self, e):
        if isinstance(e.op, ast.Mod) and isinstance(e.right, ast.Name) and e.right.id == "args":
            return self.format(e.left, e.right)
        return super().x_BinOp(e)

    def x_Attribute(self, e):
        if e.attr == "__dict__":
            return self.shell("vars", self.expr(e.value))
        if e.attr == "__name__":
            return self.expr(e.value) + ".$called"
        return super().x_Attribute(e)

    def x_Call(self, e):
        f = e.func
        if isinstance(f, ast.Attribute):
            if ast.unparse(f) == "os.path.join":        # (not a string's)
                return "os.path.join(%s)" % ", ".join(self.args(e))
            if f.attr == "isprintable":
                return self.shell("printable", self.expr(f.value))
            if e.keywords and ast.unparse(f.value) == "super()":
                s = self.scope
                while not s.self_name:
                    s = s.parent
                return "$K(%s, %s, %s)" % (self.shell("over", port.name(self.klass), port.js(f.attr)), port.name(s.self_name), self.kw_args(e))
        elif e.keywords and not isinstance(f, ast.Name):
            self.fail(e, "called by name")
        return super().x_Call(e)

    def builtin(self, e, f):
        if f == "hash":
            return self.shell("crc32", self.expr(e.args[0]))
        if f == "type":
            return self.shell("type", self.expr(e.args[0]))
        if f == "next" and not isinstance(e.args[0], ast.GeneratorExp):
            return self.shell("next", *self.args(e))
        if f == "bytearray" and not e.args:
            return "[]"         # (to be added to, which bytes can't be)
        return super().builtin(e, f)

    def s_Expr(self, s):
        if isinstance(s.value, ast.Yield):
            return self.put("yield null;")
        super().s_Expr(s)

    def s_FunctionDef(self, s):
        # def f(a=b): the b there is now, whatever becomes of it
        for i, d in enumerate(s.args.defaults):
            if any(isinstance(n, ast.Name) for n in ast.walk(d)):
                n = self.temp()
                self.put("const %s = %s;" % (n, self.expr(d)))
                self.scope.names.add(n)
                s.args.defaults[i] = ast.Name(n, ast.Load())
        super().s_FunctionDef(s)

    def s_With(self, s):
        # files, each window's disk having its own; if one breaks off it isn't kept
        i = s.items[0]
        if len(s.items) != 1 or not ast.unparse(i.context_expr).startswith("open("):
            self.fail(s, "with")
        f = port.name(i.optional_vars.id)
        self.put("%s = %s;" % (f, self.shell("open", *self.args(i.context_expr))))
        for x in s.body:
            self.statement(x)
        self.put("%s.close();" % f)

    def function(self, s, method=False):
        out = super().function(s, method)
        if any(isinstance(n, ast.Yield) for n in port.own_nodes(s.body)):
            if not method or out.startswith("$f"):
                self.fail(s, "generator")
            out = "function* " + out[len("function "):]
        return out

    def decorated(self, s, value):
        if isinstance(s, ast.FunctionDef) and any(ast.unparse(d).endswith("shape") for d in s.decorator_list):
            value = self.shell("called", value, port.js(s.name))
        return super().decorated(s, value)

    def s_ClassDef(self, s):
        super().s_ClassDef(s)
        n = port.name(s.name)
        self.put("%s.$made.$class = %s;" % (n, n))
        self.put("%s.$called = %s;" % (n, port.js(s.name)))
        for x in s.body:
            if isinstance(x, ast.FunctionDef) and "classmethod" in [ast.unparse(d) for d in x.decorator_list]:
                self.put("%s;" % self.shell("tied", n, port.js(x.name)))


def names_of(s):
    return port_tilerpg.names_of(s) if not isinstance(s, ast.AnnAssign) else [s.target.id]


def tree(src, m):
    """A module, without what is only for the desktop."""
    where = os.path.join(src, "blobber", m + ".py") if m in ENGINE else os.path.join(src, m + ".py")
    if not os.path.exists(where):
        where = os.path.join(src, m)
    with open(where, encoding="utf-8") as fh:
        body = ast.parse(words(fh.read())).body
    if m == "sound":
        body = [s for s in body if names_of(s) and names_of(s)[0] in SOUND]
        if {n for s in body for n in names_of(s)} != SOUND:
            sys.exit("sound.py doesn't make its effects as it used to")
    return ast.fix_missing_locations(Tidy().visit(ast.Module([s for s in body if not isinstance(s, ast.Try)], [])))


def games(src):
    """The games in the order of the README: [(id, its title there, what it says)]."""
    with open(os.path.join(src, "README.md"), encoding="utf-8") as fh:
        text = fh.read()
    out = []
    for g in re.findall(r"^\./(\w+)$", text.split("\n## ")[0], re.M):
        with open(os.path.join(src, g), encoding="utf-8") as fh:
            title = re.search(r"^TITLE = '([^']+)'", fh.read(), re.M)[1]
        about = re.search(r"^## %s[^\n]*\n\n(.*?)\n\n" % re.escape(title), text, re.M | re.S)
        if not about:
            sys.exit("The README has no chapter on " + title)
        out.append((g, title, re.sub(r"[*`]", "", " ".join(about[1].split()))))
    return out


def needs(src, game):
    """The modules that belong to games which this one uses, each after those it uses itself."""
    out = []

    def look(m):
        with open(os.path.join(src, m if m == game else m + ".py"), encoding="utf-8") as fh:
            for n in ast.walk(ast.parse(fh.read())):
                for x in [a.name for a in n.names] if isinstance(n, ast.Import) else [n.module or ""] if isinstance(n, ast.ImportFrom) and not n.level else []:
                    if x not in out and os.path.exists(os.path.join(src, x + ".py")):
                        look(x)
        if m not in out:
            out.append(m)
    look(game)
    return out


def survey(trees):
    """port.survey's, and the names that modules change in others, told to the Porter."""
    methods, called = port.survey(trees.values())
    outside, known = {}, set()
    for t in trees.values():
        short = {}
        for n in ast.walk(t):
            if isinstance(n, ast.Import):
                short.update({a.asname or a.name: a.name for a in n.names})
            elif isinstance(n, ast.ImportFrom):
                short.update({a.asname or a.name: a.name for a in n.names})
                called |= {a.name for a in n.names if a.asname in called}
            elif isinstance(n, (ast.FunctionDef, ast.ClassDef)):
                known.add(n.name)
        for n in ast.walk(t):
            for x in n.targets if isinstance(n, ast.Assign) else [n.target] if isinstance(n, ast.AugAssign) else []:
                if isinstance(x, ast.Attribute) and isinstance(x.value, ast.Name) and short.get(x.value.id) in trees:
                    outside.setdefault(short[x.value.id], set()).add(x.attr)
    odd = called - known - {"mkdtemp", "dict", "sorted", "max", "min", "sort", "update", "dumps", "make_ramp", "make_image"}
    if odd:
        print("called by name, and not seen defined: " + ", ".join(sorted(odd)))
    Porter.ours, Porter.outside = set(trees), outside
    return methods | {"play", "tick", "music", "extend"}, called


def ported(m, t, methods, called):
    return "  const $shell = $req(\"shell\");\n" + Porter(m, t, methods, called).run()


def icon(job):
    """A game's icon, worked out in a Python of its own, as the games change the engine."""
    src, game = job
    sys.dont_write_bytecode = True
    sys.path.insert(0, src)
    art = importlib.import_module("blobber.art")
    art.hash = lambda s: zlib.crc32(s.encode())
    mod = port.load(src, game)
    img = art.get(getattr(mod, "ICON", "icon"))
    return port.png(img.w, img.h, img.pixels()), mod.SUBTITLE, getattr(mod, "IMPORT", [None])[0]


HEAD = "// Written by tools/port_blobber.py from the Python Blobber%s: change that instead.\n"


def write(path, text):
    with open(os.path.join(OUT, path), "w", encoding="utf-8") as fh:
        fh.write(text)


def main(src):
    src = os.path.abspath(src)
    os.makedirs(os.path.join(OUT, "games"), exist_ok=True)
    rows = games(src)
    parts = {g: needs(src, g) for g, _, _ in rows}
    others = list(dict.fromkeys(m for g, _, _ in rows for m in parts[g]))
    trees = {m: tree(src, m) for m in ENGINE + others}
    methods, called = survey(trees)
    text = "export const modules = {\n%s};\n" % "".join("%s($req, $M) {\n%s\n},\n" % (m, ported(m, trees[m], methods, called)) for m in ENGINE)
    write("engine.js", HEAD % "'s engine (blobber/)" + port.imports(text, "../grognard/py.js") + text)
    for m in others:
        text = "export default function ($req, $M) {\n%s\n}\n" % ported(m, trees[m], methods, called)
        write("games/%s.js" % m, HEAD % (" game " + m if m in parts else "'s " + m + ".py") + port.imports(text, "../../grognard/py.js") + text)
    with concurrent.futures.ProcessPoolExecutor(max_tasks_per_child=1, mp_context=multiprocessing.get_context("spawn")) as pool:
        icons = list(pool.map(icon, [(src, g) for g, _, _ in rows]))
    write("index.js", HEAD % " games" + "export const games = [\n" + "".join("  %s,\n" % port.js(
        {"id": g, "title": title, "subtitle": sub, "about": about, "follows": before, "parts": parts[g], "icon": png}) for (g, title, about), (png, sub, before) in zip(rows, icons)) + "];\n")
    for old in os.listdir(os.path.join(OUT, "games")):
        if old[:-3] not in others:
            os.remove(os.path.join(OUT, "games", old))
            print("removed games/" + old)
    print("%d games" % len(rows))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else SOURCE)
