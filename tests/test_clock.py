"""The Clock demo: telling the time, alarms, sounds, every face drawn, and the window."""

import datetime
import io
import pathlib
import sys
import wave

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_clock as ck  # noqa: E402

D = datetime.datetime


class Rec:
    """A canvas that just records what is drawn (coordinates and text)."""

    def __init__(self):
        self.ops = []

    def delete(self, *a):
        self.ops.clear()

    def __getattr__(self, name):
        if name.startswith("create_"):
            def rec(*a, **k):
                self.ops.append((name[7:], ck_flat(a), k))
                return len(self.ops)
            return rec
        return lambda *a, **k: None

    def texts(self):
        return [k.get("text") for kind, a, k in self.ops if kind == "text"]


def ck_flat(args):
    out = []
    for a in args:
        out += ck_flat(a) if isinstance(a, (list, tuple)) else [a]
    return out


# ---- telling the time -------------------------------------------------------------------------

def test_display_hour_and_digits():
    assert ck.display_hour(D(2026, 1, 1, 0, 5), False) == 12 and ck.display_hour(D(2026, 1, 1, 13, 5), False) == 1
    assert ck.display_hour(D(2026, 1, 1, 13, 5), True) == 13 and ck.display_hour(D(2026, 1, 1, 12, 0), False) == 12
    assert ck.am_pm(D(2026, 1, 1, 11, 59)) == "AM" and ck.am_pm(D(2026, 1, 1, 12, 0)) == "PM"
    assert ck.clock_digits(D(2026, 1, 1, 7, 5, 9), False, True) == [" ", "7", "0", "5", "0", "9"]
    assert ck.clock_digits(D(2026, 1, 1, 19, 5, 9), False, False) == [" ", "7", "0", "5"]
    assert ck.clock_digits(D(2026, 1, 1, 19, 5, 9), True, False) == ["1", "9", "0", "5"]
    assert ck.clock_digits(D(2026, 1, 1, 7, 5, 9), True, True) == ["0", "7", "0", "5", "0", "9"]
    assert ck.clock_digits(D(2026, 1, 1, 22, 45, 31), False, True) == ["1", "0", "4", "5", "3", "1"]


def test_the_colon_never_blinks_and_seconds_start_off(root):
    for sec in range(0, 60, 7):
        assert ck.Ctx(D(2026, 1, 1, 10, 8, sec)).colon is True
        assert ck.Ctx(D(2026, 1, 1, 10, 8, sec), ringing=True).colon is True
    w = make_window()
    assert w.seconds is False and ck.ru.load_config().get("clock_seconds") is None
    pal = ck.PALETTES["led"]

    def lit(seconds):
        c = Rec()
        ck.STYLE_BY_KEY["led"].draw(c, ck.Ctx(D(2026, 1, 1, 10, 8, 42), h24=False, seconds=seconds))
        return len([k for kind, a, k in c.ops if k.get("fill") == pal["on"]])

    assert lit(False) == 2 + 6 + 6 + 7 + 2            # "1" "0" "0" "8" and the steady colon dots
    assert lit(True) == lit(False) + 4 + 5 + 2        # "4" "2" and the seconds colon, only if asked


def test_date_text():
    assert ck.date_text(D(2026, 12, 17)) == "Thursday, December 17, 2026"
    assert ck.date_text(D(2026, 3, 5)) == "Thursday, March 5, 2026"


def test_hand_angles():
    assert ck.hand_angles(D(2026, 1, 1, 3, 0, 0)) == (90.0, 0.0, 0.0)
    h, m, s = ck.hand_angles(D(2026, 1, 1, 6, 30, 0))
    assert (h, m, s) == (195.0, 180.0, 0.0)               # the hour hand is half way from 6 to 7
    h, m, s = ck.hand_angles(D(2026, 1, 1, 12, 0, 30))
    assert s == 180.0 and abs(m - 3.0) < 1e-9             # the minute hand creeps with the seconds
    assert ck.hand_angles(D(2026, 1, 1, 15, 0, 0))[0] == 90.0           # 24-hour clocks wrap to 12
    assert ck.hand_angles(D(2026, 1, 1, 0, 0, 0, 500000))[2] == 3.0     # sweeps smoothly


