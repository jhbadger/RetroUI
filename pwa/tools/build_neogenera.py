#!/usr/bin/env python3
"""Makes the system that NeoGenera on the browser desktop runs, from NeoGenera itself.

    python3 pwa/tools/build_neogenera.py [FOLDER]           # after any change to NeoGenera's Lisp
    python3 pwa/tools/build_neogenera.py [FOLDER] --check   # only say whether it is up to date
    python3 pwa/tools/build_neogenera.py [FOLDER] --force   # make it again anyway

FOLDER is where NeoGenera is: $NEOGENERA, a folder NeoGenera next to retroui's, or
~/lib/src/NeoGenera, if none is given.  Nothing in it is changed, and none of its Lisp is
copied into retroui: the browser's kernel (js/apps/neogenera/) loads the same heap image
as NeoGenera's own.

If build/neogenera.img there is newer than all of the Lisp, it is used as it is.
Otherwise a copy of the folder in ~/.cache/retroui/neogenera is built with `make world`,
which needs a C compiler and a minute or two; the next time only what changed is copied.

What is written is pwa/neogenera/neogenera.world, which is not in git: the line
RETROWORLD1, eight hexadecimal digits (the length of what follows), JSON that says what it
was made from, and the image, gzipped.
"""
import gzip
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time

PWA = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORLD = os.path.join(PWA, "neogenera", "neogenera.world")
CACHE = os.path.join(os.environ.get("XDG_CACHE_HOME") or os.path.expanduser("~/.cache"), "retroui", "neogenera")
MAGIC, IMAGE = b"RETROWORLD1\n", os.path.join("build", "neogenera.img")
# what goes into the image: all there is with the Lisp (some of it is read in from files of other kinds) and the manual
LISP = re.compile(r"(lisp|docs/manual)/(?!.*(^|/)\.).+(?<!~)")
KERNEL = re.compile(r"src/.+\.(c|h|inc)|Makefile")


def find(given):
    """NeoGenera's folder."""
    places = [given] if given else [os.environ.get("NEOGENERA"), os.path.join(PWA, "..", "..", "NeoGenera"), "~/lib/src/NeoGenera"]
    for p in places:
        p = p and os.path.abspath(os.path.expanduser(p))
        if p and os.path.isfile(os.path.join(p, "lisp", "sources.lisp")):
            return p
    sys.exit("NeoGenera is not in %s: say where it is." % " or ".join(p for p in places if p))


def sources(folder, wanted):
    """The files of FOLDER that match, as sorted relative names."""
    out = []
    for top in ("lisp", "docs/manual", "src"):
        for d, _, names in os.walk(os.path.join(folder, top)):
            out += [os.path.relpath(os.path.join(d, n), folder).replace(os.sep, "/") for n in names]
    return sorted(n for n in out + ["Makefile"] if wanted.fullmatch(n))


def digest(folder):
    """Changes whenever the Lisp does."""
    h = hashlib.sha256()
    for name in sources(folder, LISP):
        with open(os.path.join(folder, name), "rb") as fh:
            h.update(name.encode() + b"\0" + hashlib.sha256(fh.read()).digest())
    return h.hexdigest()


def current(folder):
    """Is the image in FOLDER newer than all it is made from?"""
    image = os.path.join(folder, IMAGE)
    if not os.path.exists(image):
        return False
    made = os.path.getmtime(image)
    return all(os.path.getmtime(os.path.join(folder, n)) <= made for n in sources(folder, LISP) + sources(folder, KERNEL))


def build(folder):
    """Build a copy of FOLDER; gives the copy."""
    os.makedirs(CACHE, exist_ok=True)
    wanted = set(sources(folder, LISP) + sources(folder, KERNEL))
    for name in set(sources(CACHE, LISP) + sources(CACHE, KERNEL)) - wanted if os.path.exists(os.path.join(CACHE, "Makefile")) else ():
        os.remove(os.path.join(CACHE, name))
    for name in wanted:
        old, new = os.path.join(folder, name), os.path.join(CACHE, name)
        if os.path.exists(new):
            with open(old, "rb") as a, open(new, "rb") as b:
                if a.read() == b.read():
                    continue
        os.makedirs(os.path.dirname(new), exist_ok=True)
        shutil.copyfile(old, new)
    if not current(CACHE):
        print("Building NeoGenera in %s (a minute or two)..." % CACHE, flush=True)
        log = os.path.join(CACHE, "build.log")
        with open(log, "w") as fh:
            done = subprocess.run(["make", "world"], cwd=CACHE, stdout=fh, stderr=subprocess.STDOUT)
        if done.returncode:
            with open(log, errors="replace") as fh:
                sys.exit("".join(fh.readlines()[-15:]) + "NeoGenera could not be built: all of it is in " + log)
    return CACHE


def try_it(image):
    """Start the image on the JavaScript kernel, if there is a node to do it with."""
    node = shutil.which("node")
    if not node:
        return print("(There is no node here, so this was not tried on the JavaScript kernel.)")
    r = subprocess.run([node, "--stack-size=4000", os.path.join(PWA, "tools", "neogenera.mjs"), "-i", image, "--no-toplevel",
                        "--eval", '(list (length (list-all-packages)) (eval (quote (let ((x 20)) (+ x 22)))))'], capture_output=True, text=True)
    lacks = "primitives this kernel lacks" in r.stderr
    if r.returncode or lacks or not re.search(r"\(\d+ 42\)", r.stdout):
        print((r.stderr or r.stdout).strip()[-1500:])
        if not lacks:
            sys.exit("The image does not start on the JavaScript kernel, so nothing was written.")
        print("NeoGenera's C kernel has something new: js/apps/neogenera/ needs it too.  The rest works.")


def made_from():
    """What the .world file here says about itself, or {}."""
    try:
        with open(WORLD, "rb") as fh:
            if fh.read(len(MAGIC)) == MAGIC:
                return json.loads(fh.read(int(fh.read(8), 16)))
    except (OSError, ValueError):
        pass
    return {}


def main():
    args = sys.argv[1:]
    if "-h" in args or "--help" in args:
        return print(__doc__)
    folder = find(next((a for a in args if not a.startswith("-")), None))
    lisp = digest(folder)
    if made_from().get("lisp") == lisp and "--force" not in args:
        return print("The browser's NeoGenera is up to date with %s." % folder)
    if "--check" in args:
        print("The Lisp in %s has changed: run tools/build_neogenera.py" % folder if made_from() else "There is no system for the browser yet: run tools/build_neogenera.py")
        sys.exit(1)
    where = folder if current(folder) else build(folder)
    image = os.path.join(where, IMAGE)
    try_it(image)
    with open(image, "rb") as fh:
        data = fh.read()
    git = subprocess.run(["git", "-C", folder, "log", "-1", "--format=%h, %ad", "--date=format:%-d %b %Y"], capture_output=True, text=True)
    head = {"lisp": lisp, "commit": git.stdout.strip(), "made": int(time.time()), "size": len(data)}
    text = json.dumps(head).encode()
    os.makedirs(os.path.dirname(WORLD), exist_ok=True)
    with open(WORLD + ".new", "wb") as fh:
        fh.write(MAGIC + b"%08x" % len(text) + text + gzip.compress(data, 9, mtime=0))
    os.replace(WORLD + ".new", WORLD)
    print("Wrote %s (%.1f MB) from %s." % (os.path.relpath(WORLD), os.path.getsize(WORLD) / 1e6, image))


if __name__ == "__main__":
    main()
