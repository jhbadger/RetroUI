#!/usr/bin/env python3
"""RetroUI demo: Builder, a visual programming environment for RetroUI.

Draw a program's window the way you would in the classic visual BASIC
environments, then write the code behind it in Python:

* the **Toolbox** holds the controls: pick one, then drag out its shape on
  the form (or double-click a tool to drop one in the middle);
* the **form** is the window you are designing: drag controls to move them,
  drag the black handles to resize them, Delete removes them, arrow keys
  nudge them; right-click for more;
* the **Properties** window edits the selected control (or the form, when
  nothing is selected): its name, caption, position, size and so on;
* the **Code** window holds the event procedures.  Double-click a control
  to jump to its main event (``Button1_click``, ``Text1_change``, ...), or
  pick an object and an event from the two menus at the top.  Procedures
  are plain functions and the controls are plain names with properties, in
  the spirit of BASIC::

      def Button1_click():
          Text1.value += 1                # .value reads numbers as numbers
          Label1.text = "Clicked!"
          if Check1.checked:
              msgbox("Hello, %s" % Text1.text)

  Controls have ``text``, ``value``, ``enabled``, ``visible``, ``left``,
  ``top``, ``width``, ``height`` and ``focus()``; check and option buttons
  ``checked``; list boxes ``items`` (a list) and ``index``; progress bars
  ``maximum``; timers ``enabled`` and ``interval``.  ``Form`` is the window
  (``Form.title``, ``Form.close()``), ``msgbox()`` and ``inputbox()`` show
  messages and ask questions, and ``Text1.widget`` is the RetroUI widget
  itself, for everything else;
* **Run** (Cmd+R) starts the program in its own process, and anything it
  prints shows in the Output window; **End** stops it.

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
CODE_START = "# ---- your code: RetroUI Builder keeps what is between these lines ----"
CODE_END = "# ---- end of your code ----"
OLD_CODE_START = "    " + CODE_START           # Builder's first, method-style programs
OLD_CODE_END = "    " + CODE_END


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
                    props=dict(text="")),
    "TextArea": dict(prefix="Memo", size=(176, 88), events=("change",),
                     props=dict(text="", wrap=True)),
    "CheckBox": dict(prefix="Check", size=(112, 22), events=("click",),
                     props=dict(text="Check", checked=False)),
    "RadioButton": dict(prefix="Option", size=(112, 22), events=("click",),
                        props=dict(text="Option", checked=False, group="group1")),
    "ListBox": dict(prefix="List", size=(136, 88), events=("select", "double_click"),
                    props=dict(items="One, Two, Three")),
    "GroupBox": dict(prefix="Group", size=(176, 104), events=(),
                     props=dict(text="Group")),
    "ProgressBar": dict(prefix="Progress", size=(136, 18), events=(),
                        props=dict(value=50, maximum=100)),
    "Timer": dict(prefix="Timer", size=(64, 24), events=("timer",),
                  props=dict(interval=1000, enabled=True)),
}
FORM_EVENTS = ("load", "unload")
_COMMON = ("enabled", "visible", "left", "top", "focus()")
CODE_PROPS = {             # what the Properties window suggests for the code
    "Label": ("text", "value", "visible", "left", "top"),
    "Button": ("text", "enabled", "visible", "focus()"),
    "TextBox": ("text", "value") + _COMMON,
    "TextArea": ("text", "value") + _COMMON,
    "CheckBox": ("checked", "text") + _COMMON,
    "RadioButton": ("checked", "text") + _COMMON,
    "ListBox": ("items", "index", "text") + _COMMON,
    "GroupBox": ("text", "visible"),
    "ProgressBar": ("value", "maximum", "visible"),
    "Timer": ("enabled", "interval"),
}
CHOICES = {"font": ("ui", "title", "small", "text"), "anchor": ("w", "center", "e")}
# property shown as (label), in the Properties window
LABELS = dict(name="(Name)", text="Text", title="Title", x="Left", y="Top", w="Width",
              h="Height", font="Font", anchor="Alignment", default="Default",
              checked="Checked", group="Group", items="Items", value="Value",
              maximum="Maximum", interval="Interval (ms)", enabled="Enabled",
              wrap="Word Wrap", resizable="Resizable", theme="Theme", icon="Icon")


def default_form():
    # icon: "" is RetroUI's default program icon, else base64 PNG data
    return dict(name="Form1", title="Form1", w=320, h=232, resizable=False, theme="", icon="")


def snap(v):
    return int(round(v / GRID)) * GRID


def defined_handlers(code):
    """Names of the procedures (top-level ``def``s) in the code."""
    return set(re.findall(r"^def\s+([A-Za-z_]\w*)\s*\(", code, re.M))


def handler_stub(name):
    return "def %s():\n    pass\n" % name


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


class Project:
    """A form, its controls and the code behind it."""

    def __init__(self):
        self.form = default_form()
        self.controls = []
        self.code = ""
        self.converted = False       # opened from an old, method-style program

    # ---- state (for undo and saving) ----------------------------------------
    def state(self):
        return dict(form=copy.deepcopy(self.form), controls=copy.deepcopy(self.controls))

    def set_state(self, st):
        form = default_form()
        form.update(st.get("form") or {})
        self.form = form
        self.controls = []
        for c in st.get("controls") or []:
            kind = c.get("kind")
            if kind not in KINDS:
                continue
            spec = KINDS[kind]
            ctrl = dict(kind=kind, name=c.get("name") or self.unique_name(spec["prefix"]),
                        x=int(c.get("x", 0)), y=int(c.get("y", 0)),
                        w=int(c.get("w", spec["size"][0])), h=int(c.get("h", spec["size"][1])))
            for k, v in spec["props"].items():
                ctrl[k] = type(v)(c.get(k, v))
            self.controls.append(ctrl)

    # ---- controls ----------------------------------------------------------------
    def find(self, name):
        return next((c for c in self.controls if c["name"] == name), None)

    def unique_name(self, prefix):
        n = 1
        while self.find("%s%d" % (prefix, n)) or "%s%d" % (prefix, n) == self.form["name"]:
            n += 1
        return "%s%d" % (prefix, n)

    def add(self, kind, x, y, w=None, h=None):
        spec = KINDS[kind]
        name = self.unique_name(spec["prefix"])
        dw, dh = spec["size"]
        if kind == "Timer":
            w, h = dw, dh
        ctrl = dict(kind=kind, name=name, x=int(x), y=int(y), w=int(w or dw), h=int(h or dh))
        ctrl.update(copy.deepcopy(spec["props"]))
        if kind in ("Label", "Button", "CheckBox", "RadioButton", "GroupBox"):
            ctrl["text"] = name
        if kind == "RadioButton" and not any(c["kind"] == "RadioButton" for c in self.controls):
            ctrl["checked"] = True
        self.controls.append(ctrl)
        return ctrl

    def remove(self, ctrl):
        self.controls.remove(ctrl)

    def check_name(self, new, ctrl=None):
        """Why ``new`` can't name ``ctrl`` (None = the form), or None if it can."""
        if not new.isidentifier() or keyword.iskeyword(new):
            return "“%s” isn't a valid name.  Use letters, digits and _, starting " \
                   "with a letter." % new
        if new.startswith("_") or new in RESERVED:
            return "“%s” is already used by Python or Builder; please pick another name." % new
        clash = self.find(new)
        if (clash is not None and clash is not ctrl) or (ctrl is not None and
                                                          new == self.form["name"]):
            return "There is already something called “%s”." % new
        return None

    def rename(self, ctrl, new):
        old = ctrl["name"]
        ctrl["name"] = new
        self.code = rename_in_code(self.code, old, new, KINDS[ctrl["kind"]]["events"])

    def events_of(self, name):
        if name == "Form":
            return FORM_EVENTS
        c = self.find(name)
        return KINDS[c["kind"]]["events"] if c else ()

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


