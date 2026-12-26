#!/usr/bin/env python3
"""Writes js/apps/tilerpg/ from the Python role-playing games in the tilerpgs folder.

    python3 tools/port_tilerpg.py [../tilerpgs]

The engine they share becomes engine.js and each game a file in games/, by way
of port_grognard.py's translator; index.js lists the games, with what the README
says of each and a picture of its icon.  Of a game's script only what the game
itself leans on is kept: its tests and its Tk and Kivy windows are not.  What
the engine has for the desktop (windows, sound players, gamepad reader, files)
is left out as well: js/apps/tilerpg.js has the browser's own, handed to the
games as the module "shell" (see tilerpg/shell.js).

Like port_grognard.py, this stops with the line number at any Python it doesn't
know.  tools/check_tilerpg.py checks the result against Python.
"""
import ast
import concurrent.futures
import importlib.machinery
import importlib.util
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import port_grognard as port  # noqa: E402

OUT = os.path.join(port.PWA, "js", "apps", "tilerpg")
SOURCE = os.path.expanduser("~/lib/src/tilerpgs")

ENGINE = ["core", "art", "ui", "doll", "sound", "game"]
# What the module "shell" has instead, wherever the Python has it.
BROWSER = {"ANDROID", "Gamepad", "HOME_DIR", "Voice", "load_saved", "pack_bits", "unpack_bits"}
# Parts of the engine that belong to the desktop.
SKIP = set("""home_dir FONTS STD_FONTS tkf init_fonts set_fonts KIVY_KEYS KIVY_CHARS CommandPlayer MediaPlayer MixerPlayer find_player
tile_rgba""".split())
# How the Sound class makes the effects; playing them is the browser's business.
MAKER = {"tone", "noise", "synthesize"}
# Modules that are a browser's own affair.
DESKTOP = {"os", "sys", "json", "tempfile", "tkinter", "zlib", "queue", "threading", "subprocess", "shutil", "base64", "glob", "struct",
           "array", "atexit", "wave", "tilerpg.tkshell", "tilerpg.kivyshell", "tilerpg.build", "tilerpg.tiles", "tiles"}
# What the games say that isn't so in a browser, where quitting one goes back to the list.
WORDS = [(re.compile(r"^Ctrl-Q / Cmd-Q( +)quit \(saved\)$", re.M), r"Closing the window   quits (saved)"),
         (re.compile(r" +Ctrl-Q / Cmd-Q +quit(?: \(saved\))?$", re.M), ""),
         (re.compile(r'\("Quit", self\.quit\)'), '("Other games", self.quit)'),
         (re.compile(r'"This computer hasn\'t got a Greek voice\. \(On macOS, "(\s+"[^"]*")+'),
          '"There is no Greek voice here yet. Greek Voice File… in the Game menu adds one: recordings, made by record_kalokairi.py."')]

port.SKIP = {}       # (its own, here)
port.MODULES |= {"time", "textwrap"}
port.NATIVE |= {"isupper", "islower", "isalnum", "isspace", "partition", "rpartition"}


def words(text):
    for old, new in WORDS:
        text = old.sub(new, text)
    return text


def calls(e):
    return any(isinstance(n, ast.Call) for n in ast.walk(e))