def test_time_in_words():
    cases = [((15, 0), "It's three o'clock"), ((15, 1), "It's three o'clock"), ((14, 59), "It's three o'clock"),
             ((15, 15), "It's quarter past three"), ((15, 30), "It's half past three"),
             ((15, 40), "It's twenty to four"), ((15, 45), "It's quarter to four"),
             ((12, 0), "It's noon"), ((0, 0), "It's midnight"), ((23, 59), "It's midnight"),
             ((6, 3), "It's five past six"), ((11, 56), "It's five to twelve"), ((11, 58), "It's noon"),
             ((17, 33), "It's twenty-five to six")]
    for (h, m), want in cases:
        assert ck.time_in_words(D(2026, 1, 1, h, m)) == want, (h, m)
    assert ck.time_in_words_lines(D(2026, 1, 1, 15, 15)) == ("It's quarter past", "three")
    assert ck.time_in_words_lines(D(2026, 1, 1, 12, 0)) == ("It's", "noon")
    assert ck.time_in_words_lines(D(2026, 1, 1, 9, 0)) == ("It's", "nine o'clock")


def test_binary_columns():
    cols = ck.bcd_columns(D(2026, 1, 1, 10, 8, 42), True)
    assert [d for d, _ in cols] == [1, 0, 0, 8, 4, 2]
    assert cols[3][1] == [True, False, False, False] and cols[4][1] == [False, True, False, False]
    assert cols[5][1] == [False, False, True, False] and cols[0][1] == [False, False, False, True]
    assert [d for d, _ in ck.bcd_columns(D(2026, 1, 1, 15, 9, 9), False)][:2] == [0, 3]


def test_pendulum_and_alarm_hand():
    assert ck.pendulum_angle(0) == 0 and abs(ck.pendulum_angle(0.5, 9, 2) - 9) < 1e-9
    assert abs(ck.pendulum_angle(1.0, 9, 2)) < 1e-9 and abs(ck.pendulum_angle(1.5, 9, 2) + 9) < 1e-9
    assert ck.alarm_hand_angle(D(2026, 1, 1, 7, 30)) == 225.0 and ck.alarm_hand_angle(D(2026, 1, 1, 19, 30)) == 225.0
    assert ck.alarm_hand_angle(D(2026, 1, 1, 0, 0)) == 0.0


# ---- typing times -----------------------------------------------------------------------------------

def test_parse_time():
    good = {"7:05": "07:05", "07:05": "07:05", "19:30": "19:30", "1930": "19:30", "730": "07:30",
            "7": "07:00", "7 am": "07:00", "7:30 pm": "19:30", "7.30pm": "19:30", "12 am": "00:00",
            "12 pm": "12:00", "12:30 am": "00:30", "11p": "23:00", "  9:15  ": "09:15", "0:00": "00:00"}
    for text, want in good.items():
        assert ck.parse_time(text) == want, text
    for bad in ("", "abc", "25:00", "7:60", "13 pm", "0 am", "7:xx", "-5", "1:2:3", "99"):
        assert ck.parse_time(bad) is None, bad


def test_time_helpers():
    assert ck.valid_time("07:05") and ck.valid_time("23:59") and ck.valid_time("00:00")
    for bad in ("7:05", "24:00", "07:60", "0705", None, 705, "ab:cd"):
        assert not ck.valid_time(bad), bad
    assert ck.format_alarm_time("19:30", False) == "7:30 PM" and ck.format_alarm_time("00:05", False) == "12:05 AM"
    assert ck.format_alarm_time("12:00", False) == "12:00 PM" and ck.format_alarm_time("07:05", True) == "07:05"
    assert ck.days_text(()) == "Once" and ck.days_text(range(7)) == "Every day"
    assert ck.days_text((4, 3, 2, 1, 0)) == "Weekdays" and ck.days_text((6, 5)) == "Weekends"
    assert ck.days_text((0, 2, 4)) == "Mon Wed Fri"


# ---- alarms ------------------------------------------------------------------------------------------

