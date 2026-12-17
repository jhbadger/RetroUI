#!/bin/sh
# Build "Learn MagicDeck in 24 Hours" (needs pandoc 3).  Usage: sh build.sh [output.epub]
cd "$(dirname "$0")"
OUT="${1:-Learn_MagicDeck_in_24_Hours.epub}"
python3 check_book.py || exit 1
pandoc 01_part1.md 02_part2.md 03_part3.md 04_part4.md -o "$OUT" \
  --from markdown+fenced_divs+backtick_code_blocks+fenced_code_attributes \
  --to epub3 --toc --toc-depth=2 --split-level=1 \
  --epub-cover-image=cover.png --css=style.css
