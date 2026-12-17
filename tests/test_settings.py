"""The Control Panels demo: settings model, validation against the apps that
use them, reset, and a window smoke test."""

import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_calculator as dcalc  # noqa: E402
import demo_mines as dmines  # noqa: E402
import demo_settings as dset  # noqa: E402

ru = dset.ru
pref = {p.key: p for p in dset.all_prefs()}


def test_every_choice_is_one_the_app_accepts():
    assert [v for v, _ in pref["calc_mode"].choices] == [k for k, _ in dcalc.MODES]
    assert [v for v, _ in pref["calc_angle"].choices] == [k for k, _ in dcalc.ANGLES]
    assert [v for v, _ in pref["mines_level"].choices] == [k for k, *_ in dmines.LEVELS] + ["custom"]
    for key in ("calc_mode", "calc_angle", "mines_level", "terminal_scheme"):
        assert pref[key].default in [v for v, _ in pref[key].choices]


def test_terminal_choices_match_the_terminal():
    import demo_terminal as dt
    assert [v for v, _ in pref["terminal_scheme"].choices] == list(dt.SCHEMES)
    assert tuple(pref["terminal_font_px"].choices) == tuple(dt.FONT_SIZES)


def test_normalize():
    n = dset.normalize
    assert n(pref["calc_mode"], "rpn") == "rpn"
    assert n(pref["calc_mode"], "bogus") == "basic" and n(pref["calc_mode"], None) == "basic"
    assert n(pref["mines_marks"], False) is False
    assert n(pref["mines_marks"], "no") is True and n(pref["mines_marks"], 0) is True
    assert n(pref["terminal_font_px"], 14) == 14
    assert n(pref["terminal_font_px"], 15) is None and n(pref["terminal_font_px"], True) is None
    assert n(pref["terminal_font_px"], None) is None


def test_get_and_set_round_trip():
    assert dset.get_pref(pref["calc_angle"]) == "deg"
    assert dset.set_pref(pref["calc_angle"], "grad") == "grad"
    assert ru.load_config()["calc_angle"] == "grad"
    assert dset.get_pref(pref["calc_angle"]) == "grad"
    assert dset.set_pref(pref["calc_angle"], "bogus") == "deg"       # invalid -> default
    dset.set_pref(pref["terminal_font_px"], 16)
    assert ru.load_config()["terminal_font_px"] == 16
    dset.set_pref(pref["terminal_font_px"], None)
    assert ru.load_config()["terminal_font_px"] is None
    assert dset.get_pref(pref["terminal_font_px"]) is None
    dset.set_pref(pref["terminal_mouse"], False)
    assert ru.load_config()["terminal_mouse"] is False


def test_settings_are_what_the_apps_read():
    """A value saved here is what the calculator and Mines pick up."""
    dset.set_pref(pref["calc_mode"], "rpn")
    dset.set_pref(pref["calc_angle"], "rad")
    calc = dcalc.Calculator(ru.load_config()["calc_mode"], ru.load_config()["calc_angle"])
    assert calc.mode == "rpn" and calc.angle == "rad"
    dset.set_pref(pref["mines_level"], "expert")
    assert ru.load_config()["mines_level"] == "expert"


def test_groups_keep_order():
    g = dset.groups("terminal")
    assert [t for t, _ in g] == ["Colours", "Text size", "Options"]
    assert [p.key for p in g[2][1]] == ["terminal_mouse", "terminal_option_meta"]
    assert [t for t, _ in dset.groups("calculator")][0] == "Calculator type"


def test_best_times():
    assert dset.best_times({}) == ["Beginner:  –", "Intermediate:  –", "Expert:  –"]
    lines = dset.best_times({"mines_best": {"beginner": {"time": 42, "name": "Ann"}}})
    assert lines[0] == "Beginner:  42 seconds, Ann" and lines[1].endswith("–")
    assert dset.best_times({"mines_best": "junk"})[0].endswith("–")


def test_reset_all():
    ru.save_config(theme="win95", calc_mode="rpn")
    assert pathlib.Path(ru.config_path()).exists()
    assert dset.reset_all()
    assert not pathlib.Path(ru.config_path()).exists()
    assert ru.load_config() == {}
    assert dset.reset_all()                      # nothing to remove is fine
    assert dset.get_pref(pref["calc_mode"]) == "basic"


def test_reset_leaves_other_data_alone(tmp_path):
    other = pathlib.Path(ru.data_path("browser-bookmarks.json"))
    ru.write_json(str(other), {"keep": 1})
    ru.save_config(theme="win95")
    dset.reset_all()
    assert json.loads(other.read_text()) == {"keep": 1}


