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
    p.code = "def Button1_click(self):\n    self.Button1.configure(text='x')\n    self.Button10 = 1\n"
    p.rename(b, "Go")
    assert "def Go_click(self):" in p.code
    assert "self.Go.configure" in p.code
    assert "self.Button10" in p.code             # other names untouched


def test_handlers_and_stubs():
    code = "def Form_load(self):\n    pass\n\n  def not_top(self): pass\ndef Button1_click (self):\n    pass\n"
    assert db.defined_handlers(code) == {"Form_load", "Button1_click"}
    assert db.find_handler(code, "Button1_click") == 5
    assert db.find_handler(code, "Nope_click") is None
    assert db.handler_stub("A_click").startswith("def A_click(self):")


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
    p.code += ("\ndef Timer1_timer(self):\n    pass\n\ndef List1_select(self):\n    pass\n"
               "\ndef Option1_click(self):\n    pass\n\ndef Form_unload(self):\n    return True\n")
    return p


def test_generate_compiles_and_wires_handlers():
    p = every_kind_project()
    src, offset = db.generate(p)
    compile(src, "Hello.py", "exec")
    assert "command=self.Button1_click" in src
    assert "self.Form_load()" in src
    assert "self.Form_unload()" in src
    assert 'self.List1.listbox.bind("<<ListboxSelect>>"' in src
    assert "Timer(self.win, 1000, self.Timer1_timer" in src
    # code line 1 is script line offset + 1
    assert src.split("\n")[offset] == "    def Form_load(self):"


def test_script_round_trip():
    p = every_kind_project()
    src = p.script()
    q = db.parse_script(src)
    assert q.state() == p.state()
    assert q.code == p.code
    # code edited by hand in the script comes back too
    q2 = db.parse_script(src.replace('"stranger"', '"friend"'))
    assert '"friend"' in q2.code


def test_parse_rejects_other_scripts():
    with pytest.raises(ValueError):
        db.parse_script("print('hi')\n")


def test_syntax_error_line_maps_to_code():
    p = db.Project()
    p.code = "def Form_load(self):\n    x = (\n"
    src, offset = db.generate(p)
    with pytest.raises(SyntaxError) as e:
        compile(src, "x.py", "exec")
    assert 1 <= e.value.lineno - offset <= 3


def test_generated_program_runs(tmp_path, real_tk):
    p = db.example_project()
    p.add("Timer", 0, 0)["interval"] = 50
    p.code += ("\ndef Timer1_timer(self):\n"
               "    self.set_text(self.Text1, 'Ada')\n"
               "    self.Button1_click()\n"
               "    print('label:', self.text(self.Label2))\n"
               "    self.close()\n")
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
    assert "def List1_select(self):" in b.code.get()
    assert b.set_property(c, "name", "Colours")
    assert "def Colours_select(self):" in b.code.get()
    assert "Colours" in b.designer.widgets
    b.designer.surface.focus_force()
    b.designer.surface.update()
    b.undo()                                                   # undo the rename
    assert b.project.find("List1") is not None
    assert "def List1_select(self):" in b.code.get()
    b.redo()
    assert b.project.find("Colours") is not None
    assert "def Colours_select(self):" in b.code.get()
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
    assert "def Button1_click(self):" in b.code.get()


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
