"""Pick the Tk backend before retroui is imported.

Real tkinter is used when it imports and a Tk root can be created (i.e. a
display is available, e.g. under ``xvfb-run``).  Otherwise the stub from
``tkstub.py`` replaces it, so the suite still runs headless.

Environment switches:
  RETROUI_STUB=1          always use the stub
  RETROUI_REQUIRE_TK=1    fail instead of falling back to the stub (CI)
"""

import os
import sys

import pytest

import tkstub


def _choose_backend():
    if os.environ.get("RETROUI_STUB"):
        return None, "RETROUI_STUB is set"
    try:
        import tkinter
    except ImportError as e:
        return None, "tkinter not importable: %s" % e
    try:
        root = tkinter.Tk()
    except tkinter.TclError as e:
        return None, "no display for Tk: %s" % e
    return root, None


_ROOT, _WHY_STUB = _choose_backend()
REAL = _ROOT is not None

if not REAL:
    if os.environ.get("RETROUI_REQUIRE_TK"):
        raise RuntimeError("RETROUI_REQUIRE_TK is set but real Tk is unavailable (%s)" % _WHY_STUB)
    for mod in ("tkinter", "tkinter.font"):
        sys.modules.pop(mod, None)
    tkstub.install_stub()


def pytest_report_header(config):
    if REAL:
        return "retroui: real tkinter, Tk %s" % _ROOT.tk.call("info", "patchlevel")
    return "retroui: stub tkinter (%s)" % _WHY_STUB


@pytest.fixture(scope="session")
def real_tk():
    """True when the tests are running against real Tk."""
    return REAL


@pytest.fixture(scope="session")
def root():
    """The single Tk root shared by the whole session."""
    import tkinter as tk
    r = _ROOT if REAL else tk.Tk()
    if REAL:
        r.withdraw()
    yield r
    if REAL:
        try:
            r.destroy()
        except tk.TclError:
            pass


@pytest.fixture(autouse=True)
def _isolated_config(tmp_path, monkeypatch):
    """Never read or write the real ~/.config/retroui.json from tests."""
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path / "xdg"))
