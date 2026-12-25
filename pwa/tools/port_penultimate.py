#!/usr/bin/env python3
"""Writes js/apps/penultimate/ from the Python role-playing game Penultimate.

    python3 tools/port_penultimate.py [../penultimate/penultimate]

The world, the people, the rules and what is drawn become game.js, by way of
port_grognard.py's translator; the tiles become one picture in tiles.js.  What
the Python game has for the desktop (its Tk and Kivy windows, sound players,
gamepad reader, saved file) is left out: js/apps/penultimate.js has the
browser's own, handed to the game as the module "shell".

Like port_grognard.py, this stops with the line number at any Python it doesn't
know.  tools/check_penultimate.py checks the result against Python.
"""
import ast
import base64
import importlib.machinery
import importlib.util
import os
import re
import struct
import sys
import zlib

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import port_grognard as port  # noqa: E402

OUT = os.path.join(port.PWA, "js", "apps", "penultimate")
SOURCE = os.path.expanduser("~/lib/src/penultimate/penultimate")

# Parts of the program that belong to the desktop, not the game.
SKIP = set("""home_dir HOME_DIR SAVE_FILE MUSIC_CACHE CommandPlayer MediaPlayer MixerPlayer find_player FONTS STD_FONTS tkf init_fonts
set_fonts TkScreen TkShell KV load_kivy kivy_rgba kivy_markup KivyFonts png_pixels KivyScreen KIVY_KEYS KIVY_CHARS KivyShell
build_android set_window_icon selftest main""".split())
SKIP_LIKE = re.compile(r"icon_|ICON_|ANDROID_")
# Found in js/apps/penultimate.js (or, for the checker, in check_penultimate.mjs).
BROWSER = ["ANDROID", "Gamepad", "Sound", "TILE_PNG", "load_saved", "pack_bits", "unpack_bits", "write_saved"]
# How the Sound class makes the effects; playing them is the browser's business.
MAKER = {"tone", "noise", "synthesize"}
# What the help says that isn't so in a browser.
WORDS = [("Ctrl-Q / Cmd-Q      quit (the game is saved)\n", "Closing the window  quits (the game is saved)\n"),
         ("Gamepad (Linux, Steam Deck): ", "Gamepad: ")]


port.MODULES.add("time")


class Porter(port.Porter):
    def s_ImportFrom(self, s):
        for a in s.names:
            self.put("%s = $req(%s).%s;" % (port.name(a.name), port.js(s.module), a.name))


class Tidy(ast.NodeTransformer):
    """Puts what the translator doesn't know into words that it does."""

    def __init__(self):
        self.saved = 0

    def visit_BinOp(self, n):
        self.generic_visit(n)
        if isinstance(n.op, ast.LShift) and isinstance(n.left, ast.Constant) and isinstance(n.right, ast.Constant):
            return ast.copy_location(ast.Constant(n.left.value << n.right.value), n)    # (JavaScript's go no further than 31 bits)
        return n

    def visit_FunctionDef(self, n):
        self.generic_visit(n)
        if [ast.unparse(d) for d in n.decorator_list] == ["staticmethod"]:
            n.decorator_list = []
            n.args.args.insert(0, ast.arg("_self"))
        return n

    def visit_Try(self, n):
        self.generic_visit(n)
        if ast.unparse(n.body[0]) == "with open(SAVE_FILE, 'w') as f:\n    json.dump(data, f)":
            self.saved += 1
            return ast.copy_location(ast.Expr(ast.Call(ast.Name("write_saved", ast.Load()), [ast.Name("data", ast.Load())], [])), n)
        return n


def names_of(s):
    if isinstance(s, ast.Assign):
        return [n for t in s.targets for n in port.targets(t, [])]
    return [s.name] if isinstance(s, (ast.FunctionDef, ast.ClassDef)) else []


def tree_of(path):
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    for old, new in WORDS:
        if text.count(old) != 1:
            sys.exit("The help no longer says %r" % old)
        text = text.replace(old, new)
    tree, body = ast.parse(text), []
    for s in tree.body:
        names = names_of(s)
        if isinstance(s, (ast.Import, ast.ImportFrom, ast.Try, ast.If, ast.Expr)) or any(n in SKIP or SKIP_LIKE.match(n) for n in names):
            continue
        if isinstance(s, ast.Assign) and not names:         # Key.__doc__ = ...
            continue
        if names == ["Sound"]:
            s.name = "SoundMaker"
            s.body = [x for x in s.body if getattr(x, "name", None) in MAKER]
            if len(s.body) != len(MAKER):
                sys.exit("Sound has no %s" % ", ".join(MAKER))
        elif any(n in BROWSER for n in names):
            continue
        body.append(s)
    head = "import math, random, re, time\nfrom collections import namedtuple, deque\nfrom shell import %s\n" % ", ".join(BROWSER)
    tidy = Tidy()
    tree = tidy.visit(ast.Module(ast.parse(head).body + body, []))
    if tidy.saved != 1:
        sys.exit("Game.save doesn't write its file as it used to")
    return ast.fix_missing_locations(tree)


def ported(module, tree, methods, called):
    return "%s($req, $M) {\n%s\n}" % (module, Porter(module, tree, methods, called).run())


def survey(trees):
    methods, called = port.survey(trees)
    return methods | {"play", "tick"}, called


def png(w, h, rgba):
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))
    raw = b"".join(b"\0" + bytes(rgba[y * w * 4:(y + 1) * w * 4]) for y in range(h))
    out = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    return "data:image/png;base64," + base64.b64encode(out).decode()


def tiles(path):
    """tiles.js: every tile in a row of one picture; under each piece of
    terrain its dark twin, for places remembered; and terrain's average colours."""
    sys.dont_write_bytecode = True
    loader = importlib.machinery.SourceFileLoader("penultimate", path)
    mod = importlib.util.module_from_spec(importlib.util.spec_from_loader("penultimate", loader))
    loader.exec_module(mod)
    names, avg = list(mod.TILE_PNG), {}
    w = 16 * len(names)
    sheet = bytearray(w * 32 * 4)
    for i, n in enumerate(names):
        tw, th, px = mod.png_pixels("".join(mod.TILE_PNG[n]))
        if (tw, th) != (16, 16):
            sys.exit("%s is not 16 by 16" % n)
        for y in range(16):
            at = (y * w + i * 16) * 4
            sheet[at:at + 64] = px[y * 64:(y + 1) * 64]
        if n.split("@")[0] in mod.SPRITES:
            continue
        for y in range(16):
            at = ((y + 16) * w + i * 16) * 4
            sheet[at:at + 64] = bytes(255 if k % 4 == 3 else int(v * 0.38) for k, v in enumerate(px[y * 64:(y + 1) * 64]))
        avg[n] = "#%02x%02x%02x" % tuple(sum(px[c::4]) // 256 for c in range(3))
    return "export const names = %s;\nexport const avg = %s;\nexport const sheet = %s;\n" % (port.js(names), port.js(avg), port.js(png(w, 32, sheet)))


HEAD = "// Written by tools/port_penultimate.py from the Python game Penultimate: change that instead.\n"


def main(path):
    path = os.path.abspath(path)
    tree = tree_of(path)
    text = "export const modules = {\n%s,\n};\n" % ported("penultimate", tree, *survey([tree]))
    os.makedirs(OUT, exist_ok=True)
    for name, body in (("game.js", port.imports(text, "../grognard/py.js") + text), ("tiles.js", tiles(path))):
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as fh:
            fh.write(HEAD + body)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else SOURCE)
