#!/usr/bin/env python3
"""RetroUI demo: a word processor.

Fonts, sizes and styles (outline, shadow, superscript and subscript included),
rulers in the text that set margins, tabs, line spacing and alignment for the
paragraphs below them, pictures pasted from Easel and Drafting, find and
change, undo, multiple document windows, printing by way of PDF, and Open /
Save to HTML (keeps everything) or plain text.  All of it, including the Open /
Save dialogs, is drawn by the current theme.

Two things look plainer on screen than on paper: text aligned to both margins
shows its right edge ragged, and an outlined word at the end of a line may
break in the middle.

    python3 demo_writer.py [theme] [file]
    python3 demo_writer.py --build-app [DIR]     # macOS "RetroUI Writer.app"
"""

import base64
import collections
import copy
import html
import html.parser
import itertools
import json
import os
import re
import time
import tkinter as tk
import tkinter.font as tkfont

import retroui as ru
from retroui import bits as B
from retroui import deskacc
from retroui.bits import Bits

SERIF = ("New York", "Times New Roman", "Times", "Georgia", "Liberation Serif",
         "DejaVu Serif", "serif")
SIZES = B.FONT_SIZES
OBJECT = "\ufffc"                 # stands for a ruler or picture in plain text
GENERATOR = "RetroUI Writer"

# app icon: a page and a pencil
ICON = ru.Icon.pixel_art([
    "KKKKKKKKKKK......",
    "KWWWWWWWWWKK.....",
    "KWWWWWWWWWKWK....",
    "KWGGGGGGWWKKKK...",
    "KWWWWWWWWWWWWK...",
    "KWGGGGGGGGGGWK.K.",
    "KWWWWWWWWWWWWKKYK",
    "KWGGGGGGGGGGKYYK.",
    "KWWWWWWWWWWKYYK..",
    "KWGGGGGGGGKYYKK..",
    "KWWWWWWWWKYYKWK..",
    "KWGGGGGGKYYKGWK..",
    "KWWWWWWWKPKWWWK..",
    "KWGGGGGGKKWWWWK..",
    "KWWWWWWWWWWWWWK..",
    "KKKKKKKKKKKKKKK..",
], {"K": (0, 0, 0), "W": (255, 255, 255), "G": (120, 120, 120),
    "Y": (240, 200, 60), "P": (230, 150, 120)},
    plate=((235, 225, 200), (200, 185, 150)))
APP_OPTIONS = dict(name="RetroUI Writer", icon=ICON,
                   documents=[("HTML document", ["html", "htm"]),
                              ("Text document", ["txt"])])
NAV_KEYS = {"Left", "Right", "Up", "Down", "Home", "End", "Prior", "Next",
            "BackSpace", "Delete"}


class Style(collections.namedtuple("Style", "b i u outline shadow rise font size")):
    """How a character looks.  ``rise``: 1 superscript, -1 subscript.
    ``font``: a classic name (see ``bits.FONTS``) or any family this system has."""

    def names(self):
        return [n for n, on in zip(B.STYLES, self) if on]

    @property
    def points(self):
        """The size it is drawn at."""
        return max(6, round(self.size * 0.7)) if self.rise else self.size

    @property
    def pictured(self):
        """Tk can't draw it, so each letter becomes a little picture."""
        return bool(self.outline or self.shadow or self.font == "Cairo")


PLAIN = Style(False, False, False, False, False, 0, "New York", 14)
RULER = dict(left=0, indent=0, right=6, tabs=[], spacing=1, align="left")   # inches

# A document is a list of
#   ("text", string, Style)
#   ("ruler", dict like RULER)       formats the paragraphs below it
#   ("picture", dict(bits, mask, x, w, h))


