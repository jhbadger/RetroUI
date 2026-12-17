"""User appearance settings that sit on top of the active theme.

A theme decides how everything looks; these let the person adjust a few
things without writing a theme.  They live in the shared settings file
(``retroui.config``) next to the theme name::

    {"theme": "win95",
     "desktop_pattern": "bricks", "desktop_color": "#336699",
     "font_scale": 1.2, "font_ui": "Verdana", "font_text": "Menlo"}

* **Desktop** - ``desktop_pattern`` is "theme" (the theme's own backdrop, the
  default), "solid", or one of the tiled patterns in ``PATTERNS``;
  ``desktop_color`` is "#rrggbb" or absent.  A colour with "theme" or
  "solid" gives a plain desktop of that colour; a colour with a pattern
  tiles the pattern in a shade of it.  No colour uses the theme's desktop
  colour.
* **Fonts** - ``font_scale`` multiplies the size of the window-content fonts
  ("ui", "small" and "text"; title bars and menus keep the theme's sizes
  because their heights are fixed by the theme); ``font_ui`` and
  ``font_text`` replace the family of the interface fonts ("ui", "small")
  and the text font ("text"), falling back to the theme's own families when
  that family isn't installed.

Everything here is optional: with nothing set, the theme looks exactly as it
always did.  ``Theme.font`` and the desktop painters call into this module;
programs normally only use ``set_desktop`` and ``set_fonts`` (what the
Control Panels demo does) or ``apply`` after changing the settings file.
"""

import re

from . import draw as d
from .config import config_path, load_config, save_config

# --------------------------------------------------------------------------
# Desktop
# --------------------------------------------------------------------------
# tiled patterns: name -> (title, rows); "#" is the ink colour, "." the base
PATTERNS = {
    "bubbles": ("Bubbles", [
        "................",
        "...#####....##..",
        "..#.....#..#..#.",
        ".#.##....#.#..#.",
        ".#.......#..##..",
        ".#.......#......",
        ".#.......#......",
        ".#.......#......",
        "..#.....#.......",
        "...#####...####.",
        "..........##..##",
        "..##......#....#",
        ".#..#.....#....#",
        ".#..#.....##..##",
        "..##.......####.",
        "................"]),
    "dots": ("Dots", ["#...", "....", "..#.", "...."]),
    "checker": ("Checkerboard", ["#.", ".#"]),
    "blocks": ("Blocks", ["####....", "####....", "####....", "####....",
                          "....####", "....####", "....####", "....####"]),
    "diagonal": ("Diagonal stripes", ["#...", ".#..", "..#.", "...#"]),
    "bricks": ("Bricks", ["########", "#.......", "#.......", "#.......",
                          "########", "....#...", "....#...", "....#..."]),
    "grid": ("Grid", ["########", "#.......", "#.......", "#.......",
                      "#.......", "#.......", "#.......", "#......."]),
    "weave": ("Weave", ["##..", "#..#", "..##", ".##."]),
}
# every choice, in menu order: (name, title)
DESKTOP_PATTERNS = [("theme", "Theme default"), ("solid", "Solid colour")] + \
                   [(k, v[0]) for k, v in PATTERNS.items()]
_HEX = re.compile(r"^#[0-9a-fA-F]{6}$")


def valid_color(value):
    """``value`` as lower-case "#rrggbb", or None if it isn't one."""
    if isinstance(value, str) and _HEX.match(value):
        return value.lower()
    return None


def rgb(color):
    return tuple(int(color[i:i + 2], 16) for i in (1, 3, 5))


def hexcolor(r, g, b):
    return "#%02x%02x%02x" % tuple(max(0, min(255, int(round(v)))) for v in (r, g, b))


def luminance(color):
    r, g, b = rgb(color)
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255.0


def blend(color, target, amount):
    """``color`` moved ``amount`` (0..1) of the way towards ``target``."""
    return hexcolor(*(a + (b - a) * amount for a, b in zip(rgb(color), rgb(target))))


def ink_for(base):
    """A pattern colour that shows up on ``base``: darker on light colours,
    lighter on dark ones."""
    if luminance(base) > 0.45:
        return blend(base, "#000000", 0.28)
    return blend(base, "#ffffff", 0.30)


def desktop_settings(config=None):
    """(pattern, color) from the settings, validated: pattern is one of the
    names in ``DESKTOP_PATTERNS`` ("theme" if unknown), color "#rrggbb" or None."""
    config = load_config() if config is None else config
    pattern = config.get("desktop_pattern")
    if pattern not in dict(DESKTOP_PATTERNS):
        pattern = "theme"
    return pattern, valid_color(config.get("desktop_color"))


def set_desktop(pattern="theme", color=None, save=True, apply_now=True):
    """Choose the desktop backdrop.  ``pattern`` "theme" and ``color`` None
    mean the theme's own.  Restyles the running program at once."""
    pattern = pattern if pattern in dict(DESKTOP_PATTERNS) else "theme"
    color = valid_color(color)
    if save:
        save_config(desktop_pattern=pattern, desktop_color=color)
    if apply_now:
        apply()
    return pattern, color


