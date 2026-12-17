"""The Task Manager demo: parsing ps / tasklist, CPU from time deltas, sorting,
filtering, ending tasks, and a window smoke test."""

import os
import pathlib
import signal
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_taskmgr as tm  # noqa: E402

LINUX_PS = """    1     0 root     00:00:01  1336 systemd
  200     1 alice    00:01:30 20480 python3
  201   200 alice    1-02:03:04  4096 bash
"""
MAC_PS = """    1     0 root      0:03.50  12000 /sbin/launchd
  512     1 alice    10:20.30 204800 /Applications/Google Chrome.app/Contents/MacOS/Google Chrome Helper
  777     1 alice     1:00:00.5   2048 /usr/bin/ssh-agent
"""
TASKLIST = '''"System Idle Process","0","Services","0","8 K"
"chrome.exe","4242","Console","1","123,456 K"
"notepad.exe","99","Console","1","9,876 K"
'''


class FakeClock:
    def __init__(self):
        self.t = 0.0

    def __call__(self):
        return self.t


def make_sampler(outputs, cores=4, posix=True):
    """A Sampler fed a list of ps outputs, one per sample, on a clock we control."""
    clock, outs = FakeClock(), list(outputs)
    s = tm.Sampler(run=lambda cmd: outs.pop(0), clock=clock, posix=posix, cores=cores)
    return s, clock


def ps_line(pid, secs, name="prog", user="alice", rss_kb=1024):
    m, sec = divmod(secs, 60)
    return "%5d     1 %-8s %02d:%05.2f %6d %s\n" % (pid, user, m, sec, rss_kb, name)


# ---- parsing ---------------------------------------------------------------------------

def test_parse_cputime():
    assert tm.parse_cputime("00:00:01") == 1
    assert tm.parse_cputime("0:03.50") == 3.5
    assert tm.parse_cputime("10:20.30") == 620.3
    assert tm.parse_cputime("1:00:00.5") == 3600.5
    assert tm.parse_cputime("1-02:03:04") == 86400 + 2 * 3600 + 3 * 60 + 4


def test_parse_ps_linux():
    procs = tm.parse_ps(LINUX_PS)
    assert [p.pid for p in procs] == [1, 200, 201]
    p = procs[1]
    assert (p.ppid, p.user, p.name, p.rss, p.cputime, p.cpu) == (1, "alice", "python3", 20480 * 1024, 90, None)
    assert procs[2].cputime == 86400 + 2 * 3600 + 3 * 60 + 4


def test_parse_ps_mac_names_come_from_the_path():
    procs = tm.parse_ps(MAC_PS)
    assert [p.name for p in procs] == ["launchd", "Google Chrome Helper", "ssh-agent"]
    assert procs[1].rss == 204800 * 1024 and procs[1].cputime == 620.3


def test_parse_ps_maps_numeric_users():
    text = "  10     1   501 00:00:01  100 /usr/bin/thing\n  11     1     0 00:00:02  200 launchd\n"
    procs = tm.parse_ps(text, lookup=lambda uid: {"501": "alice", "0": "root"}[uid])
    assert [p.user for p in procs] == ["alice", "root"]
    assert tm.username(0) in ("root", "0")                    # the real lookup works too
    assert tm.username(999999) == "999999"                    # unknown ids stay numbers
    assert tm.parse_ps("  5  1 bob 00:00:01  1 x\n")[0].user == "bob"      # names pass through


def test_my_processes_are_recognised():
    if not tm.POSIX:
        return
    s = tm.Sampler()
    me = tm.current_user()
    mine = [p for p in s.sample() if p.pid == os.getpid()]
    assert mine and mine[0].user == me                          # not cut short like ps's own column


def test_parse_ps_skips_junk():
    text = "garbage line\n  12  1 bob 00:00:00\n   x y z 00:00:01 1 prog\n" + ps_line(7, 5)
    assert [p.pid for p in tm.parse_ps(text)] == [7]
    assert tm.parse_ps("") == []