class Control:
    """A control on the form: ``Text1.text``, ``Check1.checked``,
    ``Progress1.value`` and so on.  ``.widget`` is the RetroUI widget itself,
    for anything the properties don't cover."""

    def __init__(self, kind, widget, left, top, width, height):
        self.__dict__.update(kind=kind, widget=widget, _box=[left, top, width, height],
                             _shown=True)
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
        return str(w.cget("text"))

    @text.setter
    def text(self, value):
        value = str(value)
        w = self.widget
        if self.kind == "TextArea":
            w.text.delete("1.0", "end")
            w.text.insert("1.0", value)
        elif self.kind == "TextBox":
            w.delete(0, "end")
            w.insert(0, value)
        elif self.kind == "ListBox":
            items = list(w.listbox.get(0, "end"))
            self.index = items.index(value) if value in items else -1
        else:
            w.configure(text=value)

    @property
    def value(self):
        """Checked (True/False), progress, the chosen list item, or the text as
        a number when it is one: ``Text1.value += 1`` just works."""
        if self.kind in ("CheckBox", "RadioButton"):
            return self.checked
        if self.kind == "ProgressBar":
            return self.widget.cget("value")
        if self.kind == "ListBox":
            return self.text
        return _number(self.text)

    @value.setter
    def value(self, value):
        if self.kind in ("CheckBox", "RadioButton"):
            self.checked = value
        elif self.kind == "ProgressBar":
            self.widget.set(max(0, min(value, self.maximum)))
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
        return self.widget.cget("maximum")

    @maximum.setter
    def maximum(self, value):
        self.widget.configure(maximum=value)

    # ---- list boxes -------------------------------------------------------------
    @property
    def items(self):
        return Items(self.widget.listbox)

    @items.setter
    def items(self, values):
        Items(self.widget.listbox)._set_all(list(values))

    @property
    def index(self):
        """Position of the chosen item (-1 = none)."""
        sel = self.widget.listbox.curselection()
        return sel[0] if sel else -1

    @index.setter
    def index(self, i):
        lb = self.widget.listbox
        lb.selection_clear(0, "end")
        if 0 <= i < lb.size():
            lb.selection_set(i)
            lb.see(i)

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


