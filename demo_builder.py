#!/usr/bin/env python3
"""RetroUI demo: Builder, a visual programming environment for RetroUI.

Draw a program's window the way you would in the classic visual BASIC
environments, then write the code behind it in Python:

* the **Toolbox** holds the controls: pick one, then drag out its shape on
  the form (or double-click a tool to drop one in the middle).  Label, Button,
  TextBox, TextArea, CheckBox, RadioButton, ListBox, ComboBox, Slider, Image,
  Canvas (draw on it from code), GroupBox (a Frame: drag controls into it and they
  move with it), ProgressBar and Timer;
* the **form** is the window you are designing: drag controls to move them,
  drag the black handles to resize them, Delete removes them, arrow keys
  nudge them; right-click for more.  Drag a box round controls (or Shift-click)
  to select several: they move, copy and delete together, and the **Layout**
  menu aligns, sizes, centres and spaces them.  **Edit > Add to Control Array**
  gives a control a twin with the same name: ``Size[0]``, ``Size[1]`` share
  ``def Size_click(index):``;
* the **Properties** window edits the selected control (or the form, when
  nothing is selected): its name, caption, position, size, colours, font,
  tool tip, mouse pointer, tab order and so on;
* the **Code** window holds the event procedures.  Double-click a control
  to jump to its main event (``Button1_click``, ``Text1_change``, ...), or
  pick an object and an event from the two menus at the top (every control also
  has mouse events, and text boxes key and focus events).  Procedures
  are plain functions and the controls are plain names with properties, in
  the spirit of BASIC::

      def Button1_click():
          Text1.value += 1                # .value reads numbers as numbers
          Label1.text = "Clicked!"
          if Check1.checked:
              msgbox("Hello, %s" % Text1.text)

      def Text1_key_press(key):           # key events get the key,
          if key == "q":                  # mouse events the button and position
              return False                # False cancels the key

  Controls have ``text``, ``value``, ``enabled``, ``visible``, ``left``,
  ``top``, ``width``, ``height`` and ``focus()``; check and option buttons
  ``checked``; list and combo boxes ``items`` (a list) and ``index``; sliders
  ``minimum`` and ``maximum``; progress bars ``maximum``; timers ``enabled`` and
  ``interval``; canvases ``line()``, ``rect()``, ``oval()``, ``circle()``,
  ``polygon()``, ``write()``, ``pset()`` and ``clear()``; and most also ``back``,
  ``fore``, ``fontsize``, ``bold``, ``italic``, ``tip`` and ``pointer``.  ``Form`` is
  the window (``Form.title``, ``.left``, ``.top``, ``.center()``, ``.close()``).
  ``msgbox("Delete it?", buttons="yesno", icon="warning")`` returns the button
  pressed ("Yes"), and ``inputbox()`` asks for text.  ``Text1.widget`` is the RetroUI
  widget itself, for everything else;
* **Project > Add Form** adds more windows.  The first form is the one the
  program starts with (``Form`` in code); the others are called by their names:
  ``Form2.show()``, ``Form2.show(modal=True)``, ``Form2.hide()``.  **Set as Startup
  Form** makes another form the first (the two swap names in your code).  Names are
  shared by the whole program, so two forms can't both have a ``Text1``;
* **Project > Menu Editor** makes the form's menu bar: items with captions,
  shortcuts and sub-menus, each with a ``click`` event (``mnuOpen_click``) and
  ``.caption``, ``.enabled`` and ``.checked`` to use in code;
* **Run** (Cmd+R) starts the program in its own process, and anything it
  prints shows in the Output window; **End** stops it.  Press **F9** in the Code
  window to put a breakpoint on a line: the program then runs under the debugger
  and stops there, with its variables and call stack in the Debug window.
  Continue (F5), Step Into (F8), Step Over (Shift+F8) and Step Out step on; the
  Immediate pane in the Debug window runs any expression or statement in the
  stopped program.  **Run > Step Into** starts the program stopped at its first
  line of code.  The Code window has line numbers (click one to set a breakpoint)
  and **Edit > Find** with replace;
* **File > Open Tour Example** opens a small program that uses most of this.

Projects are saved as ordinary Python scripts that need only RetroUI, so a
saved program runs on its own (``python3 Hello.py``).  Builder keeps its
form description in a comment at the end of the script and reads your code
back from between the marked lines, so a saved script opens again for
editing.

Every program has an **icon**: RetroUI's default one until you pick a picture
in the form's Properties (Icon > Change...).  **File > Add to Desktop** saves the
program and puts its icon on the RetroUI desktop (``demo_desktop.py``), where
double-clicking it starts the program.

    python3 demo_builder.py [theme] [program.py]
    python3 demo_builder.py --build-app [DIR]   # macOS "RetroUI Builder.app"
"""

import base64
import builtins
import copy
import json
import keyword
import os
import queue
import re
import subprocess
import sys
import tempfile
import threading
import tkinter as tk

import retroui as ru
from retroui import draw as d

HERE = os.path.dirname(os.path.abspath(__file__))

# app icon: a form with a button, and a pencil
ICON = ru.Icon.pixel_art([
    "KKKKKKKKKKKKKK..",
    "KBBBBBBBBBBBBK..",
    "KKKKKKKKKKKKKK..",
    "KWWWWWWWWWWWWK..",
    "KWKKKKKWWWWWWK..",
    "KWWWWWWWWWWWWK..",
    "KWKKKKKKKKWWWK..",
    "KWKWWWWWWKWWWK.Y",
    "KWKKKKKKKKWWWKYY",
    "KWWWWWWWWWWWKYYK",
    "KWWKKKKKWWWKYYKK",
    "KWWKGGGKWWKYYK..",
    "KWWKKKKKWWRYK...",
    "KWWWWWWWWWRRK...",
    "KKKKKKKKKKKKK...",
], {"K": (0, 0, 0), "W": (255, 255, 255), "B": (40, 60, 160), "G": (190, 190, 190),
    "Y": (240, 200, 60), "R": (220, 120, 120)},
    plate=((200, 215, 240), (110, 130, 180)))
APP_OPTIONS = dict(name="RetroUI Builder", icon=ICON,
                   documents=[("RetroUI Builder program", ["py"])])

GRID = 8                       # snap grid of the form designer
PROJECT_TAG = ru.apps.PROJECT_TAG   # shared with the desktop, which reads the icon from it
ICON_SIZE = 64                      # custom program icons are stored as 64x64 PNGs
ICON_TYPES = [("Icon images", ".png .gif .icns .jpg .jpeg")]
IMAGE_TYPES = [("Pictures", ".png .gif")]
IMAGE_LIMIT = 512 * 1024            # bytes; pictures live inside the saved script
CODE_START = "# ---- your code: RetroUI Builder keeps what is between these lines ----"
CODE_END = "# ---- end of your code ----"
OLD_CODE_START = "    " + CODE_START           # Builder's first, method-style programs
OLD_CODE_END = "    " + CODE_END


def form_markers(name):
    """The lines around the code of a form that isn't the first one."""
    return ("# ---- your code for %s: RetroUI Builder keeps what is between these lines ----"
            % name, "# ---- end of your code for %s ----" % name)


# ==========================================================================
# The project (no Tk here, so it can be tested on its own)
# ==========================================================================
# kind -> name prefix, default size, properties (name -> default), events.
# The first event is the one double-clicking the control opens.
KINDS = {
    "Label": dict(prefix="Label", size=(96, 20), events=("click",),
                  props=dict(text="Label", font="ui", anchor="w")),
    "Button": dict(prefix="Button", size=(88, 26), events=("click",),
                   props=dict(text="Button", default=False)),
    "TextBox": dict(prefix="Text", size=(136, 22), events=("change", "enter"),
                    props=dict(text="", password=False, maxlength=0, locked=False)),
    "TextArea": dict(prefix="Memo", size=(176, 88), events=("change",),
                     props=dict(text="", wrap=True)),
    "CheckBox": dict(prefix="Check", size=(112, 22), events=("click",),
                     props=dict(text="Check", checked=False)),
    "RadioButton": dict(prefix="Option", size=(112, 22), events=("click",),
                        props=dict(text="Option", checked=False, group="group1")),
    "ListBox": dict(prefix="List", size=(136, 88), events=("select", "double_click"),
                    props=dict(items="One, Two, Three")),
    "ComboBox": dict(prefix="Combo", size=(136, 24), events=("select",),
                     props=dict(items="One, Two, Three", index=0)),
    "Slider": dict(prefix="Slider", size=(136, 18), events=("change",),
                   props=dict(value=0, minimum=0, maximum=100, vertical=False)),
    "Image": dict(prefix="Image", size=(64, 64), events=("click",),
                  props=dict(picture="", stretch=False)),
    "Canvas": dict(prefix="Canvas", size=(160, 120), events=("click",), props=dict()),
    "GroupBox": dict(prefix="Group", size=(176, 104), events=(),
                     props=dict(text="Group")),
    "ProgressBar": dict(prefix="Progress", size=(136, 18), events=(),
                        props=dict(value=50, maximum=100)),
    "Timer": dict(prefix="Timer", size=(64, 24), events=("timer",),
                  props=dict(interval=1000, enabled=True)),
}
CONTAINERS = ("GroupBox",)                   # controls that can hold other controls
NO_ARRAY = ("GroupBox", "Timer")             # controls that can't be in a control array
FOCUSABLE = ("TextBox", "TextArea", "ListBox")     # take the keyboard focus
KEY_EVENTS = ("key_press", "key_down", "key_up", "got_focus", "lost_focus")
MOUSE_EVENTS = ("mouse_down", "mouse_move", "mouse_up")
FORM_EVENTS = ("load", "unload", "resize", "key_press", "key_down", "key_up") + MOUSE_EVENTS
# what an event procedure is called with: def Text1_key_press(key): ...
EVENT_ARGS = dict(key_press=("key",), key_down=("key",), key_up=("key",),
                  mouse_down=("button", "x", "y"), mouse_move=("x", "y"),
                  mouse_up=("button", "x", "y"))
# longest first, so "Text1_double_click" is read as double_click, not click
ALL_EVENTS = tuple(sorted({ev for k in KINDS.values() for ev in k["events"]} |
                          set(KEY_EVENTS) | set(MOUSE_EVENTS) | set(FORM_EVENTS) | {"click"},
                          key=lambda e: -len(e)))
MENU_EVENTS = ("click",)

# properties most controls share (appended to each kind's own)
STYLE = {"Label": ("font", "color"), "TextBox": ("font", "color"),
         "TextArea": ("font", "color"), "ListBox": ("font", "color"),
         "GroupBox": ("back",), "Image": ("back",), "Canvas": ("back",)}
for _kind, _spec in KINDS.items():
    if _kind == "Timer":
        continue
    _p = _spec["props"]
    _s = STYLE.get(_kind, ())
    if "font" in _s:
        _p.update(fontsize=0, bold=False, italic=False)
    if "color" in _s:
        _p.update(back="", fore="")
    elif "back" in _s:
        _p.update(back="")
    if _kind in FOCUSABLE:
        _p["tab"] = 0
    _p.update(pointer="", tip="")
STYLE_KEYS = ("back", "fore", "fontsize", "bold", "italic")    # shown at design time too
del _kind, _spec, _p, _s

_COMMON = ("enabled", "visible", "left", "top", "focus()")
_LOOK = ("back", "fore", "fontsize", "bold", "italic", "tip", "pointer")
CODE_PROPS = {             # what the Properties window suggests for the code
    "Label": ("text", "value", "visible", "left", "top") + _LOOK,
    "Button": ("text", "enabled", "visible", "focus()", "tip"),
    "TextBox": ("text", "value", "locked", "password", "maxlength") + _COMMON + _LOOK,
    "TextArea": ("text", "value") + _COMMON + _LOOK,
    "CheckBox": ("checked", "text") + _COMMON,
    "RadioButton": ("checked", "text") + _COMMON,
    "ListBox": ("items", "index", "text") + _COMMON + _LOOK,
    "ComboBox": ("items", "index", "text", "enabled", "visible", "tip"),
    "Slider": ("value", "minimum", "maximum", "enabled", "visible", "tip"),
    "Image": ("picture", "stretch", "visible", "left", "top", "back", "tip"),
    "Canvas": ("line()", "rect()", "oval()", "circle()", "polygon()", "write()", "pset()",
               "clear()", "back", "visible"),
    "GroupBox": ("text", "visible", "back"),
    "ProgressBar": ("value", "maximum", "visible"),
    "Timer": ("enabled", "interval"),
}
POINTERS = ("default", "hand", "cross", "text", "wait", "help")
CHOICES = {"font": ("ui", "title", "small", "text"), "anchor": ("w", "center", "e"),
           "pointer": POINTERS}
# property shown as (label), in the Properties window
LABELS = dict(name="(Name)", text="Text", title="Title", x="Left", y="Top", w="Width",
              h="Height", font="Font", anchor="Alignment", default="Default",
              checked="Checked", group="Group", items="Items", value="Value",
              maximum="Maximum", minimum="Minimum", interval="Interval (ms)",
              enabled="Enabled", wrap="Word Wrap", resizable="Resizable", theme="Theme",
              icon="Icon", back="Back Color", fore="Fore Color", fontsize="Font Size",
              bold="Bold", italic="Italic", tip="ToolTip", pointer="Pointer",
              tab="Tab Index", password="Password", maxlength="Max Length",
              locked="Locked", index="Selected", vertical="Vertical", picture="Picture",
              stretch="Stretch", center="Centered", menu="Menu", slot="Array Index")


def kind_events(kind):
    """Every event a control of ``kind`` has (its main ones first)."""
    evs = list(KINDS[kind]["events"])
    if kind == "Timer":
        return tuple(evs)
    if kind in FOCUSABLE:
        evs += KEY_EVENTS
    return tuple(evs + list(MOUSE_EVENTS))


def default_form():
    # icon: "" is RetroUI's default program icon, else base64 PNG data
    return dict(name="Form1", title="Form1", w=320, h=232, resizable=False, theme="",
                icon="", back="", center=False, menu=[])


def snap(v):
    return int(round(v / GRID)) * GRID


def defined_handlers(code):
    """Names of the procedures (top-level ``def``s) in the code."""
    return set(re.findall(r"^def\s+([A-Za-z_]\w*)\s*\(", code, re.M))


def handler_stub(name, array=False):
    """An empty procedure called ``name``; for a control array it takes the index first."""
    args = ["index"] if array else []
    for ev, names in EVENT_ARGS.items():
        if name.endswith("_" + ev):
            args += names
    return "def %s(%s):\n    pass\n" % (name, ", ".join(args))


def find_handler(code, name):
    """Line number (1-based) of ``def name(`` in the code, or None."""
    for i, line in enumerate(code.split("\n"), 1):
        if re.match(r"def\s+%s\s*\(" % re.escape(name), line):
            return i
    return None


def rename_in_code(code, old, new, events):
    """Rename a control's procedures and the places the code uses it."""
    for ev in events:
        code = re.sub(r"\b%s_%s\b" % (re.escape(old), ev), "%s_%s" % (new, ev), code)
    return re.sub(r"(?<![\w.])%s\b" % re.escape(old), new, code)


def convert_old_code(code):
    """Code from Builder's first, method-style programs (``def X_click(self):``,
    ``self.Text1``) in today's style."""
    code = re.sub(r"^(\s*def\s+\w+\s*\()\s*self\s*,?\s*", r"\1", code, flags=re.M)
    code = re.sub(r"\bself\.win\b", "Form.widget", code)
    return re.sub(r"\bself\.", "", code)


def new_menu_item(name, caption="", level=0):
    return dict(name=name, caption=caption, level=level, shortcut="", enabled=True,
                checkable=False, checked=False)


def clean_menu(items):
    """A form's menu items with sane levels: the first is a menu on the bar and
    each is at most one level deeper than the one before (up to 3 deep)."""
    out = []
    for it in items or []:
        m = new_menu_item(str(it.get("name", "")), str(it.get("caption", "")),
                          int(it.get("level", 0)))
        m.update(shortcut=str(it.get("shortcut", "")), enabled=bool(it.get("enabled", True)),
                 checkable=bool(it.get("checkable", False)), checked=bool(it.get("checked", False)))
        prev = out[-1]["level"] if out else -1
        m["level"] = max(0, min(m["level"], prev + 1, 3))
        if m["level"] == 0 and m["caption"] == "-":
            m["caption"] = m["name"]
        out.append(m)
    return out


def menu_has_kids(items, i):
    return i + 1 < len(items) and items[i + 1]["level"] > items[i]["level"]


def clickable(items, i):
    """True for menu items that do something when chosen (they have a click event)."""
    it = items[i]
    return it["level"] > 0 and it["caption"] != "-" and not menu_has_kids(items, i)


def ordered(controls):
    """The controls with every container before what is inside it."""
    by_name = {c["name"]: c for c in controls}
    out, seen = [], set()

    def add(c, depth=0):
        if uid(c) in seen or depth > 16:
            return
        seen.add(uid(c))
        p = by_name.get(c.get("parent") or "")
        if p is not None:
            add(p, depth + 1)
        out.append(c)
    for c in controls:
        add(c)
    return out


def uid(c):
    """What tells a control from every other: its name, and its index in a control array."""
    return c["name"] if c.get("slot", -1) < 0 else "%s(%d)" % (c["name"], c["slot"])


def ref_of(c):
    """How code names control ``c``: ``Text1``, or ``Size[2]`` in a control array."""
    return c["name"] if c.get("slot", -1) < 0 else "%s[%d]" % (c["name"], c["slot"])


def ident_of(c):
    """A name for ``c`` that no other control has."""
    return c["name"] if c.get("slot", -1) < 0 else "%s_%d" % (c["name"], c["slot"])


LAYOUTS = ("left", "right", "top", "bottom", "mid_x", "mid_y", "width", "height", "size",
           "form_x", "form_y", "space_x", "space_y")


