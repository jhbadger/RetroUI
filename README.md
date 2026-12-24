# RetroUI

A reusable framework for building Python/Tk programs whose look is set by a
*theme*. Windows (title bar, close/zoom/grow boxes), menu bars and menus,
buttons, check boxes, radio buttons, scrollbars, progress bars, group boxes,
dialogs and the stock text widgets are all drawn or styled by the active
theme, and the theme can be changed at any moment:

```python
import retroui as ru

app = ru.RetroApp(theme="system6")           # choose a theme at start-up
win = ru.RWindow(app, "Hello", size=(320, 200), menubar=True)
ru.RButton(win.body, text="OK", default=True).pack(padx=20, pady=20)

ru.set_theme("plain")                        # ...or any time later: live re-skin
app.mainloop()
```

Run `python3 demo.py` (optionally `python3 demo.py plain`) for a tour; the
**Style** menu switches themes while the program runs.

All RetroUI apps share one default theme, saved in `~/.config/retroui.json`
(or `$XDG_CONFIG_HOME/retroui.json`), e.g. `{"theme": "win95"}`. Picking a
theme from any demo's Style / Theme menu saves it there; a theme named on the
command line still wins for that run.

Requires Python 3.8+ with Tkinter (Tk 8.6). No other dependencies.

## Themes included