class Porter(port.Porter):
    def s_Import(self, s):
        for a in s.names:
            if a.name in DESKTOP:
                continue
            n = a.asname or a.name
            if n != "tilerpg" and n not in port.MODULES:
                self.fail(s, "import")
            self.imported.add(n)
            self.put("%s = $req(%s);" % (n, port.js(n)))

    def s_ImportFrom(self, s):
        module = (s.module or "").replace("tilerpg.", "")
        for a in s.names:
            n = port.name(a.asname or a.name)
            here = "shell" if a.name in BROWSER or a.name == "G" else module
            if here not in ENGINE + ["shell", "collections", "textwrap"]:
                self.fail(s, "import")
            self.put("%s = $req(%s).%s;" % (n, port.js(here), a.name))

    def s_ClassDef(self, s):
        if [ast.unparse(b) for b in s.bases] == ["Exception"]:
            return self.put("%s = (what = \"\") => $err(%s, what);" % (port.name(s.name), port.js(s.name)))
        super().s_ClassDef(s)

    def s_Assign(self, s):
        # Python works out the value before the place it goes to
        t = s.targets[0]
        if len(s.targets) == 1 and isinstance(t, (ast.Subscript, ast.Attribute)) and calls(t) and calls(s.value):
            n = self.temp()
            self.put("{ const %s = %s;" % (n, self.expr(s.value)))
            self.depth += 1
            self.unpack(t, n)
            self.depth -= 1
            return self.put("}")
        super().s_Assign(s)

    def s_FunctionDef(self, s):
        # def f(x, k=k): the k outside, as it is now
        params = {a.arg for a in s.args.args}
        for i, d in enumerate(s.args.defaults):
            if any(isinstance(n, ast.Name) and n.id in params for n in ast.walk(d)):
                n = self.temp()
                self.put("const %s = %s;" % (n, self.expr(d)))
                self.scope.names.add(n)
                s.args.defaults[i] = ast.Name(n, ast.Load())
        super().s_FunctionDef(s)

    def x_Call(self, e):
        f = e.func
        if isinstance(f, ast.Attribute) and f.attr == "format":
            return "$format(%s, [%s], %s)" % (self.expr(f.value), ", ".join(self.args(e)), self.dict_call(ast.Call(f, [], e.keywords)) or "$d([])")
        if isinstance(f, ast.Attribute) and f.attr == "__setitem__":
            return "($set(%s, %s), null)" % (self.expr(f.value), ", ".join(self.args(e)))
        # type("Date", (), {"role": role})(): something with only these to it
        if isinstance(f, ast.Call) and isinstance(f.func, ast.Name) and f.func.id == "type":
            parts = zip(f.args[2].keys, f.args[2].values)
            return "{ %s }" % ", ".join("%s: %s" % (k.value, self.expr(v)) for k, v in parts)
        return super().x_Call(e)

    def builtin(self, e, f):
        if f == "iter":
            return self.expr(e.args[0])
        if f == "next" and not isinstance(e.args[0], (ast.GeneratorExp, ast.ListComp)):
            return "$get(%s, 0)" % self.expr(e.args[0])
        if f == "delattr":
            return "delete %s.%s" % (self.expr(e.args[0]), e.args[1].value)
        return super().builtin(e, f)


class Tidy(ast.NodeTransformer):
    """Puts what the translator doesn't know into words that it does."""

    def __init__(self):
        self.saved = 0
        self.ours = {}      # method of the class itself -> the class
        self.klass = None

    def visit_BinOp(self, n):
        self.generic_visit(n)
        if isinstance(n.op, ast.LShift) and isinstance(n.left, ast.Constant) and isinstance(n.right, ast.Constant):
            return ast.copy_location(ast.Constant(n.left.value << n.right.value), n)    # (JavaScript's go no further than 31 bits)
        return n

    def visit_ClassDef(self, n):
        for x in n.body:
            if isinstance(x, ast.FunctionDef) and "classmethod" in [ast.unparse(d) for d in x.decorator_list]:
                self.ours[x.name] = n.name
        self.generic_visit(n)
        return n

    def visit_Call(self, n):
        self.generic_visit(n)
        f = n.func
        if isinstance(f, ast.Attribute) and f.attr in self.ours and ast.unparse(f.value) == "self":
            f.value = ast.copy_location(ast.Name(self.ours[f.attr], ast.Load()), f)
        return n

    def visit_If(self, n):
        self.generic_visit(n)
        if ast.unparse(n.test) == "hasattr(self.screen, 'load_rgba')":      # (the pictures already packed are Kivy's)
            return n.orelse or None
        return n

    def visit_Delete(self, n):
        t = n.targets[0]
        if isinstance(t, ast.Name):
            return ast.copy_location(ast.Pass(), n)
        if isinstance(t, ast.Attribute):
            return ast.copy_location(ast.Expr(ast.Call(ast.Name("delattr", ast.Load()), [t.value, ast.Constant(t.attr)], [])), n)
        return n

    def visit_Try(self, n):
        self.generic_visit(n)
        did = ast.unparse(n.body[0])
        if did == "with open(G.SAVE_FILE, 'w') as f:\n    json.dump(data, f)":
            self.saved += 1
            return ast.copy_location(ast.Expr(ast.Call(ast.Attribute(ast.Name("G", ast.Load()), "write_saved", ast.Load()), [ast.Name("data", ast.Load())], [])), n)
        if did == "os.remove(SAVE_FILE)":
            return ast.copy_location(ast.Expr(ast.Call(ast.Name("forget_saved", ast.Load()), [], [])), n)
        return n