def test_parse_tasklist():
    procs = tm.parse_tasklist(TASKLIST)
    assert [(p.name, p.pid) for p in procs] == [("System Idle Process", 0), ("chrome.exe", 4242),
                                                ("notepad.exe", 99)]
    assert procs[1].rss == 123456 * 1024 and procs[1].cpu is None and procs[1].cputime is None
    assert tm.parse_tasklist("") == []
    assert tm.parse_tasklist('"only","two"\n') == []


# ---- CPU from time deltas ----------------------------------------------------------------------

def test_cpu_is_work_since_the_last_sample():
    s, clock = make_sampler([ps_line(10, 5.0) + ps_line(11, 1.0),
                             ps_line(10, 6.0) + ps_line(11, 1.0)])
    first = {p.pid: p for p in s.sample()}
    assert first[10].cpu == 0.0 and s.cpu_total == 0.0            # nothing to compare with yet
    clock.t = 2.0                                                  # two seconds later...
    second = {p.pid: p for p in s.sample()}
    assert second[10].cpu == 50.0                                  # ...it used one second
    assert second[11].cpu == 0.0
    assert s.cpu_total == 12.5                                     # 50% of one of 4 cores


def test_new_processes_and_pid_reuse_start_at_zero():
    s, clock = make_sampler([ps_line(10, 30.0), ps_line(10, 1.0) + ps_line(12, 4.0)])
    s.sample()
    clock.t = 1.0
    got = {p.pid: p for p in s.sample()}
    assert got[10].cpu == 0.0           # its CPU time went down: a different process took the pid
    assert got[12].cpu == 0.0           # not seen before


def test_cpu_total_is_capped_at_100():
    s, clock = make_sampler([ps_line(1, 0) + ps_line(2, 0), ps_line(1, 9) + ps_line(2, 9)], cores=2)
    s.sample()
    clock.t = 1.0
    s.sample()
    assert s.cpu_total == 100.0


def test_windows_has_no_cpu():
    s, clock = make_sampler([TASKLIST, TASKLIST], posix=False)
    procs = s.sample()
    assert all(p.cpu is None for p in procs) and s.cpu_total is None
    clock.t = 1.0
    s.sample()
    assert s.cpu_total is None


def test_empty_listing_is_an_error():
    s, _ = make_sampler([""])
    try:
        s.sample()
    except OSError:
        pass
    else:
        raise AssertionError("expected OSError")


def test_sampling_this_machine():
    s = tm.Sampler()
    if not tm.POSIX:
        return
    procs = s.sample()
    assert procs and any(p.pid == os.getpid() for p in procs)
    me = next(p for p in procs if p.pid == os.getpid())
    assert me.rss > 0 and me.user and me.name
    s.sample()
    assert s.cpu_total is not None and 0 <= s.cpu_total <= 100


# ---- sorting and filtering -------------------------------------------------------------------------

def procs():
    P = tm.Proc
    return [P(1, 0, "root", "launchd", 0.5, 100, 1.0), P(20, 1, "alice", "Safari", 30.0, 900, 5.0),
            P(3, 1, "alice", "bash", None, 50, 0.1), P(7, 1, "bob", "chrome", 30.0, 400, 2.0)]


def test_sorting():
    ps = procs()
    assert [p.name for p in tm.sort_procs(ps, "cpu")] == ["Safari", "chrome", "launchd", "bash"]   # busiest first
    assert [p.name for p in tm.sort_procs(ps, "mem")] == ["Safari", "chrome", "launchd", "bash"]
    assert [p.pid for p in tm.sort_procs(ps, "pid")] == [1, 3, 7, 20]
    assert [p.name for p in tm.sort_procs(ps, "name")] == ["bash", "chrome", "launchd", "Safari"]
    assert [p.name for p in tm.sort_procs(ps, "name", True)][0] == "Safari"
    assert [p.user for p in tm.sort_procs(ps, "user")] == ["alice", "alice", "bob", "root"]
    assert [p.pid for p in tm.sort_procs(ps, "cpu", False)][0] == 3         # no figure sorts as zero


