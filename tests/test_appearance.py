"""User appearance settings: desktop pattern / colour and fonts, on top of any theme."""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import retroui as ru  # noqa: E402
from retroui import appearance as ap  # noqa: E402


def font_px(font):
    """The pixel size a Font was made with (works with real Tk and the stub)."""
    if hasattr(font, "kw"):
        return abs(font.kw["size"])
    return abs(int(font.cget("size")))


def font_family(font):
    if hasattr(font, "kw"):
        return font.kw["family"]
    return font.actual("family")


def settle():
    ap.reload()
    ap.apply()


class FakeCanvas:
    """Records what the painters draw."""

    def __init__(self):
        self.calls = []

    def __getattr__(self, name):
        def record(*a, **k):
            self.calls.append((name, a, k))
        return record


# ---- colours ---------------------------------------------------------------------------

def test_valid_color():
    assert ap.valid_color("#AABBCC") == "#aabbcc"
    for bad in (None, "", "red", "#abc", "#gggggg", "#1234567", 12, ["#000000"]):
        assert ap.valid_color(bad) is None


def test_blend_and_ink():
    assert ap.blend("#000000", "#ffffff", 0.5) == "#808080"
    assert ap.blend("#102030", "#102030", 0.7) == "#102030"
    assert ap.hexcolor(300, -5, 7.4) == "#ff0007"
    assert ap.luminance("#ffffff") == 1 and ap.luminance("#000000") == 0
    light, dark = "#e0e0e0", "#202040"
    assert ap.luminance(ap.ink_for(light)) < ap.luminance(light)      # darker on light
    assert ap.luminance(ap.ink_for(dark)) > ap.luminance(dark)        # lighter on dark
    for base in (light, dark, "#808080", "#ff0000", "#000000", "#ffffff"):
        assert ap.ink_for(base) != base


# ---- patterns -----------------------------------------------------------------------------

def test_patterns_are_well_formed():
    assert [n for n, _ in ap.DESKTOP_PATTERNS][:2] == ["theme", "solid"]
    assert {n for n, _ in ap.DESKTOP_PATTERNS} == {"theme", "solid"} | set(ap.PATTERNS)
    for name, (title, rows) in ap.PATTERNS.items():
        assert title and len({len(r) for r in rows}) == 1, name       # rectangular
        text = "".join(rows)
        assert set(text) <= {"#", "."} and "#" in text and "." in text, name


def test_bubbles_tile_repeats_seamlessly():
    title, rows = ap.PATTERNS["bubbles"]
    assert title == "Bubbles" and len(rows) == 16 and all(len(r) == 16 for r in rows)
    assert [n for n, _ in ap.DESKTOP_PATTERNS][2] == "bubbles"        # first after Solid colour
    ink = sum(r.count("#") for r in rows)
    assert 40 < ink < 100                      # open rings, not a solid or an empty tile
    # drawn so no bubble is cut off by the tile's edge: the outer row and column are quiet
    assert "#" not in rows[0] and "#" not in rows[-1]
    data = ap.tile_data("bubbles", "#336699", "#7a9bbd")
    assert data.count("{") == 16


def test_tile_rows_and_data():
    rows = ap.tile_rows("checker", "#111111", "#eeeeee")
    assert rows == [["#eeeeee", "#111111"], ["#111111", "#eeeeee"]]
    assert ap.tile_data("checker", "#111111", "#eeeeee") == "{#eeeeee #111111} {#111111 #eeeeee}"


# ---- desktop settings -----------------------------------------------------------------------

def test_desktop_settings_are_validated():
    assert ap.desktop_settings({}) == ("theme", None)
    assert ap.desktop_settings({"desktop_pattern": "bricks", "desktop_color": "#336699"}) == \
        ("bricks", "#336699")
    assert ap.desktop_settings({"desktop_pattern": "plaid?", "desktop_color": "blue"}) == ("theme", None)
    assert ap.desktop_settings({"desktop_pattern": 5, "desktop_color": 7}) == ("theme", None)


def test_set_desktop_saves_and_applies():
    ru.set_theme("win95")
    assert ap.set_desktop("dots", "#112233") == ("dots", "#112233")
    cfg = ru.load_config()
    assert cfg["desktop_pattern"] == "dots" and cfg["desktop_color"] == "#112233"
    assert ap.desktop_settings() == ("dots", "#112233")
    assert ap.set_desktop("nonsense", "nope") == ("theme", None)
    assert ap.desktop_settings() == ("theme", None)
    assert ap.set_desktop("solid", "#ABCDEF", save=False) == ("solid", "#abcdef")
    assert ap.desktop_settings() == ("theme", None)           # not saved


def test_paint_desktop_default_uses_the_theme():
    th = ru.theme._instance("win95")
    seen = []
    th_paint = th.paint_desktop
    th.paint_desktop = lambda c, w, h: seen.append((w, h))
    try:
        ap.paint_desktop(FakeCanvas(), 50, 40, th)
        ap.paint_desktop(FakeCanvas(), 60, 30, th, ("theme", None))
    finally:
        th.paint_desktop = th_paint
    assert seen == [(50, 40), (60, 30)]


def test_paint_desktop_override_replaces_the_theme_backdrop():
    th = ru.theme._instance("win95")
    th.paint_desktop = lambda c, w, h: (_ for _ in ()).throw(AssertionError("theme painted"))
    try:
        c = FakeCanvas()
        ap.paint_desktop(c, 50, 40, th, ("solid", "#336699"))
        fills = [k for n, a, k in c.calls if n == "create_rectangle"]
        assert c.calls and any("#336699" in str(x) for x in c.calls)
        # a colour with the theme pattern is a solid desktop too
        ap.paint_desktop(FakeCanvas(), 50, 40, th, ("theme", "#336699"))
        # a pattern with no colour tiles over the theme's own desktop colour
        ap.paint_desktop(FakeCanvas(), 50, 40, th, ("bricks", None))
    finally:
        del th.paint_desktop                                   # back to the class's method
    assert ap.desktop_base(th) == th.colors["desktop"]
    assert ap.desktop_base(th, "#123456") == "#123456"