def layout(ctrls, how, ref=None, area=(0, 0)):
    """Arrange ``ctrls`` (controls on one form or Frame) in place.  ``how``:
    left, right, top, bottom, mid_x, mid_y - line them up with ``ref`` (default
    the last one); width, height, size - make them ``ref``'s size; form_x, form_y -
    centre them in ``area`` (its width and height); space_x, space_y - even gaps
    between the outermost two."""
    if not ctrls:
        return
    ref = ref or ctrls[-1]
    for c in ctrls:
        if how == "left":
            c["x"] = ref["x"]
        elif how == "right":
            c["x"] = ref["x"] + ref["w"] - c["w"]
        elif how == "mid_x":
            c["x"] = ref["x"] + (ref["w"] - c["w"]) // 2
        elif how == "top":
            c["y"] = ref["y"]
        elif how == "bottom":
            c["y"] = ref["y"] + ref["h"] - c["h"]
        elif how == "mid_y":
            c["y"] = ref["y"] + (ref["h"] - c["h"]) // 2
        elif how in ("width", "size") and c["kind"] != "Timer":
            c["w"] = ref["w"]
        if how in ("height", "size") and c["kind"] != "Timer":
            c["h"] = ref["h"]
        if how == "form_x":
            c["x"] = max(0, (area[0] - c["w"]) // 2)
        elif how == "form_y":
            c["y"] = max(0, (area[1] - c["h"]) // 2)
    if how in ("space_x", "space_y") and len(ctrls) > 2:
        pos, size = ("x", "w") if how == "space_x" else ("y", "h")
        order = sorted(ctrls, key=lambda c: c[pos])
        span = order[-1][pos] + order[-1][size] - order[0][pos]
        gap = (span - sum(c[size] for c in order)) / (len(order) - 1)
        at = order[0][pos]
        for c in order:
            c[pos] = int(round(at))
            at += c[size] + gap


def locate_line(ranges, line):
    """(form index, line of that form's code) for ``line`` of the script, or None.
    ``ranges`` is what generate_all() returns: (start, count) of each form's code."""
    for i, (start, count) in enumerate(ranges):
        if start + 1 <= line <= start + count:
            return i, line - start
    return None


class Project:
    """Forms (each with its controls, menu and code) that make one program."""

    def __init__(self):
        self.forms = [dict(form=default_form(), controls=[], code="")]
        self.current = 0                 # the form being designed
        self.converted = False           # opened from an old, method-style program

    # the form being designed ---------------------------------------------------
    @property
    def form(self):
        return self.forms[self.current]["form"]

    @property
    def controls(self):
        return self.forms[self.current]["controls"]

    @controls.setter
    def controls(self, value):
        self.forms[self.current]["controls"] = value

    @property
    def code(self):
        return self.forms[self.current]["code"]

    @code.setter
    def code(self, value):
        self.forms[self.current]["code"] = value

    def form_object(self, i=None):
        """What the code calls form ``i``: the first one is ``Form``."""
        i = self.current if i is None else i
        return "Form" if i == 0 else self.forms[i]["form"]["name"]

    # ---- state (for undo and saving) ----------------------------------------
    def state(self):
        forms = [dict(form=copy.deepcopy(f["form"]), controls=copy.deepcopy(f["controls"]))
                 for f in self.forms]
        return forms[0] if len(forms) == 1 else dict(forms=forms)

    def codes(self):
        return [f["code"] for f in self.forms]

    def set_codes(self, codes):
        for f, code in zip(self.forms, codes):
            f["code"] = code

    def set_state(self, st):
        entries = st.get("forms") or [st]
        old = self.forms
        forms = []
        for i, ent in enumerate(entries):
            form = default_form()
            form.update(ent.get("form") or {})
            form["menu"] = clean_menu(form.get("menu"))
            code = ""
            if len(old) == len(entries):
                code = old[i]["code"]
            else:
                code = next((o["code"] for o in old if o["form"]["name"] == form["name"]), "")
            forms.append(dict(form=form, controls=[], code=code))
        self.forms = forms
        self.current = min(self.current, len(forms) - 1)
        for fd, ent in zip(forms, entries):
            for c in ent.get("controls") or []:
                kind = c.get("kind")
                if kind not in KINDS:
                    continue
                spec = KINDS[kind]
                ctrl = dict(kind=kind, name=c.get("name") or self.unique_name(spec["prefix"]),
                            x=int(c.get("x", 0)), y=int(c.get("y", 0)),
                            w=int(c.get("w", spec["size"][0])), h=int(c.get("h", spec["size"][1])),
                            parent=str(c.get("parent") or ""),
                            slot=int(c.get("slot", -1)) if kind not in NO_ARRAY else -1)
                for k, v in spec["props"].items():
                    ctrl[k] = type(v)(c.get(k, v))
                fd["controls"].append(ctrl)
            boxes = {c["name"] for c in fd["controls"] if c["kind"] in CONTAINERS}
            by_name = {c["name"]: c for c in fd["controls"]}
            for c in fd["controls"]:
                p, hops = c["parent"], 0
                while p and hops < 20:
                    p = by_name[p]["parent"] if p in boxes and p != c["name"] else "?"
                    hops += 1
                if c["parent"] not in boxes or p:        # unknown parent, or a loop
                    c["parent"] = ""

    # ---- names ----------------------------------------------------------------------
    def all_names(self):
        names = {}
        for fd in self.forms:
            names[fd["form"]["name"]] = fd["form"]
            for c in fd["controls"]:
                names[c["name"]] = c
            for m in fd["form"]["menu"]:
                names[m["name"]] = m
        return names

    def find(self, name):
        """The control called ``name`` on the form being designed."""
        return next((c for c in self.controls if c["name"] == name), None)

    def find_uid(self, key):
        """The control called ``key`` (see ``uid``) on the form being designed."""
        return next((c for c in self.controls if uid(c) == key), None)

    def is_array(self, name):
        return any(c.get("slot", -1) >= 0 and c["name"] == name
                   for fd in self.forms for c in fd["controls"])

    def add_member(self, ctrl):
        """A new control in ``ctrl``'s control array (``ctrl`` becomes its first
        member if it isn't in one yet); None for controls that can't be in an array."""
        if ctrl["kind"] in NO_ARRAY:
            return None
        if ctrl.get("slot", -1) < 0:
            ctrl["slot"] = 0
        new = copy.deepcopy(ctrl)
        new["slot"] = 1 + max(c.get("slot", -1) for c in self.controls if c["name"] == ctrl["name"])
        new["x"] += GRID
        new["y"] += GRID
        if new["kind"] == "RadioButton":
            new["checked"] = False
        if "tab" in new:
            new["tab"] = 1 + max([c["tab"] for c in self.controls if "tab" in c] or [0])
        self.controls.append(new)
        return new

    def ancestors(self, ctrl):
        """The Frames ``ctrl`` is inside, innermost first."""
        out, p, hops = [], self.find(ctrl.get("parent") or ""), 0
        while p is not None and hops < 16:
            out.append(p)
            p, hops = self.find(p.get("parent") or ""), hops + 1
        return out

    def find_menu(self, name):
        return next((m for m in self.form["menu"] if m["name"] == name), None)

    def unique_name(self, prefix):
        used = self.all_names()
        n = 1
        while "%s%d" % (prefix, n) in used:
            n += 1
        return "%s%d" % (prefix, n)

    def add(self, kind, x, y, w=None, h=None, parent=""):
        spec = KINDS[kind]
        name = self.unique_name(spec["prefix"])
        dw, dh = spec["size"]
        if kind == "Timer":
            w, h = dw, dh
        ctrl = dict(kind=kind, name=name, x=int(x), y=int(y), w=int(w or dw), h=int(h or dh),
                    parent=parent if kind != "Timer" else "", slot=-1)
        ctrl.update(copy.deepcopy(spec["props"]))
        if "tab" in ctrl:
            ctrl["tab"] = 1 + max([c["tab"] for c in self.controls if "tab" in c] or [0])
        if kind in ("Label", "Button", "CheckBox", "RadioButton", "GroupBox"):
            ctrl["text"] = name
        if kind == "RadioButton" and not any(c["kind"] == "RadioButton" for c in self.controls):
            ctrl["checked"] = True
        self.controls.append(ctrl)
        return ctrl

    def descendants(self, ctrl):
        """The controls inside ``ctrl`` (a container), at any depth."""
        out = []
        for c in self.controls:
            p, hops = c.get("parent"), 0
            while p and hops < 20:
                if p == ctrl["name"]:
                    out.append(c)
                    break
                p = (self.find(p) or {}).get("parent")
                hops += 1
        return out

    def remove(self, ctrl):
        """Remove ``ctrl`` and what is inside it; returns every control removed."""
        gone = [ctrl] + self.descendants(ctrl)
        for c in gone:
            self.controls.remove(c)
        return gone

    def check_name(self, new, ctrl=None):
        """Why ``new`` can't name ``ctrl`` (a control or a menu item; None = the
        form), or None if it can.  Names are shared by the whole program."""
        if not new.isidentifier() or keyword.iskeyword(new):
            return "“%s” isn't a valid name.  Use letters, digits and _, starting " \
                   "with a letter." % new
        if new.startswith("_") or new in RESERVED:
            return "“%s” is already used by Python or Builder; please pick another name." % new
        clash = self.all_names().get(new)
        target = self.form if ctrl is None else ctrl
        if clash is not None and clash is not target:
            return "There is already something called “%s”." % new
        return None

    def rename(self, ctrl, new):
        """Rename a control or menu item, in the code of every form too."""
        old = ctrl["name"]
        for c in self.controls:                 # an array's members share one name
            if c["name"] == old:
                c["name"] = new
        ctrl["name"] = new
        events = [ev for ev in ALL_EVENTS]
        for fd in self.forms:
            fd["code"] = rename_in_code(fd["code"], old, new, events)
            for c in fd["controls"]:
                if c.get("parent") == old:
                    c["parent"] = new

    def rename_form(self, new):
        """Rename the form being designed.  Its procedures and the places the
        code uses it change too (the first form is always ``Form`` in code)."""
        old = self.form["name"]
        self.form["name"] = new
        if self.current != 0:
            for fd in self.forms:
                fd["code"] = rename_in_code(fd["code"], old, new, FORM_EVENTS)

    def events_of(self, name):
        if name == self.form_object():
            return FORM_EVENTS
        c = self.find(name)
        if c is not None:
            return kind_events(c["kind"])
        items = self.form["menu"]
        for i, m in enumerate(items):
            if m["name"] == name and clickable(items, i):
                return MENU_EVENTS
        return ()

    # ---- forms ------------------------------------------------------------------------
    def add_form(self):
        form = default_form()
        form["name"] = form["title"] = self.unique_name("Form")
        self.forms.append(dict(form=form, controls=[], code=""))
        return len(self.forms) - 1

    def set_startup(self, i):
        """Make form ``i`` the one the program starts with, the first one (``Form`` in
        code).  The old and new startup forms swap names in every form's code."""
        if not 0 < i < len(self.forms):
            return False
        old, new = self.forms[0]["form"]["name"], self.forms[i]["form"]["name"]
        for fd in self.forms:
            code = rename_in_code(fd["code"], "Form", "__startA", FORM_EVENTS)
            code = rename_in_code(code, new, "__startB", FORM_EVENTS)
            code = rename_in_code(code, "__startA", old, FORM_EVENTS)
            fd["code"] = rename_in_code(code, "__startB", "Form", FORM_EVENTS)
        self.forms.insert(0, self.forms.pop(i))
        if self.current == i:
            self.current = 0
        elif self.current < i:
            self.current += 1
        return True

    def remove_form(self, i):
        """Take form ``i`` out (not the last one left)."""
        if len(self.forms) > 1:
            del self.forms[i]
            self.current = min(self.current, len(self.forms) - 1)

    # ---- the generated program ------------------------------------------------------
    def script(self):
        """The whole program, as Python source."""
        return generate(self)[0]


RUNTIME = '''
# ---- RetroUI Builder runtime: the objects your code uses ------------------

def _number(s):
    """``s`` as an int or a float when it looks like one ("" counts as 0)."""
    t = str(s).strip()
    if not t:
        return 0
    for kind in (int, float):
        try:
            return kind(t)
        except ValueError:
            pass
    return s


_KEYS = {"key_press": "<KeyPress>", "key_down": "<KeyPress>", "key_up": "<KeyRelease>",
         "mouse_down": "<ButtonPress>", "mouse_move": "<Motion>", "mouse_up": "<ButtonRelease>",
         "got_focus": "<FocusIn>", "lost_focus": "<FocusOut>"}
_CURSORS = {"": "", "default": "", "hand": "hand2", "cross": "crosshair", "text": "xterm",
            "wait": "watch", "help": "question_arrow"}


def _on(widget, event, handler):
    """Call ``handler`` for a key, mouse or focus event.  Key handlers get the
    key (``key_press``: the character; ``key_down``/``key_up``: its name, such
    as "Return" or "a"), mouse handlers the button and the position.  A handler
    that returns False cancels the key."""
    def fire(e):
        if event == "key_press":
            if not e.char:
                return None
            args = (e.char,)
        elif event in ("key_down", "key_up"):
            args = (e.keysym,)
        elif event == "mouse_move":
            args = (e.x_root - widget.winfo_rootx(), e.y_root - widget.winfo_rooty())
        elif event in ("mouse_down", "mouse_up"):
            args = (e.num, e.x_root - widget.winfo_rootx(), e.y_root - widget.winfo_rooty())
        else:
            args = ()
        return "break" if handler(*args) is False else None
    widget.bind(_KEYS[event], fire, add="+")


def _tab_order(controls):
    """Tab and Shift+Tab move the keyboard focus through ``controls`` in order."""
    def hop(ctrl, step):
        def go(e):
            i = controls.index(ctrl)
            for _ in range(len(controls)):
                i = (i + step) % len(controls)
                nxt = controls[i]
                if nxt.visible and nxt.enabled:
                    nxt.focus()
                    break
            return "break"
        return go
    for c in controls:
        if c.kind != "TextArea":                 # Tab types a tab in a text area
            inner = c._inner()
            inner.bind("<Tab>", hop(c, 1))
            inner.bind("<Shift-Tab>", hop(c, -1))
            inner.bind("<ISO_Left_Tab>", hop(c, -1))


class Items:
    """A list box's items; use it like a Python list."""

    def __init__(self, listbox):
        self._lb = listbox

    def _all(self):
        return list(self._lb.get(0, "end"))

    def _set_all(self, items):
        self._lb.delete(0, "end")
        for item in items:
            self._lb.insert("end", item)

    def __len__(self):
        return self._lb.size()

    def __iter__(self):
        return iter(self._all())

    def __getitem__(self, i):
        return self._all()[i]

    def __setitem__(self, i, value):
        items = self._all()
        items[i] = value
        self._set_all(items)

    def __delitem__(self, i):
        items = self._all()
        del items[i]
        self._set_all(items)

    def __contains__(self, item):
        return item in self._all()

    def __repr__(self):
        return repr(self._all())

    def append(self, item):
        self._lb.insert("end", item)

    def insert(self, i, item):
        self._lb.insert(i, item)

    def remove(self, item):
        self._lb.delete(self._all().index(item))

    def index(self, item):
        return self._all().index(item)

    def clear(self):
        self._lb.delete(0, "end")


class _ComboList:
    """Lets Items and Control.index treat a combo box like a list box."""

    def __init__(self, combo):
        self.c = combo

    def get(self, a, b=None):
        return tuple(self.c.choices) if b is not None else self.c.choices[int(a)]

    def delete(self, a, b=None):
        items = list(self.c.choices)
        if b is None:
            del items[int(a)]
        else:
            items = []
        self.c.set_choices(items, self.c.index)

    def insert(self, i, item):
        items = list(self.c.choices)
        items.append(item) if i == "end" else items.insert(int(i), item)
        self.c.set_choices(items, self.c.index)

    def size(self):
        return len(self.c.choices)

    def curselection(self):
        return (self.c.index,) if self.c.index >= 0 else ()

    def selection_clear(self, a, b=None):
        self.c.select(-1)

    def selection_set(self, i):
        self.c.select(i)

    def see(self, i):
        pass


class ControlArray:
    """Controls that share a name and their event procedures: ``Size[0]``,
    ``Size(1)`` (the same thing), ``len(Size)`` and ``for b in Size``.  Their
    procedures get the index first: ``def Size_click(index):``."""

    def __init__(self):
        self._items = {}

    def add(self, slot, control):
        self._items[slot] = control

    def __getitem__(self, slot):
        return self._items[slot]

    __call__ = __getitem__

    def __iter__(self):
        return iter([self._items[k] for k in sorted(self._items)])

    def __len__(self):
        return len(self._items)

    def __repr__(self):
        return "<array of %d>" % len(self)


class Control:
    """A control on the form: ``Text1.text``, ``Check1.checked``,
    ``Progress1.value`` and so on.  ``.widget`` is the RetroUI widget itself,
    for anything the properties don't cover."""

    def __init__(self, kind, widget, left, top, width, height):
        self.__dict__.update(kind=kind, widget=widget, _box=[left, top, width, height],
                             _shown=True,
                             _s=dict(back="", fore="", fontsize=0, bold=False, italic=False,
                                     tip="", pointer=""))
        self._place()

    def _place(self):
        x, y, w, h = self._box
        self.widget.place(x=x, y=y, width=w, height=h)

    def _inner(self):
        """The Tk widget that holds the text / takes the focus."""
        if self.kind == "TextArea":
            return self.widget.text
        if self.kind == "ListBox":
            return self.widget.listbox
        return self.widget

    def _lb(self):
        """The list behind a list box or combo box."""
        return _ComboList(self.widget) if self.kind == "ComboBox" else self.widget.listbox

    def __setattr__(self, name, value):
        if not hasattr(type(self), name):
            raise AttributeError("%s has no property %r" % (self.kind, name))
        object.__setattr__(self, name, value)

    def __getattr__(self, name):          # anything else: ask the widget
        return getattr(self.__dict__["widget"], name)

    def __repr__(self):
        return "<%s %r>" % (self.kind, self.text)

    # ---- text and value ------------------------------------------------------
    @property
    def text(self):
        """What it says (a string).  A list box: the chosen item, or ""."""
        w = self.widget
        if self.kind == "TextArea":
            return w.text.get("1.0", "end-1c")
        if self.kind == "TextBox":
            return w.get()
        if self.kind == "ListBox":
            sel = w.listbox.curselection()
            return w.listbox.get(sel[0]) if sel else ""
        if self.kind == "ComboBox":
            return w.text
        return str(w.cget("text"))

    @text.setter
    def text(self, value):
        value = str(value)
        w = self.widget
        if self.kind == "TextArea":
            w.text.delete("1.0", "end")
            w.text.insert("1.0", value)
        elif self.kind == "TextBox":
            was = str(w.cget("state"))
            w.configure(state="normal")
            w.delete(0, "end")
            w.insert(0, value)
            w.configure(state=was)
        elif self.kind in ("ListBox", "ComboBox"):
            items = list(self._lb().get(0, "end"))
            self.index = items.index(value) if value in items else -1
        else:
            w.configure(text=value)

    @property
    def value(self):
        """Checked (True/False), progress, the slider's position, the chosen list
        item, or the text as a number when it is one: ``Text1.value += 1`` works."""
        if self.kind in ("CheckBox", "RadioButton"):
            return self.checked
        if self.kind == "ProgressBar":
            return self.widget.cget("value")
        if self.kind == "Slider":
            return self.widget.value
        if self.kind in ("ListBox", "ComboBox"):
            return self.text
        return _number(self.text)

    @value.setter
    def value(self, value):
        if self.kind in ("CheckBox", "RadioButton"):
            self.checked = value
        elif self.kind == "ProgressBar":
            self.widget.set(max(0, min(value, self.maximum)))
        elif self.kind == "Slider":
            self.widget.value = value
        else:
            self.text = value

    @property
    def checked(self):
        return self.widget.checked

    @checked.setter
    def checked(self, on):
        var = self.widget.cget("variable")
        if self.kind == "CheckBox":
            var.set(1 if on else 0)
        elif on:
            var.set(self.widget.cget("value"))
        elif self.widget.checked:
            var.set("")

    @property
    def maximum(self):
        if self.kind == "Slider":
            return self.widget.maximum
        return self.widget.cget("maximum")

    @maximum.setter
    def maximum(self, value):
        if self.kind == "Slider":
            self.widget.set_range(self.widget.minimum, value)
        else:
            self.widget.configure(maximum=value)

    @property
    def minimum(self):
        return self.widget.minimum

    @minimum.setter
    def minimum(self, value):
        self.widget.set_range(value, self.widget.maximum)

    # ---- list boxes and combo boxes ------------------------------------------------
    @property
    def items(self):
        return Items(self._lb())

    @items.setter
    def items(self, values):
        Items(self._lb())._set_all(list(values))

    @property
    def index(self):
        """Position of the chosen item (-1 = none)."""
        sel = self._lb().curselection()
        return sel[0] if sel else -1

    @index.setter
    def index(self, i):
        lb = self._lb()
        lb.selection_clear(0, "end")
        if 0 <= i < lb.size():
            lb.selection_set(i)
            lb.see(i)

    # ---- text boxes ---------------------------------------------------------------------
    @property
    def password(self):
        return bool(self.widget.cget("show"))

    @password.setter
    def password(self, on):
        self.widget.configure(show="\\u2022" if on else "")

    @property
    def locked(self):
        return str(self.widget.cget("state")) == "readonly"

    @locked.setter
    def locked(self, on):
        self.widget.configure(state="readonly" if on else "normal")

    @property
    def maxlength(self):
        return self.__dict__.get("_maxlength", 0)

    @maxlength.setter
    def maxlength(self, n):
        n = int(n)
        self.__dict__["_maxlength"] = n
        w = self.widget
        if n > 0:
            w.configure(validate="key", validatecommand=(
                w.register(lambda s, n=n: len(s) <= n), "%P"))
        else:
            w.configure(validate="none")

    # ---- pictures --------------------------------------------------------------------------
    @property
    def picture(self):
        """The picture's bytes; set it to a PNG or GIF file name (or bytes)."""
        return self.widget.picture

    @picture.setter
    def picture(self, data):
        self.widget.picture = data

    @property
    def stretch(self):
        return self.widget.stretch

    @stretch.setter
    def stretch(self, on):
        self.widget.stretch = bool(on)
        self.widget._show()

    # ---- looks -------------------------------------------------------------------------------
    def _restyle(self):
        s, k = self._s, self.kind
        if k in ("Label", "TextBox", "TextArea", "ListBox"):
            w = self._inner()
            if hasattr(w, "apply_theme"):
                w.apply_theme(ru.get_theme())            # back to the theme's own look
            opts = {}
            if s["back"]:
                opts["bg"] = s["back"]
            if s["fore"]:
                opts["fg"] = s["fore"]
                if k in ("TextBox", "TextArea"):
                    opts["insertbackground"] = s["fore"]
            if opts:
                w.configure(**opts)
            if s["fontsize"] or s["bold"] or s["italic"]:
                ru.adjust_font(w, s["fontsize"], s["bold"], s["italic"])
        elif k in ("GroupBox", "Image", "Canvas") and s["back"]:
            (self.widget.body if k == "GroupBox" else self.widget).configure(bg=s["back"])

    def _style_prop(key, doc):
        def get(self):
            return self._s[key]

        def put(self, value):
            self._s[key] = value
            self._restyle()
        return property(get, put, doc=doc)

    back = _style_prop("back", "Background colour (\\"#rrggbb\\" or a colour name; \\"\\" = the theme's).")
    fore = _style_prop("fore", "Text colour.")
    fontsize = _style_prop("fontsize", "Font size (0 = the theme's).")
    bold = _style_prop("bold", "Bold text.")
    italic = _style_prop("italic", "Italic text.")
    del _style_prop

    @property
    def tip(self):
        """Hint shown when the pointer rests on the control."""
        return self._s["tip"]

    @tip.setter
    def tip(self, text):
        self._s["tip"] = str(text)
        for w in {self.widget, self._inner()}:
            ru.tooltip(w, str(text))

    @property
    def pointer(self):
        """Mouse pointer over the control: default, hand, cross, text, wait or help."""
        return self._s["pointer"] or "default"

    @pointer.setter
    def pointer(self, name):
        self._s["pointer"] = name
        for w in {self.widget, self._inner()}:
            try:
                w.configure(cursor=_CURSORS.get(name, name))
            except Exception:
                pass

    # ---- state and position ------------------------------------------------------
    @property
    def enabled(self):
        return str(self._inner().cget("state")) != "disabled"

    @enabled.setter
    def enabled(self, on):
        self._inner().configure(state="normal" if on else "disabled")

    @property
    def visible(self):
        return self._shown

    @visible.setter
    def visible(self, on):
        self.__dict__["_shown"] = bool(on)
        if on:
            self._place()
        else:
            self.widget.place_forget()

    def _edge(i):
        def get(self):
            return self._box[i]

        def put(self, value):
            self._box[i] = int(value)
            if self._shown:
                self._place()
        return property(get, put)

    left, top, width, height = _edge(0), _edge(1), _edge(2), _edge(3)
    del _edge

    def move(self, left, top, width=None, height=None):
        self._box[:] = [int(left), int(top), int(width if width is not None else self._box[2]),
                        int(height if height is not None else self._box[3])]
        if self._shown:
            self._place()

    def focus(self):
        self._inner().focus_set()


class MenuItem:
    """A menu (``mnuFile.caption``) or a menu entry (``mnuSave.enabled``,
    ``.caption``, and ``.checked`` for entries that can be ticked)."""

    def __init__(self, menu, index, bar, var=None):
        self.__dict__.update(_menu=menu, _index=index, _bar=bar, _var=var)

    def _entry(self):
        return self._menu.entries[self._index]

    @property
    def caption(self):
        return self._menu.label if self._index is None else self._entry()["label"]

    @caption.setter
    def caption(self, text):
        if self._index is None:
            self._menu.label = str(text)
        else:
            self._menu.entryconfigure(self._index, label=str(text))
        self._bar.redraw_soon()

    @property
    def enabled(self):
        return True if self._index is None else self._entry()["state"] != "disabled"

    @enabled.setter
    def enabled(self, on):
        if self._index is not None:
            self._menu.entryconfigure(self._index, state="normal" if on else "disabled")

    @property
    def checked(self):
        return bool(self._var is not None and self._var.get())

    @checked.setter
    def checked(self, on):
        if self._var is None:
            raise AttributeError("this menu entry can't be ticked: turn on Checkable "
                                 "in the Menu Editor")
        self._var.set(1 if on else 0)


_FORMS = []


class FormWindow:
    """A form: ``Form.title``, ``.width``, ``.height``, ``.show()``, ``.hide()``,
    ``.close()``.  The first form is ``Form``; the others are called by their
    names (``Form2.show()``).  You can keep your own values on a form too,
    e.g. ``Form.score = 0``."""

    def __init__(self, win, load=None, unload=None, main=False, center=False):
        self.__dict__.update(widget=win, _load=load, _unload=unload, _loaded=main,
                             _center=center, _shown=main, _wait=None)
        _FORMS.append(self)
        win.on_close = self.close
        if main:
            if center:
                win.center()
        else:
            win.withdraw()

    @property
    def title(self):
        return self.widget.title()

    @title.setter
    def title(self, value):
        self.widget.title(str(value))

    @property
    def width(self):
        return self.widget.client_size()[0]

    @width.setter
    def width(self, value):
        self.widget.set_client_size(int(value), self.height)

    @property
    def height(self):
        return self.widget.client_size()[1]

    @height.setter
    def height(self, value):
        self.widget.set_client_size(self.width, int(value))

    @property
    def visible(self):
        return self._shown

    @property
    def left(self):
        return self.widget.winfo_x()

    @left.setter
    def left(self, value):
        self.widget.geometry("+%d+%d" % (int(value), self.widget.winfo_y()))

    @property
    def top(self):
        return self.widget.winfo_y()

    @top.setter
    def top(self, value):
        self.widget.geometry("+%d+%d" % (self.widget.winfo_x(), int(value)))

    def center(self):
        """Put the form in the middle of the screen."""
        self.widget.center()

    def show(self, modal=False):
        """Open the form (its ``load`` procedure runs the first time).  With
        ``modal=True`` this waits until the form is closed."""
        w = self.widget
        if not self._loaded:
            self._loaded = True
            if self._load:
                self._load()
            if self._center:
                w.center()
        self._shown = True
        w.deiconify()
        w.activate()
        if modal:
            self._wait = tk.BooleanVar(w, False)
            w.update_idletasks()
            w.modal = True
            try:
                w.grab_set()
            except tk.TclError:
                pass
            w.wait_variable(self._wait)

    def hide(self):
        """Take the form off the screen (the program ends when none is left)."""
        w = self.widget
        if w.modal:
            w.modal = False
            try:
                w.grab_release()
            except tk.TclError:
                pass
        self._shown = False
        w.withdraw()
        if self._wait is not None:
            self._wait.set(True)
            self._wait = None
        left = [f for f in _FORMS if f._shown]
        if left:
            left[-1].widget.activate()
        else:
            w.app.quit()

    def close(self):
        """Close the form: its ``unload`` procedure may refuse by returning False."""
        if self._unload and self._unload() is False:
            return
        self.hide()


class Timer:
    """Calls ``action`` every ``interval`` milliseconds while ``enabled``."""

    def __init__(self, widget, interval, action, enabled=True):
        self.widget, self.interval, self.action = widget, interval, action
        self._job = None
        self.enabled = enabled

    @property
    def enabled(self):
        return self._job is not None

    @enabled.setter
    def enabled(self, on):
        if self._job is not None:
            self.widget.after_cancel(self._job)
            self._job = None
        if on:
            self._job = self.widget.after(max(1, int(self.interval)), self._fire)

    def _fire(self):
        self._job = self.widget.after(max(1, int(self.interval)), self._fire)
        if self.action:
            self.action()


_BUTTONS = {"ok": ("OK",), "okcancel": ("Cancel", "OK"), "yesno": ("No", "Yes"),
            "yesnocancel": ("Cancel", "No", "Yes"), "retrycancel": ("Cancel", "Retry")}
_ICONS = {"": "", "info": "note", "note": "note", "question": "note", "warning": "caution",
          "caution": "caution", "error": "stop", "stop": "stop"}


def _msgbox_args(buttons, icon, default):
    """(labels, icon, default index, cancel index) for msgbox()."""
    labels = _BUTTONS[buttons.lower()] if isinstance(buttons, str) else tuple(buttons)
    cancel = next((labels.index(w) for w in ("Cancel", "No") if w in labels), None)
    return (labels, _ICONS.get(icon, icon),
            labels.index(default) if default in labels else len(labels) - 1, cancel)


def msgbox(message, title="", buttons="ok", icon="info", default=None):
    """Show a message and wait.  ``buttons``: "ok", "okcancel", "yesno",
    "yesnocancel", "retrycancel" or your own labels, e.g. ("Save", "Discard");
    ``icon``: "info", "warning", "error" or "" for none; ``default``: the label
    of the button that Return presses.  Returns the label of the button pressed::

        if msgbox("Delete it?", buttons="yesno", icon="warning") == "Yes": ..."""
    labels, picture, default, cancel = _msgbox_args(buttons, icon, default)
    answer = ru.alert(str(message), labels, title=title, icon=picture, default=default,
                      cancel=cancel, parent=Form.widget)
    return answer or labels[-1]


def inputbox(prompt, title="", default=""):
    """Ask for a line of text; None if cancelled."""
    return ru.ask_string(str(prompt), title=title, initial=str(default), parent=Form.widget)
'''

# helpers of Builder's first, method-style programs; added to a script only
# when its code still uses them
LEGACY = '''

# ---- older Builder helpers, still used by this program's code --------------
def text(control):
    return control.text


def set_text(control, value):
    control.text = value


def value(control):
    return control.value


def set_value(control, value):
    control.value = value


def add_item(control, item):
    control.items.append(item)


def clear_items(control):
    control.items.clear()


def close():
    Form.close()
'''
LEGACY_NAMES = ("text", "set_text", "value", "set_value", "add_item", "clear_items", "close")
RESERVED = {"Form", "Control", "ControlArray", "Items", "FormWindow", "Timer", "MenuItem", "msgbox", "inputbox",
            "build", "main", "app", "tk", "ru", "self", "f", "bar", "base64"} | \
    set(LEGACY_NAMES) | set(dir(builtins))


def _py(v):
    return repr(v)


def _chunks(name, data):
    """Lines that assign the string ``data`` to ``name`` in pieces."""
    return ["%s = (" % name] + ["    %s" % _py(data[i:i + 72])
                                for i in range(0, len(data), 72)] + [")"]


def control_lines(c, handlers, fobj="Form", parent="f"):
    """Lines of build() that make control ``c`` (on form ``fobj``, inside
    the widget ``parent``)."""
    n, k = c["name"], c["kind"]
    slot = c.get("slot", -1)
    arr = slot >= 0
    ref, ident = ref_of(c), ident_of(c)
    args = "%d" % slot if arr else ""             # a control array's procedures get the index
    has = lambda ev: "%s_%s" % (n, ev) in handlers  # noqa: E731
    call = lambda ev: "lambda: %s_%s(%s)" % (n, ev, args)  # noqa: E731
    cmd = lambda ev: (", command=" + call(ev)) if has(ev) else ""  # noqa: E731
    box = "%d, %d, %d, %d" % (c["x"], c["y"], c["w"], c["h"])
    out = []

    def make(widget):
        if arr:
            out.append("%s.add(%d, Control(%s, %s, %s))" % (n, slot, _py(k), widget, box))
        else:
            out.append("%s = Control(%s, %s, %s)" % (n, _py(k), widget, box))

    def bind(target, seq, ev):
        if has(ev):
            out.append("%s.bind(%s, lambda e: %s_%s(%s))" % (target, _py(seq), n, ev, args))

    if k == "Label":
        make("ru.RLabel(%s, text=%s, font_key=%s, anchor=%s)"
             % (parent, _py(c["text"]), _py(c["font"]), _py(c["anchor"])))
        bind(ref + ".widget", "<Button-1>", "click")
    elif k == "Button":
        make("ru.RButton(%s, text=%s%s%s)" % (parent, _py(c["text"]),
                                              ", default=True" if c["default"] else "",
                                              cmd("click")))
    elif k == "TextBox":
        make("ru.REntry(%s)" % parent)
        if c["text"]:
            out.append("%s.text = %s" % (ref, _py(c["text"])))
        bind(ref + ".widget", "<KeyRelease>", "change")
        bind(ref + ".widget", "<Return>", "enter")
    elif k == "TextArea":
        make("ru.ScrolledText(%s, wrap=%s)" % (parent, _py("word" if c["wrap"] else "none")))
        if c["text"]:
            out.append("%s.text = %s" % (ref, _py(c["text"])))
        bind(ref + ".widget.text", "<KeyRelease>", "change")
    elif k == "CheckBox":
        make("ru.RCheckbutton(%s, text=%s, variable=tk.IntVar(f, %d)%s)"
             % (parent, _py(c["text"]), 1 if c["checked"] else 0, cmd("click")))
    elif k == "RadioButton":
        make("ru.RRadiobutton(%s, text=%s, variable=%s.groups[%s], value=%s%s)"
             % (parent, _py(c["text"]), fobj, _py(c["group"]), _py(ident), cmd("click")))
    elif k == "ListBox":
        make("ru.ScrolledListbox(%s)" % parent)
        items = split_items(c["items"])
        if items:
            out.append("%s.items = %s" % (ref, _py(items)))
        bind(ref + ".widget.listbox", "<<ListboxSelect>>", "select")
        bind(ref + ".widget.listbox", "<Double-Button-1>", "double_click")
    elif k == "ComboBox":
        make("ru.ComboBox(%s, items=%s, index=%d%s)" % (
            parent, _py(split_items(c["items"])), c["index"],
            (", command=lambda i: %s_select(%s)" % (n, args)) if has("select") else ""))
    elif k == "Slider":
        lo, hi = c["minimum"], max(c["minimum"], c["maximum"])
        make("ru.Slider(%s, orient=%s, minimum=%d, maximum=%d, value=%d%s)" % (
            parent, _py("vertical" if c["vertical"] else "horizontal"), lo, hi,
            max(lo, min(hi, c["value"])),
            (", command=lambda v: %s_change(%s)" % (n, args)) if has("change") else ""))
    elif k == "Image":
        if c["picture"]:
            out += _chunks("%s_data" % ident, c["picture"])
            make("ru.ImageBox(%s, base64.b64decode(%s_data), stretch=%s)"
                 % (parent, ident, bool(c["stretch"])))
        else:
            make("ru.ImageBox(%s, stretch=%s)" % (parent, bool(c["stretch"])))
        bind(ref + ".widget", "<Button-1>", "click")
    elif k == "Canvas":
        make("ru.DrawBox(%s)" % parent)
        bind(ref + ".widget", "<Button-1>", "click")
    elif k == "GroupBox":
        make("ru.RGroup(%s, text=%s)" % (parent, _py(c["text"])))
        out.append("tk.Misc.lower(%s.widget)            # behind the other controls" % ref)
    elif k == "ProgressBar":
        make("ru.RProgressbar(%s, value=%d, maximum=%d)" % (parent, c["value"],
                                                            max(1, c["maximum"])))
    elif k == "Timer":
        out.append("%s = Timer(%s.widget, %d, %s, enabled=%s)" % (
            n, fobj, c["interval"], call("timer") if has("timer") else "None", c["enabled"]))
        return out
    if k == "TextBox":
        for key in ("password", "locked"):
            if c[key]:
                out.append("%s.%s = True" % (ref, key))
        if c["maxlength"]:
            out.append("%s.maxlength = %d" % (ref, c["maxlength"]))
    for key in ("back", "fore", "tip"):
        if c.get(key):
            out.append("%s.%s = %s" % (ref, key, _py(c[key])))
    for key in ("fontsize", "bold", "italic"):
        if c.get(key):
            out.append("%s.%s = %s" % (ref, key, _py(c[key])))
    if c.get("pointer") and c["pointer"] != "default":
        out.append("%s.pointer = %s" % (ref, _py(c["pointer"])))
    inner = {"TextArea": ref + ".widget.text", "ListBox": ref + ".widget.listbox"}.get(
        k, ref + ".widget")
    for ev in (KEY_EVENTS if k in FOCUSABLE else ()) + MOUSE_EVENTS:
        if has(ev):
            handler = ("lambda *a: %s_%s(%d, *a)" % (n, ev, slot)) if arr else "%s_%s" % (n, ev)
            out.append("_on(%s, %s, %s)" % (inner, _py(ev), handler))
    return out


def menu_lines(form, handlers):
    """Lines of build() that make the form's menu bar from its menu items."""
    items = clean_menu(form.get("menu"))
    items = [m for m in items if m["name"].isidentifier()]
    if not items:
        return []
    out = ["bar = %s.widget.menubar" % form["_obj"]]
    menus = {}
    for i, m in enumerate(items):
        lvl, name, cap = m["level"], m["name"], _py(m["caption"])
        if lvl == 0:
            out.append("%s_menu = bar.add_menu(%s)" % (name, cap))
            out.append("%s = MenuItem(%s_menu, None, bar)" % (name, name))
            menus[0] = name + "_menu"
            continue
        parent = menus[lvl - 1]
        if m["caption"] == "-":
            out.append("%s.add_separator()" % parent)
            continue
        opts = ""
        if m["shortcut"]:
            opts += ", accelerator=%s" % _py(m["shortcut"])
        if not m["enabled"]:
            opts += ", state='disabled'"
        if menu_has_kids(items, i):
            out.append("%s_menu = ru.RMenu(%s)" % (name, cap))
            out.append("%s = MenuItem(%s, %s.add_cascade(%s, %s_menu%s), bar)" % (
                name, parent, parent, cap, name,
                ", state='disabled'" if not m["enabled"] else ""))
            menus[lvl] = name + "_menu"
            continue
        handler = ", command=lambda: %s_click()" % name if "%s_click" % name in handlers else ""
        if m["checkable"]:
            out.append("%s_var = tk.IntVar(f, %d)" % (name, 1 if m["checked"] else 0))
            out.append("%s = MenuItem(%s, %s.add_checkbutton(%s, variable=%s_var%s%s), bar, %s_var)"
                       % (name, parent, parent, cap, name, handler, opts, name))
        else:
            out.append("%s = MenuItem(%s, %s.add_command(%s%s%s), bar)"
                       % (name, parent, parent, cap, handler, opts))
    out.append("bar.bind_accelerators(%s.widget)" % form["_obj"])
    return out


def split_items(s):
    return [p.strip() for p in s.split(",") if p.strip()]


def icon_data(path):
    """Base64 PNG data (64x64) for the image file at ``path``, for a program's
    icon; raises OSError/ValueError/RuntimeError if it can't be read."""
    png = ru.Icon(path).png(ICON_SIZE)
    return base64.b64encode(png).decode("ascii")


def picture_data(path):
    """Base64 data of the PNG or GIF file at ``path``, for an Image control;
    raises OSError/ValueError if it can't be used."""
    with open(path, "rb") as fh:
        raw = fh.read(IMAGE_LIMIT + 1)
    if len(raw) > IMAGE_LIMIT:
        raise ValueError("The picture is larger than %d KB." % (IMAGE_LIMIT // 1024))
    if not (raw.startswith(b"\x89PNG") or raw.startswith(b"GIF8")):
        raise ValueError("Only PNG and GIF pictures can be used.")
    return base64.b64encode(raw).decode("ascii")


def icon_lines(form):
    """The script lines that define ``ICON``: the default RetroUI program icon,
    or the form's own picture."""
    data = form.get("icon") or ""
    if not data:
        return ["ICON = ru.DEFAULT_ICON               # change it in Builder: Properties > Icon"]
    return _chunks("ICON_PNG", data) + ["ICON = ru.Icon(base64.b64decode(ICON_PNG))"]


def generate_all(project):
    """(source, ranges): the program as Python source, and for each form where its
    code sits in the source as ``(start, line count)`` (code line 1 is line
    ``start + 1`` of the source)."""
    forms = project.forms
    codes = [fd["code"].rstrip("\n") for fd in forms]
    handlers = set()
    for code in codes:
        handlers |= defined_handlers(code)
    objs = [project.form_object(i) for i in range(len(forms))]
    names = list(objs)
    for fd in forms:
        names += [c["name"] for c in fd["controls"]]
        names += [m["name"] for m in clean_menu(fd["form"].get("menu"))
                  if m["name"].isidentifier()]
    names = list(dict.fromkeys(names))
    uses_base64 = bool(forms[0]["form"].get("icon")) or any(
        c["kind"] == "Image" and c["picture"] for fd in forms for c in fd["controls"])

    L = ["#!/usr/bin/env python3",
         '"""%s - a RetroUI program made with RetroUI Builder.' % forms[0]["form"]["name"],
         "",
         "Run it with:  python3 %s.py [theme]" % forms[0]["form"]["name"],
         '"""',
         ""]
    if uses_base64:
        L.append("import base64")
    L += ["import tkinter as tk",
          "",
          "import retroui as ru",
          ""]
    L += RUNTIME.rstrip("\n").split("\n")
    if any(re.search(r"(?<![\w.])%s\s*\(" % n, "\n".join(codes)) for n in LEGACY_NAMES):
        L += LEGACY.rstrip("\n").split("\n")
    L += ["",
          "",
          "def build(app):",
          '    """Make the windows and their controls: the names your code uses."""',
          "    global %s" % ", ".join(names)]
    for i, fd in enumerate(forms):
        form, fobj = fd["form"], objs[i]
        form = dict(form, _obj=fobj)
        menu = [m for m in clean_menu(form.get("menu")) if m["name"].isidentifier()]
        high = "%d" % form["h"] + (" + ru.get_theme().menubar_height()" if menu else "")
        load = ("lambda: %s_load()" % fobj) if i and "%s_load" % fobj in handlers else "None"
        unload = ("lambda: %s_unload()" % fobj) if "%s_unload" % fobj in handlers else "None"
        L += ["    %s = FormWindow(" % fobj,
              "        ru.RWindow(app, %s, size=(%d, %s), resizable=%s%s)," % (
                  _py(form["title"]), form["w"], high, bool(form["resizable"]),
                  ", menubar=True" if menu else ""),
              "        load=%s, unload=%s, main=%s, center=%s)" % (
                  load, unload, i == 0, bool(form.get("center")))]
        L.append("    f = %s.widget.body" % fobj)
        if form.get("back"):
            L.append("    f.configure(bg=%s)" % _py(form["back"]))
        groups = []
        for c in fd["controls"]:
            if c["kind"] == "RadioButton" and c["group"] not in groups:
                groups.append(c["group"])
        if groups:
            L.append("    %s.groups = {" % fobj)
            for g in groups:
                checked = next((ident_of(c) for c in fd["controls"] if c["kind"] == "RadioButton"
                                and c["group"] == g and c["checked"]), "")
                L.append("        %s: tk.StringVar(f, %s)," % (_py(g), _py(checked)))
            L.append("    }")
        ctrls = ordered(fd["controls"])
        made = set()
        for c in ctrls:
            if c.get("slot", -1) >= 0 and c["name"] not in made:
                made.add(c["name"])
                L.append("    %s = ControlArray()" % c["name"])
        for c in ctrls:
            where = "f"
            if c.get("parent"):
                where = "%s.widget.body" % c["parent"]
            L += ["    " + line for line in control_lines(c, handlers, fobj, where)]
        L += ["    " + line for line in menu_lines(form, handlers)]
        for ev in FORM_EVENTS[2:]:
            if "%s_%s" % (fobj, ev) in handlers:
                if ev == "resize":
                    L.append("    %s.widget.body.bind('<Configure>', lambda e: %s_resize(), "
                             "add='+')" % (fobj, fobj))
                else:                  # keys go to the window, the mouse is measured on the form
                    target = "%s.widget" % fobj + (".body" if ev in MOUSE_EVENTS else "")
                    L.append("    _on(%s, %s, %s_%s)" % (target, _py(ev), fobj, ev))
        tabs = sorted((c for c in ctrls if c["kind"] in FOCUSABLE), key=lambda c: c["tab"])
        if len(tabs) > 1:
            L.append("    _tab_order([%s])" % ", ".join(ref_of(c) for c in tabs))
    ranges = []
    for i, fd in enumerate(forms):
        begin, end = (CODE_START, CODE_END) if i == 0 else form_markers(objs[i])
        L += ["", "", begin]
        ranges.append((len(L), len(codes[i].split("\n")) if codes[i] else 0))
        L += codes[i].split("\n") if codes[i] else []
        L.append(end)
    L += ["", ""]
    L += icon_lines(forms[0]["form"])
    L += ["",
          "",
          "def main(theme=None):",
          "    app = ru.RetroApp(theme=theme or %s, icon=ICON)" % (
              _py(forms[0]["form"]["theme"]) if forms[0]["form"]["theme"]
              else 'ru.saved_theme("win31")'),
          "    build(app)"]
    if "Form_load" in handlers:
        L.append("    Form_load()")
    L += ["    app.mainloop()",
          "",
          "",
          'if __name__ == "__main__":',
          "    import sys",
          "    main(sys.argv[1] if len(sys.argv) > 1 else None)",
          "",
          "",
          "# The form, for RetroUI Builder (File > Open this script to edit it):",
          PROJECT_TAG + json.dumps(project.state(), sort_keys=True),
          ""]
    return "\n".join(L), ranges


def generate(project):
    """(source, line) - the program, and the script line where the first form's
    code starts (line 1 of the code is script line ``line + 1``)."""
    src, ranges = generate_all(project)
    return src, ranges[0][0]


def parse_script(text):
    """A Project from a script that Builder saved; ValueError if it isn't one."""
    lines = text.split("\n")
    tagged = [l for l in lines if l.startswith(PROJECT_TAG)]
    if not tagged:
        raise ValueError("This script wasn't made with RetroUI Builder.")
    try:
        st = json.loads(tagged[-1][len(PROJECT_TAG):])
    except ValueError as e:
        raise ValueError("The Builder data at the end of the script is damaged (%s)." % e)
    p = Project()
    p.set_state(st)
    for i, fd in enumerate(p.forms):
        begin, end = (CODE_START, CODE_END) if i == 0 else form_markers(p.form_object(i))
        if begin in lines and end in lines:
            a, b = lines.index(begin), lines.index(end)
            fd["code"] = "\n".join(lines[a + 1:b]).strip("\n")
        elif i == 0 and OLD_CODE_START in lines and OLD_CODE_END in lines:   # method-style
            a, b = lines.index(OLD_CODE_START), lines.index(OLD_CODE_END)
            fd["code"] = convert_old_code("\n".join(
                l[4:] if l.startswith("    ") else l.lstrip() for l in lines[a + 1:b]).strip("\n"))
            p.converted = True
        if fd["code"]:
            fd["code"] += "\n"
    p.current = 0
    return p


def example_project():
    """The program Builder starts with."""
    p = Project()
    p.form.update(name="Hello", title="Hello", w=304, h=200)
    p.add("Label", 16, 16, 272, 20)["text"] = "What's your name?"
    p.add("TextBox", 16, 40, 176, 24)
    b = p.add("Button", 200, 40, 88, 26)
    b.update(text="Greet", default=True)
    p.add("Label", 16, 80, 272, 20)["text"] = ""
    p.add("CheckBox", 16, 112, 160, 22)["text"] = "Shout"
    p.add("ProgressBar", 16, 160, 272, 18)["value"] = 0
    p.code = (
        "def Form_load():\n"
        "    Text1.focus()\n"
        "\n"
        "def Button1_click():\n"
        "    name = Text1.text.strip() or \"stranger\"\n"
        "    greeting = \"Hello, %s!\" % name\n"
        "    if Check1.checked:\n"
        "        greeting = greeting.upper()\n"
        "    Label2.text = greeting\n"
        "    Progress1.value += 10\n"
        "    print(greeting)\n"
        "\n"
        "def Text1_enter():\n"
        "    Button1_click()\n")
    return p


def tour_project():
    """A program that uses most of what Builder has: a menu, a Frame, a combo box, a
    slider, a canvas to draw on, a control array, key events and a second form."""
    p = Project()
    p.form.update(name="Tour", title="Tour of Builder", w=472, h=316, center=True)
    M = new_menu_item
    p.form["menu"] = clean_menu([
        M("mnuFile", "File", 0), dict(M("mnuClear", "Clear Canvas", 1), shortcut="Cmd+K"),
        M("mnuSep", "-", 1), dict(M("mnuQuit", "Quit", 1), shortcut="Cmd+Q"),
        M("mnuHelp", "Help", 0), M("mnuAbout", "About…", 1)])
    box = p.add("GroupBox", 8, 8, 208, 168)
    box["text"] = "Pen"
    combo = p.add("ComboBox", 8, 8, 184, 24, parent=box["name"])
    combo["items"] = "Red, Green, Blue, Black"
    slider = p.add("Slider", 8, 44, 184, 18, parent=box["name"])
    slider.update(minimum=1, maximum=20, value=6, tip="Pen size")
    check = p.add("CheckBox", 8, 72, 184, 22, parent=box["name"])
    check["text"] = "Filled"
    for i, (text, x, w) in enumerate((("Small", 8, 56), ("Medium", 68, 64), ("Large", 136, 56))):
        b = p.add("Button", x, 104, w, 26, parent=box["name"])
        b.update(name="Size", text=text, slot=i)
    canvas = p.add("Canvas", 224, 8, 240, 168)
    canvas["pointer"] = "cross"
    hint = p.add("Label", 8, 184, 456, 20)
    hint["text"] = "Click on the canvas to draw."
    p.add("Label", 8, 214, 176, 20)["text"] = "Type here (no digits):"
    text = p.add("TextBox", 192, 212, 184, 24)
    text["tip"] = "Digits are refused by Text1_key_press"
    about = p.add("Button", 8, 256, 104, 28)
    about["text"] = "About…"
    quit_btn = p.add("Button", 360, 256, 104, 28)
    quit_btn["text"] = "Quit"
    two = p.add_form()
    p.current = two
    p.form.update(name="About", title="About the tour", w=360, h=168, center=True)
    for i, line in enumerate(("Made with RetroUI Builder.", "This is a second form,",
                              "opened with About.show(modal=True).")):
        p.add("Label", 16, 16 + 24 * i, 328, 20)["text"] = line
    ok = p.add("Button", 128, 108, 104, 28)
    ok.update(name="OkButton", text="OK", default=True)
    p.code = ("def OkButton_click():\n"
              "    About.hide()\n")
    p.current = 0
    p.code = (
        "def Form_load():\n"
        "    Canvas1.write(8, 8, \"Click to draw with the pen\", \"gray\")\n"
        "\n"
        "def Canvas1_mouse_down(button, x, y):\n"
        "    colour = Combo1.text.lower()\n"
        "    Canvas1.circle(x, y, Slider1.value, colour, colour if Check1.checked else \"\")\n"
        "    Label1.text = \"Drew a %s circle at %d, %d\" % (colour, x, y)\n"
        "\n"
        "def Size_click(index):\n"
        "    # a control array: Size[0], Size[1] and Size[2] share this procedure\n"
        "    Slider1.value = (3, 8, 15)[index]\n"
        "\n"
        "def Text1_key_press(key):\n"
        "    if key.isdigit():\n"
        "        return False              # returning False cancels the key\n"
        "\n"
        "def mnuClear_click():\n"
        "    Canvas1.clear()\n"
        "\n"
        "def mnuAbout_click():\n"
        "    About.show(modal=True)\n"
        "\n"
        "def Button2_click():\n"
        "    mnuAbout_click()\n"
        "\n"
        "def mnuQuit_click():\n"
        "    if msgbox(\"Quit the tour?\", buttons=\"yesno\", icon=\"question\") == \"Yes\":\n"
        "        Form.close()\n"
        "\n"
        "def Button3_click():\n"
        "    mnuQuit_click()\n")
    return p


def replace_in(code, pattern, repl, case=False):
    """``code`` with every ``pattern`` replaced by ``repl``, and how many there were."""
    if not pattern:
        return code, 0
    return re.subn(re.escape(pattern), lambda m: repl, code, flags=0 if case else re.I)


# ==========================================================================
# Designer widgets: real RetroUI controls, made inert
# ==========================================================================
DESIGN_TAG = "RetroBuilderDesign"


def make_widget(parent, c):
    """A live RetroUI widget showing control ``c`` (design time: no events)."""
    k = c["kind"]
    if k == "Label":
        w = ru.RLabel(parent, text=c["text"], font_key=c["font"], anchor=c["anchor"])
    elif k == "Button":
        w = ru.RButton(parent, text=c["text"], default=c["default"])
    elif k == "TextBox":
        w = ru.REntry(parent, cursor="arrow")
        w.insert(0, c["text"])
    elif k == "TextArea":
        w = ru.ScrolledText(parent, wrap="word" if c["wrap"] else "none", cursor="arrow")
        w.text.insert("1.0", c["text"])
    elif k == "CheckBox":
        w = ru.RCheckbutton(parent, text=c["text"], variable=tk.IntVar(parent, int(c["checked"])))
    elif k == "RadioButton":
        w = ru.RRadiobutton(parent, text=c["text"], value="on",
                            variable=tk.StringVar(parent, "on" if c["checked"] else ""))
    elif k == "ListBox":
        w = ru.ScrolledListbox(parent, cursor="arrow")
        for item in split_items(c["items"]):
            w.listbox.insert("end", item)
    elif k == "ComboBox":
        items = split_items(c["items"])
        w = ru.ComboBox(parent, items=items, index=c["index"])
    elif k == "Slider":
        lo, hi = c["minimum"], max(c["minimum"], c["maximum"])
        w = ru.Slider(parent, orient="vertical" if c["vertical"] else "horizontal",
                      minimum=lo, maximum=hi, value=max(lo, min(hi, c["value"])))
    elif k == "Image":
        w = ru.ImageBox(parent, base64.b64decode(c["picture"]) if c["picture"] else None,
                        stretch=c["stretch"])
        if not c["picture"]:                # show where an empty picture is
            w._label.configure(text="(picture)", font=ru.get_theme().font("small"))
    elif k == "Canvas":
        w = ru.DrawBox(parent)
        w.create_text(6, 6, text="(canvas)", anchor="nw", fill=ru.get_theme().colors["disabled"],
                      font=ru.get_theme().font("small"))
    elif k == "GroupBox":
        w = ru.RGroup(parent, text=c["text"])
    elif k == "ProgressBar":
        w = ru.RProgressbar(parent, value=c["value"], maximum=max(1, c["maximum"]))
    else:                                   # Timer: only an icon at design time
        w = TimerIcon(parent)
    style_widget(w, c)
    return w


_RUNTIME = {"ru": ru, "tk": tk, "__name__": "builder_runtime"}


def style_widget(w, c):
    """Show a control's colours and font at design time, with the same code the
    running program uses."""
    if c["kind"] == "Timer" or not any(c.get(k) for k in STYLE_KEYS):
        return
    if "Control" not in _RUNTIME:
        exec(RUNTIME, _RUNTIME)
    ctl = _RUNTIME["Control"](c["kind"], w, 0, 0, 1, 1)
    w.place_forget()
    for key in STYLE_KEYS:
        if c.get(key):
            try:
                setattr(ctl, key, c[key])
            except (tk.TclError, ValueError):
                pass


class TimerIcon(tk.Canvas):
    """How a Timer looks on the form while designing (invisible when running)."""

    def __init__(self, master):
        super().__init__(master, highlightthickness=0, bd=0)
        ru.attach(self)
        self.bind("<Configure>", lambda e: self.redraw())

    def apply_theme(self, theme):
        self.redraw()

    def redraw(self):
        th = ru.get_theme()
        c = th.colors
        d.clear(self)
        w, h = self.winfo_width(), self.winfo_height()
        self.configure(bg=c["face"])
        d.bevel(self, 0, 0, w - 1, h - 1, c["light"], c["shade"])
        d.frame(self, 0, 0, w - 1, h - 1, c["border"])
        draw_tool(self, "Timer", 4, (h - 16) // 2, c["fg"], c["field"], c["select"])
        self.create_text(24, h // 2, text="Timer", anchor="w", font=th.font("small"),
                         fill=c["fg"])


def draw_tool(c, kind, x, y, ink, paper, accent):
    """A 16x16 toolbox picture of ``kind`` at (x, y)."""
    if kind == "Pointer":
        c.create_polygon(x + 4, y + 1, x + 4, y + 14, x + 7, y + 11, x + 10, y + 16,
                         x + 12, y + 15, x + 9, y + 10, x + 13, y + 10,
                         fill=paper, outline=ink)
    elif kind == "Label":
        c.create_text(x + 8, y + 8, text="A", fill=ink,
                      font=(ru.get_theme().font("ui").actual("family"), -15, "bold"))
    elif kind == "Button":
        d.round_box(c, x, y + 3, x + 15, y + 12, 3, paper, ink)
        d.hline(c, x + 4, x + 11, y + 7, ink)
    elif kind == "TextBox":
        d.fill(c, x, y + 3, x + 15, y + 12, paper)
        d.frame(c, x, y + 3, x + 15, y + 12, ink)
        d.text(c, x + 2, y + 8, "ab", ("Helvetica", -9), ink)
        d.vline(c, x + 12, y + 5, y + 10, ink)
    elif kind == "TextArea":
        d.fill(c, x, y, x + 15, y + 15, paper)
        d.frame(c, x, y, x + 15, y + 15, ink)
        for yy in (3, 6, 9, 12):
            d.hline(c, x + 2, x + (9 if yy == 12 else 11), y + yy, ink)
        d.vline(c, x + 13, y + 1, y + 14, ink)
    elif kind == "CheckBox":
        d.fill(c, x, y + 4, x + 7, y + 11, paper)
        d.frame(c, x, y + 4, x + 7, y + 11, ink)
        c.create_line(x + 2, y + 7, x + 4, y + 9, x + 7, y + 3, fill=ink, width=2)
        d.hline(c, x + 10, x + 15, y + 8, ink)
    elif kind == "RadioButton":
        d.disc(c, x, y + 4, x + 7, y + 11, paper, ink)
        d.fill(c, x + 3, y + 7, x + 4, y + 8, ink)
        d.hline(c, x + 10, x + 15, y + 8, ink)
    elif kind == "ListBox":
        d.fill(c, x, y, x + 15, y + 15, paper)
        d.frame(c, x, y, x + 15, y + 15, ink)
        d.fill(c, x + 1, y + 5, x + 11, y + 8, accent)
        for yy in (3, 10, 13):
            d.hline(c, x + 2, x + 9, y + yy, ink)
        d.vline(c, x + 12, y + 1, y + 14, ink)
    elif kind == "ComboBox":
        d.fill(c, x, y + 3, x + 15, y + 12, paper)
        d.frame(c, x, y + 3, x + 15, y + 12, ink)
        d.hline(c, x + 2, x + 7, y + 7, ink)
        d.vline(c, x + 10, y + 3, y + 12, ink)
        c.create_polygon(x + 11, y + 6, x + 14, y + 6, x + 12.5, y + 9, fill=ink, outline=ink)
    elif kind == "Slider":
        d.hline(c, x, x + 15, y + 8, ink)
        d.fill(c, x + 8, y + 4, x + 11, y + 12, paper)
        d.frame(c, x + 8, y + 4, x + 11, y + 12, ink)
    elif kind == "Image":
        d.fill(c, x, y + 1, x + 15, y + 14, paper)
        d.frame(c, x, y + 1, x + 15, y + 14, ink)
        c.create_polygon(x + 2, y + 12, x + 6, y + 6, x + 9, y + 10, x + 11, y + 8,
                         x + 14, y + 12, fill=accent, outline=ink)
        d.disc(c, x + 10, y + 3, x + 13, y + 6, paper, ink)
    elif kind == "Canvas":
        d.fill(c, x, y + 1, x + 15, y + 14, paper)
        d.frame(c, x, y + 1, x + 15, y + 14, ink)
        c.create_line(x + 2, y + 11, x + 6, y + 5, x + 9, y + 9, x + 13, y + 4, fill=accent,
                      width=2)
    elif kind == "GroupBox":
        d.frame(c, x, y + 3, x + 15, y + 15, ink)
        d.fill(c, x + 2, y + 1, x + 9, y + 5, c.cget("bg"))
        d.hline(c, x + 3, x + 8, y + 3, ink)
    elif kind == "ProgressBar":
        d.fill(c, x, y + 4, x + 15, y + 11, paper)
        d.fill(c, x + 1, y + 5, x + 9, y + 10, accent)
        d.frame(c, x, y + 4, x + 15, y + 11, ink)
    elif kind == "Timer":
        d.disc(c, x + 1, y + 1, x + 14, y + 14, paper, ink)
        d.vline(c, x + 7, y + 3, y + 8, ink)
        d.hline(c, x + 7, x + 11, y + 8, ink)


def is_mono(theme):
    for v in theme.colors.values():
        if isinstance(v, str) and v.startswith("#") and len(v) == 7:
            if not (v[1:3] == v[3:5] == v[5:7]):
                return False
    return True


def all_widgets(w):
    yield w
    for ch in w.winfo_children():
        yield from all_widgets(ch)


# ==========================================================================
# Toolbox
# ==========================================================================
TOOLS = ["Pointer"] + list(KINDS)


class Toolbox(tk.Canvas):
    ROW = 24

    def __init__(self, master, ide):
        super().__init__(master, highlightthickness=0, bd=0, width=132,
                         height=self.ROW * len(TOOLS) + 4)
        self.ide = ide
        ru.attach(self)
        self.bind("<ButtonPress-1>", self._click)
        self.bind("<Double-Button-1>", self._double)
        self.bind("<Configure>", lambda e: self.redraw())

    def apply_theme(self, theme):
        self.redraw()

    def redraw(self):
        th = ru.get_theme()
        col = th.colors
        d.clear(self)
        self.configure(bg=col["window"])
        mono = is_mono(th)
        accent = col["fg"] if mono else col["select"]
        for i, kind in enumerate(TOOLS):
            y = 2 + i * self.ROW
            on = kind == self.ide.tool
            fg = col["fg"]
            if on:
                d.fill(self, 2, y, self.winfo_width() - 3, y + self.ROW - 1, col["select"])
                fg = col["select_fg"]
            box_bg = col["select"] if on else col["window"]
            self.configure(bg=box_bg)            # for GroupBox's notch
            draw_tool(self, kind, 6, y + 4, col["select_fg"] if on else col["fg"],
                      col["field"], col["select_fg"] if on and not mono else accent)
            self.configure(bg=col["window"])
            self.create_text(30, y + self.ROW // 2, text=kind, anchor="w", fill=fg,
                             font=th.font("ui"))

    def tool_at(self, y):
        i = (y - 2) // self.ROW
        return TOOLS[i] if 0 <= i < len(TOOLS) else None

    def _click(self, e):
        t = self.tool_at(e.y)
        if t:
            self.ide.set_tool(t)

    def _double(self, e):
        t = self.tool_at(e.y)
        if t and t != "Pointer":
            self.ide.drop_control(t)


# ==========================================================================
# Form designer
# ==========================================================================
HANDLES = ("nw", "n", "ne", "e", "se", "s", "sw", "w")
HANDLE_CURSORS = dict(nw="top_left_corner", n="sb_v_double_arrow", ne="top_right_corner",
                      e="sb_h_double_arrow", se="bottom_right_corner", s="sb_v_double_arrow",
                      sw="bottom_left_corner", w="sb_h_double_arrow")
DOT = ("#" + "." * (GRID - 1),) + ("." * GRID,) * (GRID - 1)


class Designer:
    """The form being designed: a window whose surface holds the controls."""

    def __init__(self, ide, pos):
        self.ide = ide
        f = ide.project.form
        self.win = ru.RWindow(ide.app, "%s (Form)" % f["name"], size=(f["w"], f["h"]),
                              pos=pos, menubar=True, on_close=lambda: self.win.withdraw())
        self.bar = self.win.menubar            # previews the form's menu, when it has one
        self.bar.pack_forget()
        self._settling = 0                     # >0 while we resize the window ourselves
        self.set_form_size()
        self.surface = s = tk.Canvas(self.win.body, highlightthickness=0, bd=0)
        s.pack(fill="both", expand=True)
        self.widgets = {}            # control name -> widget
        self.handles = {}
        for h in HANDLES:
            fr = tk.Frame(s, width=6, height=6, bd=0, highlightthickness=0,
                          cursor=HANDLE_CURSORS[h])
            fr.bind("<ButtonPress-1>", lambda e, h=h: self._handle_press(e, h))
            fr.bind("<B1-Motion>", self._handle_motion)
            fr.bind("<ButtonRelease-1>", self._handle_release)
            self.handles[h] = fr
        self.band = [tk.Frame(s, bd=0, highlightthickness=0) for _ in range(4)]
        self.marks = []              # corner marks of a selection of several controls
        self._drag = None
        self._resizing = False
        ru.attach(self)
        s.bind("<Configure>", self._configured)
        s.bind("<ButtonPress-1>", self._surface_press)
        s.bind("<B1-Motion>", self._motion)
        s.bind("<ButtonRelease-1>", self._release)
        s.bind("<Double-Button-1>", lambda e: ide.show_code(ide.project.form_object(), "load"))
        s.bind("<ButtonPress-2>", self._context)
        s.bind("<ButtonPress-3>", self._context)
        s.bind_class(DESIGN_TAG, "<ButtonPress-1>", self._ctl_press)
        s.bind_class(DESIGN_TAG, "<B1-Motion>", self._motion)
        s.bind_class(DESIGN_TAG, "<ButtonRelease-1>", self._release)
        s.bind_class(DESIGN_TAG, "<Double-Button-1>", self._ctl_double)
        s.bind_class(DESIGN_TAG, "<ButtonPress-2>", self._context)
        s.bind_class(DESIGN_TAG, "<ButtonPress-3>", self._context)
        for seq in ("<ButtonPress>", "<ButtonRelease>", "<Motion>", "<KeyPress>",
                    "<FocusIn>", "<Enter>", "<Leave>", "<MouseWheel>"):
            if not s.bind_class(DESIGN_TAG, seq):
                s.bind_class(DESIGN_TAG, seq, lambda e: "break")
        for key, (dx, dy) in {"Left": (-1, 0), "Right": (1, 0), "Up": (0, -1),
                              "Down": (0, 1)}.items():
            s.bind("<%s>" % key, lambda e, dx=dx, dy=dy: ide.nudge(dx, dy, e.state & 1))
        s.bind("<Delete>", lambda e: ide.delete_control())
        s.bind("<BackSpace>", lambda e: ide.delete_control())
        self.apply_theme(ru.get_theme())

    # ---- theme / painting ---------------------------------------------------
    def apply_theme(self, theme):
        c = theme.colors
        self.ink = c["border"]
        for fr in self.handles.values():
            fr.configure(bg=c["fg"] if is_mono(theme) else c["select"])
        for fr in self.band:
            fr.configure(bg=c["fg"])
        self.paint_grid()

    def paint_grid(self):
        s = self.surface
        th = ru.get_theme()
        bg = th.colors["window"]
        back = self.ide.project.form.get("back")
        if back:
            try:
                s.winfo_rgb(back)
                bg = back
            except tk.TclError:
                pass
        dot = th.colors["shade"] if th.colors["shade"].lower() != bg.lower() else th.colors["fg"]
        s.configure(bg=bg)
        d.clear(s)
        w, h = s.winfo_width(), s.winfo_height()
        if w > 1:
            d.tile(s, 0, 0, w, h, DOT, dot, bg)

    def _configured(self, e):
        self.paint_grid()
        if self._settling:           # the window is being set to the form's size: not the user
            return
        f = self.ide.project.form
        if (e.width, e.height) != (f["w"], f["h"]) and e.width > 1:
            f["w"], f["h"] = e.width, e.height
            self.ide.form_resized()

    # ---- the menu bar preview ---------------------------------------------------
    def refresh_menu(self):
        """Show the form's menu bar above it (a preview: the menus open, but do
        nothing), or hide the bar when the form has no menu."""
        f = self.ide.project.form
        items = clean_menu(f["menu"])
        bar = self.bar
        bar.menus.clear()
        menus = {}
        for i, m in enumerate(items):
            lvl = m["level"]
            cap = m["caption"] or m["name"]
            if lvl == 0:
                menus[0] = bar.add_menu(cap)
                continue
            parent = menus[lvl - 1]
            if m["caption"] == "-":
                parent.add_separator()
            elif menu_has_kids(items, i):
                sub = ru.RMenu(cap)
                parent.add_cascade(cap, sub)
                menus[lvl] = sub
            else:
                parent.add_command(cap, accelerator=m["shortcut"],
                                   state="normal" if m["enabled"] else "disabled")
        shown = bool(bar.winfo_manager())
        if items and not shown:
            bar.pack(side="top", fill="x", before=self.win.body)
        elif not items and shown:
            bar.pack_forget()
        bar.redraw_soon()
        self.set_form_size()

    def set_form_size(self):
        """Give the window the form's size (plus room for the menu bar, if showing)."""
        f = self.ide.project.form
        extra = ru.get_theme().menubar_height() if self.bar.winfo_manager() else 0
        # Resizing the window sends Configure events with the sizes it passes through;
        # they must not be taken for the user resizing the form (that would overwrite it).
        self._settling += 1
        self.win.update_idletasks()
        self.win.set_client_size(f["w"], f["h"] + extra)
        self.win.update_idletasks()
        self.win.after(200, self._settled)

    def _settled(self):
        self._settling = max(0, self._settling - 1)

    # ---- building ---------------------------------------------------------------
    def rebuild(self):
        """Recreate every control widget from the project."""
        for w in self.widgets.values():
            try:
                w.destroy()
            except tk.TclError:
                pass
        self.widgets = {}
        for c in ordered(self.ide.project.controls):
            self.add_widget(c)
        self.restack()
        self.show_selection()

    def body_of(self, c):
        """The widget control ``c`` goes in: the form's surface, or a Frame's body."""
        holder = self.widgets.get(c.get("parent") or "")
        return holder.body if holder is not None and hasattr(holder, "body") else self.surface

    def add_widget(self, c):
        w = make_widget(self.body_of(c), c)
        for sub in all_widgets(w):
            sub.bindtags((DESIGN_TAG,) + sub.bindtags())
        w._builder_name = uid(c)
        self.widgets[uid(c)] = w
        self.place(c)
        return w

    def refresh(self, c, old_name=None):
        """Rebuild one control (after a property change)."""
        if c["kind"] in CONTAINERS:          # what is inside goes with it
            self.rebuild()
            return
        w = self.widgets.pop(old_name or uid(c), None)
        if w is not None:
            w.destroy()
        self.add_widget(c)
        self.restack()
        self.show_selection()

    def place(self, c):
        w = self.widgets.get(uid(c))
        if w is not None:
            w.place(x=c["x"], y=c["y"], width=c["w"], height=c["h"])

    def restack(self):
        ctrls = self.ide.project.controls
        for c in sorted(ctrls, key=lambda c: c["kind"] not in CONTAINERS):
            w = self.widgets.get(uid(c))
            if w is not None:
                tk.Misc.lift(w)
        for fr in list(self.handles.values()) + self.band + self.marks:
            tk.Misc.lift(fr)

    # ---- where things are (a control inside a Frame is placed relative to it) --------
    def origin(self, c):
        """Where control ``c``'s top-left corner is on the form's surface."""
        x, y = c["x"], c["y"]
        p, hops = self.ide.project.find(c.get("parent") or ""), 0
        while p is not None and hops < 16:
            l, t = ru.get_theme().group_insets(p["text"])[:2]
            x += p["x"] + l
            y += p["y"] + t
            p, hops = self.ide.project.find(p.get("parent") or ""), hops + 1
        return x, y

    def inner_origin(self, box):
        """Where a Frame's inside starts, on the surface."""
        x, y = self.origin(box)
        l, t = ru.get_theme().group_insets(box["text"])[:2]
        return x + l, y + t

    def container_at(self, x, y, exclude=None):
        """The innermost Frame holding the surface point (not ``exclude`` or what
        is inside it), or None."""
        proj = self.ide.project
        banned = set()
        if exclude is not None:
            banned = {exclude["name"]} | {c["name"] for c in proj.descendants(exclude)}
        best, area = None, None
        for c in proj.controls:
            if c["kind"] not in CONTAINERS or c["name"] in banned:
                continue
            ox, oy = self.origin(c)
            if ox <= x < ox + c["w"] and oy <= y < oy + c["h"]:
                a = c["w"] * c["h"]
                if best is None or a < area:
                    best, area = c, a
        return best

    def reparent(self, c, parent):
        """Move ``c`` into Frame ``parent`` (None = the form), keeping it where it is."""
        ox, oy = self.origin(c)
        c["parent"] = parent["name"] if parent else ""
        nx, ny = self.inner_origin(parent) if parent else (0, 0)
        c["x"], c["y"] = max(0, snap(ox - nx)), max(0, snap(oy - ny))

    def show_selection(self):
        ide = self.ide
        c, multi = ide.selected, ide.multi
        single = c is not None and len(multi) <= 1
        if not single:
            for fr in self.handles.values():
                fr.place_forget()
        else:
            ox, oy = self.origin(c)
            x1, y1, x2, y2 = ox, oy, ox + c["w"], oy + c["h"]
            mx, my = (x1 + x2) // 2, (y1 + y2) // 2
            spots = dict(nw=(x1, y1), n=(mx, y1), ne=(x2, y1), e=(x2, my), se=(x2, y2),
                         s=(mx, y2), sw=(x1, y2), w=(x1, my))
            for h, (x, y) in spots.items():
                fr = self.handles[h]
                if c["kind"] == "Timer" and h != "nw":
                    fr.place_forget()
                    continue
                fr.place(x=x - 3, y=y - 3)
                tk.Misc.lift(fr)
        # several controls selected: a small mark on each corner (the main one in the
        # highlight colour), instead of the resize handles
        corners = []
        if len(multi) > 1:
            for m in multi:
                ox, oy = self.origin(m)
                for x, y in ((ox, oy), (ox + m["w"], oy), (ox, oy + m["h"]),
                             (ox + m["w"], oy + m["h"])):
                    corners.append((x, y, m is c))
        while len(self.marks) < len(corners):
            self.marks.append(tk.Frame(self.surface, width=6, height=6, bd=0,
                                       highlightthickness=0))
        th = ru.get_theme()
        col = th.colors
        main = col["fg"] if is_mono(th) else col["select"]
        other = col["shade"] if col["shade"].lower() != col["window"].lower() else col["fg"]
        for i, fr in enumerate(self.marks):
            if i < len(corners):
                x, y, primary = corners[i]
                fr.configure(bg=main if primary else other)
                fr.place(x=x - 3, y=y - 3)
                tk.Misc.lift(fr)
            else:
                fr.place_forget()

    # ---- mouse --------------------------------------------------------------------
    def surface_xy(self, e):
        s = self.surface
        return e.x_root - s.winfo_rootx(), e.y_root - s.winfo_rooty()

    def control_of(self, widget):
        while widget is not None:
            name = getattr(widget, "_builder_name", None)
            if name is not None:
                return self.ide.project.find_uid(name)
            widget = widget.master
        return None

    def _begin(self, e):
        self.win.activate()
        self.surface.focus_set()
        self.ide.commit_properties()

    def _surface_press(self, e):
        self._begin(e)
        x, y = self.surface_xy(e)
        if self.ide.tool != "Pointer":
            self._drag = dict(mode="draw", x0=snap(x), y0=snap(y))
            self._show_band(snap(x), snap(y), snap(x), snap(y))
        else:                  # drag a box round controls to select them (Shift adds)
            add = bool(e.state & 1)
            base = list(self.ide.multi) if add else []
            if not add:
                self.ide.select(None)
            self._drag = dict(mode="select", x0=x, y0=y, add=add, base=base)

    def _ctl_press(self, e):
        self._begin(e)
        x, y = self.surface_xy(e)
        c = self.control_of(e.widget)
        if self.ide.tool != "Pointer" or c is None:
            self._drag = dict(mode="draw", x0=snap(x), y0=snap(y))
            self._show_band(snap(x), snap(y), snap(x), snap(y))
            return "break"
        ide = self.ide
        if e.state & 1:                       # Shift: add to, or take out of, the selection
            ide.toggle_select(c)
            self._drag = None
            return "break"
        if c in ide.multi and len(ide.multi) > 1:
            ide.set_primary(c)                # dragging one of several moves them all
        else:
            ide.select(c)
        movers = [m for m in ide.multi if not any(a in ide.multi for a in
                                                  ide.project.ancestors(m))]
        self._drag = dict(mode="move", ctrl=c, x0=x, y0=y, moved=False,
                          items=[(m, m["x"], m["y"]) for m in movers],
                          before=self.ide.project.state())
        return "break"

    def _motion(self, e):
        dr = self._drag
        if not dr:
            return "break"
        x, y = self.surface_xy(e)
        if dr["mode"] == "draw":
            self._show_band(dr["x0"], dr["y0"], snap(x), snap(y))
        elif dr["mode"] == "select":
            self._show_band(dr["x0"], dr["y0"], x, y)
        else:
            if not dr["moved"] and abs(x - dr["x0"]) + abs(y - dr["y0"]) < 3:
                return "break"
            dr["moved"] = True
            dx, dy = x - dr["x0"], y - dr["y0"]
            for m, ox, oy in dr["items"]:
                m["x"] = max(0, snap(ox + dx))
                m["y"] = max(0, snap(oy + dy))
                if not m.get("parent"):
                    self.place(m)
            c = dr["ctrl"]
            if any(m.get("parent") for m, _, _ in dr["items"]):
                # a control inside a Frame is cut off at the Frame's edge, so show an
                # outline where it will land instead, and move it when it is let go
                ox, oy = self.origin(c)
                self._show_band(ox, oy, ox + c["w"], oy + c["h"])
            self.show_selection()
            self.ide.props.refresh_geometry()
        return "break"

    def _intersects(self, c, x1, y1, x2, y2):
        ox, oy = self.origin(c)
        return ox < x2 and ox + c["w"] > x1 and oy < y2 and oy + c["h"] > y1

    def _release(self, e):
        dr, self._drag = self._drag, None
        if not dr:
            return "break"
        x, y = self.surface_xy(e)
        if dr["mode"] == "select":
            self._hide_band()
            x1, x2 = sorted((dr["x0"], x))
            y1, y2 = sorted((dr["y0"], y))
            if x2 - x1 >= 3 or y2 - y1 >= 3:
                hit = [c for c in self.ide.project.controls
                       if self._intersects(c, x1, y1, x2, y2)]
                self.ide.select_many(dr["base"] + [c for c in hit if c not in dr["base"]])
            return "break"
        if dr["mode"] == "draw":
            self._hide_band()
            x1, y1, x2, y2 = dr["x0"], dr["y0"], snap(x), snap(y)
            w, h = abs(x2 - x1), abs(y2 - y1)
            kind = self.ide.tool
            if kind == "Pointer":
                return "break"
            left, top = (x1, y1) if w < GRID or h < GRID else (min(x1, x2), min(y1, y2))
            box = None if kind == "Timer" else self.container_at(left, top)
            ox, oy = self.inner_origin(box) if box else (0, 0)
            name = box["name"] if box else ""
            if w < GRID or h < GRID:           # a click: default size at that spot
                self.ide.new_control(kind, left - ox, top - oy, parent=name)
            else:
                self.ide.new_control(kind, left - ox, top - oy, w, h, parent=name)
        elif dr["moved"]:
            self._hide_band()
            for m, _, _ in dr["items"]:
                self.place(m)
            c = dr["ctrl"]
            if len(dr["items"]) == 1 and c["kind"] != "Timer":
                ox, oy = self.origin(c)
                box = self.container_at(ox + c["w"] // 2, oy + c["h"] // 2, exclude=c)
                if (box["name"] if box else "") != (c.get("parent") or ""):
                    self.reparent(c, box)            # dragged into or out of a Frame
                    self.surface.after_idle(self.rebuild)
            self.show_selection()
            self.ide.changed(dr["before"])
        return "break"

    def _ctl_double(self, e):
        c = self.control_of(e.widget)
        if c is not None and self.ide.tool == "Pointer":
            evs = KINDS[c["kind"]]["events"]
            if evs:
                self.ide.show_code(c["name"], evs[0])
        return "break"

    def _context(self, e):
        self._begin(e)
        c = self.control_of(e.widget) if e.widget is not self.surface else None
        self.ide.select(c)
        m = ru.RMenu()
        if c is not None:
            evs = KINDS[c["kind"]]["events"]
            m.add_command("View Code", command=lambda: self.ide.show_code(
                c["name"], evs[0]) if evs else self.ide.show_code())
            m.add_separator()
            m.add_command("Cut", command=self.ide.cut)
            m.add_command("Copy", command=self.ide.copy)
            m.add_command("Duplicate", command=self.ide.duplicate)
            m.add_command("Add to Control Array", command=self.ide.add_to_array,
                          state="disabled" if c["kind"] in NO_ARRAY else "normal")
            m.add_command("Delete", command=self.ide.delete_control)
            m.add_separator()
            m.add_command("Bring to Front", command=lambda: self.ide.restack_control(True))
            m.add_command("Send to Back", command=lambda: self.ide.restack_control(False))
        else:
            m.add_command("View Code", command=lambda: self.ide.show_code(
                self.ide.project.form_object(), "load"))
            m.add_command("Paste", command=self.ide.paste,
                          state="normal" if self.ide.clipboard else "disabled")
            m.add_separator()
            m.add_command("Menu Editor…", command=self.ide.menu_editor)
        m.popup(self.surface, e)
        return "break"

    # ---- resize handles -------------------------------------------------------------
    def _handle_press(self, e, h):
        c = self.ide.selected
        if c is None:
            return
        self.ide.commit_properties()
        self._drag = dict(mode="resize", handle=h, ctrl=c, rect=(c["x"], c["y"], c["w"], c["h"]),
                          x0=e.x_root, y0=e.y_root, before=self.ide.project.state(), moved=False)

    def _handle_motion(self, e):
        dr = self._drag
        if not dr or dr["mode"] != "resize":
            return
        c, h = dr["ctrl"], dr["handle"]
        x, y, w, hh = dr["rect"]
        dx, dy = e.x_root - dr["x0"], e.y_root - dr["y0"]
        x1, y1, x2, y2 = x, y, x + w, y + hh
        if "w" in h:
            x1 = min(snap(x1 + dx), x2 - GRID)
        if "e" in h:
            x2 = max(snap(x2 + dx), x1 + GRID)
        if "n" in h:
            y1 = min(snap(y1 + dy), y2 - GRID)
        if "s" in h:
            y2 = max(snap(y2 + dy), y1 + GRID)
        if c["kind"] == "Timer":
            x1, y1, x2, y2 = snap(x + dx), snap(y + dy), snap(x + dx) + w, snap(y + dy) + hh
        c.update(x=max(0, x1), y=max(0, y1), w=x2 - x1, h=y2 - y1)
        dr["moved"] = True
        self.place(c)
        self.show_selection()
        self.ide.props.refresh_geometry()

    def _handle_release(self, e):
        dr, self._drag = self._drag, None
        if dr and dr.get("moved"):
            self.ide.changed(dr["before"])

    # ---- rubber band -----------------------------------------------------------------
    def _show_band(self, x1, y1, x2, y2):
        x1, x2 = sorted((x1, x2))
        y1, y2 = sorted((y1, y2))
        top, bottom, left, right = self.band
        top.place(x=x1, y=y1, width=x2 - x1 + 1, height=1)
        bottom.place(x=x1, y=y2, width=x2 - x1 + 1, height=1)
        left.place(x=x1, y=y1, width=1, height=y2 - y1 + 1)
        right.place(x=x2, y=y1, width=1, height=y2 - y1 + 1)
        for fr in self.band:
            tk.Misc.lift(fr)

    def _hide_band(self):
        for fr in self.band:
            fr.place_forget()


# ==========================================================================
# Properties
# ==========================================================================
class PropertySheet:
    def __init__(self, ide, pos):
        self.ide = ide
        self.win = ru.RWindow(ide.app, "Properties", size=(264, 360), pos=pos,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        top = ru.RFrame(body)
        top.pack(fill="x", padx=6, pady=(6, 4))
        self.picker = ru.PopupButton(top, choices=[], command=self._picked)
        self.picker.pack(side="left")
        ru.RSeparator(body).pack(fill="x")
        self.rows = ru.RFrame(body)
        self.rows.pack(fill="both", expand=True, padx=8, pady=6)
        self.rows.grid_columnconfigure(1, weight=1)
        self.hint = tk.StringVar()
        ru.RLabel(body, textvariable=self.hint, font_key="small", anchor="w", justify="left",
                  wraplength=240).pack(fill="x", padx=8, pady=(0, 6))
        self.editors = {}            # property -> (kind, widget, var)
        self.target = None

    # what is being edited --------------------------------------------------------
    def objects(self):
        p = self.ide.project
        return [None] + list(p.controls)

    def label(self, c):
        if c is None:
            return "%s  (Form)" % self.ide.project.form["name"]
        return "%s  (%s)" % (uid(c), c["kind"])

    def _picked(self, i):
        self.ide.select(self.objects()[i])

    def show(self, target):
        """Rebuild the rows for ``target`` (a control, or None for the form)."""
        self.target = target
        objs = self.objects()
        self.picker.set_choices([self.label(o) for o in objs],
                                next((i for i, o in enumerate(objs) if o is target), 0))
        for w in self.rows.winfo_children():
            w.destroy()
        self.editors = {}
        if target is None:
            f = self.ide.project.form
            first = self.ide.project.current == 0
            props = [("name", f["name"]), ("title", f["title"]), ("w", f["w"]),
                     ("h", f["h"]), ("resizable", f["resizable"]), ("center", f["center"]),
                     ("back", f["back"]), ("theme", f["theme"]), ("icon", f["icon"]),
                     ("menu", len(f["menu"]))]
            obj = self.ide.project.form_object()
            self.hint.set("Double-click the form to write %s_load.\nIn code: %s.title, "
                          ".width, .height, .show(), .hide(), .close(); msgbox(), inputbox()\n"
                          "%s"
                          % (obj, obj, "This is the startup form (Form in code)." if first else
                             "Open it from code with %s.show()." % obj))
        else:
            spec = KINDS[target["kind"]]
            props = [("name", target["name"])] + [(k, target[k]) for k in spec["props"]]
            if target["slot"] >= 0:
                props.insert(1, ("slot", target["slot"]))
            props += [(k, target[k]) for k in ("x", "y", "w", "h")]
            if target["kind"] == "Timer":
                props = props[:-2]
            evs = kind_events(target["kind"])
            main = ", ".join(spec["events"])
            hint = ("Main events: %s (double-click the control).  Also: key, mouse and "
                    "focus events in the Code window's Event menu." % main
                    if spec["events"] else "Events (mouse...) are in the Code window's "
                    "Event menu." if len(evs) else "This control has no events.")
            hint += "\nIn code: %s.%s" % (target["name"], ", .".join(CODE_PROPS[target["kind"]]))
            if target["kind"] in ("ListBox", "ComboBox"):
                hint += "\nItems are separated by commas."
            if target["kind"] in CONTAINERS:
                hint += "\nDrag controls into it to put them inside."
            if target["slot"] >= 0:
                hint += ("\nIn a control array: %s[%d] in code; its procedures take the "
                         "index first, e.g. def %s_click(index)." % (
                             target["name"], target["slot"], target["name"]))
            if len(self.ide.multi) > 1:
                hint += "\n%d controls selected (this is the main one)." % len(self.ide.multi)
            self.hint.set(hint)
        for row, (key, value) in enumerate(props):
            ru.RLabel(self.rows, text=LABELS.get(key, key), anchor="w").grid(
                row=row, column=0, sticky="w", padx=(0, 8), pady=2)
            self.editors[key] = self._editor(row, key, value)

    def _editor(self, row, key, value):
        if key == "menu":
            fr = ru.RFrame(self.rows)
            fr.grid(row=row, column=1, sticky="w", pady=2)
            ru.RButton(fr, text="Edit…", command=self.ide.menu_editor).pack(side="left")
            ru.RLabel(fr, text="%d item%s" % (value, "" if value == 1 else "s"),
                      font_key="small").pack(side="left", padx=6)
            return ("custom", fr, None)
        if key == "picture":
            fr = ru.RFrame(self.rows)
            fr.grid(row=row, column=1, sticky="w", pady=2)
            ru.RButton(fr, text="Choose…", command=self.ide.choose_picture).pack(side="left")
            ru.RButton(fr, text="Clear", command=lambda: self.set("picture", ""),
                       state="normal" if value else "disabled").pack(side="left", padx=(4, 0))
            return ("custom", fr, None)
        if key in ("back", "fore"):
            fr = ru.RFrame(self.rows)
            fr.grid(row=row, column=1, sticky="ew", pady=2)
            e = ru.REntry(fr, width=9)
            e.insert(0, str(value))
            e.pack(side="left", fill="x", expand=True)
            e.bind("<Return>", lambda ev, k=key: (self.commit(k), "break")[1])
            e.bind("<FocusOut>", lambda ev, k=key: self.commit(k), add="+")
            e.bind("<Escape>", lambda ev, k=key: self.revert(k))
            self.ide.bind_keys(e)
            ru.RButton(fr, text="…", command=lambda k=key, en=e: self._pick_color(k, en)
                       ).pack(side="left", padx=(4, 0))
            return ("str", e, None)

        if key == "icon":
            fr = ru.RFrame(self.rows)
            fr.grid(row=row, column=1, sticky="w", pady=2)
            try:
                png = ru.apps.icon_png(self.ide.project.form)
                fr.photo = (ru.Icon(png) if png else ru.DEFAULT_ICON).photo(fr, 32)
                tk.Label(fr, image=fr.photo, bd=0, highlightthickness=0,
                         bg=fr.cget("bg")).pack(side="left", padx=(0, 6))
            except Exception:
                pass
            ru.RButton(fr, text="Change…", command=self.ide.choose_icon).pack(side="left")
            ru.RButton(fr, text="Default", command=self.ide.reset_icon,
                       state="normal" if value else "disabled").pack(side="left", padx=(4, 0))
            return ("custom", fr, None)
        if key == "theme":
            names = [""] + [n for n, _ in ru.available_themes()]
            titles = ["(the saved default)"] + [t for _, t in ru.available_themes()]
            pb = ru.PopupButton(self.rows, choices=titles,
                                index=names.index(value) if value in names else 0,
                                command=lambda i: self.set("theme", names[i]))
            pb.grid(row=row, column=1, sticky="w", pady=2)
            return ("choice", pb, None)
        if key in CHOICES:
            opts = CHOICES[key]
            pb = ru.PopupButton(self.rows, choices=opts, index=opts.index(value)
                                if value in opts else 0,
                                command=lambda i, k=key, o=opts: self.set(k, o[i]))
            pb.grid(row=row, column=1, sticky="w", pady=2)
            return ("choice", pb, None)
        if isinstance(value, bool):
            var = tk.IntVar(self.rows, int(value))
            cb = ru.RCheckbutton(self.rows, text="", variable=var,
                                 command=lambda k=key, v=var: self.set(k, bool(v.get())))
            cb.grid(row=row, column=1, sticky="w", pady=2)
            return ("bool", cb, var)
        e = ru.REntry(self.rows, width=14)
        e.insert(0, str(value))
        e.grid(row=row, column=1, sticky="ew", pady=2)
        e.bind("<Return>", lambda ev, k=key: (self.commit(k), "break")[1])
        e.bind("<KP_Enter>", lambda ev, k=key: (self.commit(k), "break")[1])
        e.bind("<FocusOut>", lambda ev, k=key: self.commit(k), add="+")
        e.bind("<Escape>", lambda ev, k=key: self.revert(k))
        self.ide.bind_keys(e)
        return ("int" if isinstance(value, int) else "str", e, None)

    def _pick_color(self, key, entry):
        self.commit_all()
        cur = entry.get().strip()
        try:
            self.win.winfo_rgb(cur)
        except tk.TclError:
            cur = "#000000"
        colour = ru.ask_color(cur if cur.startswith("#") else "#000000", parent=self.win)
        if colour:
            entry.delete(0, "end")
            entry.insert(0, colour)
            self.commit(key)

    def current(self, key):
        t = self.target
        return self.ide.project.form[key] if t is None else t[key]

    def commit(self, key):
        ed = self.editors.get(key)
        if not ed or ed[0] not in ("int", "str"):
            return
        try:
            raw = ed[1].get()
        except tk.TclError:
            return
        if raw == str(self.current(key)):
            return
        if ed[0] == "int":
            try:
                value = int(raw.strip())
            except ValueError:
                self.revert(key)
                ed[1].bell()
                return
        else:
            value = raw
        self.set(key, value)

    def commit_all(self):
        for key in list(self.editors):
            self.commit(key)

    def revert(self, key):
        ed = self.editors.get(key)
        if ed and ed[0] in ("int", "str"):
            ed[1].delete(0, "end")
            ed[1].insert(0, str(self.current(key)))

    def set(self, key, value):
        if not self.ide.set_property(self.target, key, value):
            self.revert(key)

    def refresh_geometry(self):
        """Show a control's new position/size while it is dragged."""
        for key in ("x", "y", "w", "h"):
            ed = self.editors.get(key)
            if ed and ed[0] == "int":
                ed[1].delete(0, "end")
                ed[1].insert(0, str(self.current(key)))


# ==========================================================================
# Code window
# ==========================================================================
KEYWORDS = r"\b(?:%s)\b" % "|".join(keyword.kwlist + ["self", "print", "True", "False", "None"])
SYNTAX = re.compile(
    r"(?P<string>[rRbBuUfF]{0,2}(?:'''[\s\S]*?(?:'''|\Z)|\"\"\"[\s\S]*?(?:\"\"\"|\Z)"
    r"|'(?:\\.|[^'\\\n])*'?|\"(?:\\.|[^\"\\\n])*\"?))"
    r"|(?P<comment>#[^\n]*)"
    r"|(?P<defname>(?<=\bdef )[A-Za-z_]\w*)"
    r"|(?P<keyword>%s)" % KEYWORDS)


def syntax_spans(code):
    """(tag, start, end) character spans to colour."""
    return [(m.lastgroup, m.start(), m.end()) for m in SYNTAX.finditer(code)]


class CodeWindow:
    def __init__(self, ide, pos):
        self.ide = ide
        self.win = ru.RWindow(ide.app, "Code", size=(540, 380), pos=pos,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        top = ru.RFrame(body)
        top.pack(fill="x", padx=6, pady=(6, 4))
        ru.RLabel(top, text="Object:").pack(side="left")
        self.obj = ru.PopupButton(top, choices=["Form"], command=self._obj_picked)
        self.obj.pack(side="left", padx=(4, 12))
        ru.RLabel(top, text="Event:").pack(side="left")
        self.proc = ru.PopupButton(top, choices=["load"], command=self._proc_picked)
        self.proc.pack(side="left", padx=4)
        self.status = tk.StringVar()
        ru.RLabel(body, textvariable=self.status, font_key="small", anchor="w").pack(
            side="bottom", fill="x", padx=8, pady=(2, 3))
        holder = ru.RFrame(body)
        holder.pack(fill="both", expand=True)
        self.gutter = ru.RText(holder, width=5, wrap="none", cursor="arrow", takefocus=0,
                               state="disabled")
        self.gutter.pack(side="left", fill="y")
        self.st = ru.ScrolledText(holder, wrap="none", undo=True, hscroll=True, height=8)
        self.st.pack(side="left", fill="both", expand=True)
        self.text = t = self.st.text
        self._numbered = 0
        self.current_line = None
        bar_set = self.st.vbar.set

        def scrolled(first, last):                  # the numbers scroll with the code
            bar_set(first, last)
            self.gutter.yview_moveto(first)
        t.configure(yscrollcommand=scrolled)
        g = self.gutter
        g.bind("<Button-1>", self._gutter_click)         # click a number: breakpoint
        g.bind("<B1-Motion>", lambda e: "break")
        g.bind("<Double-Button-1>", lambda e: "break")
        g.bind("<MouseWheel>", lambda e: (t.yview_scroll(-1 if e.delta > 0 else 1, "units"),
                                          "break")[1])
        t.bind("<Return>", self._return)
        t.bind("<KP_Enter>", self._return)
        t.bind("<Tab>", self._tab)
        t.bind("<Shift-Tab>", self._dedent)
        t.bind("<ISO_Left_Tab>", self._dedent)
        t.bind("<BackSpace>", self._backspace)
        t.bind("<<Modified>>", self._modified)
        t.bind("<F9>", lambda e: (self.toggle_breakpoint(), "break")[1])
        t.bind("<KeyRelease>", lambda e: self._where(), add="+")
        t.bind("<ButtonRelease-1>", lambda e: self._where(), add="+")
        self._pending = None
        ru.attach(self)
        self.apply_theme(ru.get_theme())

    # ---- contents ----------------------------------------------------------------
    def get(self):
        return self.text.get("1.0", "end-1c")

    def set(self, code):
        t = self.text
        t.delete("1.0", "end")
        t.insert("1.0", code)
        t.edit_reset()
        t.edit_modified(False)
        self.highlight()
        self.refresh_menus()

    def apply_theme(self, theme):
        mono = is_mono(theme)
        fam = theme.font("text").actual("family")
        size = theme.font("text").actual("size")
        t = self.text
        g = self.gutter
        g.tag_configure("num", justify="right", foreground=theme.colors["shade"]
                        if theme.colors["shade"].lower() != theme.colors["field"].lower()
                        else theme.colors["fg"])
        g.tag_configure("gbp", background="#f4a6a6" if not mono else theme.colors["shade"])
        g.tag_configure("gcur", background="#fff2a8" if not mono else theme.colors["select"],
                        foreground=theme.colors["fg"] if not mono else theme.colors["select_fg"])
        t.tag_configure("keyword", foreground=theme.colors["fg"] if mono else "#1c3fa8",
                        font=(fam, size, "bold"))
        t.tag_configure("defname", foreground=theme.colors["fg"] if mono else "#8a2a8a",
                        font=(fam, size, "bold"))
        t.tag_configure("string", foreground=theme.colors["fg"] if mono else "#a2421c")
        t.tag_configure("comment", foreground=theme.colors["shade"] if mono else "#2f7d32",
                        font=(fam, size, "italic"))
        t.tag_configure("error", background="#ffd0d0" if not mono else theme.colors["shade"])
        t.tag_configure("bp", background="#f4a6a6" if not mono else theme.colors["shade"])
        t.tag_configure("current", background="#fff2a8" if not mono else theme.colors["select"],
                        foreground=theme.colors["fg"] if not mono else theme.colors["select_fg"])
        t.tag_raise("current")
        t.tag_raise("sel")

    def number_lines(self):
        """Keep the line numbers beside the code in step with it."""
        n = int(self.text.index("end-1c").split(".")[0])
        if n != self._numbered:
            g = self.gutter
            g.configure(state="normal")
            g.delete("1.0", "end")
            g.insert("1.0", "\n".join(str(i) for i in range(1, n + 1)), "num")
            g.configure(state="disabled")
            self._numbered = n
        self.gutter.yview_moveto(self.text.yview()[0])
        self._mark_gutter()

    def _mark_gutter(self):
        """Colour the numbers of lines with a breakpoint, and of the line being run."""
        g = self.gutter
        g.configure(state="normal")
        g.tag_remove("gbp", "1.0", "end")
        g.tag_remove("gcur", "1.0", "end")
        for ln in self.breakpoints():
            g.tag_add("gbp", "%d.0" % ln, "%d.end" % ln)
        if self.current_line:
            g.tag_add("gcur", "%d.0" % self.current_line, "%d.end" % self.current_line)
        g.configure(state="disabled")

    def _gutter_click(self, e):
        line = int(self.gutter.index("@%d,%d" % (e.x, e.y)).split(".")[0])
        if line <= self._numbered:
            self.toggle_breakpoint(line)
        return "break"

    # ---- find and replace ------------------------------------------------------------------
    def find_text(self, pattern, case=False):
        """Select the next ``pattern`` after the cursor (wrapping round at the end);
        False if there is none."""
        t = self.text
        if not pattern:
            return False
        start = t.index("sel.last") if t.tag_ranges("sel") else t.index("insert")
        idx = t.search(pattern, start, stopindex="end", nocase=not case) or \
            t.search(pattern, "1.0", stopindex="end", nocase=not case)
        if not idx:
            return False
        end = "%s + %d chars" % (idx, len(pattern))
        t.tag_remove("sel", "1.0", "end")
        t.tag_add("sel", idx, end)
        t.mark_set("insert", end)
        t.see(idx)
        self._where()
        return True

    def replace_text(self, pattern, repl, case=False, everywhere=False):
        """Replace the selected match and find the next one, or replace every match.
        Returns how many were replaced."""
        t = self.text
        if everywhere:
            new, n = replace_in(self.get(), pattern, repl, case)
            if n:
                at = t.index("insert")
                t.edit_separator()
                t.delete("1.0", "end")
                t.insert("1.0", new)
                t.edit_separator()
                try:
                    t.mark_set("insert", at)
                except tk.TclError:
                    pass
                self.highlight()
            return n
        sel = t.get("sel.first", "sel.last") if t.tag_ranges("sel") else ""
        n = 0
        if sel and (sel == pattern or (not case and sel.lower() == pattern.lower())):
            t.delete("sel.first", "sel.last")
            t.insert("insert", repl)
            n = 1
        self.find_text(pattern, case)
        return n

    def highlight(self):
        self._pending = None
        t = self.text
        self.number_lines()
        for tag in ("keyword", "defname", "string", "comment"):
            t.tag_remove(tag, "1.0", "end")
        for tag, a, b in syntax_spans(self.get()):
            t.tag_add(tag, "1.0 + %d chars" % a, "1.0 + %d chars" % b)

    def _modified(self, e):
        if not self.text.edit_modified():
            return
        self.text.edit_modified(False)
        self.text.tag_remove("error", "1.0", "end")
        self.ide.code_changed()
        if self._pending is None:
            self._pending = self.text.after(150, self.highlight)

    # ---- object / event menus -------------------------------------------------------
    def objects(self):
        p = self.ide.project
        items = p.form["menu"]
        return [p.form_object()] + list(dict.fromkeys(
            c["name"] for c in p.controls if kind_events(c["kind"]))) + \
            [m["name"] for i, m in enumerate(items) if clickable(items, i)]

    def refresh_menus(self, obj=None, event=None):
        objs = self.objects()
        if obj is None:
            obj = objs[self.obj.index] if self.obj.index < len(self.obj.choices) and \
                self.obj.choices[self.obj.index] in objs else objs[0]
        self.obj.set_choices(objs, objs.index(obj) if obj in objs else 0)
        self._fill_events(obj, event)

    # ---- breakpoints and the line being run -----------------------------------------------
    def toggle_breakpoint(self, line=None):
        t = self.text
        line = line or int(t.index("insert").split(".")[0])
        a, b = "%d.0" % line, "%d.0 lineend + 1 chars" % line
        if "bp" in t.tag_names(a):
            t.tag_remove("bp", a, b)
        else:
            t.tag_add("bp", a, b)
        self._mark_gutter()
        self.ide.breakpoints_changed()

    def breakpoints(self):
        """The lines (1-based) that have a breakpoint."""
        t, lines = self.text, set()
        ranges = [str(r) for r in t.tag_ranges("bp")]
        for a, b in zip(ranges[::2], ranges[1::2]):
            la, (lb, cb) = int(a.split(".")[0]), map(int, b.split("."))
            for ln in range(la, lb + (0 if cb == 0 else 1)):
                lines.add(ln)
        return sorted(lines)

    def set_breakpoints(self, lines):
        t = self.text
        t.tag_remove("bp", "1.0", "end")
        for ln in lines:
            t.tag_add("bp", "%d.0" % ln, "%d.0 lineend + 1 chars" % ln)
        self._mark_gutter()

    def clear_breakpoints(self):
        self.text.tag_remove("bp", "1.0", "end")
        self._mark_gutter()
        self.ide.breakpoints_changed()

    def show_current(self, line):
        """Mark ``line`` as the one the program has stopped at."""
        t = self.text
        t.tag_remove("current", "1.0", "end")
        self.current_line = line or None
        self._mark_gutter()
        if line:
            t.tag_add("current", "%d.0" % line, "%d.0 lineend + 1 chars" % line)
            t.mark_set("insert", "%d.0" % line)
            t.see("%d.0" % line)
            self._where()

    def _fill_events(self, obj, event=None):
        evs = list(self.ide.project.events_of(obj))
        have = defined_handlers(self.get())
        labels = [("%s  •" if "%s_%s" % (obj, ev) in have else "%s") % ev for ev in evs]
        self._events = evs
        self.proc.set_choices(labels or ["(none)"], evs.index(event) if event in evs else 0)

    def _obj_picked(self, i):
        obj = self.obj.choices[i]
        self._fill_events(obj)
        evs = self.ide.project.events_of(obj)
        if evs:
            self.goto(obj, evs[0], create=False)

    def _proc_picked(self, i):
        if self._events:
            self.goto(self.obj.choices[self.obj.index], self._events[i])

    def goto(self, obj, event, create=True):
        """Show ``obj``_``event``, writing an empty procedure if there isn't one."""
        name = "%s_%s" % (obj, event)
        t = self.text
        line = find_handler(self.get(), name)
        if line is None:
            if not create:
                return
            code = self.get()
            sep = "" if not code.strip() else ("\n" if code.endswith("\n") else "\n\n")
            if code.strip() and not code.endswith("\n\n"):
                sep = "\n" if code.endswith("\n") else "\n\n"
            t.insert("end", sep + handler_stub(name, self.ide.project.is_array(obj)))
            line = find_handler(self.get(), name)
            t.tag_remove("sel", "1.0", "end")
            t.tag_add("sel", "%d.4" % (line + 1), "%d.end" % (line + 1))
            t.mark_set("insert", "%d.end" % (line + 1))
        else:
            t.tag_remove("sel", "1.0", "end")
            t.mark_set("insert", "%d.0 lineend" % (line + 1))
        t.see("%d.0" % line)
        t.see("insert")
        self.refresh_menus(obj, event)
        self._where()

    def show_line(self, line, error=False):
        t = self.text
        t.mark_set("insert", "%d.0" % line)
        t.see("insert")
        if error:
            t.tag_remove("error", "1.0", "end")
            t.tag_add("error", "%d.0" % line, "%d.0 lineend + 1 chars" % line)
        self._where()

    def _where(self):
        line, col = self.text.index("insert").split(".")
        self.status.set("Line %s, column %d" % (line, int(col) + 1))

    # ---- editing keys --------------------------------------------------------------------
    def _return(self, e):
        t = self.text
        line = t.get("insert linestart", "insert")
        indent = re.match(r"[ \t]*", line).group()
        if line.rstrip().endswith(":"):
            indent += "    "
        elif line.strip() in ("pass", "return", "break", "continue") or \
                line.strip().startswith(("return ", "raise ")):
            indent = indent[:-4]
        if t.tag_ranges("sel"):
            t.delete("sel.first", "sel.last")
        t.insert("insert", "\n" + indent)
        t.see("insert")
        return "break"

    def _tab(self, e):
        t = self.text
        if t.tag_ranges("sel") and t.index("sel.first linestart") != t.index("sel.last linestart"):
            first = int(t.index("sel.first").split(".")[0])
            last = int(t.index("sel.last - 1 chars").split(".")[0])
            for ln in range(first, last + 1):
                t.insert("%d.0" % ln, "    ")
            return "break"
        col = int(t.index("insert").split(".")[1])
        t.insert("insert", " " * (4 - col % 4))
        return "break"

    def _dedent(self, e):
        t = self.text
        if t.tag_ranges("sel"):
            first = int(t.index("sel.first").split(".")[0])
            last = int(t.index("sel.last - 1 chars").split(".")[0])
        else:
            first = last = int(t.index("insert").split(".")[0])
        for ln in range(first, last + 1):
            lead = len(t.get("%d.0" % ln, "%d.4" % ln)) - len(t.get("%d.0" % ln, "%d.4" % ln).lstrip(" "))
            if lead:
                t.delete("%d.0" % ln, "%d.%d" % (ln, lead))
        return "break"

    def _backspace(self, e):
        t = self.text
        if t.tag_ranges("sel"):
            return None
        before = t.get("insert linestart", "insert")
        if before and not before.strip(" "):
            n = len(before) % 4 or 4
            t.delete("insert - %d chars" % n, "insert")
            return "break"
        return None


class FindDialog:
    """Find and replace in the Code window."""

    def __init__(self, ide, pos):
        self.ide = ide
        self.win = ru.RWindow(ide.app, "Find", size=(380, 150), resizable=False, pos=pos,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        grid = ru.RFrame(body)
        grid.pack(fill="x", padx=10, pady=(10, 2))
        self.pattern, self.repl = tk.StringVar(self.win), tk.StringVar(self.win)
        self.case = tk.IntVar(self.win)
        ru.RLabel(grid, text="Find:", anchor="w").grid(row=0, column=0, sticky="w")
        self.entry = ru.REntry(grid, textvariable=self.pattern, width=26)
        self.entry.grid(row=0, column=1, sticky="ew", padx=(8, 0), pady=2)
        ru.RLabel(grid, text="Replace with:", anchor="w").grid(row=1, column=0, sticky="w")
        self.repl_entry = ru.REntry(grid, textvariable=self.repl, width=26)
        self.repl_entry.grid(row=1, column=1, sticky="ew", padx=(8, 0), pady=2)
        grid.grid_columnconfigure(1, weight=1)
        ru.RCheckbutton(body, text="Match case", variable=self.case).pack(anchor="w", padx=10)
        row = ru.RFrame(body)
        row.pack(fill="x", padx=10, pady=(6, 2))
        ru.RButton(row, text="Replace All", command=self.replace_all).pack(side="right")
        ru.RButton(row, text="Replace", command=self.replace).pack(side="right", padx=4)
        ru.RButton(row, text="Find Next", default=True, command=self.find_next).pack(side="right")
        self.msg = tk.StringVar(self.win)
        ru.RLabel(body, textvariable=self.msg, font_key="small", anchor="w").pack(
            fill="x", padx=10)
        for e in (self.entry, self.repl_entry):
            e.bind("<Return>", lambda ev: (self.find_next(), "break")[1])
            e.bind("<Escape>", lambda ev: self.win.withdraw())
            ide.bind_keys(e)

    def show(self):
        code = self.ide.code
        if code.text.tag_ranges("sel"):
            picked = code.text.get("sel.first", "sel.last")
            if picked and "\n" not in picked:
                self.pattern.set(picked)
        self.msg.set("")
        self.win.deiconify()
        self.win.activate()
        self.entry.focus_set()
        self.entry.select_range(0, "end")

    def find_next(self):
        self.ide.code.win.deiconify()
        found = self.ide.code.find_text(self.pattern.get(), bool(self.case.get()))
        self.msg.set("" if found or not self.pattern.get() else "Not found.")
        return found

    def replace(self):
        self.ide.code.win.deiconify()
        n = self.ide.code.replace_text(self.pattern.get(), self.repl.get(), bool(self.case.get()))
        self.msg.set("Replaced." if n else "Select a match first (Find Next).")

    def replace_all(self):
        self.ide.code.win.deiconify()
        n = self.ide.code.replace_text(self.pattern.get(), self.repl.get(),
                                       bool(self.case.get()), everywhere=True)
        self.msg.set("Replaced %d time%s." % (n, "" if n == 1 else "s") if n else "Not found.")


# ==========================================================================
# Output window (what a running program prints)
# ==========================================================================
class OutputWindow:
    def __init__(self, ide, pos):
        self.win = ru.RWindow(ide.app, "Output", size=(540, 150), pos=pos,
                              on_close=lambda: self.win.withdraw())
        self.st = ru.ScrolledText(self.win.body, wrap="word", height=6)
        self.st.pack(fill="both", expand=True)
        self.text = self.st.text
        self.text.configure(state="disabled")

    def clear(self):
        self.text.configure(state="normal")
        self.text.delete("1.0", "end")
        self.text.configure(state="disabled")

    def write(self, s):
        t = self.text
        t.configure(state="normal")
        t.insert("end", s)
        t.see("end")
        t.configure(state="disabled")


# ==========================================================================
# The debugger: a harness that runs the program, and the window that shows it
# ==========================================================================
# Builder starts a program being debugged as
#     python3 _retroui_debug.py PROGRAM.py [theme]
# with RETROUI_DEBUG = {"fd": N, "ranges": [[first, last], ...], "breaks": [...], "step": bool}
# (line numbers are lines of PROGRAM.py; ranges are where the user's code is).  The
# harness writes one JSON message per line to file descriptor N and reads JSON
# commands from its standard input, so the program's own output stays on stdout.
DEBUGGER = r'''
import contextlib
import io
import json
import os
import queue
import runpy
import sys
import threading
import traceback

SCRIPT = os.path.abspath(sys.argv[1])
CFG = json.loads(os.environ["RETROUI_DEBUG"])
OUT = os.fdopen(int(CFG["fd"]), "w", buffering=1, encoding="utf-8")
RANGES = [tuple(r) for r in CFG["ranges"]]
SIMPLE = (int, float, str, bool, list, tuple, dict, set, bytes, type(None))


def depth(frame):
    n = 0
    while frame is not None:
        n += 1
        frame = frame.f_back
    return n


def short(value, limit=120):
    try:
        text = repr(value)
    except Exception:
        text = "<%s>" % type(value).__name__
    return text if len(text) <= limit else text[:limit - 1] + "..."


class Debugger:
    def __init__(self):
        self.breaks = set(CFG["breaks"])
        self.mode = "into" if CFG.get("step") else "run"      # run, into, over or out
        self.limit = 0                                        # stack depth stepping is relative to
        self.commands = queue.Queue()
        self.polling = False

    def send(self, **msg):
        OUT.write(json.dumps(msg) + "\n")

    def user_code(self, line):
        return any(a <= line <= b for a, b in RANGES)

    # tracing: only the user's own procedures are traced, everything else runs at full speed
    def trace(self, frame, event, arg):
        if frame.f_code.co_filename != SCRIPT or not self.user_code(frame.f_lineno):
            return None
        if not self.polling:
            self.start_polling()
        return self.line

    def line(self, frame, event, arg):
        if event == "line":
            n, mode = frame.f_lineno, self.mode
            if n in self.breaks or mode == "into" \
                    or (mode == "over" and depth(frame) <= self.limit) \
                    or (mode == "out" and depth(frame) < self.limit):
                self.pause(frame)
        return self.line

    def pause(self, frame):
        self.send(event="paused", line=frame.f_lineno, name=frame.f_code.co_name,
                  locals=self.variables(frame.f_locals, True),
                  globals=self.variables(frame.f_globals, False), stack=self.stack(frame))
        while True:
            cmd = self.commands.get()
            what = cmd.get("cmd")
            if what in ("continue", "into", "over", "out"):
                self.mode = {"continue": "run", "into": "into", "over": "over",
                             "out": "out"}[what]
                self.limit = depth(frame)
                break
            if what == "eval":
                self.evaluate(cmd.get("expr", ""), frame)
            elif what == "stop":
                os._exit(0)
        self.send(event="resumed")

    def variables(self, scope, local):
        out = []
        for name, value in list(scope.items()):
            if name.startswith("__"):
                continue
            if not local and (name.startswith("_") or not isinstance(value, SIMPLE)):
                continue
            out.append([name, short(value)])
        return out[:200]

    def stack(self, frame):
        out = []
        while frame is not None:
            code = frame.f_code
            if code.co_filename == SCRIPT and self.user_code(code.co_firstlineno):
                out.append([code.co_name, frame.f_lineno])
            frame = frame.f_back
        return out

    def evaluate(self, expr, frame=None):
        """Run ``expr`` (an expression, or statements) in the stopped frame, or
        among the program's globals, and send what it printed or gave."""
        main = vars(sys.modules["__main__"])
        glob = frame.f_globals if frame is not None else main
        loc = frame.f_locals if frame is not None else main
        buf, text = io.StringIO(), ""
        try:
            with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
                try:
                    code = compile(expr, "<immediate>", "eval")
                except SyntaxError:
                    code = None
                if code is not None:
                    result = eval(code, glob, loc)
                    if result is not None:
                        text = repr(result)
                else:
                    exec(compile(expr, "<immediate>", "exec"), glob, loc)
        except BaseException as e:
            text = "%s: %s" % (type(e).__name__, e)
        self.send(event="result", expr=expr, text=buf.getvalue() + text)

    # while the program runs, answer commands from the Tk event loop
    def start_polling(self):
        try:
            import tkinter
            root = tkinter._default_root
        except Exception:
            root = None
        if root is None:
            return
        self.polling = True

        def poll():
            try:
                while True:
                    cmd = self.commands.get_nowait()
                    what = cmd.get("cmd")
                    if what == "eval":
                        self.evaluate(cmd.get("expr", ""))
                    elif what == "break":
                        self.mode = "into"
                    elif what == "stop":
                        os._exit(0)
            except queue.Empty:
                pass
            root.after(120, poll)
        root.after(120, poll)


def read_commands(dbg):
    for raw in sys.stdin:
        try:
            cmd = json.loads(raw)
        except ValueError:
            continue
        if cmd.get("cmd") == "breaks":
            dbg.breaks = set(cmd.get("lines", []))
        else:
            dbg.commands.put(cmd)
    os._exit(0)                       # Builder went away


def main():
    dbg = Debugger()
    threading.Thread(target=read_commands, args=(dbg,), daemon=True).start()
    sys.argv = [SCRIPT] + sys.argv[2:]
    sys.path.insert(0, os.path.dirname(SCRIPT))
    dbg.send(event="started")
    sys.settrace(dbg.trace)
    try:
        runpy.run_path(SCRIPT, run_name="__main__")
    except SystemExit:
        raise
    except BaseException as e:
        sys.settrace(None)
        tb = e.__traceback__
        while tb is not None and tb.tb_frame.f_code.co_filename != SCRIPT:
            tb = tb.tb_next
        sys.stderr.write("Traceback (most recent call last):\n")
        traceback.print_tb(tb, file=sys.stderr)
        sys.stderr.write("".join(traceback.format_exception_only(type(e), e)))
        sys.stderr.flush()
        os._exit(1)
    finally:
        sys.settrace(None)
    dbg.send(event="finished")


main()
'''


class DebugMessage(dict):
    """A message from the program being debugged (as opposed to its output)."""


class DebugWindow:
    """The variables and call stack of the stopped program, and the Immediate pane."""

    def __init__(self, ide, pos):
        self.ide = ide
        self.win = ru.RWindow(ide.app, "Debug", size=(380, 400), pos=pos,
                              on_close=lambda: self.win.withdraw())
        body = self.win.body
        self.where = tk.StringVar(value="The program isn't running.")
        ru.RLabel(body, textvariable=self.where, font_key="small", anchor="w", justify="left",
                  wraplength=360).pack(fill="x", padx=8, pady=(6, 2))
        ru.RLabel(body, text="Variables", anchor="w").pack(fill="x", padx=8)
        self.vars = ru.ScrolledListbox(body, height=7, exportselection=False)
        self.vars.pack(fill="both", expand=True, padx=6)
        ru.RLabel(body, text="Immediate  (type an expression or a statement, then Return)",
                  anchor="w", font_key="small").pack(fill="x", padx=8, pady=(6, 0))
        self.out = ru.ScrolledText(body, wrap="word", height=6)
        self.out.pack(fill="both", expand=True, padx=6)
        self.out.text.configure(state="disabled")
        self.entry = ru.REntry(body)
        self.entry.pack(fill="x", padx=6, pady=6)
        self.entry.bind("<Return>", self._run)
        self.entry.bind("<Up>", lambda e: self._history(-1))
        self.entry.bind("<Down>", lambda e: self._history(1))
        self.history, self.pos = [], 0
        ide.bind_keys(self.entry)

    def _run(self, e=None):
        expr = self.entry.get().strip()
        if not expr:
            return "break"
        self.history.append(expr)
        self.pos = len(self.history)
        self.entry.delete(0, "end")
        self.echo("> " + expr)
        self.ide.immediate(expr)
        return "break"

    def _history(self, step):
        if not self.history:
            return "break"
        self.pos = max(0, min(len(self.history), self.pos + step))
        self.entry.delete(0, "end")
        if self.pos < len(self.history):
            self.entry.insert(0, self.history[self.pos])
        return "break"

    def echo(self, text):
        t = self.out.text
        t.configure(state="normal")
        t.insert("end", text.rstrip("\n") + "\n" if text else "")
        t.see("end")
        t.configure(state="disabled")

    def show_stopped(self, name, form_line, stack, local_vars, global_vars):
        """The program stopped in procedure ``name`` at ``form_line``."""
        self.where.set("Stopped in %s, line %s.   Call stack: %s" % (
            name, form_line, " < ".join("%s (%s)" % s for s in stack) or name))
        lb = self.vars.listbox
        lb.delete(0, "end")
        for n, v in local_vars:
            lb.insert("end", "%s = %s" % (n, v))
        for n, v in global_vars:
            lb.insert("end", "global %s = %s" % (n, v))

    def running(self):
        self.where.set("Running…   Break (Run menu) stops it again.")
        self.vars.listbox.delete(0, "end")

    def ended(self):
        self.where.set("The program isn't running.")
        self.vars.listbox.delete(0, "end")


# ==========================================================================
# Menu Editor
# ==========================================================================
class MenuEditor:
    """The form's menu as a list of items, each indented by its level: level 0
    items are the menus on the bar, deeper ones their entries and sub-menus.
    A caption of "-" is a separator."""

    def __init__(self, ide):
        self.ide = ide
        self.items = []
        for m in ide.project.form["menu"]:
            it = dict(m)
            it["_old"] = m["name"]
            self.items.append(it)
        self.cur = None
        self._loading = False
        self.ok_pressed = False
        win = self.win = ru.RWindow(ide.app, "Menu Editor - %s" % ide.project.form["name"],
                                    size=(580, 340), resizable=False, modal=True,
                                    owner=ide.designer.win, on_close=self.cancel)
        body = win.body
        main = ru.RFrame(body)
        main.pack(fill="both", expand=True, padx=8, pady=8)
        left = ru.RFrame(main)
        left.pack(side="left", fill="both", expand=True)
        self.list = ru.ScrolledListbox(left, width=30, height=12, exportselection=False)
        self.list.pack(fill="both", expand=True)
        self.list.listbox.bind("<<ListboxSelect>>", lambda e: self.picked())
        right = ru.RFrame(main)
        right.pack(side="left", fill="y", padx=(10, 0))
        v = self.v = dict(caption=tk.StringVar(win), name=tk.StringVar(win),
                          shortcut=tk.StringVar(win), enabled=tk.IntVar(win),
                          checkable=tk.IntVar(win), checked=tk.IntVar(win))
        self.fields = {}
        for row, (key, label) in enumerate((("caption", "Caption"), ("name", "Name"),
                                            ("shortcut", "Shortcut"))):
            ru.RLabel(right, text=label, anchor="w").grid(row=row, column=0, sticky="w", pady=2)
            e = self.fields[key] = ru.REntry(right, width=20, textvariable=v[key])
            e.grid(row=row, column=1, sticky="ew", pady=2, padx=(6, 0))
            ide.bind_keys(e)
        ru.RLabel(right, text="e.g. Cmd+O.  Caption “-” makes a separator.", font_key="small",
                  anchor="w").grid(row=3, column=0, columnspan=2, sticky="w")
        for row, (key, label) in enumerate((("enabled", "Enabled"), ("checkable", "Checkable"),
                                            ("checked", "Checked")), 4):
            ru.RCheckbutton(right, text=label, variable=v[key],
                            command=self.store).grid(row=row, column=0, columnspan=2, sticky="w")
        right.grid_columnconfigure(1, weight=1)
        v["caption"].trace_add("write", lambda *a: self._caption_typed())
        v["name"].trace_add("write", lambda *a: self._name_typed())
        v["shortcut"].trace_add("write", lambda *a: self.store())
        bar = ru.RFrame(body)
        bar.pack(fill="x", padx=8, pady=(0, 8))
        for text, cmd in (("←", self.outdent), ("→", self.indent), ("↑", self.up),
                          ("↓", self.down), ("Next", self.add), ("Insert", self.insert),
                          ("Delete", self.delete)):
            ru.RButton(bar, text=text, command=cmd, min_width=36).pack(side="left", padx=(0, 4))
        ru.RButton(bar, text="Cancel", min_width=60, command=self.cancel).pack(side="right")
        ru.RButton(bar, text="OK", default=True, min_width=60, command=self.ok).pack(
            side="right", padx=(0, 6))
        self.refresh(0 if self.items else None)
        win.center(ide.designer.win)

    def run(self):
        self.win.wait_window()
        return self.ok_pressed

    # ---- the list -----------------------------------------------------------------------
    def normalize(self):
        prev = -1
        for it in self.items:
            it["level"] = max(0, min(it["level"], prev + 1, 3))
            if it["level"] == 0 and it["caption"] == "-":
                it["caption"] = it["name"] or "Menu"
            prev = it["level"]

    def refresh(self, select=None):
        self.normalize()
        lb = self.list.listbox
        lb.delete(0, "end")
        for it in self.items:
            text = "— — — — —" if it["caption"] == "-" else (it["caption"] or "(no caption)")
            if it["checkable"]:
                text = ("✓ " if it["checked"] else "  ") + text
            lb.insert("end", "      " * it["level"] + text)
        self.cur = select if select is not None and 0 <= select < len(self.items) else None
        if self.cur is not None:
            lb.selection_set(self.cur)
            lb.see(self.cur)
        self.load()

    def load(self):
        self._loading = True
        it = self.items[self.cur] if self.cur is not None else None
        for key in ("caption", "name", "shortcut"):
            self.v[key].set(it[key] if it else "")
        for key in ("enabled", "checkable", "checked"):
            self.v[key].set(int(it[key]) if it else 0)
        self._loading = False

    def picked(self):
        sel = self.list.listbox.curselection()
        self.cur = sel[0] if sel else None
        self.load()

    # ---- editing the current item ------------------------------------------------------
    def taken(self, me=None):
        """Names the item can't use: everything else's in the program."""
        proj = self.ide.project
        used = set(proj.all_names()) - {m["name"] for m in proj.form["menu"]}
        return used | {it["name"] for it in self.items if it is not me}

    def auto_name(self, caption, me):
        base = "mnu" + re.sub(r"\W", "", caption.title().replace(" ", ""))
        base = base if base != "mnu" else "mnuItem"
        names, n, i = self.taken(me), base, 2
        while n in names:
            n, i = "%s%d" % (base, i), i + 1
        return n

    def store(self):
        if self._loading or self.cur is None:
            return
        it = self.items[self.cur]
        it.update(caption=self.v["caption"].get(), name=self.v["name"].get().strip(),
                  shortcut=self.v["shortcut"].get().strip(),
                  enabled=bool(self.v["enabled"].get()), checkable=bool(self.v["checkable"].get()),
                  checked=bool(self.v["checked"].get()))
        lb = self.list.listbox
        text = "— — — — —" if it["caption"] == "-" else (it["caption"] or "(no caption)")
        if it["checkable"]:
            text = ("✓ " if it["checked"] else "  ") + text
        lb.delete(self.cur)
        lb.insert(self.cur, "      " * it["level"] + text)
        lb.selection_set(self.cur)

    def _caption_typed(self):
        if self._loading or self.cur is None:
            return
        it = self.items[self.cur]
        if it.get("_auto", not it["name"]):          # the name follows the caption until edited
            name = self.auto_name(self.v["caption"].get(), it)
            self._loading = True
            self.v["name"].set(name)
            self._loading = False
            it["_auto"] = True
        self.store()

    def _name_typed(self):
        if self._loading or self.cur is None:
            return
        self.items[self.cur]["_auto"] = False
        self.store()

    def _new(self, level):
        it = new_menu_item("", "", level)
        it["name"] = self.auto_name("", it)
        it["_old"] = None
        it["_auto"] = True
        return it

    def add(self):
        """A new item after the chosen one, at its level."""
        at = (self.cur + 1) if self.cur is not None else len(self.items)
        level = self.items[self.cur]["level"] if self.cur is not None else 0
        self.items.insert(at, self._new(level))
        self.refresh(at)
        self.fields["caption"].focus_set()

    def insert(self):
        at = self.cur if self.cur is not None else len(self.items)
        level = self.items[self.cur]["level"] if self.cur is not None else 0
        self.items.insert(at, self._new(level))
        self.refresh(at)
        self.fields["caption"].focus_set()

    def delete(self):
        if self.cur is None:
            return
        del self.items[self.cur]
        self.refresh(min(self.cur, len(self.items) - 1) if self.items else None)

    def indent(self):
        i = self.cur
        if i is not None and i > 0 and self.items[i]["level"] <= self.items[i - 1]["level"]:
            self.items[i]["level"] += 1
            self.refresh(i)

    def outdent(self):
        i = self.cur
        if i is not None and self.items[i]["level"] > 0:
            self.items[i]["level"] -= 1
            self.refresh(i)

    def up(self):
        i = self.cur
        if i:
            self.items[i - 1], self.items[i] = self.items[i], self.items[i - 1]
            self.refresh(i - 1)

    def down(self):
        i = self.cur
        if i is not None and i < len(self.items) - 1:
            self.items[i + 1], self.items[i] = self.items[i], self.items[i + 1]
            self.refresh(i + 1)

    # ---- finishing -----------------------------------------------------------------------
    def problem(self):
        """(index, why) of the first thing wrong with the menu, or None."""
        proj = self.ide.project
        seen = set(proj.all_names()) - {m["name"] for m in proj.form["menu"]}
        for i, it in enumerate(self.items):
            if not it["caption"]:
                return i, "Every item needs a caption (use “-” for a separator)."
            n = it["name"]
            if not n.isidentifier() or keyword.iskeyword(n):
                return i, "“%s” isn't a valid name.  Use letters, digits and _, starting " \
                          "with a letter." % n
            if n.startswith("_") or n in RESERVED:
                return i, "“%s” is already used by Python or Builder; please pick another " \
                          "name." % n
            if n in seen:
                return i, "There is already something called “%s”." % n
            seen.add(n)
        return None

    def ok(self):
        why = self.problem()
        if why:
            i, text = why
            self.refresh(i)
            ru.alert(text, title="Menu Editor", icon="caution", parent=self.win)
            return
        renames = [(it["_old"], it["name"]) for it in self.items
                   if it.get("_old") and it["_old"] != it["name"]]
        self.ide.set_menu(self.items, renames)
        self.ok_pressed = True
        self.win.destroy()

    def cancel(self):
        self.win.destroy()


# ==========================================================================
# The environment
# ==========================================================================
class Builder:
    def __init__(self, app, path=None):
        self.app = app
        self.project = example_project()
        self.path = None
        self.dirty = False
        self.selected = None            # the main selected control
        self.multi = []                 # every selected control (the main one last)
        self.tool = "Pointer"
        self.history, self.future = [], []
        self.clipboard = None
        self.proc = None
        self.debug = None               # the debugging session of the running program
        self.bps = {}                   # form index -> breakpoint lines, for forms not showing
        self.output_q = queue.Queue()
        self._run_dir = None
        self._ranges = [(0, 0)]         # where each form's code is in the program last run

        sw = app.root.winfo_screenwidth()
        top = app.top_margin() + 30
        self.main = ru.RWindow(app, "RetroUI Builder", size=(600, 40), menubar=True,
                               pos=(16, top), on_close=self.quit, resizable=False)
        self.build_menus()
        self.build_toolbar()
        self.main.fit()
        self.main.update_idletasks()
        y = self.main.winfo_y() + self.main.winfo_height() + 16
        self.tool_win = ru.RWindow(app, "Toolbox", size=(132, 10), pos=(16, y),
                                   resizable=False, on_close=lambda: self.tool_win.withdraw())
        self.toolbox = Toolbox(self.tool_win.body, self)
        self.toolbox.pack(fill="both", expand=True)
        self.tool_win.fit()
        f = self.project.form
        fx = 16 + 132 + 40
        self.designer = Designer(self, (fx, y))
        px = min(sw - 290, fx + max(f["w"], 340) + 40)
        self.props = PropertySheet(self, (px, y))
        sh = app.root.winfo_screenheight()
        cy = min(y + f["h"] + 60, max(y + 60, sh - 480))
        self.code = CodeWindow(self, (fx + 24, cy))
        self.output = OutputWindow(self, (fx + 48, min(cy + 200, sh - 220)))
        self.output.win.withdraw()
        self.debug_win = DebugWindow(self, (px, min(y + 380, max(y + 60, sh - 440))))
        self.debug_win.win.withdraw()
        self.find_dialog = FindDialog(self, (fx + 60, y + 40))
        self.find_dialog.win.withdraw()
        for w in (self.main, self.tool_win, self.designer.win, self.props.win,
                  self.code.win, self.output.win, self.debug_win.win, self.find_dialog.win):
            self.bind_keys(w)
        self.bind_keys(self.code.text)
        self.load_project(self.project)
        self.code.win.withdraw()
        if path:
            self.open(path)
        self.designer.win.activate()
        self.main.after(100, self._poll)

    # ---- menus and toolbar ----------------------------------------------------------
    def build_menus(self):
        bar = self.bar = self.main.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Builder…", command=lambda: ru.about(
            "RetroUI Builder", version=ru.__version__,
            text="Draw a window, write the code behind it, run it.\n\n"
                 "Pick a control in the Toolbox and drag it out on the form.  "
                 "Double-click a control to write what it does, e.g. "
                 "Label1.text = Text1.text.  Programs save as Python scripts that "
                 "need only RetroUI.", parent=self.main))
        f = bar.add_menu("File")
        f.add_command("New Project", accelerator="Cmd+N", command=self.new)
        f.add_command("Open…", accelerator="Cmd+O", command=self.open)
        f.add_command("Open Tour Example", command=self.open_tour)
        f.add_separator()
        f.add_command("Save", accelerator="Cmd+S", command=self.save)
        f.add_command("Save As…", accelerator="Cmd+Shift+S", command=self.save_as)
        f.add_separator()
        f.add_command("Add to Desktop", command=self.add_to_desktop)
        f.add_command("Remove from Desktop", command=self.remove_from_desktop)
        f.add_separator()
        f.add_command("Quit", accelerator="Cmd+Q", command=self.quit)
        e = bar.add_menu("Edit")
        e.add_command("Undo", accelerator="Cmd+Z", command=self.undo)
        e.add_command("Redo", accelerator="Cmd+Shift+Z", command=self.redo)
        e.add_separator()
        e.add_command("Cut", accelerator="Cmd+X", command=self.cut)
        e.add_command("Copy", accelerator="Cmd+C", command=self.copy)
        e.add_command("Paste", accelerator="Cmd+V", command=self.paste)
        e.add_command("Delete", command=self.delete_control)
        e.add_command("Duplicate", accelerator="Cmd+D", command=self.duplicate)
        e.add_command("Select All", accelerator="Cmd+A", command=self.select_all)
        e.add_command("Add to Control Array", command=self.add_to_array)
        e.add_separator()
        e.add_command("Bring to Front", command=lambda: self.restack_control(True))
        e.add_command("Send to Back", command=lambda: self.restack_control(False))
        e.add_separator()
        e.add_command("Find…", accelerator="Cmd+Shift+F", command=self.find)
        e.add_command("Find Next", accelerator="Cmd+G", command=self.find_next)
        lay = bar.add_menu("Layout")
        for item in (("Align Left", "left"), ("Align Right", "right"),
                     ("Align Top", "top"), ("Align Bottom", "bottom"),
                     ("Align Horizontal Centres", "mid_x"),
                     ("Align Vertical Centres", "mid_y"), None,
                     ("Make Same Width", "width"), ("Make Same Height", "height"),
                     ("Make Same Size", "size"), None,
                     ("Centre Horizontally in Form", "form_x"),
                     ("Centre Vertically in Form", "form_y"), None,
                     ("Space Evenly Across", "space_x"), ("Space Evenly Down", "space_y")):
            if item is None:
                lay.add_separator()
            else:
                lay.add_command(item[0], command=lambda how=item[1]: self.apply_layout(how))
        v = bar.add_menu("View")
        v.add_command("Code", accelerator="Cmd+E", command=lambda: self.show_code())
        v.add_command("Form", accelerator="Cmd+F", command=lambda: self.show(self.designer.win))
        v.add_command("Toolbox", command=lambda: self.show(self.tool_win))
        v.add_command("Properties", accelerator="Cmd+I", command=lambda: self.show(self.props.win))
        v.add_command("Output", command=lambda: self.show(self.output.win))
        v.add_command("Debug", command=lambda: self.show(self.debug_win.win))
        pj = self.project_menu = bar.add_menu("Project")
        pj.add_command("Menu Editor…", accelerator="Cmd+Shift+M", command=self.menu_editor)
        pj.add_separator()
        pj.add_command("Add Form", command=self.add_form)
        pj.add_command("Remove Form", command=self.remove_form)
        pj.add_command("Set as Startup Form", command=self.set_startup)
        pj.add_separator()
        r = bar.add_menu("Run")
        r.add_command("Start", accelerator="Cmd+R", command=self.run)
        r.add_command("End", accelerator="Cmd+.", command=self.stop, state="disabled")
        r.add_separator()
        r.add_command("Continue", accelerator="F5", command=lambda: self.debug_go("continue"),
                      state="disabled")
        r.add_command("Step Into", accelerator="F8", command=self.step_into)
        r.add_command("Step Over", accelerator="Shift+F8", command=lambda: self.debug_go("over"),
                      state="disabled")
        r.add_command("Step Out", accelerator="Cmd+Shift+F8",
                      command=lambda: self.debug_go("out"), state="disabled")
        r.add_command("Break", command=self.break_in, state="disabled")
        r.add_separator()
        r.add_command("Toggle Breakpoint", accelerator="F9", command=self.toggle_breakpoint)
        r.add_command("Clear All Breakpoints", command=self.clear_breakpoints)
        self.run_menu = r
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    def rebuild_project_menu(self):
        """The Project menu lists the forms, the one being designed ticked."""
        m = self.project_menu
        del m.entries[6:]
        many = len(self.project.forms) > 1
        m.entryconfigure("Remove Form", state="normal" if many else "disabled")
        m.entryconfigure("Set as Startup Form",
                         state="normal" if many and self.project.current else "disabled")
        for i, fd in enumerate(self.project.forms):
            label = fd["form"]["name"] + ("  (startup)" if i == 0 else "")
            m.add_command(("✓ " if i == self.project.current else "    ") + label,
                          command=lambda i=i: self.switch_form(i))

    def build_toolbar(self):
        row = ru.RFrame(self.main.body)
        row.pack(fill="x", padx=6, pady=6)
        for text, cmd in (("New", self.new), ("Open…", self.open), ("Save", self.save)):
            ru.RButton(row, text=text, command=cmd).pack(side="left", padx=(0, 4))
        ru.RFrame(row, width=12).pack(side="left")
        self.run_btn = ru.RButton(row, text="▶ Run", command=self.run)
        self.run_btn.pack(side="left", padx=(0, 4))
        self.stop_btn = ru.RButton(row, text="■ End", command=self.stop, state="disabled")
        self.stop_btn.pack(side="left", padx=(0, 4))
        ru.RFrame(row, width=12).pack(side="left")
        ru.RButton(row, text="Code", command=lambda: self.show_code()).pack(side="left", padx=(0, 4))
        ru.RButton(row, text="Form", command=lambda: self.show(self.designer.win)).pack(side="left")
        self.status = tk.StringVar()
        ru.RLabel(self.main.body, textvariable=self.status, font_key="small", anchor="w").pack(
            fill="x", padx=8, pady=(0, 4))

    def bind_keys(self, widget):
        self.bar.bind_accelerators(widget)

    @staticmethod
    def show(win):
        win.deiconify()
        win.activate()

    # ---- project <-> windows ------------------------------------------------------------
    def load_project(self, project, path=None):
        self.project = project
        project.current = 0
        self.path = path
        self.dirty = False
        self.history, self.future = [], []
        self.bps = {}
        self._show_form()

    def _show_form(self):
        """Show the form being designed (``project.current``) and its code."""
        p = self.project
        self.selected = None
        self.designer.rebuild()
        self.designer.refresh_menu()
        self.designer.paint_grid()
        self.code.set(p.code)
        self.code.set_breakpoints(self.bps.get(p.current, []))
        self.props.editors = {}          # what they show belongs to the form we just left
        self.select(None)
        self.update_titles()
        self.code.refresh_menus()
        self.rebuild_project_menu()

    def switch_form(self, i):
        p = self.project
        if i == p.current or not 0 <= i < len(p.forms):
            return
        self.commit_properties()
        self.sync_code()
        self.bps[p.current] = self.code.breakpoints()
        p.current = i
        self._show_form()
        self.show(self.designer.win)

    def update_titles(self):
        first = self.project.forms[0]["form"]["name"]
        name = os.path.basename(self.path) if self.path else "%s (unsaved)" % first
        self.main.title("RetroUI Builder - %s%s" % (name, " •" if self.dirty else ""))
        cur = self.project.form["name"]
        self.designer.win.title("%s (Form)" % cur)
        self.code.win.title("%s (Code)" % cur)

    def sync_code(self):
        self.project.code = self.code.get()

    def mark_dirty(self):
        if not self.dirty:
            self.dirty = True
            self.update_titles()

    def code_changed(self):
        self.mark_dirty()

    def changed(self, before):
        """The form changed; ``before`` is the state to undo to."""
        self.history.append(before)
        del self.history[:-100]
        self.future.clear()
        self.mark_dirty()
        self.show_status()

    def form_resized(self):
        if self.props.target is None:
            self.props.refresh_geometry()
            for key in ("w", "h"):
                ed = self.props.editors.get(key)
                if ed:
                    ed[1].delete(0, "end")
                    ed[1].insert(0, str(self.project.form[key]))
        self.mark_dirty()

    # ---- forms --------------------------------------------------------------------------------
    def _full_state(self):
        """The state to undo to: every form's design and code."""
        self.commit_properties()
        self.sync_code()
        st = self.project.state()
        st["codes"] = self.project.codes()
        return st

    def add_form(self):
        before = self._full_state()
        p = self.project
        self.bps[p.current] = self.code.breakpoints()
        p.current = p.add_form()
        self.changed(before)
        self._show_form()
        self.show(self.designer.win)

    def remove_form(self):
        p = self.project
        if len(p.forms) < 2:
            return
        name = p.form["name"]
        if not ru.confirm("Remove %s and everything on it?\n\nYou can undo this with Edit > "
                          "Undo." % name, title="Remove Form", parent=self.main, yes="Remove"):
            return
        before = self._full_state()
        gone = p.current
        p.remove_form(gone)
        self.bps = {(k if k < gone else k - 1): v for k, v in self.bps.items() if k != gone}
        self.changed(before)
        self._show_form()

    def set_startup(self):
        """Project > Set as Startup Form: the program starts with the form being designed."""
        p = self.project
        if p.current == 0:
            return
        before = self._full_state()
        i = p.current
        self.bps[i] = self.code.breakpoints()
        old, new = p.forms[0]["form"]["name"], p.form["name"]
        p.set_startup(i)
        self.bps = {(0 if k == i else k + 1 if k < i else k): v for k, v in self.bps.items()}
        self.changed(before)
        self._show_form()
        self.status.set("%s starts the program now (it is Form in code; %s took the old "
                        "startup form's place)." % (new, old))

    def open_tour(self):
        """File > Open Tour Example: a program that uses most of Builder's features."""
        if not self.ask_save_changes():
            return
        self.load_project(tour_project())

    # ---- the menu bar -----------------------------------------------------------------------
    def menu_editor(self):
        self.commit_properties()
        MenuEditor(self).run()

    def set_menu(self, items, renames):
        """The Menu Editor's result: new items for the form, and the names of items
        that changed (renamed in everyone's code as well)."""
        before = self._full_state()
        p = self.project
        temp = [("__rename%d" % n, new) for n, (_, new) in enumerate(renames)]
        for fd in p.forms:
            code = fd["code"]
            for (old, _), (tmp, _) in zip(renames, temp):
                code = rename_in_code(code, old, tmp, MENU_EVENTS)
            for (tmp, new) in temp:
                code = rename_in_code(code, tmp, new, MENU_EVENTS)
            fd["code"] = code
        p.form["menu"] = clean_menu(items)
        self.code.set(p.code)
        self.code.set_breakpoints(self.bps.get(p.current, []))
        self.designer.refresh_menu()
        self.changed(before)
        self.props.show(self.selected)
        self.code.refresh_menus()

    # ---- selection and tools ---------------------------------------------------------------
    def select(self, ctrl):
        self.commit_properties()
        self.selected = ctrl
        self.multi = [ctrl] if ctrl is not None else []
        self.designer.show_selection()
        self.props.show(ctrl)
        self.show_status()

    def select_many(self, ctrls):
        """Select several controls; the last is the main one (what Align lines up with)."""
        self.commit_properties()
        self.multi = list(ctrls)
        self.selected = self.multi[-1] if self.multi else None
        self.designer.show_selection()
        self.props.show(self.selected)
        self.show_status()

    def toggle_select(self, ctrl):
        """Shift-click: add ``ctrl`` to the selection, or take it out."""
        if ctrl in self.multi:
            self.select_many([c for c in self.multi if c is not ctrl])
        else:
            self.select_many(self.multi + [ctrl])

    def set_primary(self, ctrl):
        """Make ``ctrl`` the main one of the selected controls."""
        if ctrl in self.multi:
            self.multi = [c for c in self.multi if c is not ctrl] + [ctrl]
            self.selected = ctrl
            self.designer.show_selection()
            self.props.show(ctrl)
            self.show_status()

    def select_all(self):
        w = self._focus_text()
        if w is not None:
            w.event_generate("<<SelectAll>>")
        else:
            self.select_many(list(self.project.controls))

    def show_status(self):
        c = self.selected
        if c is None:
            f = self.project.form
            self.status.set("%s: %d × %d.  Pick a tool, then drag on the form."
                            % (f["name"], f["w"], f["h"]))
        elif len(self.multi) > 1:
            self.status.set("%d controls selected (main one: %s).  Layout lines them up."
                            % (len(self.multi), uid(c)))
        else:
            where = " in %s" % c["parent"] if c.get("parent") else ""
            self.status.set("%s (%s)%s at %d, %d, %d × %d" % (
                uid(c), c["kind"], where, c["x"], c["y"], c["w"], c["h"]))

    def set_tool(self, tool):
        self.tool = tool
        self.toolbox.redraw()
        cursor = "crosshair" if tool != "Pointer" else ""
        self.designer.surface.configure(cursor=cursor)

    def commit_properties(self):
        if getattr(self, "props", None) is not None:
            self.props.commit_all()

    # ---- editing the form --------------------------------------------------------------------
    def new_control(self, kind, x, y, w=None, h=None, parent=""):
        before = self.project.state()
        c = self.project.add(kind, x, y, w, h, parent)
        f = self.project.form
        if parent:
            c["x"], c["y"] = max(0, c["x"]), max(0, c["y"])
        else:
            c["x"] = max(0, min(c["x"], f["w"] - GRID))
            c["y"] = max(0, min(c["y"], f["h"] - GRID))
        self.designer.add_widget(c)
        self.designer.restack()
        self.set_tool("Pointer")
        self.changed(before)
        self.select(c)
        self.code.refresh_menus()
        return c

    def drop_control(self, kind):
        f = self.project.form
        sel = self.selected
        if sel is not None and sel["kind"] in CONTAINERS and kind != "Timer":
            self.new_control(kind, GRID, GRID, parent=sel["name"])     # inside the Frame
        else:
            w, h = KINDS[kind]["size"]
            self.new_control(kind, snap(max(0, (f["w"] - w) // 2)),
                             snap(max(0, (f["h"] - h) // 2)))
        self.show(self.designer.win)

    def delete_control(self):
        targets = list(self.multi)
        if not targets:
            return
        before = self.project.state()
        for c in targets:
            if c not in self.project.controls:        # already gone with its Frame
                continue
            for gone in self.project.remove(c):          # and what was inside it
                w = self.designer.widgets.pop(uid(gone), None)
                if w is not None:
                    try:
                        w.destroy()
                    except tk.TclError:
                        pass
        self.changed(before)
        self.select(None)
        self.code.refresh_menus()

    def nudge(self, dx, dy, big=False):
        if not self.multi:
            return "break"
        before = self.project.state()
        step = GRID if big else 1
        for c in self.multi:
            c["x"] = max(0, c["x"] + dx * step)
            c["y"] = max(0, c["y"] + dy * step)
            self.designer.place(c)
        self.designer.show_selection()
        self.props.refresh_geometry()
        self.changed(before)
        return "break"

    def apply_layout(self, how):
        """Align, size, centre or space the selected controls (see ``layout``)."""
        ctrls = [c for c in self.multi
                 if c.get("parent") == (self.selected or {}).get("parent")]
        if not ctrls or (len(ctrls) < 2 and not how.startswith("form_")):
            self.status.set("Select two or more controls (drag a box round them, or Shift-click).")
            return
        f = self.project.form
        box = self.project.find(self.selected.get("parent") or "") if self.selected else None
        area = (box["w"], box["h"]) if box else (f["w"], f["h"])
        before = self.project.state()
        layout(ctrls, how, self.selected, area)
        for c in ctrls:
            self.designer.place(c)
        self.designer.show_selection()
        self.props.refresh_geometry()
        self.changed(before)

    def restack_control(self, front):
        c = self.selected
        if c is None:
            return
        before = self.project.state()
        ctrls = self.project.controls
        ctrls.remove(c)
        if front:
            ctrls.append(c)
        else:
            ctrls.insert(0, c)
        self.designer.restack()
        self.changed(before)

    def set_property(self, target, key, value):
        """Change a property from the Properties window.  False if refused."""
        p = self.project
        before = p.state()
        if key == "name":
            value = value.strip()
            old = p.form["name"] if target is None else target["name"]
            if value == old:
                return True
            why = p.check_name(value, target)
            if why:
                ru.alert(why, title="Properties", icon="caution", parent=self.props.win)
                return False
            self.sync_code()
            before["codes"] = p.codes()      # renaming rewrites the code: undo puts it back
            if target is None:
                p.rename_form(value)
            else:
                p.rename(target, value)
                if p.is_array(value):
                    self.designer.rebuild()
                else:
                    self.designer.refresh(target, old)
            self.code.set(p.code)
            self.code.set_breakpoints(self.bps.get(p.current, []))
            self.changed(before)
            self.props.show(target)
            self.update_titles()
            self.code.refresh_menus()
            self.rebuild_project_menu()
            return True
        if key == "slot":
            if value < 0 or any(c is not target and c["name"] == target["name"]
                                and c["slot"] == value for c in p.controls):
                ru.alert("Another control in the array already has index %d." % value
                         if value >= 0 else "Indexes start at 0.", title="Properties",
                         icon="caution", parent=self.props.win)
                return False
        if key in ("back", "fore") and value:
            try:
                self.main.winfo_rgb(value)
            except tk.TclError:
                ru.alert("“%s” isn't a colour.  Use a name such as red, or #rrggbb." % value,
                         title="Properties", icon="caution", parent=self.props.win)
                return False
        kind = target["kind"] if target is not None else None
        if key in ("x", "y", "w", "h", "value", "maximum", "interval", "fontsize",
                   "maxlength", "tab"):
            if not (kind == "Slider" and key in ("value", "maximum")):
                value = max(1 if key in ("w", "h", "maximum", "interval") else 0, value)
        if target is None:
            p.form[key] = value
            if key in ("w", "h"):
                self.designer.set_form_size()
            elif key == "back":
                self.designer.paint_grid()
        else:
            old_uid = uid(target)
            target[key] = value
            if key in ("x", "y", "w", "h"):
                self.designer.place(target)
                self.designer.show_selection()
            else:
                if key == "checked" and value and target["kind"] == "RadioButton":
                    for c in p.controls:     # only one per group
                        if c is not target and c["kind"] == "RadioButton" and \
                                c["group"] == target["group"] and c["checked"]:
                            c["checked"] = False
                            self.designer.refresh(c)
                self.designer.refresh(target, old_uid)
        self.changed(before)
        self.update_titles()
        return True

    # ---- icon, pictures and desktop ---------------------------------------------------------
    def choose_icon(self):
        """Pick a picture (PNG, GIF, ICNS, JPEG) as the program's icon."""
        self.commit_properties()
        path = ru.ask_open_filename(self.props.win, "Choose Icon", filetypes=ICON_TYPES)
        if not path:
            return
        try:
            data = icon_data(path)
        except Exception as e:
            ru.alert("Couldn't use “%s” as an icon.\n\n%s" % (os.path.basename(path), e),
                     title="Icon", icon="stop", parent=self.props.win)
            return
        self._set_icon(data)

    def reset_icon(self):
        self._set_icon("")

    def _set_icon(self, data):
        if data != self.project.form["icon"]:
            self.set_property(None, "icon", data)
        self.select(None)
        self.props.show(None)

    def choose_picture(self):
        """Pick a PNG or GIF for the chosen Image control."""
        c = self.selected
        if c is None or c["kind"] != "Image":
            return
        self.commit_properties()
        path = ru.ask_open_filename(self.props.win, "Choose Picture", filetypes=IMAGE_TYPES)
        if not path:
            return
        try:
            data = picture_data(path)
        except (OSError, ValueError) as e:
            ru.alert("Couldn't use “%s”.\n\n%s" % (os.path.basename(path),
                                                   getattr(e, "strerror", None) or e),
                     title="Picture", icon="stop", parent=self.props.win)
            return
        self.set_property(c, "picture", data)
        self.props.show(c)

    def add_to_desktop(self):
        """Save the program and list it for the RetroUI desktop."""
        if not self.save():
            return
        if ru.apps.register_app(self.path):
            ru.alert("“%s” is on the RetroUI desktop now.\n\nStart demo_desktop.py (or "
                     "leave it running: it notices) and look for its icon, in the "
                     "Applications folder or the Start menu." % self.project.forms[0]["form"]["name"],
                     title="Add to Desktop", icon="note", parent=self.main)
        else:
            ru.alert("Couldn't write the desktop's list of programs.", title="Add to Desktop",
                     icon="stop", parent=self.main)

    def remove_from_desktop(self):
        if self.path:
            ru.apps.unregister_app(self.path)

    # ---- undo / clipboard ------------------------------------------------------------------
    def _focus_text(self):
        w = self.app.root.focus_get()
        return w if isinstance(w, (tk.Entry, tk.Text)) else None

    def _restore(self, st):
        name = uid(self.selected) if self.selected else None
        n_forms, current = len(self.project.forms), self.project.current
        self.project.set_state(st)
        if "codes" in st:
            self.project.set_codes(st["codes"])
        self.selected = None
        self.designer.rebuild()
        self.designer.refresh_menu()
        self.designer.paint_grid()
        if "codes" in st or len(self.project.forms) != n_forms or \
                self.project.current != current:
            self.code.set(self.project.code)
            self.code.set_breakpoints(self.bps.get(self.project.current, []))
        self.props.editors = {}          # don't write stale values back over the restored ones
        self.select(self.project.find_uid(name) if name else None)
        self.update_titles()
        self.code.refresh_menus()
        self.rebuild_project_menu()

    def _snapshot(self, other):
        """The current state, with the code too if ``other`` carries code."""
        st = self.project.state()
        if "codes" in other:
            self.sync_code()
            st["codes"] = self.project.codes()
        return st

    def undo(self):
        w = self._focus_text()
        if w is self.code.text:
            try:
                w.edit_undo()
            except tk.TclError:
                pass
            return
        if w is not None or not self.history:
            return
        self.future.append(self._snapshot(self.history[-1]))
        self._restore(self.history.pop())
        self.mark_dirty()

    def redo(self):
        w = self._focus_text()
        if w is self.code.text:
            try:
                w.edit_redo()
            except tk.TclError:
                pass
            return
        if w is not None or not self.future:
            return
        self.history.append(self._snapshot(self.future[-1]))
        self._restore(self.future.pop())
        self.mark_dirty()

    def copy(self):
        w = self._focus_text()
        if w is not None:
            w.event_generate("<<Copy>>")
        elif self.multi:
            self.clipboard = [copy.deepcopy(c) for c in self.multi]

    def cut(self):
        w = self._focus_text()
        if w is not None:
            w.event_generate("<<Cut>>")
        elif self.multi:
            self.clipboard = [copy.deepcopy(c) for c in self.multi]
            self.delete_control()

    def paste(self):
        w = self._focus_text()
        if w is not None:
            w.event_generate("<<Paste>>")
        elif self.clipboard:
            self._clone(self.clipboard)

    def duplicate(self):
        if self.multi and self._focus_text() is None:
            self._clone(self.multi)

    def _clone(self, sources):
        """New copies of the controls in ``sources`` (a list), a little way along."""
        before = self.project.state()
        made = []
        for src in sources:
            c = copy.deepcopy(src)
            c["name"] = self.project.unique_name(KINDS[c["kind"]]["prefix"])
            c["slot"] = -1
            if c.get("text") == src["name"]:
                c["text"] = c["name"]
            c["x"] += GRID
            c["y"] += GRID
            box = self.project.find(c.get("parent") or "")
            if box is None or box["kind"] not in CONTAINERS:
                if c.get("parent"):                  # pasted on a form without that Frame
                    c["x"], c["y"] = src["x"] + GRID, src["y"] + GRID
                c["parent"] = ""
            if "tab" in c:
                c["tab"] = 1 + max([o["tab"] for o in self.project.controls if "tab" in o] or [0])
            if c["kind"] == "RadioButton":
                c["checked"] = False
            self.project.controls.append(c)
            self.designer.add_widget(c)
            made.append(c)
        self.designer.restack()
        self.changed(before)
        self.select_many(made)
        self.code.refresh_menus()

    def add_to_array(self):
        """Edit > Add to Control Array: another control with the same name, so that
        they share their procedures (which get the index first)."""
        c = self.selected
        if c is None:
            return
        if c["kind"] in NO_ARRAY:
            self.status.set("A %s can't be in a control array." % c["kind"])
            return
        before = self.project.state()
        was = uid(c)
        new = self.project.add_member(c)
        if c.get("slot") == 0 and was != uid(c):
            self.designer.refresh(c, was)             # the first one is Name[0] now
        self.designer.add_widget(new)
        self.designer.restack()
        self.changed(before)
        self.select(new)
        self.code.refresh_menus()
        self.status.set("%s is in a control array: its procedures take the index first." % new["name"])

    # ---- code ----------------------------------------------------------------------------
    def show_code(self, obj=None, event=None):
        self.show(self.code.win)
        if obj is not None:
            self.code.goto(obj, event)
        else:
            self.code.refresh_menus()
        self.code.text.focus_set()

    def find(self):
        self.show(self.code.win)
        self.find_dialog.show()

    def find_next(self):
        if self.find_dialog.pattern.get():
            self.show(self.code.win)
            self.find_dialog.find_next()
        else:
            self.find()

    # ---- breakpoints ------------------------------------------------------------------------
    def toggle_breakpoint(self):
        self.show(self.code.win)
        self.code.text.focus_set()
        self.code.toggle_breakpoint()

    def clear_breakpoints(self):
        self.code.clear_breakpoints()
        self.bps = {}

    def breakpoints_changed(self):
        self.bps[self.project.current] = self.code.breakpoints()
        if self.proc is not None:
            self.status.set("Breakpoints count the next time the program starts.")

    def breakpoint_lines(self):
        """Breakpoints of every form, as lines of the program last generated."""
        self.bps[self.project.current] = self.code.breakpoints()
        out = []
        for i, lines in self.bps.items():
            if i < len(self._ranges):
                start, count = self._ranges[i]
                out += [start + ln for ln in lines if ln <= count]
        return sorted(out)

    # ---- running -------------------------------------------------------------------------
    def check(self):
        """Compile the program; on an error show it in the code.  The source if
        it is fine, else None."""
        self.sync_code()
        src, self._ranges = generate_all(self.project)
        name = "%s.py" % self.project.forms[0]["form"]["name"]
        try:
            compile(src, name, "exec")
        except SyntaxError as e:
            loc = locate_line(self._ranges, e.lineno or 0)
            if loc:
                if loc[0] != self.project.current:
                    self.switch_form(loc[0])
                self.show_code()
                self.code.show_line(loc[1], error=True)
                where = "line %d of your code%s" % (loc[1], "" if len(self.project.forms) == 1
                                                    else " in %s" % self.project.form["name"])
            else:
                self.show_code()
                where = "the generated program"
            ru.alert("Syntax error in %s:\n\n%s" % (where, e.msg), title="Run", icon="stop",
                     parent=self.code.win)
            return None
        return src

    def run(self, step=False):
        """Start the program; with breakpoints, or ``step``, under the debugger."""
        if self.proc is not None:
            return
        self.commit_properties()
        src = self.check()
        if src is None:
            return
        if self._run_dir is None:
            self._run_dir = tempfile.mkdtemp(prefix="retroui-builder-")
        script = os.path.join(self._run_dir, "%s.py" % self.project.forms[0]["form"]["name"])
        with open(script, "w", encoding="utf-8") as fh:
            fh.write(src)
        env = dict(os.environ)
        env["PYTHONPATH"] = os.pathsep.join(
            [HERE] + ([env["PYTHONPATH"]] if env.get("PYTHONPATH") else []))
        env["PYTHONUNBUFFERED"] = "1"
        theme = self.project.forms[0]["form"]["theme"] or ru.get_theme().name
        cwd = os.path.dirname(self.path) if self.path else os.path.expanduser("~")
        breaks = self.breakpoint_lines()
        debugging = (step or bool(breaks)) and os.name == "posix"
        cmd, kw, rfd = [sys.executable, script, theme], dict(stdin=subprocess.DEVNULL), None
        if debugging:
            harness = os.path.join(self._run_dir, "_retroui_debug.py")
            with open(harness, "w", encoding="utf-8") as fh:
                fh.write(DEBUGGER)
            rfd, wfd = os.pipe()
            env["RETROUI_DEBUG"] = json.dumps(dict(
                fd=wfd, breaks=breaks, step=bool(step),
                ranges=[[s + 1, s + n] for s, n in self._ranges if n]))
            cmd = [sys.executable, harness, script, theme]
            kw = dict(stdin=subprocess.PIPE, pass_fds=(wfd,))
        try:
            self.proc = subprocess.Popen(cmd, cwd=cwd, env=env, stdout=subprocess.PIPE,
                                         stderr=subprocess.STDOUT, text=True, bufsize=1, **kw)
        except OSError as e:
            if rfd is not None:
                os.close(rfd)
                os.close(wfd)
            ru.alert("Couldn't start the program.\n\n%s" % e, title="Run", icon="stop",
                     parent=self.main)
            return
        self.output.clear()
        self.output.write("Running %s%s…\n" % (self.project.forms[0]["form"]["name"],
                                               " (debugging)" if debugging else ""))
        threading.Thread(target=self._reader, args=(self.proc,), daemon=True).start()
        if debugging:
            os.close(wfd)
            self.debug = dict(paused=False)
            self.debug_win.running()
            threading.Thread(target=self._debug_reader,
                             args=(os.fdopen(rfd, "r", encoding="utf-8"),), daemon=True).start()
        self._running(True)

    def _reader(self, proc):
        for line in proc.stdout:
            self.output_q.put(line)
        proc.wait()
        self.output_q.put((proc, proc.returncode))

    def _debug_reader(self, pipe):
        for line in pipe:
            try:
                self.output_q.put(DebugMessage(json.loads(line)))
            except ValueError:
                pass
        pipe.close()

    def _poll(self):
        try:
            while True:
                item = self.output_q.get_nowait()
                if isinstance(item, DebugMessage):
                    self.on_debug(item)
                elif isinstance(item, tuple):
                    proc, code = item
                    if proc is self.proc:
                        self.proc = None
                        self.debug = None
                        self.code.show_current(None)
                        self.debug_win.ended()
                        self._running(False)
                    if getattr(proc, "stopped", False):
                        self.output.write("— stopped —\n")
                    else:
                        self.output.write("— ended%s —\n" % ("" if code == 0 else
                                                           " (exit status %s)" % code))
                else:
                    self.output.write(item)
                    if item.startswith("Traceback") or "Error" in item:
                        self.show(self.output.win)
                    self._error_line(item)
        except queue.Empty:
            pass
        try:
            self.main.after(100, self._poll)
        except tk.TclError:
            pass

    def _error_line(self, text):
        """Point the code window at the user's line in a traceback."""
        m = re.search(r'File ".*[/\\]%s\.py", line (\d+)' % re.escape(
            self.project.forms[0]["form"]["name"]), text)
        if m:
            loc = locate_line(self._ranges, int(m.group(1)))
            if loc:
                if loc[0] != self.project.current:
                    self.switch_form(loc[0])
                self.code.show_line(loc[1], error=True)

    def _running(self, on):
        self.run_btn.configure(state="disabled" if on else "normal")
        self.stop_btn.configure(state="normal" if on else "disabled")
        self._update_run_menu()
        self.status.set("Running…  End stops the program." if on else "Stopped.")

    def _update_run_menu(self):
        on = self.proc is not None
        debugging = on and self.debug is not None
        paused = debugging and self.debug.get("paused", False)
        state = lambda ok: "normal" if ok else "disabled"  # noqa: E731
        m = self.run_menu
        m.entryconfigure("Start", state=state(not on))
        m.entryconfigure("End", state=state(on))
        m.entryconfigure("Continue", state=state(paused))
        m.entryconfigure("Step Into", state=state(paused or not on))
        m.entryconfigure("Step Over", state=state(paused))
        m.entryconfigure("Step Out", state=state(paused))
        m.entryconfigure("Break", state=state(debugging and not paused))

    def stop(self):
        if self.proc is not None:
            self.proc.stopped = True
            try:
                self.proc.terminate()
            except OSError:
                pass

    # ---- debugging ---------------------------------------------------------------------------
    def send_debug(self, **cmd):
        if self.proc is None or self.debug is None or self.proc.stdin is None:
            return False
        try:
            self.proc.stdin.write(json.dumps(cmd) + "\n")
            self.proc.stdin.flush()
        except (OSError, ValueError):
            return False
        return True

    def debug_go(self, how):
        """Carry on from a stop: continue, into, over or out."""
        if self.debug is not None and self.debug.get("paused"):
            self.send_debug(cmd=how)

    def step_into(self):
        if self.proc is None:
            self.run(step=True)             # start, and stop at the first line of code
        else:
            self.debug_go("into")

    def break_in(self):
        if self.debug is not None and not self.debug.get("paused"):
            self.send_debug(cmd="break")

    def immediate(self, expr):
        """Run ``expr`` in the program being debugged (from the Immediate pane)."""
        if not self.send_debug(cmd="eval", expr=expr):
            self.debug_win.echo("The Immediate pane works on a program run with the "
                                "debugger: set a breakpoint (F9) or choose Run > Step Into.")

    def on_debug(self, msg):
        kind = msg.get("event")
        if self.debug is None:
            return
        if kind == "paused":
            loc = locate_line(self._ranges, msg.get("line", 0))
            shown = []
            for name, line in msg.get("stack", []):
                at = locate_line(self._ranges, line)
                shown.append((name, at[1] if at else line))
            if loc:
                if loc[0] != self.project.current:
                    self.switch_form(loc[0])
                self.show(self.code.win)
                self.code.show_current(loc[1])
            self.debug["paused"] = True
            self.debug_win.show_stopped(msg.get("name", "?"), loc[1] if loc else msg.get("line"),
                                        shown, msg.get("locals", []), msg.get("globals", []))
            self.show(self.debug_win.win)
            self.status.set("Stopped.  Continue (F5), Step Into (F8), Step Over (Shift+F8)…")
            self._update_run_menu()
        elif kind == "resumed":
            self.debug["paused"] = False
            self.code.show_current(None)
            self.debug_win.running()
            self.status.set("Running…  End stops the program.")
            self._update_run_menu()
        elif kind == "result":
            self.debug_win.echo(msg.get("text", ""))

    # ---- files -----------------------------------------------------------------------------
    def ask_save_changes(self):
        """True if it's fine to throw away the current project."""
        self.commit_properties()
        if not self.dirty:
            return True
        ans = ru.alert("Save changes to “%s” first?" % (
            os.path.basename(self.path) if self.path else self.project.forms[0]["form"]["name"]),
            ("Don't Save", "Cancel", "Save"), title="RetroUI Builder", icon="caution",
            default=2, cancel=1, parent=self.main)
        return ans == "Don't Save" or (ans == "Save" and self.save())

    def new(self):
        if not self.ask_save_changes():
            return
        p = Project()
        self.load_project(p)

    def open(self, path=None):
        if not path:
            if not self.ask_save_changes():
                return
            path = ru.ask_open_filename(self.main, "Open Program",
                                        filetypes=[("Builder programs", ".py")])
            if not path:
                return
        try:
            with open(path, encoding="utf-8") as fh:
                project = parse_script(fh.read())
        except (OSError, UnicodeDecodeError, ValueError) as e:
            ru.alert("Couldn't open “%s”.\n\n%s" % (os.path.basename(path),
                                                     getattr(e, "strerror", None) or e),
                     title="Open", icon="stop", parent=self.main)
            return
        self.load_project(project, os.path.abspath(path))
        if project.converted:
            self.mark_dirty()
            ru.alert("This program was written for an older Builder, with “self.” "
                     "everywhere.  Builder has rewritten its code in today's style "
                     "(Text1.text, def Button1_click():); check it over, then save it.",
                     title="Open", icon="note", parent=self.main)

    def write(self, path):
        self.commit_properties()
        self.sync_code()
        if not os.path.splitext(path)[1]:
            path += ".py"
        try:
            with open(path, "w", encoding="utf-8") as fh:
                fh.write(self.project.script())
            os.chmod(path, os.stat(path).st_mode | 0o111)
        except OSError as e:
            ru.alert("Couldn't save “%s”.\n\n%s" % (os.path.basename(path), e.strerror or e),
                     title="Save", icon="stop", parent=self.main)
            return False
        self.path = os.path.abspath(path)
        self.dirty = False
        self.update_titles()
        return True

    def save(self):
        return self.write(self.path) if self.path else self.save_as()

    def save_as(self):
        initial = self.path or os.path.join(os.path.expanduser("~"),
                                            self.project.forms[0]["form"]["name"] + ".py")
        path = ru.ask_save_filename(self.main, "Save Program", initial=initial,
                                    filetypes=[("Python script", ".py")])
        return self.write(path) if path else False

    def quit(self):
        if not self.ask_save_changes():
            return
        self.stop()
        self.app.quit()


def main(theme=None, path=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("win31"), icon=ICON)
    b = Builder(app, os.path.abspath(path) if path else None)
    app.on_open_files(lambda paths: b.open(paths[-1]) if paths and b.ask_save_changes() else None)
    app.mainloop()


if __name__ == "__main__":
    args = sys.argv[1:]
    if ru.handle_app_args(args, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = args.pop(0) if args and args[0] in themes else None
    main(th, args[0] if args else None)
