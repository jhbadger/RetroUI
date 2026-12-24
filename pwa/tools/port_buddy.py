#!/usr/bin/env python3
"""Draws the Desktop Buddy characters for the browser, from demo_buddy.py.

    python3 pwa/tools/port_buddy.py          (from the root of the repository)

Every pose is drawn once into pwa/buddy/NAME.png, a sheet of frames, and
pwa/js/apps/buddy-data.js says which frames make up which movement.
"""
import json
import os
import sys

os.environ["RETROUI_STUB"] = "1"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, ROOT)
import demo_buddy as b      # noqa: E402

ACROSS = 12


def main():
    out = {}
    os.makedirs(os.path.join(ROOT, "pwa", "buddy"), exist_ok=True)
    for key, ch in b.CHARACTERS.items():
        frames, anims = [], {}

        def number(pm):
            if pm.rows not in frames:
                frames.append(pm.rows)
            return frames.index(pm.rows)

        for name, poses in ch.anims.items():
            steps, at = [], 0
            for _, ms in poses:
                pair = [number(ch.draw(ch.pose_for(name, at, side), 1 if ch.flips else side))
                        for side in (1, -1)]
                steps.append([*pair, ms])
                at += ms
            anims[name] = steps
        down = -(-len(frames) // ACROSS)
        sheet = b.Pixmap(ACROSS * ch.w, down * ch.h)
        for i, rows in enumerate(frames):
            for y, r in enumerate(rows):
                x = i % ACROSS * ch.w
                sheet.rows[i // ACROSS * ch.h + y][x:x + ch.w] = r
        with open(os.path.join(ROOT, "pwa", "buddy", key + ".png"), "wb") as f:
            f.write(sheet.png())
        out[key] = dict(title=ch.title, w=ch.w, h=ch.h, scale=ch.scale, flips=ch.flips, play=ch.play,
                        anims=anims, lines=ch.lines)
    with open(os.path.join(ROOT, "pwa", "js", "apps", "buddy-data.js"), "w", encoding="utf-8") as f:
        f.write("// Made by tools/port_buddy.py from demo_buddy.py.  Do not edit.\n"
                "// A step is [frame facing right, frame facing left, milliseconds].\n"
                "export const ACROSS = %d;\nexport const CHARACTERS = %s;\n"
                % (ACROSS, json.dumps(out, ensure_ascii=False, separators=(",", ":"))))


if __name__ == "__main__":
    main()
