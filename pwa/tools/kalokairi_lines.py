#!/usr/bin/env python3
"""Writes kalokairi_lines.json: all the Greek that Kalokairi says aloud.

    python3 tools/kalokairi_lines.py [../tilerpgs]           # after changing the game
    python3 tools/kalokairi_lines.py [../tilerpgs] --check   # is it up to date, and all there?

It is for record_kalokairi.py, which can then run on a computer without the
Python games.  The list has every line as the game hands it to its voice, for a
boy and a girl, by each of the Greek names and from each of the places one can be
from; beside a line, what to read instead, where that is not the line itself
(capitals have no accents, and would be read wrongly).  --check also plays the
whole game a few times, without a window, and says what it spoke that isn't there.
"""
import ast
import concurrent.futures
import json
import os
import re
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.dont_write_bytecode = True
import port_tilerpg as port  # noqa: E402

LINES, SUMMERS = os.path.join(HERE, "kalokairi_lines.json"), 12


def key(text):
    """A line as tilerpg/voice.js looks it up."""
    return re.sub(r"\s+", " ", re.sub(r"[«»_\[\]←→↑↓]", " ", text)).strip()


def said_by_name(src):
    """The Greek written into the game's own code: what utter() is given, and self.last."""
    with open(os.path.join(src, "kalokairi"), encoding="utf-8") as fh:
        tree = ast.parse(fh.read())
    for n in ast.walk(tree):
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr == "utter" and len(n.args) > 1:
            said = n.args[1]
        elif isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Attribute) and n.targets[0].attr == "last" and isinstance(n.value, ast.Tuple):
            said = n.value.elts[1]
        else:
            continue
        for s in ast.walk(said):
            if isinstance(s, ast.Constant) and isinstance(s.value, str) and "%" not in s.value:
                yield s.value


def script(m, rows):
    """(line, what to read) for a lesson's script."""
    for s in rows:
        kind = s[0]
        if kind == "s":
            yield s[2], None
        elif kind == "w":
            for gr, _, _ in s[1]:
                yield gr, None
        elif kind in ("L", "L1"):
            for ch in s[1]:
                capital, small, name = m.LETTER[ch][:3]
                yield m.LETTER[ch][4], None
                yield "%s  %s" % (capital, small), name
        elif kind == "read":
            for caps, low, _ in s[1]:
                yield low, None
                yield caps, low
        elif kind == "p":
            what, opts, ok = s[1], s[2], s[3]
            yield what, what.replace("___", " ... ")
            if "___" in what:
                for part in opts[ok].split(", "):
                    what = what.replace("___", part, 1)
                yield what, None
        elif kind == "b" or kind == "t":
            yield s[1], None
        elif kind == "r":
            yield s[1], None
            yield s[5][0], None
            yield s[6][0], None


def everything(m, src):
    """(line, what to read), before the names are put in."""
    for ch in m.CHAPTERS + [{"steps": [m.GOODBYE]}]:
        for st in ch["steps"]:
            yield from script(m, list(st["script"]) + list(st["end"]))
            for goal in st["hunt"]:
                yield goal["say"][0], None
                if "re" in goal:
                    yield goal["re"][0], None
                if "r" in goal:
                    what, opts, ok, yes, no = goal["r"]
                    yield from script(m, [("r", what, opts, ok, None, yes, no)])
    yield from script(m, [("L", "".join(m.LETTER))])
    for gr in m.WORDS:
        yield gr, None
        yield re.sub("^(ο|η|το) ", "", gr), None      # (spelt out, it is without its article)
    for gr, _ in m.THINGS.values():
        yield gr, None
        yield "Όχι, αυτό είναι %s." % gr, None
    for role in m.ROLES.values():
        yield "Πίσω: %s." % role[0], None
    for rows in m.CHAT.values():
        for gr, _ in rows:
            yield gr, None
    for gr, _ in m.HOW_REPLY:
        yield gr, None
    for rows in m.SHOP.values():                       # (what buy_menu makes of them)
        for _, gr, _, price in rows:
            yield "Θέλω %s παρακαλώ" % gr, None
            yield "Ορίστε! Κάνει %s ευρώ." % m.COUNT[price], None
            yield "«%s ευρώ»" % m.cap(m.COUNT[price]), None
    for n in m.COUNT:
        yield n, None
    yield "Είκοσι τέσσερα βότσαλα! Όλο το αλφάβητο!", None     # (from pebble)
    for gr in said_by_name(src):
        yield gr, None


