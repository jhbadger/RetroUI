"""The Builder demo: projects, code generation, and the environment's windows."""

import pathlib
import subprocess
import sys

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
    assert "if Form_unload() is False" in src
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
