#!/usr/bin/env python3
"""Writes js/apps/appleblossom/game.js from the Python game Apple Blossom Village.

    python3 tools/port_appleblossom.py [../AppleBlossom/appleblossomvillage]

The valley, its people, the rules and all that is drawn become game.js, by way of
port_grognard.py's translator, with what port_tilerpg.py adds to it.  What the
Python game has for the desktop (its Tk and Kivy windows, sound players, gamepad
reader, saved file, app builders) is left out: js/apps/appleblossom.js has the
browser's own, handed to the game as the module "shell".

Like port_grognard.py, this stops with the line number at any Python it doesn't
know.  tools/check_appleblossom.py checks the result against Python.
"""
import ast
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import port_grognard as port  # noqa: E402
import port_tilerpg as tiles  # noqa: E402

OUT = os.path.join(port.PWA, "js", "apps", "appleblossom")
SOURCE = os.path.expanduser("~/lib/src/AppleBlossom/appleblossomvillage")

# Parts of the program that belong to the desktop, not the game.
SKIP = set("""home_dir HOME_DIR SAVE_FILE MUSIC_CACHE CommandPlayer MediaPlayer MixerPlayer find_player TkFonts TkShell TkScreen
KV load_kivy kivy_rgba kivy_markup KivyFonts KivyImage KivyScreen KivyShell KIVY_KEYS KIVY_CHARS RGBA rows_rgba TILE_CACHE_FORMAT
pack_bits unpack_bits tile_rgba save_tiles unpack_tiles display_layer_problems selftest build_android main""".split())
SKIP_LIKE = re.compile(r"icon_|ICON_|ANDROID_")
# Found in js/apps/appleblossom/shell.js (or, for the checker, in check_appleblossom.mjs).
BROWSER = ["ANDROID", "Gamepad", "Sound", "load_saved", "look_words", "write_saved"]
# How the Sound class makes the effects; playing them is the browser's business.
PLAYER = set("__init__ begin write synthesize_music tick stop_music play cached_music".split())


class Porter(tiles.Porter):
    def s_ImportFrom(self, s):
        for a in s.names:
            self.put("%s = $req(%s).%s;" % (port.name(a.name), port.js(s.module), a.name))


class Tidy(tiles.Tidy):
    faces = 0

    def visit_Call(self, n):
        n = super().visit_Call(n)
        if ast.unparse(n) == "repr(sorted(look.items()))":      # (where a face's curls start from: a list of tuples, to the letter)
            self.faces += 1
            return ast.copy_location(ast.parse("look_words(look)", mode="eval").body, n)
        return n

    def visit_Try(self, n):
        if ast.unparse(n.body[-1]) == "os.replace(tmp, SAVE_FILE)":
            self.saved += 1
            return ast.copy_location(ast.parse("write_saved(data)").body[0], n)
        return super().visit_Try(n)

    def visit_If(self, n):
        self.generic_visit(n)
        if ast.unparse(n.test) == "hasattr(self.screen, 'image_from_rgba')":    # (the pictures already packed are Kivy's)
            return n.orelse
        return n


# What the help says that isn't so in a browser.
WORDS = [("N  new game   Ctrl-Q / Cmd-Q  quit\n", "N  new game\nClosing the window saves the game.\n")]


def names_of(s):
    if isinstance(s, ast.AugAssign):
        return port.targets(s.target, [])
    return tiles.names_of(s)


def tree_of(path):
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    for old, new in WORDS:
        if text.count(old) != 1:
            sys.exit("The help no longer says %r" % old)
        text = text.replace(old, new)
    tree = ast.parse(text)
    body = []
    for s in tree.body:
        names = names_of(s)
        if isinstance(s, (ast.Import, ast.ImportFrom, ast.Try, ast.If)) or any(n in SKIP or SKIP_LIKE.match(n) for n in names):
            continue
        if isinstance(s, ast.Assign) and not names:         # Key.__doc__ = ...
            if not isinstance(s.targets[0], ast.Attribute):
                body.append(s)
            continue
        if isinstance(s, ast.Expr) and any(isinstance(n, ast.Name) and n.id in SKIP for n in ast.walk(s)):
            continue
        if names == ["Sound"]:
            s.name = "SoundMaker"
            s.body = [x for x in s.body if getattr(x, "name", None) not in PLAYER]
        elif any(n in BROWSER for n in names):
            continue
        body.append(s)
    head = "import math, random, re, time\nfrom collections import namedtuple, deque\nfrom shell import %s\n" % ", ".join(BROWSER)
    tidy = Tidy()
    tree = tidy.visit(ast.Module(ast.parse(head).body + body, []))
    if tidy.saved != 1:
        sys.exit("Game.save doesn't write its file as it used to")
    if tidy.faces != 1:
        sys.exit("portrait() doesn't begin as it used to")
    return ast.fix_missing_locations(tree)


def ported(module, tree, methods, called):
    return "%s($req, $M) {\n%s\n}" % (module, Porter(module, tree, methods, called).run())


def survey(trees):
    methods, called = port.survey(trees)
    return methods | {"play", "tick", "begin"}, called - {"format"}


HEAD = "// Written by tools/port_appleblossom.py from the Python game Apple Blossom Village: change that instead.\n"


def main(path):
    tree = tree_of(os.path.abspath(path))
    text = "export const modules = {\n%s,\n};\n" % ported("appleblossom", tree, *survey([tree]))
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, "game.js"), "w", encoding="utf-8") as fh:
        fh.write(HEAD + port.imports(text, "../grognard/py.js") + text)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else SOURCE)