def test_alarm_validation_and_saving():
    a = ck.Alarm("7:00", "x", (9, 1, 1, "z"), 1, "nonsense", 7, "weird", "soon")
    assert a.time == "07:00" and a.days == (1,) and a.sound == "bell" and a.snooze == 5
    assert a.kind == "alarm" and a.due is None
    b = ck.Alarm("19:45", "Dinner", (0, 4), True, "chime", 10)
    b.last_fired = "2026-12-17 19:45"
    c = ck.Alarm.from_dict(b.to_dict())
    assert c.to_dict() == b.to_dict() and c.last_fired == b.last_fired
    assert ck.Alarm.from_dict("junk") is None and ck.Alarm.from_dict({}).time == "07:00"
    assert ck.Alarm.from_dict({"days": None}).days == ()


def test_next_fire():
    now = D(2026, 12, 17, 10, 0, 0)                          # a Thursday
    assert ck.Alarm("11:30").next_fire(now) == D(2026, 12, 17, 11, 30)
    assert ck.Alarm("09:00").next_fire(now) == D(2026, 12, 18, 9, 0)           # already passed: tomorrow
    assert ck.Alarm("10:00").next_fire(now) == D(2026, 12, 18, 10, 0)          # this very minute: done
    assert ck.Alarm("09:00", days=(0, 1, 2, 3, 4)).next_fire(now) == D(2026, 12, 18, 9, 0)
    assert ck.Alarm("09:00", days=(0, 1, 2, 3, 4)).next_fire(D(2026, 12, 18, 10, 0)) == D(2026, 12, 21, 9, 0)  # Fri -> Mon
    assert ck.Alarm("09:00", days=(5,)).next_fire(now) == D(2026, 12, 19, 9, 0)
    assert ck.Alarm("11:00", days=(3,)).next_fire(now) == D(2026, 12, 17, 11, 0)
    assert ck.Alarm("09:00", days=(3,)).next_fire(now) == D(2026, 12, 24, 9, 0)    # next Thursday
    assert ck.Alarm("11:00", enabled=False).next_fire(now) is None
    t = ck.Alarm(kind="timer", due=now.timestamp() + 90)
    assert t.next_fire(now) == D(2026, 12, 17, 10, 1, 30)
    assert ck.Alarm(kind="timer", due=now.timestamp() - 60).next_fire(now) is None
    s = ck.Alarm("09:00")
    s.snoozed_until = now.timestamp() + 300
    assert s.next_fire(now) == D(2026, 12, 17, 10, 5)


def test_is_due():
    a = ck.Alarm("07:30", days=(0, 1, 2, 3, 4))
    mon = D(2026, 12, 14, 7, 30, 5)
    assert a.is_due(mon) and not a.is_due(D(2026, 12, 14, 7, 31)) and not a.is_due(D(2026, 12, 14, 7, 29, 59))
    assert not a.is_due(D(2026, 12, 19, 7, 30))                           # a Saturday
    a.last_fired = "2026-12-14 07:30"
    assert not a.is_due(mon)                                              # it already rang this minute
    assert a.is_due(D(2026, 12, 15, 7, 30))                               # and rings again tomorrow
    assert ck.Alarm("07:30", days=()).is_due(D(2026, 12, 19, 7, 30))      # "once" rings on any day
    assert not ck.Alarm("07:30", enabled=False).is_due(mon)
    t = ck.Alarm(kind="timer", due=1000.0)
    assert not t.is_due(D.fromtimestamp(999)) and t.is_due(D.fromtimestamp(1000))
    s = ck.Alarm("07:30")
    s.snoozed_until = D(2026, 12, 14, 8, 0).timestamp()
    assert not s.is_due(D(2026, 12, 14, 7, 59)) and s.is_due(D(2026, 12, 14, 8, 0, 1))
    assert s.is_due(D(2026, 12, 14, 8, 0, 1)) and not s.is_due(D(2026, 12, 14, 7, 30))   # the snooze rules


def test_manager_fires_once_alarms_and_timers_and_keeps_repeaters():
    m = ck.AlarmManager()
    once = m.add(ck.Alarm("07:30", "once"))
    daily = m.add(ck.Alarm("07:30", "daily", days=tuple(range(7))))
    timer = m.add_timer(5, D(2026, 12, 14, 7, 25), "tea")
    now = D(2026, 12, 14, 7, 30, 0)
    rang = m.check(now)
    assert {a.label for a in rang} == {"once", "daily", "tea"}
    assert not once.enabled and daily.enabled and timer not in m.alarms       # once off, daily stays, timer gone
    assert m.check(D(2026, 12, 14, 7, 30, 30)) == []                          # not twice in the same minute
    assert [a.label for a in m.check(D(2026, 12, 15, 7, 30))] == ["daily"]