def tile_rows(pattern, base, ink):
    """A pattern as rows of colours (for tests and for ``tile_data``)."""
    rows = PATTERNS[pattern][1]
    return [[ink if ch == "#" else base for ch in row] for row in rows]


def tile_data(pattern, base, ink):
    """The pattern as the data string for ``PhotoImage.put``."""
    return " ".join("{" + " ".join(row) + "}" for row in tile_rows(pattern, base, ink))


def desktop_base(theme, color=None):
    """The desktop colour in effect for ``theme``."""
    return color or theme.colors["desktop"]


def paint_desktop(c, w, h, theme=None, settings=None):
    """Paint the desktop backdrop on canvas ``c``: the theme's own unless the
    settings say otherwise.  ``settings`` is a (pattern, color) pair to use
    instead of the saved ones (for previews)."""
    from .theme import get_theme
    theme = theme or get_theme()
    pattern, color = settings if settings is not None else desktop_settings()
    if pattern == "theme" and color is None:
        theme.paint_desktop(c, w, h)
        return
    base = desktop_base(theme, color)
    d.clear(c)
    d.fill(c, 0, 0, w, h, base)
    if pattern in PATTERNS:
        _tile(c, w, h, pattern, base)


def _tile(c, w, h, pattern, base):
    """Cover the canvas with the pattern (one image, tiled by Tk)."""
    import tkinter as tk
    try:
        img = tk.PhotoImage(master=c, width=max(1, w), height=max(1, h))
        img.put(tile_data(pattern, base, ink_for(base)), to=(0, 0, max(1, w), max(1, h)))
        c.create_image(0, 0, image=img, anchor="nw")
        c._appearance_image = img                  # the canvas keeps it alive
    except (tk.TclError, AttributeError):
        pass                                        # plain colour will do


# --------------------------------------------------------------------------
# Fonts
# --------------------------------------------------------------------------
# (value, title): the "Text size" choices
FONT_SCALES = [(0.9, "Small"), (1.0, "Normal"), (1.2, "Large"), (1.4, "Extra large")]
SCALED_FONTS = ("ui", "small", "text")      # chrome fonts keep the theme's size
UI_FONTS = ("ui", "small")
MIN_PX = 7


def font_settings(config=None):
    """{"scale": float, "ui": family or None, "text": family or None}."""
    config = load_config() if config is None else config
    scale = config.get("font_scale")
    if isinstance(scale, bool) or not isinstance(scale, (int, float)) or not 0.5 <= scale <= 3:
        scale = 1.0
    out = {"scale": float(scale)}
    for key, name in (("ui", "font_ui"), ("text", "font_text")):
        fam = config.get(name)
        out[key] = fam.strip() if isinstance(fam, str) and fam.strip() else None
    return out


_cache = {}          # settings file path -> font_settings (so Theme.font stays cheap)


def current_fonts():
    key = config_path()
    if key not in _cache:
        _cache[key] = font_settings()
    return _cache[key]


def adjust_font(key, families, px):
    """The font spec for role ``key`` after the user's settings: (families, px)."""
    s = current_fonts()
    if isinstance(families, str):
        families = (families,)
    if key in SCALED_FONTS and s["scale"] != 1.0:
        px = max(MIN_PX, int(round(px * s["scale"])))
    fam = s["text"] if key == "text" else s["ui"] if key in UI_FONTS else None
    if fam:
        families = (fam,) + tuple(f for f in families if f.lower() != fam.lower())
    return families, px


def set_fonts(scale=None, ui=False, text=False, save=True, apply_now=True):
    """Change the font settings.  ``scale`` is a number (None keeps it);
    ``ui`` / ``text`` are family names, None for the theme's own, or False to
    leave them as they are."""
    cur = dict(current_fonts())
    changes = {}
    if scale is not None:
        cur["scale"] = changes["font_scale"] = font_settings({"font_scale": scale})["scale"]
    for key, name, val in (("ui", "font_ui", ui), ("text", "font_text", text)):
        if val is not False:
            cur[key] = changes[name] = (val.strip() or None) if isinstance(val, str) else None
    if save and changes:
        save_config(**changes)
    _cache[config_path()] = cur
    if apply_now:
        apply()
    return cur


# --------------------------------------------------------------------------
# Applying and watching
# --------------------------------------------------------------------------
def reload():
    """Forget what was cached: read the fonts from the settings file again."""
    _cache.pop(config_path(), None)


def snapshot(config=None):
    """Everything here as a comparable value (for noticing that another
    program changed it)."""
    config = load_config() if config is None else config
    s = font_settings(config)
    return desktop_settings(config), (s["scale"], s["ui"], s["text"])


def apply():
    """Restyle every live window and the desktop with the current settings."""
    from . import theme as _t
    for th in list(_t._instances.values()):
        th._fonts.clear()
    _t.set_theme(_t.get_theme())