def parsed(path):
    with open(path, encoding="utf-8") as fh:
        return ast.parse(words(fh.read()))


def names_of(s):
    """What a statement of the module's gives a value to, or adds to."""
    if isinstance(s, (ast.FunctionDef, ast.ClassDef)):
        return [s.name]
    if isinstance(s, (ast.Import, ast.ImportFrom)):
        return [(a.asname or a.name).split(".")[0] for a in s.names]
    if isinstance(s, ast.Assign):
        return [n for t in s.targets for n in port.targets(t, [])]
    return []


def engine_tree(src, m):
    tree, body = parsed(os.path.join(src, "tilerpg", m + ".py")), []
    for s in tree.body:
        names = names_of(s)
        if isinstance(s, (ast.Try, ast.Expr)) or isinstance(s, ast.Assign) and not names \
                or not isinstance(s, (ast.Import, ast.ImportFrom)) and any(n in SKIP or n in BROWSER for n in names):
            continue
        if isinstance(s, (ast.Import, ast.ImportFrom)):
            if (getattr(s, "module", None) or getattr(s, "name", "")) == "tiles":
                continue
            if isinstance(s, ast.Import):
                s.names = [a for a in s.names if a.name not in DESKTOP]
            else:
                s.names = [a for a in s.names if a.name not in SKIP | {"tkfont"}]
            if not s.names:
                continue
        if names == ["Sound"]:
            s.body = [x for x in s.body if getattr(x, "name", None) in MAKER]
            if len(s.body) != len(MAKER):
                sys.exit("Sound has no %s" % ", ".join(MAKER))
        body.append(s)
    if m == "core":
        body.insert(0, ast.parse("from shell import %s" % ", ".join(sorted(BROWSER - {"Gamepad", "Voice"}))).body[0])
    if m == "ui":
        body.insert(0, ast.parse("from shell import Gamepad").body[0])
    tidy = Tidy()
    tree = tidy.visit(ast.Module(body, []))
    if tidy.saved != (m == "game"):
        sys.exit("Game.save doesn't write its file as it used to")
    return ast.fix_missing_locations(tree)


def asked_for(trees):
    """What the engine reads through G."""
    return {n.attr for t in trees for n in ast.walk(t) if isinstance(n, ast.Attribute) and isinstance(n.value, ast.Name) and n.value.id == "G"}


def used(s):
    return {n.id for n in ast.walk(s) if isinstance(n, ast.Name)} - ({s.name} if isinstance(s, (ast.FunctionDef, ast.ClassDef)) else set())