class FormWindow:
    """The form (``Form``): ``Form.title``, ``Form.width``, ``Form.close()``.
    You can keep your own values on it too, e.g. ``Form.score = 0``."""

    def __init__(self, win):
        self.__dict__["widget"] = win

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

    def close(self):
        self.widget.close()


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


def msgbox(message, title=""):
    """Show a message and wait for OK."""
    ru.alert(str(message), title=title, parent=Form.widget)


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
RESERVED = {"Form", "Control", "Items", "FormWindow", "Timer", "msgbox", "inputbox",
            "build", "main", "app", "tk", "ru", "self", "f"} | set(LEGACY_NAMES) | \
    set(dir(builtins))


def _py(v):
    return repr(v)


def control_lines(c, handlers, groups):
    """Lines of build() that make control ``c``."""
    n, k = c["name"], c["kind"]
    has = lambda ev: "%s_%s" % (n, ev) in handlers  # noqa: E731
    call = lambda ev: "lambda: %s_%s()" % (n, ev)  # noqa: E731
    cmd = lambda ev: (", command=" + call(ev)) if has(ev) else ""  # noqa: E731
    box = "%d, %d, %d, %d" % (c["x"], c["y"], c["w"], c["h"])
    out = []

    def make(widget):
        out.append("%s = Control(%s, %s, %s)" % (n, _py(k), widget, box))

    def bind(target, seq, ev):
        if has(ev):
            out.append("%s.bind(%s, lambda e: %s_%s())" % (target, _py(seq), n, ev))

    if k == "Label":
        make("ru.RLabel(f, text=%s, font_key=%s, anchor=%s)"
             % (_py(c["text"]), _py(c["font"]), _py(c["anchor"])))
        bind(n + ".widget", "<Button-1>", "click")
    elif k == "Button":
        make("ru.RButton(f, text=%s%s%s)" % (_py(c["text"]), ", default=True" if c["default"]
                                             else "", cmd("click")))
    elif k == "TextBox":
        make("ru.REntry(f)")
        if c["text"]:
            out.append("%s.text = %s" % (n, _py(c["text"])))
        bind(n + ".widget", "<KeyRelease>", "change")
        bind(n + ".widget", "<Return>", "enter")
    elif k == "TextArea":
        make("ru.ScrolledText(f, wrap=%s)" % _py("word" if c["wrap"] else "none"))
        if c["text"]:
            out.append("%s.text = %s" % (n, _py(c["text"])))
        bind(n + ".widget.text", "<KeyRelease>", "change")
    elif k == "CheckBox":
        make("ru.RCheckbutton(f, text=%s, variable=tk.IntVar(f, %d)%s)"
             % (_py(c["text"]), 1 if c["checked"] else 0, cmd("click")))
    elif k == "RadioButton":
        make("ru.RRadiobutton(f, text=%s, variable=Form.groups[%s], value=%s%s)"
             % (_py(c["text"]), _py(c["group"]), _py(n), cmd("click")))
    elif k == "ListBox":
        make("ru.ScrolledListbox(f)")
        items = split_items(c["items"])
        if items:
            out.append("%s.items = %s" % (n, _py(items)))
        bind(n + ".widget.listbox", "<<ListboxSelect>>", "select")
        bind(n + ".widget.listbox", "<Double-Button-1>", "double_click")
    elif k == "GroupBox":
        make("ru.RGroup(f, text=%s)" % _py(c["text"]))
        out.append("tk.Misc.lower(%s.widget)            # behind the other controls" % n)
    elif k == "ProgressBar":
        make("ru.RProgressbar(f, value=%d, maximum=%d)" % (c["value"], max(1, c["maximum"])))
    elif k == "Timer":
        out.append("%s = Timer(Form.widget, %d, %s, enabled=%s)" % (
            n, c["interval"], call("timer") if has("timer") else "None", c["enabled"]))
    return out


def split_items(s):
    return [p.strip() for p in s.split(",") if p.strip()]


def icon_data(path):
    """Base64 PNG data (64x64) for the image file at ``path``, for a program's
    icon; raises OSError/ValueError/RuntimeError if it can't be read."""
    png = ru.Icon(path).png(ICON_SIZE)
    return base64.b64encode(png).decode("ascii")


