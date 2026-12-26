#!/bin/sh
# Build the JavaScript edition of "Learn RetroUI Builder in 24 Hours" (needs pandoc 3) into the
# browser desktop, which puts it on its disk.  Usage: sh build.sh [output.epub]
# Check the examples first with: node ../../pwa/tools/check_books.mjs builder
# Afterwards: python3 ../../pwa/tools/make_sw.py
cd "$(dirname "$0")"
OUT="${1:-../../pwa/books/builder.epub}"
mkdir -p "$(dirname "$OUT")"
pandoc 01_part1.md 02_part2.md 03_part3.md 04_part4.md -o "$OUT" \
  --from markdown+fenced_divs+backtick_code_blocks+fenced_code_attributes \
  --to epub3 --toc --toc-depth=2 --split-level=1 \
  --epub-cover-image=cover.png --css=style.css
