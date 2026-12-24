"""The Builder demo: projects, code generation, and the environment's windows."""

import json
import os
import pathlib
import subprocess
import sys
import textwrap

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_builder as db  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent


# ---- the project model ------------------------------------------------------------

def test_names_are_unique_and_checked():
    p = db.Project()
    a = p.add("Button", 8, 8)
    b = p.add("Button", 8, 40)
    assert (a["name"], b["name"]) == ("Button1", "Button2")
    assert a["text"] == "Button1"
    assert p.check_name("Button2", a)            # taken
    assert p.check_name("2fast", a)              # not an identifier
    assert p.check_name("class", a)              # keyword
    assert p.check_name("msgbox", a)             # a form helper
    assert p.check_name("Form1", a)              # the form's own name
    assert p.check_name("OkButton", a) is None
    assert p.check_name("Button1", a) is None    # its own name is fine


def test_first_radio_is_checked():
    p = db.Project()
    assert p.add("RadioButton", 0, 0)["checked"]
    assert not p.add("RadioButton", 0, 30)["checked"]


def test_rename_updates_code():
    p = db.Project()
    b = p.add("Button", 0, 0)
    p.code = "def Button1_click():\n    Button1.text = 'x'\n    Button10 = Form.Button1\n"
    p.rename(b, "Go")
    assert "def Go_click():" in p.code
    assert "    Go.text = 'x'" in p.code
    assert "Button10 = Form.Button1" in p.code   # other names and attributes untouched


def test_handlers_and_stubs():
    code = "def Form_load(self):\n    pass\n\n  def not_top(self): pass\ndef Button1_click (self):\n    pass\n"
    assert db.defined_handlers(code) == {"Form_load", "Button1_click"}
    assert db.find_handler(code, "Button1_click") == 5
    assert db.find_handler(code, "Nope_click") is None
    assert db.handler_stub("A_click").startswith("def A_click():")


def test_state_round_trip_ignores_junk():
    p = db.Project()
    p.add("ListBox", 1, 2, 30, 40)
    st = p.state()
    st["controls"].append({"kind": "Nonsense"})
    q = db.Project()
    q.set_state(st)
    assert [c["kind"] for c in q.controls] == ["ListBox"]
    assert q.controls[0]["items"] == "One, Two, Three"


def test_syntax_spans():
    spans = db.syntax_spans("def go(self):  # 'not a string'\n    s = \"a # b\"\n")
    kinds = [k for k, *_ in spans]
    assert kinds == ["keyword", "defname", "keyword", "comment", "string"]


# ---- generated programs -------------------------------------------------------------

def every_kind_project():
    p = db.example_project()
    for k in db.KINDS:
        p.add(k, 0, 0)
    p.code += ("\ndef Timer1_timer():\n    pass\n\ndef List1_select():\n    pass\n"
               "\ndef Option1_click():\n    pass\n\ndef Form_unload():\n    return True\n")
    return p


def test_generate_compiles_and_wires_handlers():
    p = every_kind_project()
    src, offset = db.generate(p)
    compile(src, "Hello.py", "exec")
    assert "command=lambda: Button1_click()" in src
    assert "    Form_load()" in src
    assert "unload=lambda: Form_unload()" in src
    assert "List1.widget.listbox.bind('<<ListboxSelect>>'" in src
    assert "Timer(Form.widget, 1000, lambda: Timer1_timer()" in src
    assert "def set_text(" not in src             # old helpers only when used
    # code line 1 is script line offset + 1
    assert src.split("\n")[offset] == "def Form_load():"


def test_script_round_trip():
    p = every_kind_project()
    src = p.script()
    q = db.parse_script(src)
    assert q.state() == p.state()
    assert q.code == p.code
    # code edited by hand in the script comes back too
    q2 = db.parse_script(src.replace('"stranger"', '"friend"'))
    assert '"friend"' in q2.code


def test_old_method_style_programs_are_converted():
    old_code = ("def Form_load(self):\n    self.Text1.focus_set()\n\n"
                "def Button1_click(self):\n"
                "    self.set_text(self.Label2, self.text(self.Text1))\n"
                "    self.msgbox('hi', title=self.win.title())\n")
    p = db.example_project()
    lines = ["    " + l if l else "" for l in old_code.split("\n")]
    src = "\n".join(["x = 1", db.OLD_CODE_START] + lines + [db.OLD_CODE_END,
                     db.PROJECT_TAG + db.json.dumps(p.state())])
    q = db.parse_script(src)
    assert q.converted
    assert "def Form_load():\n    Text1.focus_set()" in q.code
    assert "set_text(Label2, text(Text1))" in q.code
    assert "msgbox('hi', title=Form.widget.title())" in q.code
    new = q.script()
    compile(new, "x.py", "exec")
    assert "def set_text(control, value):" in new   # the old helpers come along


def test_reserved_names():
    p = db.Project()
    b = p.add("Button", 0, 0)
    for bad in ("Form", "msgbox", "print", "list", "Control", "set_text"):
        assert p.check_name(bad, b), bad


def test_parse_rejects_other_scripts():
    with pytest.raises(ValueError):
        db.parse_script("print('hi')\n")


def test_default_icon_in_script():
    src = db.example_project().script()
    compile(src, "x.py", "exec")
    assert "ICON = ru.DEFAULT_ICON" in src and "icon=ICON" in src
    assert "import base64" not in src


