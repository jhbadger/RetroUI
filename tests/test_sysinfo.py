"""The About This Computer demo: parsers, formatting, the report, and a window smoke test."""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_sysinfo as ds  # noqa: E402

VM_STAT = """Mach Virtual Memory Statistics: (page size of 16384 bytes)
Pages free:                               12345.
Pages active:                            200000.
Pages inactive:                          190000.
Pages wired down:                        100000.
Pages occupied by compressor:             50000.
"""

MEMINFO = """MemTotal:       16384000 kB
MemFree:         1000000 kB
MemAvailable:    8192000 kB
Buffers:          100000 kB
"""


def test_format_bytes():
    assert ds.format_bytes(0) == "0 bytes" and ds.format_bytes(512) == "512 bytes"
    assert ds.format_bytes(1536) == "1.5 KB"
    assert ds.format_bytes(16 * 1024 ** 3) == "16 GB"
    assert ds.format_bytes(int(1.5 * 1024 ** 4)) == "1.5 TB"
    assert ds.format_bytes(500 * 1024 ** 3) == "500 GB"
    assert ds.format_bytes(5000 * 1024 ** 4) == "5000 TB"


def test_format_duration():
    assert ds.format_duration(10) == "less than a minute"
    assert ds.format_duration(60) == "1 minute"
    assert ds.format_duration(93784) == "1 day, 2 hours, 3 minutes"
    assert ds.format_duration(7200) == "2 hours"
    assert ds.format_duration(-5) == "less than a minute"


def test_parse_meminfo():
    total, used = ds.parse_meminfo(MEMINFO)
    assert total == 16384000 * 1024 and used == 8192000 * 1024
    assert ds.parse_meminfo("nothing here") is None
    old = ds.parse_meminfo("MemTotal: 1000 kB\nMemFree: 100 kB\nBuffers: 100 kB\nCached: 300 kB\n")
    assert old == (1000 * 1024, 500 * 1024)         # no MemAvailable: free + buffers + cache


def test_parse_vm_stat():
    total = 16 * 1024 ** 3
    t, used = ds.parse_vm_stat(VM_STAT, total)
    assert t == total and used == (200000 + 100000 + 50000) * 16384
    assert ds.parse_vm_stat("garbage", total) is None
    assert ds.parse_vm_stat(VM_STAT, 0) is None
    t, used = ds.parse_vm_stat(VM_STAT, 1000)           # never more than the total
    assert used == 1000


def test_parse_os_release_and_boottime():
    assert ds.parse_os_release('NAME="Ubuntu"\nPRETTY_NAME="Ubuntu 22.04.4 LTS"\n') == "Ubuntu 22.04.4 LTS"
    assert ds.parse_os_release("PRETTY_NAME=Arch Linux\n") == "Arch Linux"
    assert ds.parse_os_release("") == ""
    assert ds.parse_boottime("{ sec = 1700000000, usec = 123 } Tue Nov 14") == 1700000000
    assert ds.parse_boottime("nope") is None


def test_run_never_raises():
    assert ds.run("definitely-not-a-command-xyz") == ""
    assert ds.run(sys.executable, "-c", "import sys; sys.exit(3)") == ""
    assert ds.run(sys.executable, "-c", "print('hi')") == "hi"
    assert ds.read_text("/no/such/file") == ""


def test_live_readings_are_sane():
    mem = ds.memory_info()
    if mem:
        assert 0 <= mem[1] <= mem[0]
    disk = ds.disk_info()
    assert disk and 0 <= disk[1] <= disk[0]
    assert ds.disk_info("/no/such/place") is None
    up = ds.uptime_seconds()
    assert up is None or up > 0


def test_system_info_and_report():
    info = ds.system_info(screen=(1440, 900), tk_version="8.6.13", theme="win95")
    facts = dict(info)
    assert facts["Operating System"] and facts["Processor"]
    assert facts["Display"] == "1440 × 900" and facts["Tk"] == "8.6.13"
    assert "win95" in facts["RetroUI"] and "Python" in facts
    labels = [k for k, _ in info]
    assert len(labels) == len(set(labels))
    text = ds.full_report(info)
    assert "Operating System:" in text and "Architecture:" in text
    assert all(line.strip() for line in text.splitlines())
    no_screen = dict(ds.system_info())
    assert "Display" not in no_screen and "Tk" not in no_screen


def test_summaries():
    assert ds.memory_summary((16 * 1024 ** 3, 4 * 1024 ** 3)) == "16 GB (4 GB in use)"
    assert ds.disk_summary((500 * 1024 ** 3, 100 * 1024 ** 3)) == "500 GB (400 GB free)"


def test_window_title_follows_theme():
    assert ds.window_title("system6") == "About This Macintosh"
    assert ds.window_title("tiger") == "About This Macintosh"
    assert ds.window_title("win95") == "System Properties"
    assert ds.window_title("nextstep") == "About This Computer"


def test_window(root, real_tk):
    app = ds.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    sw = ds.SysInfoWindow(app)
    sw.refresh()
    sw.tick()
    assert "Uptime" in sw.row_vars or ds.uptime_seconds() is None
    assert sw.report().startswith("Operating System:")
    if real_tk:
        sw.win.destroy()
