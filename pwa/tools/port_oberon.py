#!/usr/bin/env python3
"""Bring what the Terminal's obc needs from the original Oberon transpiler (github.com/jhbadger/oberon-transpiler):
its modules, and the samples that a browser can run.

    python3 pwa/tools/port_oberon.py [folder]        (without one: ~/lib/src/oberon-transpiler)
    python3 pwa/tools/make_sw.py

It writes pwa/js/apps/oberon/oberon.zip.  The compiler itself, and the modules that the original has in C
(Out, In, Strings, Files, Terminal and so on), are JavaScript in that folder, and are not made by this.
"""
import re
import sys
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
TO = HERE / "js" / "apps" / "oberon" / "oberon.zip"
FOLDERS = {"Modules": ["*.mod"], "examples": ["*.mod", "enzyme.dbf", "ostar-thesaurus.txt", "*.chat"], "zil": ["*.zil", "*.z3"], "clj": ["*.clj"], "bas": ["*.bas"]}


def missing():
    """The modules that cannot be had in a browser: library.js names them."""
    text = (HERE / "js" / "apps" / "oberon" / "library.js").read_text(encoding="utf-8")
    return set(re.findall(r"(\w+):", re.search(r"NOT_HERE = \{(.*?)\n?\};", text, re.S).group(1)))


def imports(path):
    text = re.sub(r"\(\*.*?\*\)", " ", path.read_text(encoding="utf-8", errors="replace"), flags=re.S)
    m = re.search(r"\bIMPORT\b(.*?);", text, re.S)
    return [part.split(":=")[-1].strip() for part in m.group(1).split(",")] if m else []


def main():
    source = Path(sys.argv[1] if len(sys.argv) > 1 else "~/lib/src/oberon-transpiler").expanduser()
    if not (source / "Modules").is_dir():
        sys.exit(f"There is no Modules folder in {source}")
    cannot = missing()
    while True:  # and what imports those, and so on
        more = {p.stem for p in (source / "Modules").glob("*.mod") if cannot & set(imports(p))} - cannot
        if not more:
            break
        cannot |= more
    count, left = 0, []
    with zipfile.ZipFile(TO, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        def add(name, data):
            z.writestr(zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0)), data, zipfile.ZIP_DEFLATED, 9)
        add("LICENSE", (source / "LICENSE").read_bytes())
        for folder, kinds in FOLDERS.items():
            for path in sorted({p for kind in kinds for p in (source / folder).glob(kind)}):
                if path.suffix == ".mod" and (path.stem in cannot or cannot & set(imports(path))):
                    left.append(path.stem)
                    continue
                add(f"{folder}/{path.name}", path.read_bytes())
                count += 1
    print(f"{TO.name}: {count} files, {TO.stat().st_size // 1024} KB.  Left out, as a browser cannot run them: {', '.join(left)}")


if __name__ == "__main__":
    main()