def test_custom_icon_round_trips_and_reaches_the_desktop(tmp_path, monkeypatch):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path / "cfg"))
    p = db.example_project()
    png = db.ru.DEFAULT_ICON.png(db.ICON_SIZE)
    p.form["icon"] = db.base64.b64encode(png).decode()
    src = p.script()
    compile(src, "x.py", "exec")
    assert "ICON = ru.Icon(base64.b64decode(ICON_PNG))" in src
    assert db.parse_script(src).form["icon"] == p.form["icon"]
    # the desktop finds the program, with its icon, from the saved script
    path = tmp_path / "Hello.py"
    path.write_text(src)
    assert db.ru.apps.register_app(str(path))
    assert db.ru.apps.register_app(str(path))            # twice is once
    apps = db.ru.apps.shell_apps()
    assert [a.name for a in apps] == ["Hello"] and apps[0].on_desktop
    assert apps[0].icon.source == png
    assert apps[0].env["PYTHONPATH"] == str(ROOT)
    path.unlink()
    assert db.ru.apps.shell_apps() == []                  # gone files are skipped
    db.ru.apps.unregister_app(str(path))
    assert db.ru.apps.registered_paths() == []


def test_program_form_ignores_other_scripts(tmp_path):
    other = tmp_path / "x.py"
    other.write_text("print('hi')\n")
    assert db.ru.apps.program_form(str(other)) is None
    assert db.ru.apps.program_form(str(tmp_path / "missing.py")) is None


def test_syntax_error_line_maps_to_code():
    p = db.Project()
    p.code = "def Form_load():\n    x = (\n"
    src, offset = db.generate(p)
    with pytest.raises(SyntaxError) as e:
        compile(src, "x.py", "exec")
    assert 1 <= e.value.lineno - offset <= 3


def test_generated_program_runs(tmp_path, real_tk):
    p = db.example_project()
    p.add("Timer", 0, 0)["interval"] = 50
    p.add("TextBox", 0, 0)                       # Text2
    p.add("ListBox", 0, 0)
    p.add("RadioButton", 0, 0)
    p.add("RadioButton", 0, 0)
    p.code += ("\ndef Timer1_timer():\n"
               "    Text1.text = 'Ada'\n"
               "    Button1_click()\n"
               "    print('label:', Label2.text)\n"
               "    Text2.text = '41'\n"
               "    Text2.value += 1\n"
               "    print('number:', Text2.value, type(Text2.value).__name__)\n"
               "    List1.items.append('Four')\n"
               "    List1.index = 3\n"
               "    print('list:', len(List1.items), List1.text)\n"
               "    Option2.checked = True\n"
               "    print('radio:', Option1.checked, Option2.checked)\n"
               "    Progress1.value = 500\n"
               "    print('progress:', Progress1.value)\n"
               "    Check1.enabled = False\n"
               "    Label2.visible = False\n"
               "    print('state:', Check1.enabled, Label2.visible)\n"
               "    try:\n"
               "        Text1.Text = 'oops'\n"
               "    except AttributeError as e:\n"
               "        print('typo:', e)\n"
               "    Timer1.enabled = False\n"
               "    Form.close()\n")
    script = tmp_path / "Hello.py"
    script.write_text(p.script())
    if not real_tk:
        pytest.skip("needs real Tk")
    env = {"PYTHONPATH": str(ROOT), "XDG_CONFIG_HOME": str(tmp_path),
           "PATH": "/usr/bin:/bin"}
    import os
    for k in ("DISPLAY", "HOME"):
        if k in os.environ:
            env[k] = os.environ[k]
    out = subprocess.run([sys.executable, str(script), "win95"], env=env, timeout=60,
                         capture_output=True, text=True)
    assert out.returncode == 0, out.stderr
    assert "label: Hello, Ada!" in out.stdout
    assert "number: 42 int" in out.stdout
    assert "list: 4 Four" in out.stdout
    assert "radio: False True" in out.stdout
    assert "progress: 100" in out.stdout
    assert "state: False False" in out.stdout
    assert "typo: TextBox has no property 'Text'" in out.stdout


# ---- the environment ---------------------------------------------------------------