def test_snooze_flow():
    m = ck.AlarmManager()
    a = m.add(ck.Alarm("07:30", "up", snooze=10))
    now = D(2026, 12, 14, 7, 30, 0)
    assert m.check(now) == [a] and not a.enabled
    m.snooze(a, now)
    assert a.enabled and a.snoozed_until == now.timestamp() + 600
    assert m.check(D(2026, 12, 14, 7, 39, 59)) == []
    assert m.check(D(2026, 12, 14, 7, 40, 0)) == [a] and not a.enabled and a.snoozed_until is None
    t = m.add_timer(1, now, "t")
    m.check(D.fromtimestamp(t.due))
    assert t not in m.alarms
    m.snooze(t, D.fromtimestamp(t.due), minutes=2)                          # a ringing timer can be snoozed too
    assert t in m.alarms and t.enabled


def test_next_alarm_is_the_soonest():
    m = ck.AlarmManager()
    now = D(2026, 12, 17, 10, 0)
    assert m.next_alarm(now) == (None, None)
    late = m.add(ck.Alarm("20:00", "late"))
    soon = m.add(ck.Alarm("11:00", "soon"))
    off = m.add(ck.Alarm("10:30", "off", enabled=False))
    assert m.next_alarm(now) == (soon, D(2026, 12, 17, 11, 0))
    m.add_timer(5, now, "timer")
    assert m.next_alarm(now)[0].label == "timer"


def test_alarms_are_saved(tmp_path):
    path = str(tmp_path / "alarms.json")
    m = ck.AlarmManager(path)
    m.add(ck.Alarm("07:30", "up", (0, 1)))
    m.add(ck.Alarm("22:00", "bed", sound="chime"))
    again = ck.AlarmManager(path).load()
    assert [(a.time, a.label, a.days, a.sound) for a in again.alarms] == [
        ("07:30", "up", (0, 1), "bell"), ("22:00", "bed", (), "chime")]
    m.remove(m.alarms[0])
    assert len(ck.AlarmManager(path).load().alarms) == 1
    open(path, "w").write("not json")
    assert ck.AlarmManager(path).load().alarms == []                       # a damaged file is just empty
    open(path, "w").write('[1, "x", {"time": "08:00"}]')
    assert [a.time for a in ck.AlarmManager(path).load().alarms] == ["08:00"]


def test_describe():
    assert ck.Alarm("07:30", "Wake up", (0, 1, 2, 3, 4)).describe(True) == "07:30  Weekdays  Wake up"
    assert ck.Alarm("19:00", "", ()).describe(False) == "7:00 PM  Once"
    t = ck.Alarm(label="tea", kind="timer", due=D(2026, 12, 14, 7, 5, 9).timestamp())
    assert t.describe() == "Timer  07:05:09  tea"


# ---- sounds --------------------------------------------------------------------------------------------

def test_every_sound_is_made():
    for name, _ in ck.SOUNDS:
        if name == "silent":
            assert ck.synth(name) == []
            continue
        samples = ck.synth(name)
        assert len(samples) > ck.RATE and max(abs(v) for v in samples) > 0.05, name
        assert max(abs(v) for v in samples) < 1.3, name
        w = wave.open(io.BytesIO(ck.wav_bytes(samples)))
        assert (w.getnchannels(), w.getsampwidth(), w.getframerate()) == (1, 2, ck.RATE)
        assert w.getnframes() == len(samples)


def test_strikes_get_longer_and_wavs_never_clip():
    one, three, twelve = (len(ck.synth("strike", n)) for n in (1, 3, 12))
    assert one < three < twelve and len(ck.synth("strike", 99)) == twelve and len(ck.synth("strike", 0)) == one
    loud = [3.0, -3.0, 1.0]
    w = wave.open(io.BytesIO(ck.wav_bytes(loud)))
    import struct
    vals = struct.unpack("<3h", w.readframes(3))
    assert max(abs(v) for v in vals) <= 30000 and vals[0] > 0 > vals[1]
    assert ck.wav_bytes([])[:4] == b"RIFF"