def test_desktop_follows_a_newly_saved_theme():
    import demo_desktop as dd
    ru.set_theme("plain")
    ru.save_config(theme="plain")
    last = dd.check_theme(None)
    assert last == "plain" and ru.get_theme().name == "plain"
    assert dd.check_theme(last) == "plain"                 # nothing new: nothing happens
    ru.set_theme("win95")                                   # e.g. a --theme on the command line
    assert dd.check_theme(last) == "plain" and ru.get_theme().name == "win95"
    ru.save_config(theme="motif")                           # Control Panels saved another
    assert dd.check_theme(last) == "motif" and ru.get_theme().name == "motif"
    ru.set_theme("plain")


def test_desktop_follows_appearance_changes():
    import demo_desktop as dd
    ru.set_theme("plain")
    ru.appearance.reload()
    last = dd.check_appearance(None)                  # first look: nothing to compare yet
    assert last == ru.appearance.snapshot()
    assert dd.check_appearance(last) == last          # unchanged: nothing happens
    ru.save_config(desktop_pattern="bricks", font_scale=1.2)    # Control Panels saved these
    now = dd.check_appearance(last)
    assert now != last and now[0] == ("bricks", None) and now[1][0] == 1.2
    assert ru.appearance.current_fonts()["scale"] == 1.2         # reloaded from the file
    ru.appearance.reload()


def test_control_panels_has_the_settings_role_but_no_desktop_icon():
    import demo_desktop as dd
    apps = {a.name: a for a in dd.demo_apps()}
    cp = apps["Control Panels"]
    assert cp.role == "settings" and not cp.on_desktop       # reached from the menus instead
    assert apps["Calculator"].role is None


def test_settings_is_in_each_launcher_menu():
    """The Start menu and workspace menu (the same menu) list the settings
    program under the theme's own name; with no settings app there is no entry."""
    import types
    cp = ru.ShellApp("Control Panels", script="x.py", role="settings")
    calc = ru.ShellApp("Calculator", script="y.py")

    def fake(apps):
        return types.SimpleNamespace(
            apps=apps, home="/nonexistent", open_folder=lambda p: None, open_trash=lambda: None,
            themes_menu=lambda: ru.RMenu(), about=lambda: None, quit=lambda: None,
            settings_app=lambda: next((a for a in apps if a.role == "settings"), None))

    for theme, want in (("win95", "Control Panel"), ("tiger", "System Preferences"),
                        ("motif", "Settings"), ("platinum", "Control Panels")):
        ru.set_theme(theme)
        for start in (True, False):
            labels = [e["label"] for e in ru.Shell.programs_menu(fake([calc, cp]), start=start).entries]
            assert want in labels, (theme, start, labels)
    labels = [e["label"] for e in ru.Shell.programs_menu(fake([calc]), start=True).entries]
    assert "Settings" not in labels and "Control Panel" not in labels
    ru.set_theme("plain")


def test_titles_and_blurbs():
    assert dset.window_title("platinum") == "Control Panels"
    assert dset.window_title("tiger") == "System Preferences"
    assert dset.window_title("luna") == "Control Panel"
    assert dset.window_title("motif") == "Settings"
    names = [n for n, _ in dset.theme_choices()]
    assert {"system6", "win95", "plain", "star"} <= set(names)
    assert not set(dset.BLURBS) - set(names)       # no blurb for a theme that doesn't exist


def test_every_theme_has_a_blurb():
    missing = [n for n, _ in dset.theme_choices() if n not in dset.BLURBS]
    assert missing == [], missing


def test_every_panel_builds_and_applies(root, real_tk):
    """Builds each panel (the stub is lenient enough) and uses the controls."""
    app = ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    cp = dset.ControlPanels(app)
    for key, _ in dset.PANELS:
        cp.show(key)
    assert set(cp.frames) == {k for k, _ in dset.PANELS}
    cp.show("desktop")
    cp.desk_pattern = "bricks"
    cp.use_desktop()
    assert ru.load_config()["desktop_pattern"] == "bricks"
    cp.theme_color()
    assert ru.load_config()["desktop_color"] is None
    cp.show("fonts")
    cp.scale_var.set("1.2")
    cp.scale_picked()
    assert ru.load_config()["font_scale"] == 1.2
    cp.use_fonts()
    assert ru.load_config()["font_ui"] is None and ru.load_config()["font_text"] is None
    cp.show("general")
    ru.appearance.set_fonts(scale=1.0)
    if real_tk:
        cp.win.destroy()


def test_every_theme_previews(root, real_tk):
    if not real_tk:
        import pytest
        pytest.skip("needs real Tk")
    pv = dset.ThemePreview(root)
    for name, _ in dset.theme_choices():
        pv.show(ru.theme._instance(name))
    pv.destroy()


def test_window(root, real_tk):
    if not real_tk:
        import pytest
        pytest.skip("needs real Tk")
    app = ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    cp = dset.ControlPanels(app)
    for key, _ in dset.PANELS:
        cp.show(key)
    cp.show("appearance")
    cp.chosen = [n for n, _ in cp.themes].index("system6")
    cp.use_theme()
    assert ru.load_config()["theme"] == "system6"
    cp.reset()
    cp.win.destroy()