# ---- font settings ------------------------------------------------------------------------------

def test_font_settings_are_validated():
    assert ap.font_settings({}) == {"scale": 1.0, "ui": None, "text": None}
    got = ap.font_settings({"font_scale": 1.2, "font_ui": " Verdana ", "font_text": "Menlo"})
    assert got == {"scale": 1.2, "ui": "Verdana", "text": "Menlo"}
    for bad in ("big", None, True, 0, 0.1, 9, [1]):
        assert ap.font_settings({"font_scale": bad})["scale"] == 1.0, bad
    assert ap.font_settings({"font_scale": 2})["scale"] == 2.0
    assert ap.font_settings({"font_ui": "", "font_text": 5}) == {"scale": 1.0, "ui": None, "text": None}


def test_adjust_font_defaults_change_nothing():
    ap.reload()
    fams = ("Helvetica", "Arial")
    assert ap.adjust_font("ui", fams, 12) == (fams, 12)
    assert ap.adjust_font("title", "Chicago", 12) == (("Chicago",), 12)


def test_adjust_font_scale_and_families():
    ap.set_fonts(scale=1.5, ui="Verdana", text="Menlo", apply_now=False)
    assert ap.adjust_font("ui", ("Helvetica",), 12) == (("Verdana", "Helvetica"), 18)
    assert ap.adjust_font("small", ("Helvetica",), 10) == (("Verdana", "Helvetica"), 15)
    assert ap.adjust_font("text", ("Courier", "Menlo"), 12) == (("Menlo", "Courier"), 18)
    # title bars and menus: the theme's own size and family (their heights are fixed)
    assert ap.adjust_font("title", ("Chicago",), 12) == (("Chicago",), 12)
    assert ap.adjust_font("menu", ("Chicago",), 12) == (("Chicago",), 12)
    ap.set_fonts(scale=0.5, apply_now=False)
    assert ap.adjust_font("ui", ("Helvetica",), 10)[1] == ap.MIN_PX        # never unreadably small


def test_set_fonts_keeps_what_you_do_not_mention():
    ap.set_fonts(scale=1.2, ui="Verdana", text="Menlo", apply_now=False)
    ap.set_fonts(scale=1.4, apply_now=False)
    assert ap.current_fonts() == {"scale": 1.4, "ui": "Verdana", "text": "Menlo"}
    ap.set_fonts(ui=None, apply_now=False)                     # None: back to the theme's own
    assert ap.current_fonts() == {"scale": 1.4, "ui": None, "text": "Menlo"}
    cfg = ru.load_config()
    assert cfg["font_scale"] == 1.4 and cfg["font_ui"] is None and cfg["font_text"] == "Menlo"
    ap.reload()
    assert ap.current_fonts() == {"scale": 1.4, "ui": None, "text": "Menlo"}


def test_theme_fonts_follow_the_settings():
    ru.set_theme("win95")
    th = ru.get_theme()
    th._fonts.clear()
    ap.reload()
    base = font_px(th.font("ui")), font_px(th.font("text")), font_px(th.font("title"))
    ap.set_fonts(scale=1.4, ui="Monaco")                       # applies: caches flushed, restyled
    assert font_px(th.font("ui")) == round(base[0] * 1.4)
    assert font_px(th.font("text")) == round(base[1] * 1.4)
    assert font_px(th.font("title")) == base[2]                # chrome unchanged
    assert font_family(th.font("ui")) == "Monaco"
    ap.set_fonts(scale=1.0, ui=None, text=None)
    th = ru.get_theme()
    assert (font_px(th.font("ui")), font_px(th.font("text"))) == base[:2]


def test_settings_file_is_what_other_programs_see():
    ru.save_config(font_scale=1.2, desktop_pattern="grid")
    ap.reload()
    assert ap.current_fonts()["scale"] == 1.2
    assert ap.snapshot() == (("grid", None), (1.2, None, None))


def test_snapshot_changes_when_settings_do():
    a = ap.snapshot()
    ru.save_config(desktop_color="#445566")
    b = ap.snapshot()
    ru.save_config(font_ui="Verdana")
    c = ap.snapshot()
    assert len({a, b, c}) == 3
    assert ap.snapshot({}) == (("theme", None), (1.0, None, None))


def test_apply_is_safe_with_nothing_set():
    ru.set_theme("plain")
    ap.reload()
    ap.apply()
    assert ru.get_theme().name == "plain"


# ---- the shell's names for the settings program ----------------------------------------------------

def test_settings_names():
    th = [n for n, _ in ru.available_themes()]
    assert set(ru.shell.SETTINGS_NAMES) <= set(th)                   # no name for a missing theme
    assert ru.settings_name(ru.theme._instance("platinum")) == "Control Panels"
    assert ru.settings_name(ru.theme._instance("tiger")) == "System Preferences"
    assert ru.settings_name(ru.theme._instance("win95")) == "Control Panel"
    assert ru.settings_name(ru.theme._instance("motif")) == "Settings"


def test_shellapp_role():
    assert ru.ShellApp("X", script="x.py").role is None
    a = ru.ShellApp("Control Panels", script="x.py", on_desktop=True, role="settings")
    assert a.role == "settings" and a.on_desktop