def test_player_commands():
    only = lambda *names: (lambda n: "/bin/" + n if n in names else None)       # noqa: E731
    assert ck.player_command("darwin", "/t/a.wav", only("afplay")) == ["afplay", "/t/a.wav"]
    assert ck.player_command("darwin", "/t/a.wav", only()) is None
    assert ck.player_command("linux", "/t/a.wav", only("paplay", "aplay")) == ["paplay", "/t/a.wav"]
    assert ck.player_command("linux", "/t/a.wav", only("aplay")) == ["aplay", "-q", "/t/a.wav"]
    assert ck.player_command("linux", "/t/a.wav", only("ffplay"))[0] == "ffplay"
    assert ck.player_command("linux", "/t/a.wav", only()) is None
    assert ck.player_command("freebsd", "/t/a.wav", only("afplay")) is None


def test_player_without_a_player_or_silent():
    p = ck.Player("linux", which=lambda n: None)
    assert p.play("bell") is False and not p.playing()
    assert p.play("silent") is False
    path = p.path_for("chime")
    assert open(path, "rb").read(4) == b"RIFF" and path == p.path_for("chime")
    assert p.path_for("strike", 3).endswith("strike3.wav") and p.path_for("strike", 5) != p.path_for("strike", 3)
    p.stop()


# ---- every face is drawn ------------------------------------------------------------------------------------

def ctx(**kw):
    base = dict(now=D(2026, 12, 17, 10, 8, 42, 300000), h24=False, seconds=True, date=True,
                next_alarm=D(2026, 12, 18, 7, 30), any_alarm=True, ringing=False, t=1.3)
    base.update(kw)
    return ck.Ctx(**base)


def test_styles_are_complete():
    keys = [s.key for s in ck.STYLES]
    assert len(keys) == len(set(keys)) == 11
    assert [s.group for s in ck.STYLES].count("digital") == 6 and [s.group for s in ck.STYLES].count("analog") == 5
    assert {"led", "lcd", "vfd", "flip", "binary", "words", "alarm", "grandfather", "station", "roman",
            "modern"} == set(keys)
    assert ck.DEFAULT_STYLE in ck.STYLE_BY_KEY and all(s.title and s.size[0] > 200 for s in ck.STYLES)


def test_every_face_draws_inside_its_canvas():
    variants = [dict(), dict(h24=True, seconds=False), dict(ringing=True, t=0.1), dict(ringing=True, t=0.31),
                dict(next_alarm=None, any_alarm=False, date=False), dict(now=D(2026, 1, 1, 0, 0, 0)),
                dict(now=D(2026, 1, 1, 23, 59, 59, 900000)), dict(now=D(2026, 6, 30, 12, 0, 0))]
    for style in ck.STYLES:
        if style.key == "flip":
            continue
        w, h = style.size
        for kw in variants:
            c = Rec()
            style.draw(c, ctx(**kw))
            assert len(c.ops) >= 5, (style.key, kw)
            for kind, coords, k in c.ops:
                nums = [v for v in coords if isinstance(v, (int, float))]
                if kind == "text":
                    nums = nums[:2]
                xs, ys = nums[0::2], nums[1::2]
                assert all(-60 <= x <= w + 60 for x in xs) and all(-60 <= y <= h + 60 for y in ys), \
                    (style.key, kind, coords[:6])


def test_the_faces_say_the_right_things():
    t = lambda key, **kw: " ".join(str(x) for x in (lambda c: (ck.STYLE_BY_KEY[key].draw(c, ctx(**kw)), c.texts())[1])(Rec()))  # noqa: E731
    led = t("led")
    assert "AM" in led and "ALARM 7:30 AM" in led and "THURSDAY, DECEMBER 17, 2026" in led
    assert "PM" not in t("led", h24=True) and "ALARM 07:30" in t("led", h24=True)
    assert "RING!" in t("led", ringing=True, t=0.0) and "ALARM" not in t("led", ringing=True, t=0.0)
    assert "THURSDAY" not in t("lcd", date=False)
    assert "It's ten past" in t("words") and "ten" in t("words")
    assert "XII" in t("roman") and "IIII" in t("roman") and "12" in t("alarm") and "ALARM" in t("alarm")
    assert "17" in t("modern") and "17" not in t("modern", date=False)
    cols = t("binary")
    assert all(x in cols for x in "8421") and "HOURS" in cols and "SECONDS" in cols
    assert "SECONDS" not in t("binary", seconds=False)


