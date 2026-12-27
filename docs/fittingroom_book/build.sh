#!/usr/bin/env bash
# Builds Aya Kimura's Guide to the Fitting Room, into the web desktop's books.
# Needs pandoc.  Run pwa/tools/make_sw.py afterwards.
set -euo pipefail
cd "$(dirname "$0")"
pandoc [0-9][0-9].md -f markdown+smart -t epub3 --metadata-file metadata.yaml \
  --css style.css --epub-cover-image cover.jpg --toc --toc-depth=1 --split-level=1 \
  -o ../../pwa/books/fittingroom.epub