| name      | description (listed oldest first; the year is the era of the look) |
|-----------|-------------|
| `star`    | Xerox Star 8010: black window headers with white titles and "?"/"Close" command buttons, rounded command buttons, check-mark booleans and filled choice boxes, a stippled grey desktop, serif document text |
| `gem`     | Atari ST GEM (TOS 1.x): black-and-white windows on the green desktop, a "Desk" menu, dithered title bars, close and diamond full boxes, dashed menu separators, square buttons with a thick default border |
| `sunview` | SunView: strictly 1-bit, grey-weave root, stippled frame borders, black title stripe with the name in reversed type, lightly rounded buttons, deep menu shadows, cable-and-bubble scrollbars |
| `geos`    | GEOS 2.0 (Commodore 64): a "geos" menu, dividers between menu titles and under every menu entry, striped title bars with a close box at the right, shadowed capitalised system buttons, shadowed dialogs, C64-grey desktop |
| `openlook`| OPEN LOOK: oval buttons, menu buttons instead of a menu bar, elevator scrollbars, exclusive-setting boxes, overflowing check marks, gauges, resize corners |
| `system6` | Macintosh System 6: 1-bit look, pinstriped title bars, rounded buttons, dithered scrollbars, inverted menu selection |
| `nextstep`| NeXTSTEP: four-level greyscale, black title bars, bottom resize bar, no menu bar (a floating, draggable Main Menu panel lists the key window's menus, opening each to the right; right-click or Control-click a window to pop the same menu up at the pointer), menus of raised cells, return-key default buttons, dimpled knobs, scroller arrows grouped at one end |
| `amiga`   | Amiga Workbench 2.x/3.x: four-colour grey/black/white/blue, 1-pixel bevels, blue active borders, ghosted disabled text |
| `motif`   | Motif/mwm: blue-grey 2-pixel bevels, bold Helvetica, diamond radio buttons, frame resize notches |
| `turbovision` | Borland Turbo Vision (text mode): blue windows with double-line frames, [■] close and [↑] zoom boxes, character-cell shadows, green buttons, "[X]" / "(•)" toggles, grey menu bar with green selection, monospaced font throughout |
| `riscos`  | Acorn RISC OS 3 (Wimp): black-outlined windows with yellow active title bars, back / close / toggle-size icons, adjust-size corner, light-blue menu selection, crossed check boxes, Homerton |
| `win31`   | Windows 3.1: white windows and menus, black-outlined silver buttons, navy title bars, thick sizing borders, X check boxes |
| `cde`     | CDE (dtwm): lilac-grey 2-pixel bevels, window-menu button and minimise / maximise buttons, raised-cell menus, sunken ring round the default button, diamond radios, Lucida |
| `win95`   | Windows 95: silver 3-D bevels, navy title bars, dithered scrollbar troughs, teal desktop |
| `warp4`   | OS/2 Warp 4 (Workplace Shell): bevelled sizing borders, system-menu icon, centred titles on teal, hide and maximise buttons, black-ringed default buttons, check marks, WarpSans |
| `platinum`| Mac OS 8/9 Platinum: light-grey bevels, pinstriped title bars with close, zoom and collapse boxes, rounded buttons with a ringed default, check marks, lavender ridged scrollbar thumbs, the rainbow Apple, Charcoal |
| `palmos`  | Palm OS 3: green-grey LCD, near-black title strip with reversed form name, rounded tap-able buttons, rounded alert dialogs, 10-pixel check boxes, thin scrollbars with a solid thumb |
| `beos`    | BeOS R5: yellow title tabs with close and zoom boxes, light grey bevelled panels, a dark well round the default button, blue focus underlines, blue X check boxes, blue status bars, the Be logo, Swis721 |
| `luna`    | Windows XP Luna (blue): rounded glossy blue title bars, red close button, beige dialogs, soft rounded buttons with a blue default ring, green check marks, pale blue scrollbars, segmented green progress bars, rolling-hills desktop, Tahoma |
| `tiger`   | Mac OS X 10.4 Tiger (Aqua): glossy gel pill buttons with a pulsing blue default, red/yellow/green traffic-light window buttons, gradient title and menu bars, blue gel scrollbar thumbs with the arrows together, striped progress bars, Lucida Grande |
| `plain`   | Simple flat grey theme; also the base class and a template for new themes |

For the most authentic System 6 look install a Chicago-style font (e.g.
ChicagoFLF) and Geneva/Monaco; the theme uses them when present and falls
back to the nearest installed font otherwise.

## Using the framework

* `RetroApp(theme, desktop=False)` – owns the (hidden) Tk root. `desktop=True`
  adds a full-screen themed desktop with a global menu bar (`app.menubar`).
* `RWindow(app, title, size, kind="document"|"dialog"|"plain", resizable,
  closable, zoomable, menubar=False, native=False)` – put widgets in
  `win.body`; `win.menubar` is an `RMenuBar` when requested. `native=True`
  uses the OS window frame instead of the themed one.
* Widgets: `RFrame RLabel REntry RText RListbox` (themed stock widgets),
  `RButton RCheckbutton RRadiobutton RScrollbar RProgressbar RGroup RSeparator
  RIcon` (painted by the theme), `ScrolledText`, `ScrolledListbox`.
  `ru.adopt(any_tk_widget, kind)` makes an existing Tk widget follow the theme.
* Menus: `RMenu` mirrors `tk.Menu` (`add_command`, `add_checkbutton`,
  `add_radiobutton`, `add_separator`, `add_cascade`, `entryconfigure`);
  `bar.add_menu("File")` returns one; use `ru.APPLE` as the title for the
  Apple menu; `menu.popup(widget, event)` posts a context menu;
  `bar.bind_accelerators(window)` wires `"Cmd+N"`-style accelerators
  (Cmd = Command on macOS, Control elsewhere).
* Dialogs: `alert(...)`, `confirm(...)`, `ask_string(...)`.
* Standard dialogs, drawn in the theme so apps never fall back to the
  system's own panels: `ask_open_filename(parent, filetypes=[("Text",
  ".txt")])`, `ask_save_filename(parent, initial=..., filetypes=...)`
  (adds the extension, asks before replacing), `ask_directory(parent)`,
  `ask_color("#3366cc", parent)` → `"#rrggbb"`, `ask_font(FontSpec("Times",
  14), parent)` → `FontSpec(family, size, bold, italic, underline)` (size in
  pixels; `.font()` / `.tk`), and `about(name, version, text, icon=...)`.
  Each returns None when cancelled.  The file dialog has a pop-up of the
  enclosing folders, a list of places (Home, Desktop, volumes...), a file
  type pop-up, type-to-select and New Folder; the colour dialog keeps its
  custom colours in the shared settings file.
* Desktop shell: `Shell(RetroApp(desktop=True), apps=[ShellApp(name,
  script=..., icon=..., opens=(".txt",))])` gives desktop icons, folder
  windows on real folders, a Trash (always the system Trash, never a real
  delete: `move_to_trash(path)`) and a launcher that suits the theme: the
  menu bar on classic Macs, a Start button and taskbar on Windows 95 / XP,
  BeOS and OS/2, the dock on NeXTSTEP, a right-click workspace menu on
  Windows 3.1, Motif and OPEN LOOK (`shell_style()`).  `ShellApp(...,
  on_desktop=True)` also puts an app's icon on the desktop; `role="settings"`
  marks the settings program, which the shell shows under the theme's own
  name (`settings_name()`: "Control Panels", "System Preferences", "Control
  Panel", "Prefs"...) in the Apple, Start and workspace menus (and on the
  desktop too, if it is also `on_desktop`).
* Appearance settings (`retroui.appearance`): a desktop pattern and colour
  and the text size and fonts, kept in the shared settings file on top of
  whatever theme is active: `set_desktop("bricks", "#336699")`,
  `set_fonts(scale=1.2, ui="Verdana", text="Menlo")`.  Nothing set means the
  theme looks exactly as it does without them; window title bars and menus
  always keep the theme's own fonts.  The Control Panels demo is the user
  interface for these and for the theme.
* Theme API: `set_theme(name_or_class_or_instance, save=False)`, `get_theme()`,
  `available_themes()`, `register_theme(cls)`, `on_theme_change(fn)`.
  `RetroApp(theme=None)` starts with the shared saved theme;
  `set_theme(name, save=True)` (use it in theme menus) updates it.
  `saved_theme(default)`, `save_theme(name)`, `load_config()`,
  `save_config(**keys)` and `config_path()` work with the file directly.

## Writing a theme

Subclass `retroui.Theme` (everything has a working default), give it a `name`
and `title`, decorate with `@register_theme`, and override what you like:

| area | override |
|------|----------|
| palette / fonts | `colors`, `fonts` (family fallbacks, pixel size, weight) |
| stock Tk widgets | `native_options(kind)` |
| window frame | `window_metrics`, `paint_window` (returns hit regions), `paint_grow`, `paint_desktop` |
| menus | `menubar_height/layout`, `paint_menubar`, `menu_layout`, `paint_menu`, `format_accel`; set `popup_menus = True` for a theme with no menu bar (windows hide theirs; a floating Main Menu panel lists the key window's menus and a right-click pops them up as one menu) |
| controls | `button_size/paint_button` (set `button_pulse` to animate the default button; `paint_button` then also gets `phase=`), `toggle_size/paint_toggle`, `scrollbar_layout/paint_scrollbar`, `paint_progress`, `paint_group`, `paint_separator`, `paint_icon` |

Painters draw on a canvas with `retroui.draw` helpers (`fill`, `frame`, `art`
for character-map pixel art, `round_box`, `disc`, `tile`, `text`). These use
only filled rectangles so 1-pixel art renders identically on macOS, Windows
and Linux. See `retroui/themes/system6.py` for a complete example.

3-D themes can subclass `retroui.themes.bevel.BevelTheme`, which implements
every painter from two primitives (`raised()` / `sunken()` bevel-ring boxes);
see `win95.py` (smallest) or `motif.py`. A theme whose window frame has its own
resize handles sets `grow_size = None` and returns a `"grow"` hit region from
`paint_window`.

```python
@ru.register_theme
class Amber(ru.Theme):
    name, title = "amber", "Amber Terminal"
    colors = {**ru.Theme.colors, "window": "#1a1000", "fg": "#ffb000", ...}