def test_segment_digits():
    assert set(ck.SEGS) == set("0123456789 ") and ck.SEGS["8"] == "abcdefg" and ck.SEGS["1"] == "bc"
    polys = ck.seg_polys(0, 0, 70, 120, 14)
    assert sorted(polys) == list("abcdefg")
    assert all(len(p) == 12 for p in polys.values())                       # six corners each
    pal = ck.PALETTES["led"]
    for ch in "0123456789":
        c = Rec()
        ck.draw_segment_digit(c, 0, 0, 70, 120, 14, ch, pal)
        lit = [k for kind, a, k in c.ops if k.get("fill") == pal["on"]]
        assert len(lit) == len(ck.SEGS[ch]), ch


def test_flip_frames_and_cards():
    assert ck.flip_frame("3", "4", None, 5.0) == (("4", "4"), None, 0.0)
    assert ck.flip_frame("4", "4", 1.0, 1.1) == (("4", "4"), None, 0.0)
    assert ck.flip_frame("3", "4", 1.0, 1.0 + ck.FLIP_SECS) == (("4", "4"), None, 0.0)
    shown, flap, p = ck.flip_frame("3", "4", 1.0, 1.0 + ck.FLIP_SECS * 0.25)
    assert shown == ("4", "3") and flap == "top" and abs(p - 0.5) < 1e-9
    shown, flap, p = ck.flip_frame("3", "4", 1.0, 1.0 + ck.FLIP_SECS * 0.75)
    assert shown == ("4", "3") and flap == "bottom" and abs(p - 0.5) < 1e-9
    top, bottom = Rec(), Rec()
    ck.draw_flip_card(top, bottom, 104, 168, ("7", "7"))
    assert "7" in top.texts() and "7" in bottom.texts()
    top, bottom = Rec(), Rec()
    ck.draw_flip_card(top, bottom, 104, 168, ("8", "3"), "top", 0.5)
    assert top.texts() == ["8"] and bottom.texts() == ["3"]
    flap = [a for kind, a, k in top.ops if kind == "rectangle" and k.get("fill") == ck.CARD_FLAP]
    assert len(flap) == 1
    top, bottom = Rec(), Rec()
    ck.draw_flip_card(top, bottom, 104, 168, (" ", " "))                    # a blank card: no numeral
    assert top.texts() == [] and bottom.texts() == []


# ---- the window --------------------------------------------------------------------------------------------------

def make_window(alarms=None):
    app = ck.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    player = ck.Player("none", which=lambda n: None)                         # never plays anything
    return ck.ClockWindow(app, alarms or ck.AlarmManager(), player)


def test_every_style_can_be_chosen(root):
    w = make_window()
    for style in ck.STYLES:
        w.set_style(style.key)
        assert w.style_key == style.key
        w.last_sig = None
        w.tick()
    assert ck.ru.load_config()["clock_style"] == ck.STYLES[-1].key
    w.set_style("flip")
    w.tick()
    assert [c["cur"] for c in w.flip.cards] != [None] * 4


def test_options_are_remembered(root):
    w = make_window()
    for key, cfg in (("h24", "clock_24h"), ("seconds", "clock_seconds"), ("date", "clock_date"),
                     ("chime", "clock_chime")):
        before = ck.ru.load_config().get(cfg)
        w.vars[key].set(0 if w.vars[key].get() else 1)
        w.set_options()
        assert ck.ru.load_config()[cfg] is bool(w.vars[key].get())
    w2 = make_window()
    assert (w2.h24, w2.seconds, w2.date, w2.chime) == (w.h24, w.seconds, w.date, w.chime)


