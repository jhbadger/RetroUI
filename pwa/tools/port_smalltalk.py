#!/usr/bin/env python3
"""Bring mini-smalltalk (github.com/jhbadger/mini-smalltalk) to the browser desktop.

    python3 pwa/tools/port_smalltalk.py [folder]        (without one: ~/lib/src/mini-smalltalk)
    python3 pwa/tools/make_sw.py

It writes, in pwa/js/apps/smalltalk/:

    system.zip          the Smalltalk: kernel*.st, tutorial.st and packages/ as they are, and web.st from here
    st.mjs, st.wasm     the virtual machine: mini-smalltalk's own C, with web.c from here in place of its windows

The second needs Emscripten (emcc on the PATH, or its folder in $EMSCRIPTEN), and is only made again when the C has
changed.  Without Emscripten a change to the Smalltalk alone still goes through.  With --check it changes nothing, and
says whether anything needs to be made again.
"""
import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
TO = HERE.parent / "js" / "apps" / "smalltalk"
MACHINE = ["object", "lex", "parse", "compiler", "fileio", "bignum", "image"]  # web.c includes prims.c and interp.c
C_FILES = [f"{n}.c" for n in MACHINE] + ["prims.c", "interp.c", "st.h", "lex.h", "ast.h"]
FLAGS = ["-O3", "-sMEMORY64=2", "-sMODULARIZE", "-sEXPORT_ES6", "-sENVIRONMENT=worker,node", "-sALLOW_MEMORY_GROWTH", "-sINITIAL_MEMORY=32MB", "-sSTACK_SIZE=4MB",
         "-sFORCE_FILESYSTEM", "-sFS_DEBUG", "-sEXPORTED_RUNTIME_METHODS=FS,ccall,HEAPU8,ENV", "-sINCOMING_MODULE_JS_API=wasmBinary,print,printErr",
         "-Wno-unused-result", "-Wno-deprecated"]


def digest(pairs):
    d = hashlib.sha256()
    for name, data in pairs:
        d.update(name.encode() + b"\0" + hashlib.sha256(data).digest())
    return d.hexdigest()[:16]


def smalltalk(source):
    """What goes into system.zip: [name, bytes]."""
    out = [("LICENSE", (source / "LICENSE").read_bytes()), ("web.st", (HERE / "smalltalk" / "web.st").read_bytes())]
    for path in [*source.glob("kernel[0-9]*.st"), source / "tutorial.st", *(source / "packages").rglob("*"), *(source / "examples").rglob("*")]:
        if path.is_file() and not any(p.startswith(".") for p in path.relative_to(source).parts):
            out.append((path.relative_to(source).as_posix(), path.read_bytes()))
    return sorted(out)


def write_zip(parts, mark):
    """`made` is when the Smalltalk last changed: an st.image from before that is not used."""
    with zipfile.ZipFile(TO / "system.zip", "w") as z:
        for name, data in [*parts, ("made", str(int(time.time())).encode()), ("mark", mark.encode())]:
            z.writestr(zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0)), data, zipfile.ZIP_DEFLATED, 9)


def old_mark():
    try:
        with zipfile.ZipFile(TO / "system.zip") as z:
            return z.read("mark").decode()
    except (OSError, KeyError, zipfile.BadZipFile):
        return ""


def compiler():
    folder = os.environ.get("EMSCRIPTEN")
    return shutil.which("emcc", path=folder) if folder else shutil.which("emcc")


def build(source, mark):
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run([compiler(), *FLAGS, "-I", str(source), *[str(source / f"{n}.c") for n in MACHINE], str(HERE / "smalltalk" / "web.c"), "-o", f"{tmp}/st.mjs"], check=True, cwd=tmp)
        for name in ("st.mjs", "st.wasm"):
            shutil.copyfile(f"{tmp}/{name}", TO / name)
    (HERE / "smalltalk" / "built.json").write_text(json.dumps({"c": mark}) + "\n")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    source, check = Path(args[0] if args else "~/lib/src/mini-smalltalk").expanduser().resolve(), "--check" in sys.argv
    if not (source / "kernel1.st").is_file():
        sys.exit(f"There is no kernel1.st in {source}")
    parts = smalltalk(source)
    st = digest(parts)
    c = digest([(n, (source / n).read_bytes()) for n in C_FILES] + [("web.c", (HERE / "smalltalk" / "web.c").read_bytes()), ("flags", " ".join(FLAGS).encode())])
    try:
        same_c = json.loads((HERE / "smalltalk" / "built.json").read_text())["c"] == c and (TO / "st.wasm").exists()
    except (OSError, ValueError, KeyError):
        same_c = False
    same_st = old_mark() == st
    if check:
        print("The Smalltalk is up to date." if same_st else "The Smalltalk has changed.", "So is the C." if same_c and same_st else "The C is up to date." if same_c else "The C has changed.")
        sys.exit(not (same_st and same_c))
    TO.mkdir(exist_ok=True)
    if not same_st:
        write_zip(parts, st)
    print(f"system.zip: {len(parts)} files, {(TO / 'system.zip').stat().st_size // 1024} KB{', as it was' if same_st else ''}")
    if same_c:
        print("st.wasm: as it was")
    elif not compiler():
        sys.exit("st.wasm: NOT made again, though the C has changed.  That needs Emscripten: brew install emscripten, or https://emscripten.org")
    else:
        build(source, c)
        print(f"st.wasm: {(TO / 'st.wasm').stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