def lines(m, src):
    """{line: what to read, or None}, with every name, for him and for her."""
    out, g = {}, m.headless_game(1)
    for line, read in dict.fromkeys(everything(m, src)):
        for sex in "MF":
            for i in range(len(m.NAMES)):
                for place in m.FROM:
                    g.p = dict(g.p, sex=sex, greek=i, **{"from": place})
                    k = key(g.fill(line))
                    if any(m.is_greek(c) for c in k) and (k not in out or not read):
                        out[k] = key(g.fill(read)) if read else None
                    if "{from}" not in line:
                        break
                if not re.search(r"\{(me|Me|ME)\}", line):
                    break
    # Capitals have no accents, without which a word is read wrongly: find them elsewhere.
    accents = {"ιατρειο": "ιατρείο", "ειπες": "είπες"}
    for text in list(out) + [r for r in out.values() if r]:
        for w in re.findall(r"\w+", text):
            if not w.isupper():
                accents.setdefault(m.deaccent(w.lower()), w.lower())
    for k, read in out.items():
        said = read or k
        if said.isupper():
            said = re.sub(r"\w+", lambda w: accents.get(w[0].lower(), w[0].lower()), said)
        if re.search("[A-Za-z]", said):         # English, with some Greek in it: only that
            said = re.sub(r"\([^)]*[A-Za-z][^)]*\)", "", said)
            said = " ... ".join(p.strip(" ,'\"“”‘’:-") for p in re.findall(r"[\u0370-\u03ff\u1f00-\u1fff][^A-Za-z]*", said))
        out[k] = said if said != k else None
    return dict(sorted(out.items()))


def summer(job):
    """What the game speaks, played right through from this seed."""
    src, seed = job
    m, spoken = port.load(src, "kalokairi"), set()

    class Listening(m.Mute):
        def speak(self, text):
            if any(m.is_greek(c) for c in text):
                spoken.add(key(text))
    m.Mute, again = Listening, m.Game.lesson_next

    def lesson_next(self):         # ask for everything a second time, too
        again(self)
        if self.ls and 0 <= self.ls["i"] < len(self.ls["q"]):
            self.lesson_again()
    m.Game.lesson_next = lesson_next
    m.random.seed(seed)
    with tempfile.TemporaryDirectory() as d:
        m.SAVE_FILE = os.path.join(d, "save.json")
        m.extras(m.play_summer(seed, "FM"[seed % 2], [0.95, 0.6, 0.3][seed % 3]))
    return spoken


def main(args):
    src = os.path.abspath(next((a for a in args if a[0] != "-"), port.SOURCE))
    found = lines(port.load(src, "kalokairi"), src)
    text = json.dumps(found, ensure_ascii=False, indent=0) + "\n"
    if "--check" not in args:
        with open(LINES, "w", encoding="utf-8") as fh:
            fh.write(text)
        print("%d lines" % len(found))
        return 0
    with open(LINES, encoding="utf-8") as fh:
        same = fh.read() == text
    print("The list is up to date." if same else "The list is out of date: run tools/kalokairi_lines.py")
    with concurrent.futures.ProcessPoolExecutor(max(1, (os.cpu_count() or 4) // 2)) as pool:
        spoken = set().union(*pool.map(summer, [(src, seed) for seed in range(SUMMERS)]))
    gone = sorted(spoken - set(found))
    print("%d different lines spoken in %d summers; %d not in the list" % (len(spoken), SUMMERS, len(gone)))
    for t in gone[:40]:
        print("   ", t)
    return int(not same or bool(gone))


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