def test_an_alarm_rings_and_can_be_snoozed_and_stopped(root):
    m = ck.AlarmManager()
    w = make_window(m)
    now = D.now().replace(second=0, microsecond=0)
    a = m.add(ck.Alarm(now.strftime("%H:%M"), "wake up", sound="silent", snooze=5))
    w.each_second(now.replace(second=1))
    assert w.ringing is not None and w.ringing["alarm"] is a
    assert "wake up" in w.banner_text.get() and w.snooze_btn.cget("text") == "Snooze 5 min"
    assert w.make_ctx().ringing and w.make_ctx().label == "wake up"
    w.tick()                                                                 # draws while ringing
    w.snooze()
    assert w.ringing is None and a.snoozed_until is not None and a.enabled
    assert "Snoozed until" in w.status.get()
    due = D.fromtimestamp(a.snoozed_until + 1)
    w.each_second(due)                                                       # the snooze is up
    assert w.ringing is not None and a.snoozed_until is None and not a.enabled
    w.stop_ringing()
    assert w.ringing is None and not w.waiting


def test_two_alarms_at_once_ring_one_after_the_other(root):
    m = ck.AlarmManager()
    w = make_window(m)
    now = D.now().replace(second=1, microsecond=0)
    m.add(ck.Alarm(now.strftime("%H:%M"), "first", sound="silent"))
    m.add(ck.Alarm(now.strftime("%H:%M"), "second", sound="silent"))
    w.each_second(now)
    assert w.ringing["alarm"].label == "first" and [a.label for a in w.waiting] == ["second"]
    w.stop_ringing()
    assert w.ringing["alarm"].label == "second" and not w.waiting
    w.stop_ringing()
    assert w.ringing is None


def test_an_alarm_nobody_answers_is_missed(root):
    m = ck.AlarmManager()
    w = make_window(m)
    now = D.now().replace(second=1, microsecond=0)
    m.add(ck.Alarm(now.strftime("%H:%M"), "ignored", sound="silent"))
    w.each_second(now)
    w.ringing["started"] -= ck.RING_SECONDS + 1
    w.keep_ringing()
    assert w.ringing is None and "Missed: ignored" in w.status.get()


def test_the_window_beeps_when_there_is_no_player(root):
    m = ck.AlarmManager()
    w = make_window(m)
    beeps = []
    w.win.bell = lambda *a, **k: beeps.append(1)
    now = D.now().replace(second=1, microsecond=0)
    m.add(ck.Alarm(now.strftime("%H:%M"), "beep", sound="bell"))
    w.each_second(now)
    w.keep_ringing()
    assert beeps                                                            # the computer's own beep stands in
    w.stop_ringing()


def test_timer_and_status_line(root):
    m = ck.AlarmManager()
    w = make_window(m)
    w.each_second(D.now())
    assert "No alarms" in w.status.get()
    m.add_timer(5, D.now(), "tea")
    w.alarms_changed()
    assert "tea" in w.status.get() and "min" in w.status.get()
    m.add(ck.Alarm("23:59", "bed"))
    w.alarms_changed()
    assert w.next_info[0].label == "tea"                                    # the timer is sooner


def test_hourly_chime(root):
    played = []
    m = ck.AlarmManager()
    w = make_window(m)
    w.player.play = lambda name, strikes=1: played.append((name, strikes)) or True
    w.chime = True
    w.each_second(D(2026, 12, 17, 15, 0, 0))
    assert played == [("strike", 3)]
    w.each_second(D(2026, 12, 17, 15, 0, 0))
    assert len(played) == 1                                                 # once an hour
    w.each_second(D(2026, 12, 17, 0, 0, 0))
    assert played[-1] == ("strike", 12)
    w.chime = False
    w.each_second(D(2026, 12, 17, 16, 0, 0))
    assert len(played) == 2
    w.chime = True
    w.each_second(D(2026, 12, 17, 16, 0, 1))                                # not on the hour exactly
    assert len(played) == 2


def test_the_alarms_window(root):
    m = ck.AlarmManager()
    m.add(ck.Alarm("07:30", "up", (0, 1, 2, 3, 4)))
    m.add(ck.Alarm("22:00", "bed", enabled=False))
    w = make_window(m)
    w.show_alarms()
    aw = w.alarms_window
    assert aw is not None and len(aw.items) == 2
    w.show_alarms()
    assert w.alarms_window is aw                                            # one window only
    aw.box.widget.curselection = lambda: (1,)
    aw.toggle()
    assert m.alarms[1].enabled and w.next_info[0] is not None
    aw.delete()
    assert len(m.alarms) == 1 and m.alarms[0].label == "up"
    aw.win.destroy = lambda: None                                           # (the test Tk can't destroy windows)
    aw.close()
    assert w.alarms_window is None