def icon_lines(form):
    """The script lines that define ``ICON``: the default RetroUI program icon,
    or the form's own picture."""
    data = form.get("icon") or ""
    if not data:
        return ["ICON = ru.DEFAULT_ICON               # change it in Builder: Properties > Icon"]
    chunks = [data[i:i + 72] for i in range(0, len(data), 72)]
    return (["ICON_PNG = ("] + ["    %s" % _py(c) for c in chunks] + [")",
             "ICON = ru.Icon(base64.b64decode(ICON_PNG))"])


def generate(project):
    """(source, line) - the program, and the script line where the user's code
    starts (line 1 of the code is script line ``line + 1``)."""
    form = project.form
    code = project.code.rstrip("\n")
    handlers = defined_handlers(code)
    names = [c["name"] for c in project.controls]
    groups = []
    for c in project.controls:
        if c["kind"] == "RadioButton" and c["group"] not in groups:
            groups.append(c["group"])

    L = ["#!/usr/bin/env python3",
         '"""%s - a RetroUI program made with RetroUI Builder.' % form["name"],
         "",
         "Run it with:  python3 %s.py [theme]" % form["name"],
         '"""',
         "",
         "import tkinter as tk",
         "",
         "import retroui as ru",
         ""]
    if form.get("icon"):
        L.insert(L.index("import tkinter as tk"), "import base64")
    L += RUNTIME.rstrip("\n").split("\n")
    if any(re.search(r"(?<![\w.])%s\s*\(" % n, code) for n in LEGACY_NAMES):
        L += LEGACY.rstrip("\n").split("\n")
    L += ["",
          "",
          "def build(app):",
          '    """Make the window and its controls: the names your code uses."""',
          "    global %s" % ", ".join(["Form"] + names),
          "    Form = FormWindow(ru.RWindow(app, %s, size=(%d, %d), resizable=%s," % (
              _py(form["title"]), form["w"], form["h"], bool(form["resizable"])),
          "                                 on_close=_unload))",
          "    f = Form.widget.body"]
    if groups:
        L.append("    Form.groups = {")
        for g in groups:
            checked = next((c["name"] for c in project.controls if c["kind"] == "RadioButton"
                            and c["group"] == g and c["checked"]), "")
            L.append("        %s: tk.StringVar(f, %s)," % (_py(g), _py(checked)))
        L.append("    }")
    for c in project.controls:
        L += ["    " + line for line in control_lines(c, handlers, groups)]
    L += ["",
          "",
          "def _unload():"]
    if "Form_unload" in handlers:
        L += ["    if Form_unload() is False:      # Form_unload said no",
              "        return"]
    L += ["    Form.widget.destroy()",
          "",
          "",
          CODE_START]
    start = len(L)
    L += code.split("\n") if code else []
    L += [CODE_END,
          "",
          ""]
    L += icon_lines(form)
    L += ["",
          "",
          "def main(theme=None):",
          "    app = ru.RetroApp(theme=theme or %s, icon=ICON)" % (
              _py(form["theme"]) if form["theme"] else 'ru.saved_theme("win31")'),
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
    return "\n".join(L), start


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
    if CODE_START in lines and CODE_END in lines:
        a, b = lines.index(CODE_START), lines.index(CODE_END)
        p.code = "\n".join(lines[a + 1:b]).strip("\n")
    elif OLD_CODE_START in lines and OLD_CODE_END in lines:      # method-style program
        a, b = lines.index(OLD_CODE_START), lines.index(OLD_CODE_END)
        p.code = convert_old_code("\n".join(l[4:] if l.startswith("    ") else l.lstrip()
                                            for l in lines[a + 1:b]).strip("\n"))
        p.converted = True
    if p.code:
        p.code += "\n"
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
    elif k == "GroupBox":
        w = ru.RGroup(parent, text=c["text"])
    elif k == "ProgressBar":
        w = ru.RProgressbar(parent, value=c["value"], maximum=max(1, c["maximum"]))
    else:                                   # Timer: only an icon at design time
        w = TimerIcon(parent)
    return w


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
                              pos=pos, on_close=lambda: self.win.withdraw())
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
        self._drag = None
        self._resizing = False
        ru.attach(self)
        s.bind("<Configure>", self._configured)
        s.bind("<ButtonPress-1>", self._surface_press)
        s.bind("<B1-Motion>", self._motion)
        s.bind("<ButtonRelease-1>", self._release)
        s.bind("<Double-Button-1>", lambda e: ide.show_code("Form", "load"))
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
        dot = th.colors["shade"] if th.colors["shade"].lower() != bg.lower() else th.colors["fg"]
        s.configure(bg=bg)
        d.clear(s)
        w, h = s.winfo_width(), s.winfo_height()
        if w > 1:
            d.tile(s, 0, 0, w, h, DOT, dot, bg)

    def _configured(self, e):
        self.paint_grid()
        f = self.ide.project.form
        if (e.width, e.height) != (f["w"], f["h"]) and e.width > 1:
            f["w"], f["h"] = e.width, e.height
            self.ide.form_resized()

    # ---- building ---------------------------------------------------------------
    def rebuild(self):
        """Recreate every control widget from the project."""
        for w in self.widgets.values():
            w.destroy()
        self.widgets = {}
        for c in self.ide.project.controls:
            self.add_widget(c)
        self.restack()
        self.show_selection()

    def add_widget(self, c):
        w = make_widget(self.surface, c)
        for sub in all_widgets(w):
            sub.bindtags((DESIGN_TAG,) + sub.bindtags())
        w._builder_name = c["name"]
        self.widgets[c["name"]] = w
        self.place(c)
        return w

    def refresh(self, c, old_name=None):
        """Rebuild one control (after a property change)."""
        w = self.widgets.pop(old_name or c["name"], None)
        if w is not None:
            w.destroy()
        self.add_widget(c)
        self.restack()
        self.show_selection()

    def place(self, c):
        w = self.widgets.get(c["name"])
        if w is not None:
            w.place(x=c["x"], y=c["y"], width=c["w"], height=c["h"])

    def restack(self):
        ctrls = self.ide.project.controls
        for c in sorted(ctrls, key=lambda c: c["kind"] != "GroupBox"):
            w = self.widgets.get(c["name"])
            if w is not None:
                tk.Misc.lift(w)
        for fr in list(self.handles.values()) + self.band:
            tk.Misc.lift(fr)

    def show_selection(self):
        c = self.ide.selected
        if c is None:
            for fr in self.handles.values():
                fr.place_forget()
            return
        x1, y1, x2, y2 = c["x"], c["y"], c["x"] + c["w"], c["y"] + c["h"]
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

    # ---- mouse --------------------------------------------------------------------
    def surface_xy(self, e):
        s = self.surface
        return e.x_root - s.winfo_rootx(), e.y_root - s.winfo_rooty()

    def control_of(self, widget):
        while widget is not None:
            name = getattr(widget, "_builder_name", None)
            if name is not None:
                return self.ide.project.find(name)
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
        else:
            self.ide.select(None)
            self._drag = None

    def _ctl_press(self, e):
        self._begin(e)
        x, y = self.surface_xy(e)
        c = self.control_of(e.widget)
        if self.ide.tool != "Pointer" or c is None:
            self._drag = dict(mode="draw", x0=snap(x), y0=snap(y))
            return "break"
        self.ide.select(c)
        self._drag = dict(mode="move", ctrl=c, x0=x, y0=y, ox=c["x"], oy=c["y"],
                          moved=False, before=self.ide.project.state())
        return "break"

    def _motion(self, e):
        dr = self._drag
        if not dr:
            return "break"
        x, y = self.surface_xy(e)
        if dr["mode"] == "draw":
            self._show_band(dr["x0"], dr["y0"], snap(x), snap(y))
        else:
            c = dr["ctrl"]
            if not dr["moved"] and abs(x - dr["x0"]) + abs(y - dr["y0"]) < 3:
                return "break"
            dr["moved"] = True
            c["x"] = max(0, snap(dr["ox"] + x - dr["x0"]))
            c["y"] = max(0, snap(dr["oy"] + y - dr["y0"]))
            self.place(c)
            self.show_selection()
            self.ide.props.refresh_geometry()
        return "break"

    def _release(self, e):
        dr, self._drag = self._drag, None
        if not dr:
            return "break"
        x, y = self.surface_xy(e)
        if dr["mode"] == "draw":
            self._hide_band()
            x1, y1, x2, y2 = dr["x0"], dr["y0"], snap(x), snap(y)
            w, h = abs(x2 - x1), abs(y2 - y1)
            kind = self.ide.tool
            if kind == "Pointer":
                return "break"
            if w < GRID or h < GRID:           # a click: default size at that spot
                self.ide.new_control(kind, x1, y1)
            else:
                self.ide.new_control(kind, min(x1, x2), min(y1, y2), w, h)
        elif dr["moved"]:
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
            m.add_command("Delete", command=self.ide.delete_control)
            m.add_separator()
            m.add_command("Bring to Front", command=lambda: self.ide.restack_control(True))
            m.add_command("Send to Back", command=lambda: self.ide.restack_control(False))
        else:
            m.add_command("View Code", command=lambda: self.ide.show_code("Form", "load"))
            m.add_command("Paste", command=self.ide.paste,
                          state="normal" if self.ide.clipboard else "disabled")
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
        return "%s  (%s)" % (c["name"], c["kind"])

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
            props = [("name", f["name"]), ("title", f["title"]), ("w", f["w"]),
                     ("h", f["h"]), ("resizable", f["resizable"]), ("theme", f["theme"]),
                     ("icon", f["icon"])]
            self.hint.set("Double-click the form to write Form_load.\nIn code: Form.title, "
                          ".width, .height, .close(); msgbox(), inputbox()\n"
                          "The icon is the program's picture on the RetroUI desktop "
                          "(File > Add to Desktop).")
        else:
            spec = KINDS[target["kind"]]
            props = [("name", target["name"])] + [(k, target[k]) for k in spec["props"]]
            props += [(k, target[k]) for k in ("x", "y", "w", "h")]
            if target["kind"] == "Timer":
                props = props[:-2]
            ev = ", ".join(spec["events"])
            hint = ("Events: %s.  Double-click the control to write its code." % ev
                    if spec["events"] else "This control has no events.")
            hint += "\nIn code: %s.%s" % (target["name"], ", .".join(CODE_PROPS[target["kind"]]))
            if target["kind"] == "ListBox":
                hint += "\nItems are separated by commas."
            self.hint.set(hint)
        for row, (key, value) in enumerate(props):
            ru.RLabel(self.rows, text=LABELS.get(key, key), anchor="w").grid(
                row=row, column=0, sticky="w", padx=(0, 8), pady=2)
            self.editors[key] = self._editor(row, key, value)

    def _editor(self, row, key, value):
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
        self.st = ru.ScrolledText(body, wrap="none", undo=True, hscroll=True, height=8)
        self.st.pack(fill="both", expand=True)
        self.text = t = self.st.text
        t.bind("<Return>", self._return)
        t.bind("<KP_Enter>", self._return)
        t.bind("<Tab>", self._tab)
        t.bind("<Shift-Tab>", self._dedent)
        t.bind("<ISO_Left_Tab>", self._dedent)
        t.bind("<BackSpace>", self._backspace)
        t.bind("<<Modified>>", self._modified)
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
        t.tag_configure("keyword", foreground=theme.colors["fg"] if mono else "#1c3fa8",
                        font=(fam, size, "bold"))
        t.tag_configure("defname", foreground=theme.colors["fg"] if mono else "#8a2a8a",
                        font=(fam, size, "bold"))
        t.tag_configure("string", foreground=theme.colors["fg"] if mono else "#a2421c")
        t.tag_configure("comment", foreground=theme.colors["shade"] if mono else "#2f7d32",
                        font=(fam, size, "italic"))
        t.tag_configure("error", background="#ffd0d0" if not mono else theme.colors["shade"])
        t.tag_raise("sel")

    def highlight(self):
        self._pending = None
        t = self.text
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
        return ["Form"] + [c["name"] for c in self.ide.project.controls
                           if KINDS[c["kind"]]["events"]]

    def refresh_menus(self, obj=None, event=None):
        objs = self.objects()
        if obj is None:
            obj = objs[self.obj.index] if self.obj.index < len(self.obj.choices) and \
                self.obj.choices[self.obj.index] in objs else "Form"
        self.obj.set_choices(objs, objs.index(obj) if obj in objs else 0)
        self._fill_events(obj, event)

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
            t.insert("end", sep + handler_stub(name))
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
# The environment
# ==========================================================================
class Builder:
    def __init__(self, app, path=None):
        self.app = app
        self.project = example_project()
        self.path = None
        self.dirty = False
        self.selected = None
        self.tool = "Pointer"
        self.history, self.future = [], []
        self.clipboard = None
        self.proc = None
        self.output_q = queue.Queue()
        self._run_dir = None
        self._code_offset = 0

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
        for w in (self.main, self.tool_win, self.designer.win, self.props.win,
                  self.code.win, self.output.win):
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
        e.add_separator()
        e.add_command("Bring to Front", command=lambda: self.restack_control(True))
        e.add_command("Send to Back", command=lambda: self.restack_control(False))
        v = bar.add_menu("View")
        v.add_command("Code", accelerator="Cmd+E", command=lambda: self.show_code())
        v.add_command("Form", accelerator="Cmd+F", command=lambda: self.show(self.designer.win))
        v.add_command("Toolbox", command=lambda: self.show(self.tool_win))
        v.add_command("Properties", accelerator="Cmd+I", command=lambda: self.show(self.props.win))
        v.add_command("Output", command=lambda: self.show(self.output.win))
        r = bar.add_menu("Run")
        r.add_command("Start", accelerator="Cmd+R", command=self.run)
        r.add_command("End", accelerator="Cmd+.", command=self.stop, state="disabled")
        self.run_menu = r
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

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
        self.path = path
        self.dirty = False
        self.selected = None
        self.history, self.future = [], []
        f = project.form
        self.designer.win.set_client_size(f["w"], f["h"])
        self.designer.rebuild()
        self.code.set(project.code)
        self.select(None)
        self.update_titles()

    def update_titles(self):
        name = os.path.basename(self.path) if self.path else "%s (unsaved)" % self.project.form["name"]
        self.main.title("RetroUI Builder - %s%s" % (name, " •" if self.dirty else ""))
        self.designer.win.title("%s (Form)" % self.project.form["name"])
        self.code.win.title("%s (Code)" % self.project.form["name"])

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

    # ---- selection and tools ---------------------------------------------------------------
    def select(self, ctrl):
        self.commit_properties()
        self.selected = ctrl
        self.designer.show_selection()
        self.props.show(ctrl)
        self.show_status()

    def show_status(self):
        c = self.selected
        if c is None:
            f = self.project.form
            self.status.set("%s: %d × %d.  Pick a tool, then drag on the form."
                            % (f["name"], f["w"], f["h"]))
        else:
            self.status.set("%s (%s) at %d, %d, %d × %d" % (c["name"], c["kind"], c["x"],
                                                           c["y"], c["w"], c["h"]))

    def set_tool(self, tool):
        self.tool = tool
        self.toolbox.redraw()
        cursor = "crosshair" if tool != "Pointer" else ""
        self.designer.surface.configure(cursor=cursor)

    def commit_properties(self):
        if getattr(self, "props", None) is not None:
            self.props.commit_all()

    # ---- editing the form --------------------------------------------------------------------
    def new_control(self, kind, x, y, w=None, h=None):
        before = self.project.state()
        c = self.project.add(kind, x, y, w, h)
        f = self.project.form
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
        w, h = KINDS[kind]["size"]
        self.new_control(kind, snap(max(0, (f["w"] - w) // 2)), snap(max(0, (f["h"] - h) // 2)))
        self.show(self.designer.win)

    def delete_control(self):
        c = self.selected
        if c is None:
            return
        before = self.project.state()
        self.project.remove(c)
        w = self.designer.widgets.pop(c["name"], None)
        if w is not None:
            w.destroy()
        self.changed(before)
        self.select(None)
        self.code.refresh_menus()

    def nudge(self, dx, dy, big=False):
        c = self.selected
        if c is None:
            return "break"
        before = self.project.state()
        step = GRID if big else 1
        c["x"] = max(0, c["x"] + dx * step)
        c["y"] = max(0, c["y"] + dy * step)
        self.designer.place(c)
        self.designer.show_selection()
        self.props.refresh_geometry()
        self.changed(before)
        return "break"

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
            before["code"] = p.code          # renaming rewrites the code: undo puts it back
            if target is None:
                p.form["name"] = value
            else:
                p.rename(target, value)
                self.designer.refresh(target, old)
                self.code.set(p.code)
            self.changed(before)
            self.props.show(target)
            self.update_titles()
            self.code.refresh_menus()
            return True
        if key in ("x", "y", "w", "h", "value", "maximum", "interval"):
            value = max(1 if key in ("w", "h", "maximum", "interval") else 0, value)
        if target is None:
            p.form[key] = value
            if key in ("w", "h"):
                self.designer.win.set_client_size(p.form["w"], p.form["h"])
        else:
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
                self.designer.refresh(target)
        self.changed(before)
        self.update_titles()
        return True

    # ---- icon and desktop ----------------------------------------------------------------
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

    def add_to_desktop(self):
        """Save the program and list it for the RetroUI desktop."""
        if not self.save():
            return
        if ru.apps.register_app(self.path):
            ru.alert("“%s” is on the RetroUI desktop now.\n\nStart demo_desktop.py (or "
                     "leave it running: it notices) and look for its icon, in the "
                     "Applications folder or the Start menu." % self.project.form["name"],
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
        name = self.selected["name"] if self.selected else None
        self.project.set_state(st)
        if "code" in st:
            self.project.code = st["code"]
            self.code.set(st["code"])
        f = self.project.form
        self.designer.win.set_client_size(f["w"], f["h"])
        self.designer.rebuild()
        self.selected = None
        self.select(self.project.find(name) if name else None)
        self.update_titles()
        self.code.refresh_menus()

    def _snapshot(self, other):
        """The current state, with the code too if ``other`` carries code."""
        st = self.project.state()
        if "code" in other:
            st["code"] = self.code.get()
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
        elif self.selected:
            self.clipboard = copy.deepcopy(self.selected)

    def cut(self):
        w = self._focus_text()
        if w is not None:
            w.event_generate("<<Cut>>")
        elif self.selected:
            self.clipboard = copy.deepcopy(self.selected)
            self.delete_control()

    def paste(self):
        w = self._focus_text()
        if w is not None:
            w.event_generate("<<Paste>>")
        elif self.clipboard:
            self._clone(self.clipboard)

    def duplicate(self):
        if self.selected and self._focus_text() is None:
            self._clone(self.selected)

    def _clone(self, src):
        before = self.project.state()
        c = copy.deepcopy(src)
        c["name"] = self.project.unique_name(KINDS[c["kind"]]["prefix"])
        if c.get("text") == src["name"]:
            c["text"] = c["name"]
        c["x"] += GRID
        c["y"] += GRID
        if c["kind"] == "RadioButton":
            c["checked"] = False
        self.project.controls.append(c)
        self.designer.add_widget(c)
        self.designer.restack()
        self.changed(before)
        self.select(c)
        self.code.refresh_menus()

    # ---- code ----------------------------------------------------------------------------
    def show_code(self, obj=None, event=None):
        self.show(self.code.win)
        if obj is not None:
            self.code.goto(obj, event)
        else:
            self.code.refresh_menus()
        self.code.text.focus_set()

    # ---- running -------------------------------------------------------------------------
    def check(self):
        """Compile the program; on an error show it in the code.  True if fine."""
        self.sync_code()
        src, offset = generate(self.project)
        self._code_offset = offset
        try:
            compile(src, "%s.py" % self.project.form["name"], "exec")
        except SyntaxError as e:
            line = (e.lineno or 0) - offset
            n = self.project.code.count("\n") + 1
            self.show_code()
            if 1 <= line <= n:
                self.code.show_line(line, error=True)
                where = "line %d of your code" % line
            else:
                where = "the generated program"
            ru.alert("Syntax error in %s:\n\n%s" % (where, e.msg), title="Run", icon="stop",
                     parent=self.code.win)
            return None
        return src

    def run(self):
        if self.proc is not None:
            return
        self.commit_properties()
        src = self.check()
        if src is None:
            return
        if self._run_dir is None:
            self._run_dir = tempfile.mkdtemp(prefix="retroui-builder-")
        script = os.path.join(self._run_dir, "%s.py" % self.project.form["name"])
        with open(script, "w", encoding="utf-8") as fh:
            fh.write(src)
        env = dict(os.environ)
        env["PYTHONPATH"] = os.pathsep.join(
            [HERE] + ([env["PYTHONPATH"]] if env.get("PYTHONPATH") else []))
        env["PYTHONUNBUFFERED"] = "1"
        theme = self.project.form["theme"] or ru.get_theme().name
        cwd = os.path.dirname(self.path) if self.path else os.path.expanduser("~")
        try:
            self.proc = subprocess.Popen([sys.executable, script, theme], cwd=cwd, env=env,
                                         stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                                         stdin=subprocess.DEVNULL, text=True, bufsize=1)
        except OSError as e:
            ru.alert("Couldn't start the program.\n\n%s" % e, title="Run", icon="stop",
                     parent=self.main)
            return
        self.output.clear()
        self.output.write("Running %s…\n" % self.project.form["name"])
        threading.Thread(target=self._reader, args=(self.proc,), daemon=True).start()
        self._running(True)

    def _reader(self, proc):
        for line in proc.stdout:
            self.output_q.put(line)
        proc.wait()
        self.output_q.put((proc, proc.returncode))

    def _poll(self):
        try:
            while True:
                item = self.output_q.get_nowait()
                if isinstance(item, tuple):
                    proc, code = item
                    if proc is self.proc:
                        self.proc = None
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
        m = re.search(r'File ".*[/\\]%s\.py", line (\d+)' % re.escape(self.project.form["name"]),
                      text)
        if m:
            line = int(m.group(1)) - self._code_offset
            if 1 <= line <= self.project.code.count("\n") + 1:
                self.code.show_line(line, error=True)

    def _running(self, on):
        self.run_btn.configure(state="disabled" if on else "normal")
        self.stop_btn.configure(state="normal" if on else "disabled")
        self.run_menu.entryconfigure("Start", state="disabled" if on else "normal")
        self.run_menu.entryconfigure("End", state="normal" if on else "disabled")
        self.status.set("Running…  End stops the program." if on else "Stopped.")

    def stop(self):
        if self.proc is not None:
            self.proc.stopped = True
            try:
                self.proc.terminate()
            except OSError:
                pass

    # ---- files -----------------------------------------------------------------------------
    def ask_save_changes(self):
        """True if it's fine to throw away the current project."""
        self.commit_properties()
        if not self.dirty:
            return True
        ans = ru.alert("Save changes to “%s” first?" % (
            os.path.basename(self.path) if self.path else self.project.form["name"]),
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
                                            self.project.form["name"] + ".py")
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