def test_filtering():
    ps = procs()
    assert [p.pid for p in tm.filter_procs(ps, "")] == [1, 20, 3, 7]
    assert [p.name for p in tm.filter_procs(ps, "  SAFA ")] == ["Safari"]
    assert [p.name for p in tm.filter_procs(ps, "20")] == ["Safari"]          # matches the PID too
    assert [p.name for p in tm.filter_procs(ps, "", user="alice")] == ["Safari", "bash"]
    assert tm.filter_procs(ps, "zzz") == []


def test_every_column_can_be_sorted():
    assert {c[0] for c in tm.COLUMNS} == set(tm.SORT_KEYS)
    for key in tm.SORT_KEYS:
        tm.sort_procs(procs(), key)


# ---- ending tasks -------------------------------------------------------------------------------------

def test_end_task_sends_the_right_signal():
    sent = []
    ok = tm.end_task(1234, kill=lambda pid, sig: sent.append((pid, sig)), posix=True)
    assert ok == (True, "")
    tm.end_task(1234, force=True, kill=lambda pid, sig: sent.append((pid, sig)), posix=True)
    assert sent == [(1234, signal.SIGTERM), (1234, signal.SIGKILL)]


def test_end_task_failures_are_explained():
    def gone(pid, sig):
        raise ProcessLookupError

    def denied(pid, sig):
        raise PermissionError

    def broken(pid, sig):
        raise OSError("boom")

    assert tm.end_task(5, kill=gone, posix=True) == (False, "That process has already gone.")
    ok, why = tm.end_task(5, kill=denied, posix=True)
    assert not ok and "permission" in why
    ok, why = tm.end_task(5, kill=broken, posix=True)
    assert not ok and "boom" in why
    for pid in (0, 1, -4):                                      # never pid 1 (init / launchd)
        ok, why = tm.end_task(pid, kill=lambda *a: (_ for _ in ()).throw(AssertionError), posix=True)
        assert not ok and why


def test_end_task_on_windows_uses_taskkill():
    seen = []

    def run(cmd):
        seen.append(cmd)
        return "SUCCESS"

    assert tm.end_task(42, run=run, posix=False) == (True, "")
    assert tm.end_task(42, force=True, run=run, posix=False)[0]
    assert seen == [["taskkill", "/PID", "42"], ["taskkill", "/PID", "42", "/F"]]
    assert tm.end_task(42, run=lambda c: "", posix=False)[0] is False


# ---- small things -----------------------------------------------------------------------------------------------

def test_formatting_and_titles():
    assert tm.format_cpu(None) == "–" and tm.format_cpu(0.0) == "0.0"
    assert tm.format_cpu(12.34) == "12.3" and tm.format_cpu(250.0) == "250"
    assert tm.format_bytes(2048).endswith("KB")
    assert tm.window_title("tiger") == "Activity Monitor"
    assert tm.window_title("win31") == "Task List"
    assert tm.window_title("win95") == "Task Manager"


# ---- the window ----------------------------------------------------------------------------------------------------

def test_window(root, real_tk):
    app = tm.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    t = tm.TaskManager(app)
    t.sampler = tm.Sampler(run=lambda cmd: LINUX_PS, posix=True)
    t.tick()
    assert [p.pid for p in t.view.rows][:1] and len(t.view.rows) == 3
    t.sort_by("pid")
    assert t.sort == ("pid", False) and [p.pid for p in t.view.rows] == [1, 200, 201]
    t.sort_by("pid")
    assert t.sort == ("pid", True)
    t.find_var.set("bash")
    t.refill()                               # (real Tk also does this from the variable's trace)
    assert [p.name for p in t.view.rows] == ["bash"]
    t.find_var.set("")
    t.refill()
    t.view.select(200)
    assert t.view.selected_proc().name == "python3"
    t.page_var.set("performance")
    t.show_page()
    t.set_speed("paused")
    assert t.after is None
    t.set_speed("normal")
    if real_tk:
        t.win.destroy()