def changed(s):
    """The names whose things a loose statement changes, or None if that can't be told."""
    out = set()
    for n in [s] if not isinstance(s, (ast.For, ast.If)) else ast.walk(s):
        if isinstance(n, ast.AugAssign) or isinstance(n, ast.Assign):
            for t in n.targets if isinstance(n, ast.Assign) else [n.target]:
                while isinstance(t, (ast.Subscript, ast.Attribute)):
                    t = t.value
                out |= set(port.targets(t, []))
        elif isinstance(n, ast.Expr) and isinstance(n.value, ast.Call):
            f = n.value.func
            if not isinstance(f, ast.Attribute):
                return None
            while isinstance(f, (ast.Subscript, ast.Attribute, ast.Call)):
                f = f.func if isinstance(f, ast.Call) else f.value
            out.add(f.id)
    return out


# What the window asks of a game, by hand (see tilerpg.js).
WINDOW = ("ACCENT", "BAD", "BANNER", "BANNER_FONT", "BUTTON_WIDTH", "GOLD", "INK", "INK_DIM", "LOG_BG", "LOG_TAGS", "PANEL", "PANEL_WRAP", "SPRITES")


def game_tree(src, game, wanted, more=()):
    """A game's script, but only what its Game leans on, and what the engine asks it for."""
    tree, body = parsed(os.path.join(src, game)), []
    for s in tree.body:
        text = ast.unparse(s)
        if isinstance(s, ast.Expr) and isinstance(s.value, ast.Constant) or isinstance(s, ast.Try) and "tkinter" in text \
                or text.startswith(("sys.path", "tilerpg.use(", "if __name__")) or names_of(s) and names_of(s)[0] == "Voice":
            continue
        if isinstance(s, (ast.Import, ast.ImportFrom)):
            if isinstance(s, ast.ImportFrom) and s.module in DESKTOP:
                continue
            s.names = [a for a in s.names if a.name not in DESKTOP]
            if not s.names:
                continue
        body.append(s)
    tidy = Tidy()
    body = tidy.visit(ast.Module(body, [])).body
    want, keep = {"Game", "TITLE", "SAVE_FILE", "MUSIC", *WINDOW, *more} | wanted, set()
    owners = {}
    for i, s in enumerate(body):
        for n in names_of(s):
            owners.setdefault(n, []).append(i)
    want = {n for n in want if n in owners}
    while True:
        new = {i for n in want for i in owners.get(n, ())}
        for i, s in enumerate(body):
            if not names_of(s) and (changed(s) is None or changed(s) & want):
                new.add(i)
        new -= keep
        if not new:
            break
        keep |= new
        for i in new:
            if not isinstance(body[i], (ast.Import, ast.ImportFrom)):
                want |= used(body[i])
    out = []
    for i, s in enumerate(body):
        if i not in keep:
            continue
        if isinstance(s, (ast.Import, ast.ImportFrom)):
            s.names = [a for a in s.names if (a.asname or a.name).split(".")[0] in want]
        elif names_of(s) == ["SAVE_FILE"]:
            s.value = ast.Constant(game)
        out.append(s)
    head = [n for n in ("Voice", "forget_saved") if n in want]
    if head:
        out.insert(0, ast.parse("from shell import " + ", ".join(head)).body[0])
    return ast.fix_missing_locations(ast.Module(out, []))


def survey(trees):
    methods, called = port.survey(trees)
    return methods | {"play", "tick", "begin", "speak", "stop", "sprite", "cell"}, called - {"format"}


def ported(m, tree, methods, called):
    return "%s($req, $M) {\n%s\n}" % (m, Porter(m, tree, methods, called).run())


def one_game(job):
    src, game, wanted, engine = job
    tree = game_tree(src, game, wanted)
    methods, called = survey(engine + [tree])
    text = "export default function ($req, $M) {\n  $req(\"shell\").use($M);\n%s\n}\n" % Porter(game, tree, methods, called).run()
    return game, port.imports(text, "../../grognard/py.js") + text


def load(src, game):
    """A game's script, as a module; its engine is the one in src."""
    sys.dont_write_bytecode = True
    if src not in sys.path:
        sys.path.insert(0, src)
    loader = importlib.machinery.SourceFileLoader(game, os.path.join(src, game))
    mod = importlib.util.module_from_spec(importlib.util.spec_from_loader(game, loader))
    loader.exec_module(mod)
    return mod