```

## Layout

```
pyproject.toml              packaging metadata and pytest settings
retroui/__init__.py         public API
retroui/theme.py            Theme base class (the "plain" theme), registry, live set_theme()
retroui/draw.py             pixel-exact drawing helpers
retroui/widgets.py          themable widgets
retroui/controls.py         ComboBox, Slider, ImageBox, DrawBox, tooltip(), adjust_font()
retroui/menus.py            RMenu, RMenuBar, popup/cascade handling
retroui/windows.py          RetroApp, Desktop, RWindow (themed window chrome)
retroui/appearance.py       user desktop pattern / colour and font settings over any theme
retroui/dialogs.py          alert / confirm / ask_string
retroui/stddialogs.py       Open / Save / folder, colour, font and About dialogs
retroui/bits.py             1-bit graphics without Tk: patterns, shapes, flood fill, lasso, text, MacPaint / PNG / PDF files
retroui/deskacc.py          Scrapbook, Clipboard and Key Caps windows, picture copy and paste, printing
retroui/shell.py            desktop shell: icons, folder windows, trash, taskbar / dock
retroui/themes/__init__.py  imports and registers the built-in themes
retroui/themes/system6.py   Macintosh System 6
retroui/themes/bevel.py     BevelTheme: shared base for the 3-D themes below
retroui/themes/win31.py     Windows 3.1 (BevelTheme)
retroui/themes/win95.py     Windows 95 (BevelTheme)
retroui/themes/motif.py     Motif/mwm (BevelTheme)
retroui/themes/nextstep.py  NeXTSTEP (BevelTheme)
retroui/themes/openlook.py  OPEN LOOK
retroui/themes/amiga.py     Amiga Workbench (BevelTheme)
retroui/themes/tiger.py     Mac OS X Tiger (Aqua gel rasteriser with anti-aliased edges)
retroui/themes/platinum.py  Mac OS 8/9 Platinum (BevelTheme)
retroui/themes/luna.py      Windows XP Luna (reuses the Tiger gradient rasteriser)
retroui/themes/beos.py      BeOS R5 (BevelTheme)
retroui/themes/warp4.py     OS/2 Warp 4 (BevelTheme)
retroui/themes/gem.py       Atari GEM (builds on System 6)
retroui/themes/geos.py      GEOS for the C64 (builds on System 6)
retroui/themes/star.py      Xerox Star (builds on System 6)
retroui/themes/cde.py       CDE (BevelTheme)
retroui/themes/sunview.py   SunView (builds on System 6)
retroui/themes/riscos.py    Acorn RISC OS (BevelTheme)
retroui/themes/palmos.py    Palm OS 3 (Theme)
retroui/themes/turbovision.py  Borland Turbo Vision (Theme)
docs/macartist.md           using Easel, Drafting and Writer with "Becoming a MacArtist"
demo.py                     widget tour with live theme switching
demo_solitaire.py           Klondike solitaire
demo_mines.py               Mines, a mine-sweeping puzzle
demo_jigsaw.py              jigsaw puzzle with knob-and-slot pieces from any picture or PDF page; pieces page, hint, save games
demo_buddy.py               Desktop Buddy: Stripes the kitten, Kana the anime girl, Toasty the toast or Germy the bacterium or Bonzo the (benign) purple gorilla or Clippo the paperclip that wanders your desktop; pet it, drag it, set reminders, Pomodoro, break nudges
demo_reader.py              EPUB reader: typeset maths, images, links, search, remembered place, light/sepia/dark pages
demo_music.py               music player: search YouTube Music, YouTube, SoundCloud, Bandcamp, Internet Archive and radio; queue, favourites, cover art (needs mpv)
demo_genome.py              GenBank genome viewer: circular map, detail strip, feature table, sequences, SVG export
demo_teletext.py            Viewdata / Teletext client for the CEEFAX service: Mode 7 mosaics, flashing, double height
demo_calculator.py          calculator: basic, scientific, or scientific RPN (View / Settings)
demo_settings.py            Control Panels: theme with live preview, desktop pattern and colour, fonts, and the options the programs remember
demo_clock.py               Clock: 6 digital styles (LED, LCD, VFD, flip, binary, words) and 5 analog (alarm clock, grandfather, station, Roman, modern), alarms, timer
demo_abacus.py              Abacus: soroban and suanpan, place values shown, step-by-step add/subtract lessons, practice
demo_sliderule.py           Slide Rule: a working Mannheim rule (K A B CI C D L S T ST), hairline readings, guided set-ups
demo_iconedit.py            Icon Editor: draw 16/24/32-pixel icons, preview on the plate, edit an ICON in a program's source
demo_taskmgr.py             Task Manager: processes with CPU and memory, sortable and searchable, End Task, live graphs
demo_sysinfo.py             About This Computer: system, memory, disk, display and versions, with live usage bars
demo_terminal.py            terminal: a real shell on a pty, with an xterm-style emulator
demo_writer.py              word processor: fonts and styles, rulers with tabs and alignment, pictures, find and change, printing
demo_spreadsheet.py         simple spreadsheet (formulas, CSV files)
demo_paint.py               simple paint program (tool palette, PNG files)
demo_easel.py               Easel: MacPaint-style black-and-white painting, with lasso, patterns, FatBits, trace edges, shortcuts, .pntg files, digitizing and tracing sheets
demo_drafting.py            Drafting: MacDraw-style drawing with objects, custom rulers, grid, grouping, reshaping, drawings of up to 60 pages
demo_viewer.py              image and PDF viewer: zoom, fit, rotate, pan, folder and page browsing, PDF search
demo_browser.py             minimal web browser
demo_builder.py             visual builder: forms, controls, menus, code, run and debug, save a .py
demo_magicdeck.py          MagicDeck: HyperCard-style stacks of cards; drag buttons (invisible ones too), fields and graphics onto them, paint on card and background layers, styled text and button icons, card sorter with copy/paste between stacks, visual effects, align menu, find and replace, a script debugger, sounds kept in the stack, script in Python, save a .deck
demo_desktop.py             a desktop: folders, trash, and the demos as apps
pwa/                        the desktop and its programs in JavaScript, for a browser (pwa/README.md)
demo_files.py               old import path for the file dialogs (now in retroui)
tests/test_smoke.py         pytest smoke tests for every theme painter and widget
tests/test_mainmenu.py      the NeXTSTEP-style floating Main Menu panel (Tk-free)
tests/test_stddialogs.py    the standard dialogs and their Tk-free helpers
tests/test_shell.py         the desktop shell (trash, launching, folder windows)
tests/test_bits.py          the 1-bit graphics engine
tests/test_deskacc.py       Scrapbook, Key Caps, picture clipboard, printing
tests/test_easel.py         Easel: page, selections and undo, then the tools in a window
tests/test_drafting.py      Drafting: objects, ruler, printing, then the tools in a window
tests/test_writer.py        Writer: files, page layout, then styles, rulers, pictures and search in a window
tests/test_mines.py         the Mines game logic
tests/test_magicdeck.py     MagicDeck: stack model, script engine and message passing, paint layers and PNG codec, card ordering and copy/paste, sorter geometry, styled-text runs and layout, icons, search and replace, the debugger, sounds, pointer and typing messages, visual-effect geometry, alignment, painting every object, files
tests/test_buddy.py         Desktop Buddy: pixel drawing, both characters' frames, behaviour, reminder parsing, Pomodoro, nudges
tests/test_calculator.py    the calculator engine (all three modes) and its key layouts
tests/test_settings.py      Control Panels: settings model, validation, reset, panels
tests/test_appearance.py    desktop pattern / colour and font settings
tests/test_clock.py            Clock: telling the time, alarms and snooze, synthesised sounds, every face, the window
tests/test_abacus.py          Abacus: bead rules, number words, add/subtract lessons, geometry, practice
tests/test_sliderule.py       Slide Rule: scales and ticks, readings, set-up helpers, mouse and keys
tests/test_iconedit.py       Icon Editor: drawing algorithms, document, pixel_art code in and out
tests/test_taskmgr.py       Task Manager: ps / tasklist parsing, CPU from time deltas, sorting, ending tasks
tests/test_sysinfo.py       About This Computer: parsers, formatting and the report
tests/test_viewer.py        Viewer: file lists, zoom and fit arithmetic, view state, status line
tests/test_jigsaw.py        Jigsaw: grid, piece shapes, scattering, snapping, save files, picture loading
tests/test_reader.py        Reader: EPUB structure, HTML extraction, maths, saved places
tests/test_music.py         Music: query parsing, field matching, list formatting, queue and settings
tests/test_genome.py        Genome: GenBank parsing, translation, filter syntax, table helpers, go-to
tests/test_teletext.py      Teletext: the Viewdata stream interpreter, Mode 7 row decoder, helpers
tests/test_terminal.py      Terminal: escape-sequence emulator, key mapping, pty sessions, drawing
tests/test_builder.py       Builder projects, code generation, the debugger and the IDE windows
tests/conftest.py           picks real Tk or the stub before retroui is imported
tests/tkstub.py             permissive stand-in for tkinter (no Tk or display needed)
tests/render_preview.py     renders approximate PNG previews of each theme via the stub + Pillow
.github/workflows/ci.yml    GitHub Actions: pytest under Xvfb with real Tk, stub run, build check
```

## macOS apps and icons

`retroui.macapp` turns a script into a double-clickable macOS `.app` with its
own icon (Finder, Dock, Launchpad, Spotlight), using only the standard
library. Icons can be a PNG (ideally 1024x1024), an `.icns`, a drawing
function, or pixel art:

```python
ICON = ru.Icon.pixel_art([
    ".KKKK.",
    "KWWWWK",
    "KWKKWK",
    "KWWWWK",
    ".KKKK.",
], {"K": (0, 0, 0), "W": (255, 255, 255)}, plate=((90, 120, 200), (40, 60, 140)))

