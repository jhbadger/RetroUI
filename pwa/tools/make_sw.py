#!/usr/bin/env python3
"""Writes the list of files, and a version made from what is in them, into sw.js.

    python3 tools/make_sw.py           # after any change, before putting it on a server
    python3 tools/make_sw.py --check   # only say whether it is up to date
"""
import hashlib
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WANTED = (".html", ".js", ".mjs", ".css", ".png", ".webmanifest", ".epub", ".zip", ".z3", ".wasm")


def files():
    """Every file the page may ask for, as addresses."""
    out = []
    for folder, folders, names in os.walk(ROOT):
        folders[:] = sorted(f for f in folders if not f.startswith((".", "_")) and f != "tools")
        for name in sorted(names):
            path = os.path.relpath(os.path.join(folder, name), ROOT).replace(os.sep, "/")
            if path.endswith(WANTED) and not name.startswith(".") and path != "sw.js":
                out.append("./" if path == "index.html" else path)
    return sorted(out)


def worker():
    """The text of sw.js as it should be."""
    with open(os.path.join(ROOT, "sw.js"), encoding="utf-8") as fh:
        text = fh.read()
    names, digest = files(), hashlib.sha256()
    for name in names:
        with open(os.path.join(ROOT, "index.html" if name == "./" else name), "rb") as fh:
            digest.update(name.encode() + b"\0" + hashlib.sha256(fh.read()).digest())
    # the worker's own code counts too
    digest.update(re.sub(r"^const (VERSION|FILES) = .*?;$", "", text, flags=re.M | re.S).encode())
    listing = "[\n" + "".join("  %s,\n" % json.dumps(n) for n in names) + "]"
    text = re.sub(r'^const VERSION = .*?;$', 'const VERSION = "%s";' % digest.hexdigest()[:12], text, count=1, flags=re.M)
    return re.sub(r"^const FILES = \[.*?\];$", lambda m: "const FILES = %s;" % listing, text, count=1, flags=re.M | re.S)


if __name__ == "__main__":
    path = os.path.join(ROOT, "sw.js")
    with open(path, encoding="utf-8") as fh:
        old = fh.read()
    new = worker()
    if "--check" in sys.argv:
        print("sw.js is up to date." if new == old else "sw.js is out of date: run tools/make_sw.py")
        sys.exit(new != old)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(new)
    print("sw.js: %d files, %s" % (len(files()), "changed" if new != old else "no change"))