@pytest.fixture
def ide(root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    app = db.ru.RetroApp(theme="win31")
    app.quit_on_last_close = False
    b = db.Builder(app)
    yield b
    for w in (b.main, b.tool_win, b.designer.win, b.props.win, b.code.win, b.output.win):
        try:
            w.destroy()
        except Exception:
            pass


def test_ide_edit_cycle(ide):
    b = ide
    n = len(b.project.controls)
    b.set_tool("ListBox")
    c = b.new_control("ListBox", 16, 120, 100, 60)
    assert b.tool == "Pointer" and b.selected is c
    assert c["name"] in b.designer.widgets
    assert len(b.project.controls) == n + 1
    assert b.set_property(c, "items", "Red, Green")
    assert b.designer.widgets[c["name"]].listbox.get(0, "end") == ("Red", "Green")
    b.show_code(c["name"], "select")
    assert "def List1_select():" in b.code.get()
    assert b.set_property(c, "name", "Colours")
    assert "def Colours_select():" in b.code.get()
    assert "Colours" in b.designer.widgets
    b.designer.surface.focus_force()
    b.designer.surface.update()
    b.undo()                                                   # undo the rename
    assert b.project.find("List1") is not None
    assert "def List1_select():" in b.code.get()
    b.redo()
    assert b.project.find("Colours") is not None
    assert "def Colours_select():" in b.code.get()
    b.undo()
    b.select(b.project.find("List1"))
    b.duplicate()
    assert b.selected["name"] == "List2"
    b.delete_control()
    assert b.project.find("List2") is None
    for name, _ in db.ru.available_themes():
        db.ru.set_theme(name)


def test_ide_save_and_open(ide, tmp_path):
    b = ide
    path = tmp_path / "Hello.py"
    assert b.write(str(path))
    assert not b.dirty and path.stat().st_mode & 0o100
    b.new()
    assert b.project.controls == []
    b.open(str(path))
    assert b.project.form["name"] == "Hello"
    assert "def Button1_click():" in b.code.get()


def test_designer_drag_moves_control(ide):
    b = ide
    c = b.project.find("Button1")
    w = b.designer.widgets["Button1"]
    b.designer.win.update()
    x0 = c["x"]
    w.event_generate("<ButtonPress-1>", x=5, y=5)
    w.event_generate("<B1-Motion>", x=45, y=5)
    w.event_generate("<ButtonRelease-1>", x=45, y=5)
    assert b.selected is c
    assert c["x"] == db.snap(x0 + 40)
    b.undo()
    assert b.project.find("Button1")["x"] == x0


# ---- frames, new controls, looks ----------------------------------------------------

def test_frames_hold_controls():
    p = db.Project()
    g = p.add("GroupBox", 8, 8, 160, 100)
    a = p.add("Button", 4, 4, parent=g["name"])
    b = p.add("TextBox", 4, 40, parent=g["name"])
    outside = p.add("Label", 200, 8)
    assert [c["name"] for c in p.descendants(g)] == [a["name"], b["name"]]
    # renaming the frame keeps its contents in it, and a frame comes before its contents
    p.rename(g, "Box")
    assert a["parent"] == "Box"
    p.controls.insert(0, p.controls.pop())             # the label first
    p.controls.append(p.controls.pop(p.controls.index(p.find("Box"))))   # the frame last
    assert [c["name"] for c in db.ordered(p.controls)].index("Box") < \
        [c["name"] for c in db.ordered(p.controls)].index(a["name"])
    src = p.script()
    compile(src, "x.py", "exec")
    assert "Box.widget.body" in src
    assert "ru.RButton(Box.widget.body" in src and "ru.RLabel(f," in src
    # removing the frame removes what is in it
    gone = p.remove(p.find("Box"))
    assert {c["name"] for c in gone} == {"Box", a["name"], b["name"]}
    assert [c["name"] for c in p.controls] == [outside["name"]]


def test_bad_parents_are_dropped():
    p = db.Project()
    a = p.add("Button", 0, 0)
    g = p.add("GroupBox", 0, 0)
    h = p.add("GroupBox", 0, 0)
    st = p.state()
    for c in st["controls"]:
        c["parent"] = {a["name"]: "Nowhere", g["name"]: h["name"], h["name"]: g["name"]}[c["name"]]
    q = db.Project()
    q.set_state(st)
    by = {c["name"]: c for c in q.controls}
    assert by[a["name"]]["parent"] == ""                  # an unknown parent
    assert not (by[g["name"]]["parent"] and by[h["name"]]["parent"])   # a loop is broken


def test_new_controls_generate():
    p = db.Project()
    p.add("ComboBox", 0, 0)["items"] = "Red, Green"
    s = p.add("Slider", 0, 30)
    s.update(minimum=-5, maximum=5, value=9, vertical=True)
    img = p.add("Image", 0, 60)
    img["picture"] = db.base64.b64encode(b"\x89PNG fake").decode()
    img["stretch"] = True
    p.code = "def Combo1_select():\n    pass\n\ndef Slider1_change():\n    pass\n"
    src = p.script()
    compile(src, "x.py", "exec")
    assert "ru.ComboBox(f, items=['Red', 'Green'], index=0, command=lambda i: Combo1_select())" in src
    assert "ru.Slider(f, orient='vertical', minimum=-5, maximum=5, value=5, " \
        "command=lambda v: Slider1_change())" in src
    assert "ru.ImageBox(f, base64.b64decode(Image1_data), stretch=True)" in src
    assert "import base64" in src
    assert db.parse_script(src).state() == p.state()


def test_looks_and_tab_order_generate():
    p = db.Project()
    t = p.add("TextBox", 0, 0)
    u = p.add("TextBox", 0, 30)
    assert (t["tab"], u["tab"]) == (1, 2)
    t.update(back="#ffffcc", fore="red", fontsize=14, bold=True, password=True, maxlength=8,
             locked=True, tip="Your name", pointer="hand")
    t["tab"], u["tab"] = 2, 1                           # u first
    src = p.script()
    compile(src, "x.py", "exec")
    for line in ("Text1.back = '#ffffcc'", "Text1.fore = 'red'", "Text1.fontsize = 14",
                 "Text1.bold = True", "Text1.password = True", "Text1.maxlength = 8",
                 "Text1.locked = True", "Text1.tip = 'Your name'", "Text1.pointer = 'hand'",
                 "_tab_order([Text2, Text1])"):
        assert line in src, line
    assert "Text2.back" not in src                      # defaults write nothing
    l = p.add("Label", 0, 60)
    assert "tab" not in l                               # labels aren't tab stops


# ---- key, mouse and focus events ---------------------------------------------------------

def test_event_procedures_are_wired_with_their_arguments():
    p = db.Project()
    p.add("TextBox", 0, 0)
    p.add("Button", 0, 30)
    p.add("GroupBox", 0, 60)
    stubs = [db.handler_stub(n) for n in ("Text1_key_press", "Form_mouse_down", "Text1_mouse_move",
                                          "Text1_got_focus", "Button1_click")]
    assert stubs[0].startswith("def Text1_key_press(key):")
    assert stubs[1].startswith("def Form_mouse_down(button, x, y):")
    assert stubs[2].startswith("def Text1_mouse_move(x, y):")
    assert stubs[3].startswith("def Text1_got_focus():")
    p.code = "\n".join(stubs) + "\ndef Form_resize():\n    pass\n\ndef Group1_mouse_up(button, x, y):\n    pass\n"
    src = p.script()
    compile(src, "x.py", "exec")
    for line in ("_on(Text1.widget, 'key_press', Text1_key_press)",
                 "_on(Text1.widget, 'mouse_move', Text1_mouse_move)",
                 "_on(Text1.widget, 'got_focus', Text1_got_focus)",
                 "_on(Form.widget.body, 'mouse_down', Form_mouse_down)",
                 "_on(Group1.widget, 'mouse_up', Group1_mouse_up)",
                 "Form.widget.body.bind('<Configure>', lambda e: Form_resize(), add='+')"):
        assert line in src, line
    # a Button takes no key events (it never has the focus), but has mouse events
    assert "key_press" not in db.kind_events("Button") and "mouse_down" in db.kind_events("Button")
    assert p.events_of("Text1") == db.kind_events("TextBox")
    assert p.events_of("Form") == db.FORM_EVENTS


def test_renaming_renames_every_event_procedure():
    p = db.Project()
    t = p.add("TextBox", 0, 0)
    p.code = "def Text1_key_press(key):\n    Text1.text = key\n\ndef Text1_double_click():\n    pass\n"
    p.rename(t, "Name")
    assert "def Name_key_press(key):" in p.code and "Name.text = key" in p.code
    assert "def Name_double_click" in p.code


# ---- more than one form ------------------------------------------------------------------

def test_forms_share_names_and_keep_their_own_code():
    p = db.example_project()
    p.code += "\ndef Form_resize():\n    pass\n"
    first = p.form["name"]
    n = p.add_form()
    assert (n, p.forms[n]["form"]["name"]) == (1, "Form1") or p.forms[n]["form"]["name"].startswith("Form")
    p.current = n
    f2 = p.form["name"]
    t = p.add("TextBox", 0, 0)
    assert t["name"] == "Text2"                         # Text1 is on the first form: one namespace
    assert p.check_name("Text1", t)                     # ...so it can't be reused here either
    assert p.check_name(first, t)                       # nor can the other form's name
    assert p.find("Text1") is None                      # find() looks at the form being designed
    p.code = "def %s_load():\n    Text2.text = 'hi'\n\ndef %s_unload():\n    return True\n" % (f2, f2)
    p.current = 0
    src, ranges = db.generate_all(p)
    compile(src, "x.py", "exec")
    assert "%s = FormWindow(" % f2 in src
    assert "load=lambda: %s_load()" % f2 in src and "unload=lambda: %s_unload()" % f2 in src
    assert "main=False" in src and "main=True" in src
    assert db.form_markers(f2)[0] in src
    # each form's code is found again, by its line in the program
    lines = src.split("\n")
    for i, (start, count) in enumerate(ranges):
        assert count and lines[start].startswith("def ")
        assert db.locate_line(ranges, start + 1) == (i, 1)
        assert db.locate_line(ranges, start + count) == (i, count)
    assert db.locate_line(ranges, 1) is None
    q = db.parse_script(src)
    assert q.state() == p.state()
    assert q.codes() == p.codes() and len(q.forms) == 2
    # one form keeps the shape older Builders read; two don't
    assert set(db.example_project().state()) == {"form", "controls"}
    assert set(p.state()) == {"forms"}


def test_renaming_and_removing_forms():
    p = db.Project()
    p.add_form()
    p.current = 1
    old = p.form["name"]
    p.code = "def %s_load():\n    pass\n" % old
    p.forms[0]["code"] = "def Button1_click():\n    %s.show()\n" % old
    p.rename_form("Settings")
    assert "def Settings_load" in p.code and "Settings.show()" in p.forms[0]["code"]
    assert p.events_of("Settings") == db.FORM_EVENTS
    assert p.form_object() == "Settings" and p.form_object(0) == "Form"
    p.remove_form(1)
    assert len(p.forms) == 1 and p.current == 0
    p.remove_form(0)                                    # never the last one
    assert len(p.forms) == 1


def test_undo_state_with_two_forms_round_trips():
    p = db.Project()
    p.add("Button", 0, 0)
    p.add_form()
    st = p.state()
    p.forms[0]["controls"].clear()
    p.set_state(st)
    assert len(p.forms) == 2 and len(p.forms[0]["controls"]) == 1


# ---- the menu bar ------------------------------------------------------------------------

def menu_project():
    p = db.example_project()
    M = db.new_menu_item
    items = [M("mnuFile", "File", 0), M("mnuOpen", "Open…", 1), M("mnuSep", "-", 1),
             dict(M("mnuTick", "Wrap", 1), checkable=True, checked=True),
             M("mnuMore", "More", 1), dict(M("mnuDeep", "Deep", 2), shortcut="Cmd+D"),
             dict(M("mnuOff", "Off", 1), enabled=False)]
    p.form["menu"] = db.clean_menu(items)
    p.code += "\ndef mnuOpen_click():\n    pass\n\ndef mnuDeep_click():\n    pass\n"
    return p


def test_menu_levels_are_made_sane():
    M = db.new_menu_item
    m = db.clean_menu([M("a", "A", 3), M("b", "B", 2), M("c", "-", 0)])
    assert [i["level"] for i in m] == [0, 1, 0]        # no deeper than one below the item before
    assert m[2]["caption"] == "c"                      # a bar menu can't be a separator


def test_menu_generates_and_round_trips():
    p = menu_project()
    src = p.script()
    compile(src, "x.py", "exec")
    for line in ("bar = Form.widget.menubar",
                 "mnuFile_menu = bar.add_menu('File')",
                 "mnuOpen = MenuItem(mnuFile_menu, mnuFile_menu.add_command('Open…', "
                 "command=lambda: mnuOpen_click()), bar)",
                 "mnuFile_menu.add_separator()",
                 "mnuTick_var = tk.IntVar(f, 1)",
                 "add_checkbutton('Wrap', variable=mnuTick_var",
                 "mnuMore_menu = ru.RMenu('More')",
                 "mnuMore_menu.add_command('Deep', command=lambda: mnuDeep_click(), "
                 "accelerator='Cmd+D')",
                 "state='disabled'",
                 "menubar=True",
                 "ru.get_theme().menubar_height()",
                 "bar.bind_accelerators(Form.widget)"):
        assert line in src, line
    assert db.parse_script(src).form["menu"] == p.form["menu"]
    # menu items are named things with a click event, shared with the controls
    assert p.events_of("mnuOpen") == ("click",) and p.events_of("mnuMore") == ()
    assert p.check_name("mnuOpen", p.find("Button1"))
    assert p.check_name("Button1", p.form["menu"][1])


def test_form_without_menu_has_no_bar():
    src = db.example_project().script()
    assert "menubar" not in src.split("def build")[1]


# ---- the debugger ------------------------------------------------------------------------

@pytest.mark.skipif(os.name != "posix", reason="the debugger needs a POSIX system")
def test_debugger_stops_steps_and_evaluates(tmp_path):
    script = tmp_path / "prog.py"
    script.write_text(textwrap.dedent("""\
        # header
        def work(n):
            total = 0
            for i in range(n):
                total += i
            return total

        print("result", work(4))
        """))
    harness = tmp_path / "_retroui_debug.py"
    harness.write_text(db.DEBUGGER)
    rfd, wfd = os.pipe()
    cfg = dict(fd=wfd, breaks=[5], step=False, ranges=[[2, 6]])
    proc = subprocess.Popen([sys.executable, str(harness), str(script)], stdin=subprocess.PIPE,
                            stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
                            pass_fds=(wfd,), env=dict(os.environ, RETROUI_DEBUG=json.dumps(cfg)))
    os.close(wfd)
    pipe = os.fdopen(rfd, "r")

    def get():
        return json.loads(pipe.readline())

    def send(**cmd):
        proc.stdin.write(json.dumps(cmd) + "\n")
        proc.stdin.flush()
    try:
        assert get()["event"] == "started"
        m = get()                                       # the breakpoint on line 5
        assert (m["event"], m["line"], m["name"]) == ("paused", 5, "work")
        assert ["n", "4"] in m["locals"] and m["stack"] == [["work", 5]]
        send(cmd="eval", expr="n * 2")
        assert get()["text"] == "8"
        send(cmd="eval", expr="print('hi'); 1/0")
        assert get()["text"] == "hi\nZeroDivisionError: division by zero"
        send(cmd="over")
        assert get()["event"] == "resumed"
        m = get()
        assert (m["event"], m["line"]) == ("paused", 4)    # back at the loop
        send(cmd="breaks", lines=[])
        send(cmd="continue")
        rest = [json.loads(l)["event"] for l in pipe]
        assert rest[-1] == "finished"
        assert "result 6" in proc.communicate(timeout=30)[0]
        assert proc.returncode == 0
    finally:
        if proc.poll() is None:
            proc.kill()
        pipe.close()


@pytest.mark.skipif(os.name != "posix", reason="the debugger needs a POSIX system")
def test_debugger_step_into_first_line_and_traceback(tmp_path):
    script = tmp_path / "prog.py"
    script.write_text("# header\ndef boom():\n    x = 1\n    return x / 0\n\nboom()\n")
    harness = tmp_path / "_retroui_debug.py"
    harness.write_text(db.DEBUGGER)
    rfd, wfd = os.pipe()
    cfg = dict(fd=wfd, breaks=[], step=True, ranges=[[2, 4]])
    proc = subprocess.Popen([sys.executable, str(harness), str(script)], stdin=subprocess.PIPE,
                            stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True,
                            pass_fds=(wfd,), env=dict(os.environ, RETROUI_DEBUG=json.dumps(cfg)))
    os.close(wfd)
    pipe = os.fdopen(rfd, "r")
    try:
        assert json.loads(pipe.readline())["event"] == "started"
        m = json.loads(pipe.readline())                 # step: stops at the first line of code
        assert (m["event"], m["line"]) == ("paused", 3)
        proc.stdin.write(json.dumps(dict(cmd="continue")) + "\n")
        proc.stdin.flush()
        out = proc.stdout.read()                        # (stdin stays open: closing it ends the program)
        proc.wait(timeout=30)
        assert "Traceback" in out and "ZeroDivisionError" in out
        assert "_retroui_debug" not in out              # the harness stays out of the traceback
        assert proc.returncode == 1
    finally:
        if proc.poll() is None:
            proc.kill()
        pipe.close()


# ---- more of the generated program, on real Tk ------------------------------------------------

def test_generated_program_new_controls_run(tmp_path, real_tk):
    p = db.Project()
    p.form.update(name="Many", title="Many")
    g = p.add("GroupBox", 8, 8, 200, 120)
    p.add("TextBox", 8, 8, parent=g["name"])
    p.add("ComboBox", 8, 40, parent=g["name"])
    p.add("Slider", 8, 72, parent=g["name"])
    p.add("TextBox", 8, 150)
    p.add("Timer", 0, 0)["interval"] = 50
    p.form["menu"] = db.clean_menu([db.new_menu_item("mnuFile", "File", 0),
                                    dict(db.new_menu_item("mnuTick", "Tick", 1), checkable=True)])
    n = p.add_form()
    p.current = n
    f2 = p.form["name"]
    p.add("Button", 8, 8)
    p.code = "def %s_load():\n    print('loaded', %s.visible)\n" % (f2, f2)
    p.current = 0
    p.code = ("def Timer1_timer():\n"
              "    Timer1.enabled = False\n"
              "    Text1.text = 'abc'\n"
              "    Text1.maxlength = 2\n"
              "    Text1.password = True\n"
              "    Text1.tip = 'x'\n"
              "    Text1.bold = True\n"
              "    Combo1.items = ['a', 'b', 'c']\n"
              "    Combo1.index = 2\n"
              "    print('combo:', Combo1.text, Combo1.index, len(Combo1.items))\n"
              "    Slider1.value = 40\n"
              "    print('slider:', Slider1.value)\n"
              "    mnuTick.checked = True\n"
              "    print('menu:', mnuTick.checked, mnuFile.caption)\n"
              "    print('before:', %s.visible)\n"
              "    %s.show()\n"
              "    print('after:', %s.visible)\n"
              "    %s.hide()\n"
              "    Form.close()\n" % (f2, f2, f2, f2))
    script = tmp_path / "Many.py"
    script.write_text(p.script())
    if not real_tk:
        pytest.skip("needs real Tk")
    env = {"PYTHONPATH": str(ROOT), "XDG_CONFIG_HOME": str(tmp_path), "PATH": "/usr/bin:/bin"}
    for k in ("DISPLAY", "HOME"):
        if k in os.environ:
            env[k] = os.environ[k]
    out = subprocess.run([sys.executable, str(script), "win95"], env=env, timeout=60,
                         capture_output=True, text=True)
    assert out.returncode == 0, out.stderr
    for line in ("combo: c 2 3", "slider: 40", "menu: True File", "before: False",
                 "loaded", "after: True"):
        assert line in out.stdout, (line, out.stdout)


def test_ide_forms_frames_menu_and_breakpoints(ide):
    b = ide
    g = b.new_control("GroupBox", 16, 16, 120, 80)
    inner = b.new_control("Button", 8, 8, parent=g["name"])
    assert inner["parent"] == g["name"] and inner["name"] in b.designer.widgets
    assert b.designer.origin(inner)[0] > g["x"]
    b.select(g)
    b.delete_control()
    assert b.project.find(inner["name"]) is None
    b.undo()
    assert b.project.find(inner["name"]) is not None
    b.add_form()
    assert len(b.project.forms) == 2 and b.project.current == 1
    b.show_code(b.project.form_object(), "load")
    assert "def %s_load():" % b.project.form["name"] in b.code.get()
    b.switch_form(0)
    assert "def Button1_click():" in b.code.get()
    items = [db.new_menu_item("mnuFile", "File", 0), db.new_menu_item("mnuOpen", "Open", 1)]
    b.set_menu(items, [])
    assert [m["name"] for m in b.project.form["menu"]] == ["mnuFile", "mnuOpen"]
    b.show_code("mnuOpen", "click")
    assert "def mnuOpen_click():" in b.code.get()
    b.code.toggle_breakpoint(1)
    assert b.code.breakpoints() == [1]
    b.undo()
    b.undo()
    assert b.project.form["menu"] == []


# ---- layout: align, size, centre, space ------------------------------------------------------

def boxes():
    return [dict(kind="Button", x=10, y=10, w=40, h=20), dict(kind="Button", x=100, y=40, w=60, h=30),
            dict(kind="Button", x=30, y=90, w=50, h=10)]


def test_layout_aligns_to_the_main_control():
    c = boxes()
    db.layout(c, "left")                         # the last one is the main one
    assert [i["x"] for i in c] == [30, 30, 30]
    c = boxes()
    db.layout(c, "right")
    assert [i["x"] + i["w"] for i in c] == [80, 80, 80]
    c = boxes()
    db.layout(c, "mid_x", ref=c[1])
    assert [i["x"] + i["w"] // 2 for i in c] == [130, 130, 130]
    c = boxes()
    db.layout(c, "bottom", ref=c[0])
    assert [i["y"] + i["h"] for i in c] == [30, 30, 30]
    c = boxes()
    db.layout(c, "top")
    assert {i["y"] for i in c} == {90}
    db.layout(c, "mid_y", ref=c[1])
    assert len({i["y"] + i["h"] // 2 for i in c}) == 1


def test_layout_sizes_centres_and_spaces():
    c = boxes()
    db.layout(c, "size", ref=c[1])
    assert {(i["w"], i["h"]) for i in c} == {(60, 30)}
    c = boxes()
    db.layout(c, "width")
    assert {i["w"] for i in c} == {50} and [i["h"] for i in c] == [20, 30, 10]
    c = boxes()
    db.layout(c, "form_x", area=(300, 200))
    assert [i["x"] for i in c] == [130, 120, 125]
    db.layout(c, "form_y", area=(300, 200))
    assert [i["y"] for i in c] == [90, 85, 95]
    c = boxes()
    db.layout(c, "space_x")                      # outermost stay put, equal gaps between
    xs = sorted(c, key=lambda i: i["x"])
    gaps = [b["x"] - (a["x"] + a["w"]) for a, b in zip(xs, xs[1:])]
    assert xs[0]["x"] == 10 and xs[-1]["x"] + xs[-1]["w"] == 160 and abs(gaps[0] - gaps[1]) <= 1
    db.layout([], "left")                        # nothing to do is fine


# ---- message boxes ---------------------------------------------------------------------------

def runtime():
    ns = {"ru": db.ru, "tk": db.tk, "__name__": "rt"}
    exec(db.RUNTIME, ns)
    return ns


def test_msgbox_arguments():
    args = runtime()["_msgbox_args"]
    assert args("ok", "info", None) == (("OK",), "note", 0, None)
    assert args("yesno", "question", None) == (("No", "Yes"), "note", 1, 0)
    assert args("YesNoCancel", "warning", "No") == (("Cancel", "No", "Yes"), "caution", 1, 0)
    assert args(("Save", "Discard"), "error", "Save") == (("Save", "Discard"), "stop", 0, None)
    assert args("okcancel", "", None)[1:] == ("", 1, 0)


# ---- the drawing surface and control arrays --------------------------------------------------------

def test_canvas_generates():
    p = db.Project()
    c = p.add("Canvas", 0, 0)
    c["back"] = "white"
    p.code = "def Canvas1_mouse_down(button, x, y):\n    Canvas1.circle(x, y, 4)\n\ndef Canvas1_click():\n    pass\n"
    src = p.script()
    compile(src, "x.py", "exec")
    assert "Canvas1 = Control('Canvas', ru.DrawBox(f), 0, 0, 160, 120)" in src
    assert "Canvas1.back = 'white'" in src
    assert "_on(Canvas1.widget, 'mouse_down', Canvas1_mouse_down)" in src
    assert "Canvas1.widget.bind('<Button-1>', lambda e: Canvas1_click())" in src
    assert db.parse_script(src).state() == p.state()


def test_control_arrays():
    p = db.Project()
    b = p.add("Button", 0, 0)
    b["name"] = "Size"
    assert db.uid(b) == "Size" and not p.is_array("Size")
    n1 = p.add_member(b)
    n2 = p.add_member(n1)
    assert [db.uid(c) for c in p.controls] == ["Size(0)", "Size(1)", "Size(2)"]
    assert p.is_array("Size") and p.find_uid("Size(1)") is n1 and p.find_uid("Size") is None
    assert (n2["x"], n2["y"]) == (b["x"] + 2 * db.GRID, b["y"] + 2 * db.GRID)
    assert db.handler_stub("Size_click", array=True).startswith("def Size_click(index):")
    assert db.handler_stub("Size_key_press", array=True).startswith("def Size_key_press(index, key):")
    p.code = "def Size_click(index):\n    pass\n\ndef Size_mouse_down(index, button, x, y):\n    pass\n"
    src = p.script()
    compile(src, "x.py", "exec")
    assert src.count("Size = ControlArray()") == 1
    for i in range(3):
        assert "Size.add(%d, Control('Button'" % i in src
    assert "command=lambda: Size_click(2))" in src
    assert "_on(Size[1].widget, 'mouse_down', lambda *a: Size_mouse_down(1, *a))" in src
    assert db.parse_script(src).state() == p.state()
    # one name for the whole array, wherever it is renamed
    p.rename(n1, "Pick")
    assert {c["name"] for c in p.controls} == {"Pick"}
    assert "def Pick_click(index)" in p.code
    assert p.check_name("Pick", n2) is None              # (its own name)
    # frames and timers can't be in arrays
    g = p.add("GroupBox", 0, 0)
    assert p.add_member(g) is None and g["slot"] == -1


def test_array_radio_buttons_have_their_own_values():
    p = db.Project()
    r = p.add("RadioButton", 0, 0)
    r["name"] = "Opt"
    p.add_member(r)
    src = p.script()
    compile(src, "x.py", "exec")
    assert "value='Opt_0'" in src and "value='Opt_1'" in src
    assert "tk.StringVar(f, 'Opt_0')" in src


# ---- choosing the startup form -------------------------------------------------------------------

def test_startup_form_swaps_names_in_code():
    p = db.Project()
    p.form["name"] = "Main"
    p.code = "def Form_load():\n    Form.title = 'A'\n    Settings.show()\n"
    p.add_form()
    p.forms[1]["form"]["name"] = "Settings"
    p.forms[1]["code"] = "def Settings_load():\n    pass\n\ndef Settings_unload():\n    Form.show()\n"
    p.current = 1
    assert p.set_startup(1) and p.current == 0
    assert [f["form"]["name"] for f in p.forms] == ["Settings", "Main"]
    assert p.forms[0]["code"] == "def Form_load():\n    pass\n\ndef Form_unload():\n    Main.show()\n"
    assert p.forms[1]["code"] == "def Main_load():\n    Main.title = 'A'\n    Form.show()\n"
    assert p.form_object(0) == "Form" and p.form_object(1) == "Main"
    src = p.script()
    compile(src, "x.py", "exec")
    q = db.parse_script(src)
    assert q.codes() == p.codes() and [f["form"]["name"] for f in q.forms] == ["Settings", "Main"]
    assert not p.set_startup(0)                          # already
    p.current = 1
    assert p.set_startup(1) and p.current == 0           # back again
    assert p.forms[1]["code"].startswith("def Settings_load") and "Settings.show()" in p.forms[0]["code"]


# ---- the tour, finding and replacing ---------------------------------------------------------------

def test_tour_example_is_a_good_program():
    p = db.tour_project()
    src = p.script()
    compile(src, "Tour.py", "exec")
    q = db.parse_script(src)
    assert q.state() == p.state() and q.codes() == p.codes()
    assert [f["form"]["name"] for f in p.forms] == ["Tour", "About"]
    assert p.is_array("Size") and len(p.form["menu"]) == 6
    kinds = {c["kind"] for c in p.controls}
    assert {"GroupBox", "ComboBox", "Slider", "CheckBox", "Canvas", "TextBox"} <= kinds
    assert "Size = ControlArray()" in src and "def Size_click(index):" in p.code
    assert p.find("Combo1")["parent"] == "Group1"


def test_replace_in():
    assert db.replace_in("Foo foo FOO", "foo", "x") == ("x x x", 3)
    assert db.replace_in("Foo foo FOO", "foo", "x", case=True) == ("Foo x FOO", 1)
    assert db.replace_in("a.b a.b", "a.b", "\\1") == ("\\1 \\1", 2)       # no regex surprises
    assert db.replace_in("abc", "", "x") == ("abc", 0)


def test_ide_does_not_write_stale_properties_into_a_new_form(ide):
    b = ide
    b.select(None)                                     # the form's own properties are showing
    assert b.props.editors
    b.add_form()
    b.set_property(None, "title", "Second")
    b.props.show(None)                                 # (as typing it in the sheet would leave it)
    b.switch_form(0)
    assert b.project.form["title"] == "Hello"          # not "Second"
    b.switch_form(1)
    assert b.project.form["title"] == "Second"
    b.dirty = False                                    # or it asks to save, and waits for ever
    b.open_tour()
    assert b.project.form["name"] == "Tour"


def test_generated_tour_runs(tmp_path, real_tk):
    p = db.tour_project()
    p.add("Timer", 0, 0)["interval"] = 50
    p.code += ("\ndef Timer1_timer():\n"
               "    Timer1.enabled = False\n"
               "    Size_click(2)\n"
               "    print('slider:', Slider1.value, len(Size), Size[1].text)\n"
               "    Canvas1_mouse_down(1, 20, 20)\n"
               "    print('label:', Label1.text)\n"
               "    Canvas1.line(0, 0, 9, 9)\n"
               "    Canvas1.write(2, 2, 'hi', 'red', size=10, bold=True)\n"
               "    Canvas1.clear()\n"
               "    Form.left = 40\n"
               "    print('left:', Form.left)\n"
               "    About.show()\n"
               "    print('about:', About.visible)\n"
               "    OkButton_click()\n"
               "    print('hidden:', not About.visible)\n"
               "    print('digit:', Text1_key_press('7'), Text1_key_press('x'))\n"
               "    Form.close()\n")
    script = tmp_path / "Tour.py"
    script.write_text(p.script())
    if not real_tk:
        pytest.skip("needs real Tk")
    env = {"PYTHONPATH": str(ROOT), "XDG_CONFIG_HOME": str(tmp_path), "PATH": "/usr/bin:/bin"}
    for k in ("DISPLAY", "HOME"):
        if k in os.environ:
            env[k] = os.environ[k]
    out = subprocess.run([sys.executable, str(script), "win95"], env=env, timeout=60,
                         capture_output=True, text=True)
    assert out.returncode == 0, out.stderr
    for line in ("slider: 15 3 Medium", "label: Drew a red circle at 20, 20", "left: 40",
                 "about: True", "hidden: True", "digit: False None"):
        assert line in out.stdout, (line, out.stdout)


def test_ide_multi_select_layout_arrays_and_find(ide):
    b = ide
    one, two = b.project.find("Button1"), b.project.find("Label2")
    b.select(one)
    b.toggle_select(two)
    assert b.multi == [one, two] and b.selected is two
    b.apply_layout("left")
    assert one["x"] == two["x"]
    b.apply_layout("size")
    assert (one["w"], one["h"]) == (two["w"], two["h"])
    b.undo()
    b.undo()
    b.select_all()
    assert len(b.multi) == len(b.project.controls)
    b.select(b.project.find("Button1"))
    b.add_to_array()
    assert [db.uid(c) for c in b.project.controls if c["name"] == "Button1"] == \
        ["Button1(0)", "Button1(1)"]
    assert "Button1(1)" in b.designer.widgets
    b.show_code("Button1", "mouse_down")
    assert "def Button1_mouse_down(index, button, x, y):" in b.code.get()   # arrays get the index
    b.code.set("Hello world\nhello\n")
    b.find_dialog.pattern.set("hello")
    assert b.find_dialog.find_next()
    b.find_dialog.repl.set("bye")
    b.find_dialog.replace_all()
    assert b.code.get() == "bye world\nbye\n"


def test_ide_startup_form(ide):
    b = ide
    b.add_form()
    name = b.project.form["name"]
    b.set_startup()
    assert [f["form"]["name"] for f in b.project.forms][0] == name and b.project.current == 0
    b.undo()
    assert b.project.forms[0]["form"]["name"] == "Hello"


def test_ide_keeps_the_size_of_a_form_with_a_menu(ide):
    b = ide
    b.dirty = False
    b.open_tour()
    for _ in range(5):                                  # let every resize event arrive
        b.designer.win.update()
    f = b.project.form
    assert (f["w"], f["h"]) == (472, 316)
    b.designer.surface.update()
    assert b.designer.surface.winfo_width() == 472