app = ru.RetroApp(icon=ICON)        # window / Dock icon while running
app.on_open_files(open_paths)       # files dropped on the Dock icon

if ru.handle_app_args(sys.argv[1:], __file__, name="My App", icon=ICON,
                      documents=[("Text file", ["txt"])]):
    sys.exit()                      # handled --build-app [DIR] / --icon-png SIZE
```

or, for any script, `python3 -m retroui.macapp myapp.py --name "My App" --icon
icon.png`. The demos all take `--build-app [DIR]` (e.g. `python3
demo_solitaire.py --build-app ~/Applications`).

The bundle carries a copy of the interpreter's small `Python.app` launcher, so
the Dock and menu bar show the app's own name and icon rather than "Python".
By default the app runs the script where it is (edits take effect without a
rebuild); `--standalone` copies the script and retroui into the bundle.
Scripts with a `# /// script` header run through `uv run --script`. Output of
an app started from Finder goes to `~/Library/Logs/<name>.log`. Apps without
an icon get the default RetroUI one.

## Installing and testing

```sh
pip install .              # or: pip install -e ".[test]" for development
pytest                     # real Tk if a display is available, else the stub
RETROUI_STUB=1 pytest      # force the stub
xvfb-run -a pytest         # real Tk on a headless Linux box (what CI does)
```

Set `RETROUI_REQUIRE_TK=1` to make the tests fail instead of silently falling
back to the stub when Tk or the display is missing. The tests check for
Python errors and layout invariants only; run `demo.py` to see how things look.

## Notes and limitations

* Themed windows are borderless Tk windows with the frame drawn by the theme,
  so the OS window manager does not know about them (no Dock/taskbar entry per
  window, no native minimise). Use `native=True` where that matters.
* The framework was developed without access to a display; run `demo.py` and
  report any platform-specific rendering quirks (especially on macOS, where
  Tk's overrideredirect windows and focus handling vary by Tk version).