def listed(job):
    """A game's line in index.js, with its icon worked out."""
    src, game, setting, rules = job
    mod = load(src, game)
    from tilerpg.build import icon_sample
    size, n, px = 48, 4, []
    clear = []
    for y in range(size):
        for x in range(size):
            got = [c for c in (icon_sample((x + (i + 0.5) / n) / size, (y + (j + 0.5) / n) / size) for i in range(n) for j in range(n)) if c]
            clear.append(255 * len(got) // (n * n))
            px.append(tuple(sum(c[k] for c in got) // len(got) for k in range(3)) if got else (0, 0, 0))
    return {"id": game, "title": mod.TITLE, "setting": setting, "rules": rules, "icon": picture(size, px, clear)}


def picture(size, px, alpha):
    import base64
    import struct
    import zlib

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))
    raw = b"".join(b"\0" + b"".join(bytes(px[y * size + x]) + bytes([alpha[y * size + x]]) for x in range(size)) for y in range(size))
    out = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    return "data:image/png;base64," + base64.b64encode(out).decode()


def games(src):
    """The games in the README's table, in its order: [(id, setting, rules)]."""
    found = [f for f in sorted(os.listdir(src)) if os.path.isfile(os.path.join(src, f)) and "." not in f and
             "tilerpg.use(globals())" in open(os.path.join(src, f), encoding="utf-8", errors="replace").read()]
    titles = {}
    for g in found:
        with open(os.path.join(src, g), encoding="utf-8") as fh:
            titles[re.search(r'^TITLE = "([^"]+)"', fh.read(), re.M)[1]] = g
    out = []
    with open(os.path.join(src, "README.md"), encoding="utf-8") as fh:
        for line in fh:
            cells = [re.sub(r"\[([^\]]*)\]\([^)]*\)|[*`]", lambda m: m[1] or "", c).strip() for c in line.strip().strip("|").split("|")]
            if line.startswith("|") and cells[0] in titles:
                out.append((titles.pop(cells[0]), cells[1], cells[2]))
    if titles:
        sys.exit("The README's table has no %s" % ", ".join(titles))
    return out


HEAD = "// Written by tools/port_tilerpg.py from the Python TileRPG%s: change that instead.\n"


def write(path, text):
    with open(os.path.join(OUT, path), "w", encoding="utf-8") as fh:
        fh.write(text)


def main(src):
    src = os.path.abspath(src)
    os.makedirs(os.path.join(OUT, "games"), exist_ok=True)
    rows = games(src)
    engine = [engine_tree(src, m) for m in ENGINE]
    wanted = asked_for(engine)
    trees = [game_tree(src, g, wanted) for g, _, _ in rows]
    methods, called = survey(engine + trees)
    text = "export const modules = {\n%s,\n};\n" % ",\n".join(ported(m, t, methods, called) for m, t in zip(ENGINE, engine))
    write("engine.js", HEAD % "'s engine (tilerpg/)" + port.imports(text, "../grognard/py.js") + text)
    with concurrent.futures.ProcessPoolExecutor(max(1, (os.cpu_count() or 4) - 2)) as pool:
        for g, text in pool.map(one_game, [(src, g, wanted, engine) for g, _, _ in rows]):
            write("games/%s.js" % g, HEAD % (" game " + g) + text)
        lines = pool.map(listed, [(src, *r) for r in rows])
        write("index.js", HEAD % " games" + "export const games = [\n" + "".join("  %s,\n" % port.js(r) for r in lines) + "];\n")
    for old in os.listdir(os.path.join(OUT, "games")):
        if old[:-3] not in [r[0] for r in rows]:
            os.remove(os.path.join(OUT, "games", old))
            print("removed games/" + old)
    print("%d games" % len(rows))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else SOURCE)