# --------------------------------------------------------------------------
# File formats
# --------------------------------------------------------------------------
class _Reader(html.parser.HTMLParser):
    """Turns (simple) HTML, or our own, into a document."""

    BLOCKS = {"p", "div", "h1", "h2", "h3", "h4", "h5", "h6", "li", "tr", "blockquote", "pre"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.doc = []
        self.b = self.i = self.u = 0
        self.spans = []
        self.ours = False
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta" and a.get("name") == "generator" and a.get("content") == GENERATOR:
            self.ours = True
        elif tag in ("script", "style", "title", "head"):
            self.skip += 1
        elif tag in ("b", "strong") or tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.b += 1
        elif tag in ("i", "em", "cite"):
            self.i += 1
        elif tag == "u":
            self.u += 1
        elif tag == "span":
            self.spans.append(self.extra(a.get("data-w")) or (self.spans[-1] if self.spans else {}))
        elif tag == "br":
            self.out("\n")
        elif tag == "li":
            self.newline()
            self.out("• ")
        elif self.ours and tag == "div" and "data-ruler" in a:
            try:
                r = dict(RULER, **json.loads(a["data-ruler"]))
                r["tabs"] = [[float(x), str(k)] for x, k in r["tabs"]]
                float(r["left"] + r["indent"] + r["right"] + r["spacing"])
                self.doc.append(("ruler", {k: r[k] for k in RULER}))
            except (ValueError, TypeError):
                pass
        elif self.ours and tag == "img" and "data-picture" in a:
            try:
                p = json.loads(a["data-picture"])
                deskacc.item_picture(p)
                self.doc.append(("picture", dict(bits=p["bits"], mask=p.get("mask"),
                                                 x=int(p["x"]), w=int(p["w"]), h=int(p["h"]))))
            except (ValueError, TypeError, KeyError):
                pass

    @staticmethod
    def extra(spec):
        try:
            outline, shadow, rise, size, font = spec.split(",", 4)
            return dict(outline=outline == "1", shadow=shadow == "1", rise=int(rise),
                        size=max(4, min(200, int(size))), font=font)
        except (AttributeError, ValueError):
            return None

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

    def handle_endtag(self, tag):
        if tag in ("script", "style", "title", "head"):
            self.skip = max(0, self.skip - 1)
        elif tag in ("b", "strong") or tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            self.b = max(0, self.b - 1)
        elif tag in ("i", "em", "cite"):
            self.i = max(0, self.i - 1)
        elif tag == "u":
            self.u = max(0, self.u - 1)
        elif tag == "span" and self.spans:
            self.spans.pop()
        if tag in self.BLOCKS and not self.ours:
            self.newline()

    def handle_data(self, data):
        if self.skip:
            return
        if self.ours:
            data = data.replace("\n", "")          # our newlines are <br>s
        else:
            data = re.sub(r"\s+", " ", data)
            if self.at_line_start():
                data = data.lstrip()
        self.out(data)

    def at_line_start(self):
        return not self.doc or self.doc[-1][0] != "text" or self.doc[-1][1].endswith("\n")

    def newline(self):
        if not self.at_line_start():
            self.out("\n")

    def out(self, s):
        if not s:
            return
        st = PLAIN._replace(b=bool(self.b), i=bool(self.i), u=bool(self.u),
                            **(self.spans[-1] if self.spans else {}))
        add_text(self.doc, s, st)


def add_text(doc, s, style):
    if doc and doc[-1][0] == "text" and doc[-1][2] == style:
        doc[-1] = ("text", doc[-1][1] + s, style)
    else:
        doc.append(("text", s, style))


def read_file(path):
    with open(path, "rb") as f:
        raw = f.read()
    try:
        text = raw.decode("utf-8")
    except UnicodeDecodeError:
        text = raw.decode("latin-1")
    if path.lower().endswith((".html", ".htm")) or text.lstrip()[:15].lower().startswith(
            ("<!doctype html", "<html")):
        r = _Reader()
        r.feed(text)
        r.close()
        doc = r.doc
        if doc and doc[-1][0] == "text" and doc[-1][1].endswith("\n") and not r.ours:
            doc[-1] = ("text", doc[-1][1][:-1], doc[-1][2])
        return doc
    return [("text", text.replace("\r\n", "\n"), PLAIN)]


def _span(st):
    """A <span> for whatever <b>, <i> and <u> can't say."""
    css = ['font-family: %s, serif' % ", ".join("'%s'" % f.replace("'", "") for f in
                                                (st.font,) + B.FONTS.get(st.font, ())),
           "font-size: %dpx" % st.points]
    if st.outline:
        css.append("color: white; -webkit-text-stroke: 1px black")
    if st.shadow:
        css.append("text-shadow: 2px 2px 0 black")
    if st.rise:
        css.append("vertical-align: " + ("super" if st.rise > 0 else "sub"))
    return '<span data-w="%d,%d,%d,%d,%s" style="%s">' % (
        st.outline, st.shadow, st.rise, st.size, html.escape(st.font), html.escape("; ".join(css)))


def write_html(path, doc, title):
    out = ['<!DOCTYPE html>\n<html><head><meta charset="utf-8">',
           '<meta name="generator" content="%s">' % GENERATOR,
           "<title>%s</title></head>" % html.escape(title),
           '<body style="font-family: serif; white-space: pre-wrap">']
    ruled = False
    for item in doc:
        if item[0] == "ruler":
            r = item[1]
            css = "margin-left: %gin; text-indent: %gin; width: %gin; text-align: %s; line-height: %g" % (
                r["left"], r["indent"] - r["left"], max(0.5, r["right"] - r["left"]),
                "justify" if r["align"] == "full" else r["align"], 1.2 * r["spacing"])
            out.append("%s<div data-ruler='%s' style='%s'>" % (
                "</div>" if ruled else "", html.escape(json.dumps(r)), css))
            ruled = True
            continue
        if item[0] == "picture":
            p = item[1]
            bits, mask = deskacc.item_picture(p)
            out.append("<img data-picture='%s' width='%d' height='%d' style='margin-left: %dpx; "
                       "image-rendering: pixelated' src='data:image/png;base64,%s'>" % (
                           html.escape(json.dumps(p)), p["w"], p["h"], p["x"],
                           base64.b64encode(bits.to_png(mask)).decode()))
            continue
        _, text, st = item
        s = html.escape(text, quote=False).replace("\n", "<br>\n")
        if st[3:] != PLAIN[3:]:
            s = _span(st) + s + "</span>"
        if st.u:
            s = "<u>%s</u>" % s
        if st.i:
            s = "<i>%s</i>" % s
        if st.b:
            s = "<b>%s</b>" % s
        out.append(s)
    out.append(("</div>" if ruled else "") + "</body></html>\n")
    with open(path, "w", encoding="utf-8") as f:
        f.write("".join(out))


# --------------------------------------------------------------------------
# Printing: the page is laid out afresh, justified lines and all
# --------------------------------------------------------------------------
INCH = 72
TOP, LEFT, PAGE_TALL = 72, 72, 648                 # margins and depth, in points


def _paragraphs(doc):
    """[(ruler, [(character or picture, Style)], style of the return)]"""
    ruler, cur, last = RULER, [], PLAIN
    for item in doc:
        if item[0] == "ruler":
            if cur:
                yield ruler, cur, last
                cur = []
            ruler = item[1]
        elif item[0] == "picture":
            cur.append((item[1], PLAIN))
        else:
            last = item[2]
            for ch in item[1]:
                if ch == "\n":
                    yield ruler, cur, last
                    cur = []
                else:
                    cur.append((ch, last))
    yield ruler, cur, last


def _width(chars):
    return sum(B.text_width(c, s.font, s.points, s.names()) if isinstance(c, str) else c["w"]
               for c, s in chars)


def compose(doc):
    """Lines for the printer: [(height, ascent, [(x, chars)], picture or None)]
    in points, broken the way the rulers say."""
    out = []
    for r, chars, end in _paragraphs(doc):
        left, right = r["left"] * INCH, max(r["left"] + 0.5, r["right"]) * INCH
        first = r["indent"] * INCH
        # words, single spaces, tabs and pictures
        words = []
        for c, s in chars:
            solid = isinstance(c, str) and c not in " \t"
            if solid and words and isinstance(words[-1][-1][0], str) and words[-1][-1][0] not in " \t":
                words[-1].append((c, s))
            else:
                words.append([(c, s)])
        line, x = [], first

        def finish(last):
            text = [w for w in line if w[1][0][0] != "\t"]
            while text and text[-1][1][0][0] == " ":
                text.pop()
            styles = [s for _, w in line for _, s in w] or [end]
            faces = [B.face(s.font, s.points) for s in styles]
            ascent, descent = max(f.ascent for f in faces), max(f.descent for f in faces)
            slack = right - (max(a + _width(w) for a, w in text) if text else 0)
            if text and r["align"] in ("center", "right"):
                move = slack / 2 if r["align"] == "center" else slack
                if r["align"] == "center":
                    move += (left - text[0][0]) / 2 if text[0][0] < left else 0
                text = [(a + max(0, move), w) for a, w in text]
            elif text and r["align"] == "full" and not last and slack > 0:
                tab = max([i for i, w in enumerate(line) if w[1][0][0] == "\t"], default=-1)
                keep = sum(1 for w in line[:tab + 1] if w[1][0][0] != "\t")
                gaps = sum(1 for _, w in text[keep:] if w[0][0] == " ")
                add, moved = 0, []
                for i, (a, w) in enumerate(text):
                    moved.append((a + add, w))
                    if i >= keep and w[0][0] == " ":
                        add += slack / gaps
                text = moved
            out.append(((ascent + descent) * r["spacing"], ascent, text, None))
        for k, w in enumerate(words):
            c = w[0][0]
            if isinstance(c, dict):
                if line:
                    finish(True)
                out.append((c["h"] + 2, 0, [], c))
                line, x = [], left
                if k == len(words) - 1:
                    break
                continue
            if c == "\t":
                stop, kind = next(((p * INCH, q) for p, q in sorted(r["tabs"]) if p * INCH > x + 0.5),
                                  ((x // 36 + 1) * 36, "left"))
                if kind == "decimal":
                    after = []
                    for v in words[k + 1:]:
                        if v[0][0] == "\t" or isinstance(v[0][0], dict):
                            break
                        after += v
                    point = next((i for i, q in enumerate(after) if q[0] == "."), len(after))
                    stop = max(x, stop - _width(after[:point]))
                line.append((x, w))
                x = stop
                continue
            n = _width(w)
            if x + n > right and c != " " and any(q[1][0][0] != "\t" for q in line):
                finish(False)
                line, x = [], left
            line.append((x, w))
            x += n
        if line or not words:
            finish(True)
    return out


def print_layout(doc, dpi=288):
    """Pages for ``bits.make_pdf``."""
    k = dpi / 72
    pages, page, y = [], None, 0
    for height, ascent, text, picture in compose(doc):
        if page is None or (y + height > PAGE_TALL and y):
            page, y = Bits(int(612 * k), int(792 * k)), 0
            pages.append(page)
        if picture:
            bits, mask = deskacc.item_picture(picture)
            w = max(1, min(int(picture["w"] * k), page.w))
            h = max(1, min(int(picture["h"] * k), int(PAGE_TALL * k)))
            page.blit(bits.scaled(w, h), int((LEFT + picture["x"]) * k), int((TOP + y) * k),
                      mask=mask.scaled(w, h))
        for x, chars in text:
            for st, group in itertools.groupby(chars, lambda c: c[1]):
                s = "".join(c for c, _ in group)
                size = int(round(st.points * k))
                if s.strip() or st.u:
                    # underlining reaches the next word
                    short = int(round(_width([(c, st) for c in s]) * k)) - B.text_width(
                        s, st.font, size, st.names()) if st.u else 0
                    ink, body, m = B.draw_line(s, st.font, size, st.names(), lambda i: (
                        max(0, short) if i == len(s) - 1 else 0))
                    base = y + ascent - (st.size * 0.35 if st.rise > 0 else -st.size * 0.15 if st.rise
                                         else 0)
                    px = int(round((LEFT + x) * k)) - m
                    py = int(round((TOP + base) * k)) - B.face(st.font, size).ascent - 1
                    if body is not ink:
                        page.blit(body, px, py, "clear")
                    page.blit(ink, px, py, "or")
                x += _width([(c, st) for c in s])
        y += height
    return [[(p, 0, 0, 612, 792)] for p in pages]


# --------------------------------------------------------------------------
# Things that sit among the text
# --------------------------------------------------------------------------
class RulerBar(tk.Canvas):
    """A ruler across the page.  Drag the margins (the solid triangles), the
    paragraph indent (the T) and tabs; drag new tabs out of the two wells at
    the left, and unwanted ones off the bottom."""

    W, H = 7 * INCH, 46
    CELLS = [("tab", "left"), ("tab", "decimal"), None, ("spacing", 1), ("spacing", 1.5),
             ("spacing", 2), None, ("align", "left"), ("align", "center"), ("align", "right"),
             ("align", "full")]

    def __init__(self, doc, data):
        super().__init__(doc.text, width=self.W, height=self.H, highlightthickness=0, bd=0,
                         bg="white", cursor="arrow")
        self.doc, self.data, self.held = doc, data, None
        self.photo = tk.PhotoImage(master=self, width=1, height=1)
        self.create_image(0, 0, image=self.photo, anchor="nw")
        self.bind("<ButtonPress-1>", self.press)
        self.bind("<B1-Motion>", self.motion)
        self.bind("<ButtonRelease-1>", self.release)
        self.redraw()

    def cells(self):
        return [(6 + i * 25, c) for i, c in enumerate(self.CELLS) if c]

    def redraw(self):
        b, r = Bits(self.W, self.H), self.data
        dot = lambda x, y, w=1, h=1: b.fill(b.mask(B.rect_spans(int(x), y, int(x) + w, y + h)))
        dot(0, 0, self.W)
        dot(0, 15, self.W)
        dot(0, self.H - 1, self.W)
        for i in range(self.W // 9 + 1):
            tall = 15 if i % 8 == 0 else 7 if i % 4 == 0 else 5 if i % 2 == 0 else 3
            dot(i * 9, 15 - tall, 1, tall)
            if i % 8 == 0:
                B.TextLayout(str(i // 8), "Geneva", 9).draw(b, i * 9 + 3, 0)
        for x, kind in r["tabs"]:
            x = int(x * INCH)
            b.fill(b.mask(B.poly_spans([(x - 4, 17), (x + 5, 17), (x + 0.5, 23)])))
            if kind == "decimal":
                dot(x + 4, 22, 2, 2)
        x = int(r["left"] * INCH)
        b.fill(b.mask(B.poly_spans([(x, 17), (x + 7, 21.5), (x, 26)])))
        x = int(r["right"] * INCH)
        b.fill(b.mask(B.poly_spans([(x + 1, 17), (x - 6, 21.5), (x + 1, 26)])))
        x = int(r["indent"] * INCH)
        dot(x, 16, 1, 11)
        dot(x, 16, 6)
        for x, (kind, v) in self.cells():
            y = 28
            on = r.get(kind) == v
            icon = Bits(20, 15)
            ink = lambda x0, y0, x1, y1: icon.fill(icon.mask(B.rect_spans(x0, y0, x1, y1)))
            if kind == "tab":
                icon.fill(icon.mask(B.poly_spans([(5, 5), (14, 5), (9.5, 11)])))
                if v == "decimal":
                    ink(14, 10, 16, 12)
            elif kind == "spacing":
                gap = {1: 3, 1.5: 4, 2: 5}[v]
                for j in range(3):
                    ink(4, 2 + j * gap, 16, 3 + j * gap)
            else:
                for j, n in enumerate((12, 7, 12, 9)):
                    n = 12 if v == "full" else n
                    a = {"left": 4, "full": 4, "center": 10 - n // 2, "right": 16 - n}[v]
                    ink(a, 3 + j * 3, a + n, 4 + j * 3)
            b.fill(b.mask(B.rect_spans(x, y, x + 22, y + 17)))
            b.blit(icon.inverted() if on else icon, x + 1, y + 1)
        deskacc.show_bits(self.photo, b)

    def press(self, e):
        r = self.data
        if e.y >= 28:
            for x, (kind, v) in self.cells():
                if x <= e.x < x + 22:
                    self.doc.before()
                    if kind == "tab":
                        self.held = [e.x / INCH, v]
                        r["tabs"].append(self.held)
                    else:
                        r[kind] = v
                        self.changed()
            return
        near = [(abs(t[0] * INCH - e.x), 0, t) for t in r["tabs"]]
        near += [(abs(r[k] * INCH + d - e.x), 1 + i, k)
                 for i, (k, d) in enumerate((("indent", 2), ("right", -3), ("left", 3)))]
        if e.y > 21:                             # low down, the triangles are wider
            near = [(a, -o, k) for a, o, k in near]
        dist, _, held = min(near, key=lambda n: n[:2])
        if dist <= 7:
            self.doc.before()
            self.held = held

    def motion(self, e):
        if self.held is None:
            return
        x = max(0, min(6.9, round(e.x / INCH * 16) / 16))
        r = self.data
        if isinstance(self.held, list):
            self.held[0] = x
        else:
            r[self.held] = min(x, r["right"] - 0.5) if self.held != "right" else max(
                x, r["left"] + 0.5, r["indent"] + 0.5)
        self.redraw()

    def release(self, e):
        held, self.held = self.held, None
        if isinstance(held, list) and (e.y > self.H + 6 or (e.y >= 28 and e.x < 56)):
            self.data["tabs"] = [t for t in self.data["tabs"] if t is not held]
        if held is not None:
            self.changed()

    def changed(self):
        self.data["tabs"].sort()
        self.redraw()
        self.doc.rule()


class PictureBox(tk.Canvas):
    """A picture on a line of its own.  Click it for handles; drag it sideways,
    or drag a handle to resize it."""

    def __init__(self, doc, data):
        super().__init__(doc.text, highlightthickness=0, bd=0, cursor="arrow",
                         bg=doc.text.cget("background"))
        self.doc, self.data, self.on, self.held = doc, data, False, None
        self.bits, self.mask = deskacc.item_picture(data)
        self.photo = tk.PhotoImage(master=self, width=1, height=1)
        self.bind("<ButtonPress-1>", self.press)
        self.bind("<B1-Motion>", self.motion)
        self.bind("<ButtonRelease-1>", self.release)
        for key in ("<BackSpace>", "<Delete>"):
            self.bind(key, lambda e: doc.clear_picture())
        doc.menubar.bind_accelerators(self)
        self.redraw()

    def redraw(self):
        d = self.data
        self.configure(width=max(self.doc.page_width(), d["x"] + d["w"]), height=d["h"] + 4)
        w, h = d["w"], d["h"]
        self.photo.configure(data=self.bits.scaled(w, h).to_png(self.mask.scaled(w, h)))
        self.delete("all")
        self.create_image(d["x"], 0, image=self.photo, anchor="nw")
        if self.on:
            fg = self.doc.text.cget("foreground")
            self.create_rectangle(d["x"], 0, d["x"] + w - 1, h, outline=fg)
            for x in (0, w // 2, w):
                self.create_rectangle(d["x"] + x - 3, h - 3, d["x"] + x + 3, h + 3, fill=fg,
                                      outline="")

    def select(self, on):
        self.on = on
        self.redraw()

    def press(self, e):
        d = self.data
        if not d["x"] <= e.x <= d["x"] + d["w"]:
            self.doc.pick(None)
            self.doc.text.focus_set()
            self.doc.text.mark_set("insert", self)
            return
        was = self.on
        self.doc.pick(self)
        self.focus_set()
        where = "move"
        if was and e.y >= d["h"] - 8:
            where = min((abs(e.x - d["x"] - x), n) for n, x in (
                ("left", 0), ("middle", d["w"] // 2), ("right", d["w"])))
            where = where[1] if where[0] <= 8 else "move"
        self.held = where, e.x, e.y, dict(d)

    def motion(self, e):
        if not self.held:
            return
        where, x0, y0, was = self.held
        dx, dy, d = e.x - x0, e.y - y0, self.data
        if max(abs(dx), abs(dy)) < 2:
            return
        if self.held[3] == d:
            self.doc.before()
        if where == "move":
            d["x"] = max(0, was["x"] + dx)
        else:
            d["h"] = max(8, was["h"] + dy)
            if where == "right":
                d["w"] = max(8, was["w"] + dx)
            elif where == "left":
                d["x"] = max(0, min(was["x"] + was["w"] - 8, was["x"] + dx))
                d["w"] = was["w"] + was["x"] - d["x"]
        self.redraw()

    def release(self, e):
        self.held = None


class FindBox:
    """Search > Find and Change."""

    def __init__(self, doc):
        self.doc = doc
        win = self.win = ru.RWindow(doc.app, "Find and Change", size=(10, 10), resizable=False,
                                    owner=doc.win, on_close=self.close)
        body = ru.RFrame(win.body)
        body.pack(padx=12, pady=12)
        self.find, self.change = tk.StringVar(), tk.StringVar()
        for i, (label, var) in enumerate((("Find:", self.find), ("Change to:", self.change))):
            ru.RLabel(body, text=label).grid(row=i, column=0, sticky="e", pady=3)
            box = ru.REntry(body, textvariable=var, width=32)
            box.grid(row=i, column=1, columnspan=3, padx=(8, 0), pady=3, sticky="ew")
            if i == 0:
                box.focus_set()
        for i, (label, command) in enumerate((
                ("Find Next", self.next), ("Change, Then Find", self.one), ("Change All", self.all))):
            ru.RButton(body, text=label, default=i == 0, command=command).grid(
                row=2, column=i + 1, padx=4, pady=(10, 0))
        win.bind("<Return>", lambda e: self.next())
        win.bind("<Escape>", lambda e: self.close())
        win.fit()
        win.center(doc.win)

    def next(self):
        self.doc.find(self.find.get())

    def one(self):
        self.doc.change(self.find.get(), self.change.get())
        self.next()

    def all(self):
        n = self.doc.change_all(self.find.get(), self.change.get())
        ru.alert("%d change%s made." % (n, "" if n == 1 else "s"), title="Change All",
                 parent=self.win)

    def close(self):
        self.doc.finder = None
        self.win.destroy()


# --------------------------------------------------------------------------
# Document window
# --------------------------------------------------------------------------
class Document:
    count = 0
    docs = []
    rich = None                     # (plain text, document) last copied

    def __init__(self, app, path=None, blank=False):
        self.app = app
        self.path = path
        self.typing = None          # the Style chosen with nothing selected
        self.changed = False
        self.done, self.undone, self.last = [], [], (None, 0)
        self.tags, self.fonts, self.glyphs, self.inside = {}, {}, {}, {}
        self.picked = self.finder = None
        self.width = 0
        Document.count += 1
        self.untitled = "Untitled %d" % Document.count
        n = len(Document.docs)
        self.win = win = ru.RWindow(app, self.name(), size=(560, 440), menubar=True,
                                    pos=(70 + 26 * n, 60 + 26 * n), on_close=self.close)
        Document.docs.append(self)
        self.families = {f.lower(): f for f in tkfont.families()}
        self.font, self.size = tk.StringVar(value=PLAIN.font), tk.IntVar(value=PLAIN.size)
        self.rulers = tk.IntVar(value=1)
        self.build_menus()

        # style bar --------------------------------------------------------
        bar = ru.RFrame(win.body)
        bar.pack(fill="x", padx=8, pady=(6, 4))
        self.vars = {k: tk.IntVar() for k in "biu"}
        for key, label in (("b", "Bold"), ("i", "Italic"), ("u", "Underline")):
            ru.RCheckbutton(bar, text=label, variable=self.vars[key],
                            command=lambda k=key: self.set_style(k, self.vars[k].get())
                            ).pack(side="left", padx=(0, 12))
        self.counter = tk.StringVar()
        ru.RLabel(bar, textvariable=self.counter, font_key="small").pack(side="right")
        ru.RSeparator(win.body).pack(fill="x")

        # page -----------------------------------------------------------------
        st = ru.ScrolledText(win.body, wrap="word", undo=False, padx=14, pady=10,
                             spacing1=2, spacing3=2, width=60, height=20)
        st.pack(fill="both", expand=True)
        self.text = t = st.text
        t.configure(font=self.tk_font(PLAIN))
        t.tag_configure("hidden", elide=True)
        t.tag_raise("sel")

        t.bind("<KeyPress>", self.on_key)
        t.bind("<ButtonPress-1>", self.on_click, add="+")
        t.bind("<ButtonRelease-1>", lambda e: self.refresh_soon(), add="+")
        t.bind("<<Selection>>", lambda e: self.refresh_soon(), add="+")
        t.bind("<<Modified>>", self.on_modified, add="+")
        t.bind("<Configure>", self.on_resize, add="+")
        for event, command in (("<<Cut>>", self.cut), ("<<Copy>>", self.copy),
                               ("<<Paste>>", self.paste), ("<<Clear>>", self.clear)):
            t.bind(event, lambda e, c=command: (c(), "break")[1])
        # menu shortcuts work even while the text has the focus (and win over
        # the text widget's own emacs-style key bindings on X11)
        self.menubar.bind_accelerators(t)
        self.menubar.bind_accelerators(win)

        if path:
            self.load(path)
        elif not blank:
            bold, italic, line = (PLAIN._replace(**{k: True}) for k in "biu")
            self.put([
                ("text", "Welcome to RetroUI Writer.\n\nSelect some text and press ", PLAIN),
                ("text", "Cmd+B", bold), ("text", " for bold, ", PLAIN),
                ("text", "Cmd+I", italic), ("text", " for italic or ", PLAIN),
                ("text", "Cmd+U", line),
                ("text", " to underline it, or use the check boxes above.  Insert Ruler, in the "
                 "Format menu, sets margins, tabs, spacing and alignment.  Pictures paste in from "
                 "Easel and Drafting.  Documents save as HTML, so they keep their styling, and "
                 "open in any web browser.\n", PLAIN)])
        self.mark_clean()
        t.mark_set("insert", "end-1c")
        t.focus_set()
        self.refresh()

    # ---- menus ---------------------------------------------------------
    def build_menus(self):
        bar = self.menubar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Writer…", command=lambda: ru.about(
            "RetroUI Writer", version=ru.__version__,
            text="A small word processor built with RetroUI.\n\n"
                 "Save as .html to keep styles, rulers and pictures; .txt saves plain text.",
            parent=self.win))
        deskacc.add_accessories(apple, self.app, self.win)

        f = bar.add_menu("File")
        f.add_command("New", accelerator="Cmd+N", command=lambda: Document(self.app, blank=True))
        f.add_command("Open…", accelerator="Cmd+O", command=self.open)
        f.add_separator()
        f.add_command("Close", accelerator="Cmd+W", command=self.close)
        f.add_command("Save", accelerator="Cmd+S", command=self.save)
        f.add_command("Save As…", accelerator="Cmd+Shift+S", command=self.save_as)
        f.add_command("Revert", command=self.revert)
        f.add_separator()
        f.add_command("Print Draft…", command=lambda: self.print_out(72))
        f.add_command("Print…", accelerator="Cmd+P", command=lambda: self.print_out(288))
        f.add_separator()
        f.add_command("Quit", accelerator="Cmd+Q", command=quit_all)

        e = bar.add_menu("Edit")
        e.add_command("Undo", accelerator="Cmd+Z", command=lambda: self.edit("undo"))
        e.add_command("Redo", accelerator="Cmd+Shift+Z", command=lambda: self.edit("redo"))
        e.add_separator()
        e.add_command("Cut", accelerator="Cmd+X", command=self.cut)
        e.add_command("Copy", accelerator="Cmd+C", command=self.copy)
        e.add_command("Paste", accelerator="Cmd+V", command=self.paste)
        e.add_command("Clear", command=self.clear)
        e.add_separator()
        e.add_command("Select All", accelerator="Cmd+A", command=self.select_all)
        e.add_separator()
        e.add_command("Show Clipboard", command=lambda: deskacc.ClipboardWindow(self.app, self.win))

        s = bar.add_menu("Search")
        s.add_command("Find and Change…", accelerator="Cmd+F", command=self.open_finder)
        s.add_command("Find Again", accelerator="Cmd+G", command=self.find_again)

        m = bar.add_menu("Format")
        m.add_command("Insert Ruler", accelerator="Cmd+R", command=self.insert_ruler)
        m.add_command("Remove Ruler", command=self.remove_ruler)
        m.add_checkbutton("Show Rulers", self.rulers, command=self.rule)

        m = bar.add_menu("Font")
        for n in B.FONTS:
            m.add_radiobutton(n, self.font, n, command=lambda n=n: self.set_style("font", n))
        m.add_separator()
        m.add_command("Other…", accelerator="Cmd+Shift+T", command=self.choose_font)

        s = bar.add_menu("Style")
        s.add_command("Plain Text", accelerator="Cmd+T", command=self.plain)
        s.add_separator()
        for key, label, accel in (("b", "Bold", "Cmd+B"), ("i", "Italic", "Cmd+I"),
                                  ("u", "Underline", "Cmd+U"), ("outline", "Outline", ""),
                                  ("shadow", "Shadow", "")):
            s.add_command(label, accelerator=accel, command=lambda k=key: self.toggle(k))
        s.add_command("Superscript", command=lambda: self.toggle("rise", 1))
        s.add_command("Subscript", command=lambda: self.toggle("rise", -1))
        s.add_separator()
        for n in SIZES:
            s.add_radiobutton("%d Point" % n, self.size, n, command=lambda n=n: self.set_style("size", n))

        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name, command=lambda n=name: ru.set_theme(n, save=True))

    # ---- naming ----------------------------------------------------------
    def name(self):
        return os.path.basename(self.path) if self.path else self.untitled

    def dirty(self):
        return self.changed

    def mark_clean(self):
        self.text.edit_modified(False)
        self.changed = False

    def on_modified(self, e):
        if self.text.edit_modified():
            self.changed = True
            self.text.edit_modified(False)
            self.refresh_soon()

    # ---- styles and their tags ----------------------------------------------
    def tk_font(self, st):
        key = st.font, st.points, bool(st.b), bool(st.i)
        if key not in self.fonts:
            names = B.FONTS.get(st.font, ()) + (st.font,) + SERIF
            fam = next((self.families[n.lower()] for n in names if n.lower() in self.families), "Times")
            self.fonts[key] = tkfont.Font(root=self.text, family=fam, size=-st.points,
                                          weight="bold" if st.b else "normal",
                                          slant="italic" if st.i else "roman")
        return self.fonts[key]

    def tag(self, st):
        name = "s:%d%d%d%d%d:%d:%d:%s" % (st[:5] + (st.rise, st.size, st.font.replace(" ", "_")))
        if name not in self.tags:
            self.tags[name] = st
            self.text.tag_configure(
                name, font=self.tk_font(st), underline=bool(st.u),
                offset=round(st.size * 0.35) if st.rise > 0 else -round(st.size * 0.15) if st.rise else 0)
            self.text.tag_raise("sel")
        return name

    def glyph(self, ch, st):
        """A picture of one letter, for styles Tk hasn't got."""
        key = ch, st
        if key not in self.glyphs:
            ink, body, m = B.draw_line(ch, st.font, st.points, st.names())
            wide = max(1, B.text_width(ch, st.font, st.points, st.names()))
            if body is ink and st.outline:
                body = ink.grown()
            box = m - 1, 0, m - 1 + wide, ink.h
            mask = Bits(ink.w, ink.h, [a | b for a, b in zip(ink.rows, body.rows)])
            self.glyphs[key] = tk.PhotoImage(master=self.text, data=ink.crop(*box).to_png(mask.crop(*box)))
            self.glyphs[str(self.glyphs[key])] = key
        return self.glyphs[key]

    def style_at(self, index):
        return next((self.tags[n] for n in self.text.tag_names(index) if n in self.tags), PLAIN)

    def current_style(self):
        """Style that newly typed text gets."""
        if self.typing is not None:
            return self.typing
        t = self.text
        if t.compare("insert", "==", "insert linestart"):
            if t.compare("insert", "==", "insert lineend"):
                return self.style_at("insert") if t.compare("insert", "<", "end-1c") else \
                    self.style_at("insert - 1 indices")
            return self.style_at("insert")
        return self.style_at("insert - 1 indices")

    def restyle(self, start, end, change):
        """Apply ``change(style) -> style`` to everything in [start, end)."""
        t = self.text
        start, end = t.index(start), t.index(end)
        part = [("text", i[1], change(i[2])) if i[0] == "text" else i for i in self.content(start, end)]
        self.before()
        n = t.count(start, end, "indices")
        n = n[0] if isinstance(n, tuple) else n
        at, view = t.index("insert"), t.yview()[0]
        t.delete(start, end)
        self.put(part, start)
        t.tag_add("sel", start, "%s + %d indices" % (start, n))
        t.mark_set("insert", at)
        t.yview_moveto(view)

    def selection(self):
        r = self.text.tag_ranges("sel")
        return (str(r[0]), str(r[1])) if r else None

    def set_style(self, key, value):
        if key in ("b", "i", "u", "outline", "shadow"):
            value = bool(value)
        sel = self.selection()
        if sel:
            self.restyle(sel[0], sel[1], lambda st: st._replace(**{key: value}))
        else:
            self.typing = self.current_style()._replace(**{key: value})
        self.text.focus_set()
        self.refresh()

    def toggle(self, key, value=True):
        sel = self.selection()
        if sel:
            on = all(getattr(i[2], key) == value for i in self.content(*sel) if i[0] == "text")
        else:
            on = getattr(self.current_style(), key) == value
        self.set_style(key, value if not on else 0)

    def plain(self):
        sel = self.selection()
        bare = lambda st: PLAIN._replace(font=st.font, size=st.size)
        if sel:
            self.restyle(sel[0], sel[1], bare)
        else:
            self.typing = bare(self.current_style())
        self.refresh()

    def choose_font(self):
        """Any typeface and size, from the theme's Font dialog."""
        st = self.current_style()
        spec = ru.ask_font(ru.FontSpec(self.tk_font(st).actual("family"), st.size), parent=self.win,
                           sample="The quick brown fox")
        if spec is None:
            return
        sel = self.selection()
        change = lambda s: s._replace(font=spec.family, size=spec.size)
        if sel:
            self.restyle(sel[0], sel[1], change)
        else:
            self.typing = change(st)
        self.refresh()

    # ---- rulers --------------------------------------------------------------
    def page_width(self):
        """Pixels between the text's left edge and the window's."""
        return max(100, self.text.winfo_width() - 2 * (14 + int(self.text.cget("bd"))
                                                       + int(self.text.cget("highlightthickness"))))

    def on_resize(self, e):
        if e.width != self.width:
            self.width = e.width
            self.rule()
            for w in self.inside.values():
                if isinstance(w, PictureBox):
                    w.redraw()

    def ruler_bars(self):
        """[(line number, RulerBar)] from the top."""
        out = []
        for w in list(self.inside.values()):
            if isinstance(w, RulerBar):
                try:
                    out.append((int(self.text.index(w).split(".")[0]), w))
                except tk.TclError:              # deleted along with the text round it
                    del self.inside[str(w)]
        return sorted(out, key=lambda p: p[0])

    def rule(self):
        """Format every paragraph as the ruler above it says."""
        t = self.text
        for name in t.tag_names():
            if name.startswith("p:"):
                t.tag_delete(name)
        t.tag_remove("hidden", "1.0", "end")
        bars = self.ruler_bars()
        for n, (line, w) in enumerate(bars):
            if t.get("%d.1" % line) != "\n":
                t.insert("%d.1" % line, "\n")    # it must have the line to itself
                return self.rule()
            r, name = w.data, "p:%d" % n
            if not self.rulers.get():
                t.tag_add("hidden", "%d.0" % line, "%d.0" % (line + 1))
            space = tkfont.Font(font=self.tk_font(self.style_at("%d.0" % (line + 1)))).metrics("linespace")
            tabs = []
            for x, kind in r["tabs"]:
                tabs += [max(1, round(x * INCH)), "numeric" if kind == "decimal" else "left"]
            t.tag_configure(name, lmargin1=round(r["indent"] * INCH), lmargin2=round(r["left"] * INCH),
                            rmargin=max(0, self.page_width() - round(r["right"] * INCH)),
                            justify={"full": "left"}.get(r["align"], r["align"]), tabs=tabs,
                            spacing2=round(space * (r["spacing"] - 1)),
                            spacing3=2 + round(space * (r["spacing"] - 1)))
            end = "%d.0" % bars[n + 1][0] if n + 1 < len(bars) else "end"
            t.tag_add(name, "%d.0" % (line + 1), end)
        t.tag_raise("sel")

    def ruler_above(self):
        line = int(self.text.index("insert").split(".")[0])
        return next((w for n, w in reversed(self.ruler_bars()) if n <= line), None)

    def insert_ruler(self):
        """A new ruler above this paragraph, set like the last one."""
        above = self.ruler_above()
        self.before()
        self.rulers.set(1)
        self.put([("ruler", copy.deepcopy(above.data if above else RULER))], "insert linestart")
        self.text.see("insert")

    def remove_ruler(self):
        w = self.ruler_above()
        if w:
            self.before()
            self.text.delete(w, "%s + 2 indices" % self.text.index(w))
            self.rule()

    # ---- typing ----------------------------------------------------------
    def on_click(self, e):
        self.typing = None
        self.last = None, 0
        self.pick(None)

    def on_key(self, e):
        ch, t = e.char, self.text
        if e.keysym in NAV_KEYS:
            self.typing = None
            if e.keysym in ("BackSpace", "Delete"):
                sel = self.selection()
                line = int(t.index("insert").split(".")[0])
                if e.keysym == "BackSpace" and not sel and t.compare("insert", "==", "insert linestart") \
                        and any(n == line - 1 for n, _ in self.ruler_bars()):
                    return "break"               # not into a ruler
                self.before("deleting")
            else:
                self.last = None, 0
            self.refresh_soon()
            return None
        if not ch or e.state & 0x0C:              # Control / Command / Alt chords
            return None
        if ch == "\r":
            ch = "\n"
        if not (ch >= " " or ch in "\n\t") or ch == "\x7f" or "\uf700" <= ch <= "\uf7ff":
            return None
        self.type(ch)
        return "break"

    def type(self, s):
        t = self.text
        style = self.current_style()
        self.before("typing")
        sel = self.selection()
        if sel and t.compare(sel[0], "<=", "insert") and t.compare("insert", "<=", sel[1]):
            t.delete(*sel)
        line = int(t.index("insert").split(".")[0])
        if any(n == line for n, _ in self.ruler_bars()):     # beside a ruler: go below it
            t.mark_set("insert", "%d.0" % (line + 1))
        self.put([("text", s, style)], "insert", tidy=s == "\n")
        t.see("insert")
        self.refresh_soon()

    def refresh_soon(self):
        if not getattr(self, "_refresh_pending", False):
            self._refresh_pending = True
            self.text.after_idle(self.refresh)

    def refresh(self):
        self._refresh_pending = False
        try:
            bars = self.ruler_bars()
            if bars and ("p:%d" % (len(bars) - 1) not in self.text.tag_names("end-1c")
                         or any(self.text.get("%d.1" % n) != "\n" for n, _ in bars)):
                self.rule()
            sel = self.selection()
            st = self.current_style()
            if sel:
                styles = [i[2] for i in self.content(*sel) if i[0] == "text"]
                if styles:
                    st = styles[0]._replace(**{k: all(getattr(s, k) for s in styles) for k in "biu"})
            for key in "biu":
                if self.vars[key].get() != int(getattr(st, key)):
                    self.vars[key].set(int(getattr(st, key)))
            self.font.set(st.font)
            self.size.set(st.size)
            words = len(self.plain_text().replace(OBJECT, " ").split())
            self.counter.set("%s %d      %d word%s" % (st.font, st.size, words, "" if words == 1 else "s"))
        except tk.TclError:
            pass

    # ---- the document <-> the text widget -----------------------------------------
    def content(self, start="1.0", end="end-1c"):
        """What is between two indices, as a document."""
        out, st = [], self.style_at(start)
        for kind, value, at in self.text.dump(start, end, text=True, tag=True, image=True, window=True):
            if kind == "tagon" and value in self.tags:
                st = self.tags[value]
            elif kind == "tagoff" and value in self.tags and self.tags[value] == st:
                st = PLAIN
            elif kind == "text":
                if out and out[-1][0] == "ruler" and value.startswith("\n"):
                    value = value[1:]            # the return after a ruler is the ruler's
                if value:
                    add_text(out, value, st)
            elif kind == "image":
                key = self.glyphs.get(value.split("#")[0])
                if key:
                    add_text(out, key[0], key[1])
            elif kind == "window" and value in self.inside:
                w = self.inside[value]
                out.append(("ruler" if isinstance(w, RulerBar) else "picture", copy.deepcopy(w.data)))
        return out

    def put(self, doc, index="end-1c", tidy=True):
        """Insert a document at ``index``."""
        t = self.text
        t.mark_set("here", index)
        t.mark_gravity("here", "right")
        for item in doc:
            if item[0] == "text":
                _, s, st = item
                tag = self.tag(st)
                if not st.pictured:
                    t.insert("here", s, (tag,))
                    continue
                for ch in s:
                    if ch.isspace():
                        t.insert("here", ch, (tag,))
                    else:
                        t.image_create("here", image=self.glyph(ch, st), align="bottom")
                        t.tag_add(tag, "here - 1 indices")
            else:
                w = (RulerBar if item[0] == "ruler" else PictureBox)(self, copy.deepcopy(item[1]))
                self.inside[str(w)] = w
                if item[0] == "ruler" and t.compare("here", "!=", "here linestart"):
                    t.insert("here", "\n")
                t.window_create("here", window=w)
                if item[0] == "ruler":
                    t.insert("here", "\n")
        if tidy:
            self.rule()

    def plain_text(self, start="1.0", end="end-1c"):
        """The text, one character to an index: OBJECT for rulers and pictures."""
        return "".join(i[1] if i[0] == "text" else OBJECT + "\n" * (i[0] == "ruler")
                       for i in self.content(start, end))

    # ---- edit menu -------------------------------------------------------
    def before(self, kind="edit"):
        """Remember the document as it is, before changing it.  Typing without
        a pause counts as one change."""
        now = time.monotonic()
        if kind == "edit" or kind != self.last[0] or now - self.last[1] > 2:
            self.done.append((self.content(), self.text.index("insert")))
            del self.done[:-60]
        self.undone.clear()
        self.last = kind, now
        self.changed = True

    def edit(self, what):
        a, b = (self.done, self.undone) if what == "undo" else (self.undone, self.done)
        if a:
            b.append((self.content(), self.text.index("insert")))
            doc, at = a.pop()
            view = self.text.yview()[0]
            self.show(doc)
            self.text.mark_set("insert", at)
            self.text.yview_moveto(view)
            self.text.see("insert")
            self.last, self.typing, self.changed = (None, 0), None, True
        self.refresh()

    def show(self, doc):
        """Put a whole document in place of this one."""
        self.pick(None)
        self.text.delete("1.0", "end")
        self.inside.clear()
        self.put(doc)

    def pick(self, box):
        """Select a picture, or none."""
        old, self.picked = self.picked, box
        for w, on in ((old, False), (box, True)):
            if w is not None and w.winfo_exists():
                w.select(on)
        if box is not None:
            self.text.tag_remove("sel", "1.0", "end")

    def clear_picture(self):
        w, self.picked = self.picked, None
        if w is not None:
            self.before()
            self.inside.pop(str(w), None)
            self.text.delete(w)
            self.text.focus_set()
        return "break"

    def copy(self):
        t = self.text
        if self.picked is not None:
            d = self.picked.data
            return deskacc.copy_item(t, dict(kind="picture", mode="lasso", bits=d["bits"], mask=d["mask"]))
        sel = self.selection()
        if not sel:
            return False
        plain = self.plain_text(*sel).replace(OBJECT + "\n", "").replace(OBJECT, "")
        Document.rich = plain, self.content(*sel)
        return deskacc.copy_item(t, {"kind": "text", "text": plain})

    def cut(self):
        if self.copy():
            self.clear()

    def clear(self):
        if self.picked is not None:
            self.clear_picture()
        elif self.selection():
            self.before()
            self.text.delete(*self.selection())
            self.rule()
        self.refresh_soon()

    def paste(self):
        item = deskacc.paste_item(self.text)
        if not item:
            return
        doc = None
        if item["kind"] == "text":
            if Document.rich and Document.rich[0] == item["text"]:
                doc = Document.rich[1]
            else:
                doc = [("text", item["text"], self.current_style())]
        else:
            try:
                bits, _ = deskacc.item_picture(item)
            except (KeyError, TypeError, ValueError):
                return
            k = min(1, 6.5 * INCH / bits.w)
            doc = [("picture", dict(bits=item["bits"], mask=item.get("mask"), x=0,
                                    w=max(1, int(bits.w * k)), h=max(1, int(bits.h * k)))),
                   ("text", "\n", self.current_style())]
        self.before()
        sel = self.selection()
        if sel:
            self.text.delete(*sel)
        if doc[0][0] == "picture" and self.text.compare("insert", "!=", "insert linestart"):
            doc = [("text", "\n", self.current_style())] + doc
        self.put(doc, "insert")
        self.text.see("insert")
        self.refresh_soon()

    def select_all(self):
        self.pick(None)
        self.text.tag_add("sel", "1.0", "end-1c")
        self.refresh()

    # ---- search menu -------------------------------------------------------
    wanted = ""

    def open_finder(self):
        if self.finder:
            self.finder.win.activate()
        else:
            self.finder = FindBox(self)

    def find_again(self):
        if self.wanted:
            self.find(self.wanted)
        else:
            self.open_finder()

    def find(self, what):
        """Select the next ``what``, going round to the top if need be."""
        if not what:
            return False
        self.wanted = what
        t, text = self.text, self.plain_text()
        sel = self.selection()
        n = t.count("1.0", sel[1] if sel else "insert", "indices") or 0
        n = n[0] if isinstance(n, tuple) else n
        pat = re.compile(re.escape(what), re.I)
        m = pat.search(text, n) or pat.search(text)
        if not m:
            self.win.bell()
            return False
        t.tag_remove("sel", "1.0", "end")
        a, b = ("1.0 + %d indices" % i for i in m.span())
        t.tag_add("sel", a, b)
        t.mark_set("insert", b)
        t.see(a)
        self.refresh()
        return True

    def change(self, what, to):
        """Change what Find found."""
        sel = self.selection()
        if what and sel and self.plain_text(*sel).lower() == what.lower():
            st = self.style_at(sel[0])
            self.before()
            self.text.delete(*sel)
            self.put([("text", to, st)] if to else [], sel[0])
            self.text.mark_set("insert", "%s + %d indices" % (sel[0], len(to)))
            return True
        return False

    def change_all(self, what, to):
        if not what:
            return 0
        found = list(re.finditer(re.escape(what), self.plain_text(), re.I))
        if found:
            self.before()
        for m in reversed(found):
            a, b = (self.text.index("1.0 + %d indices" % i) for i in m.span())
            st = self.style_at(a)
            self.text.delete(a, b)
            if to:
                self.put([("text", to, st)], a, tidy=False)
        self.rule()
        self.refresh()
        return len(found)

    # ---- files -------------------------------------------------------------
    def load(self, path):
        try:
            doc = read_file(path)
        except OSError as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path), e.strerror or e),
                     title="Open", icon="stop", parent=self.win)
            return False
        self.show(doc)
        self.done, self.undone, self.last = [], [], (None, 0)
        self.path = path
        self.mark_clean()
        self.win.title(self.name())
        self.text.mark_set("insert", "1.0")
        self.text.see("insert")
        return True

    def open(self, path=None):
        path = path or ru.ask_open_filename(self.win, "Open Document", filetypes=[
            ("Documents", ".html .htm .txt"), ("HTML documents", ".html .htm"),
            ("Text documents", ".txt")])
        if not path:
            return
        # reuse this window if it's an untouched blank document
        if not self.path and not self.dirty() and self.text.get("1.0", "end-1c").startswith(
                "Welcome to RetroUI Writer"):
            self.load(path)
        else:
            Document(self.app, path)

    def write(self, path):
        try:
            if path.lower().endswith(".txt"):
                with open(path, "w", encoding="utf-8") as f:
                    f.write(self.plain_text().replace(OBJECT + "\n", "").replace(OBJECT, ""))
            else:
                write_html(path, self.content(), os.path.splitext(os.path.basename(path))[0])
        except OSError as e:
            ru.alert("Couldn't save “%s”.\n\n%s" % (os.path.basename(path), e.strerror or e),
                     title="Save", icon="stop", parent=self.win)
            return False
        self.path = path
        self.mark_clean()
        self.win.title(self.name())
        return True

    def print_out(self, dpi):
        deskacc.print_pages(print_layout(self.content(), dpi), os.path.splitext(self.name())[0],
                            parent=self.win)

    def save(self):
        return self.write(self.path) if self.path else self.save_as()

    def save_as(self):
        initial = self.path or os.path.join(os.path.expanduser("~"), self.untitled + ".html")
        path = ru.ask_save_filename(self.win, "Save Document", initial=initial, filetypes=[
            ("HTML document", ".html .htm"), ("Text document", ".txt")])
        return self.write(path) if path else False

    def revert(self):
        if self.path and ru.confirm("Discard your changes to “%s”?" % self.name(),
                                    title="Revert", yes="Revert", parent=self.win):
            self.load(self.path)

    def close(self):
        """Close the window, offering to save first.  Returns False if cancelled."""
        if self.dirty():
            ans = ru.alert("Save changes to “%s” before closing?" % self.name(),
                           ("Don't Save", "Cancel", "Save"), title="Close",
                           icon="caution", default=2, cancel=1, parent=self.win)
            if ans == "Cancel" or (ans == "Save" and not self.save()):
                return False
        if self in Document.docs:
            Document.docs.remove(self)
        self.win.destroy()
        return True


def quit_all():
    for doc in list(reversed(Document.docs)):
        if not doc.close():
            return
    ru.get_app().quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("system6"), icon=ICON)
    Document(app, os.path.abspath(path) if path else None)

    def open_files(paths):       # dropped on the Dock icon / opened in Finder
        for p in paths:
            if Document.docs:
                Document.docs[-1].open(p)
            else:
                Document(app, p)
    app.on_open_files(open_files)
    app.mainloop()


if __name__ == "__main__":
    import sys
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
