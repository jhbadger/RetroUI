#!/usr/bin/env python3
"""RetroUI demo: Clock.

A desk clock in eleven styles, with alarms.

* Digital:  red LED (seven-segment), LCD, vacuum-fluorescent (VFD), mechanical
            flip-digit, binary (BCD) and a word clock.
* Analog:   a wind-up twin-bell alarm clock, a grandfather clock with a swinging
            pendulum, a Swiss railway clock, a Roman-numeral wall clock and a
            modern minimal one.

Choose the style from the Clock menu; 12 or 24 hour time, seconds (off to begin with) and the date
are options too, and your choices are remembered.

Alarms (Alarm menu): as many as you like, each with a label, the days it rings
(or just once), a sound (alarm bell, beeper, chimes, buzzer, cuckoo, or silent:
the clock just flashes) and a snooze length.  "Set Timer" counts down from a
number of minutes.  When an alarm goes off the clock shakes its bells (or
flashes), a bar appears with Snooze and Stop buttons, and it rings for up to
two minutes.  "Hourly Chime" strikes the hours like a grandfather clock.  The
alarm hand of the alarm clock points to your next alarm.

The clock has to be running for an alarm to ring.  Sounds are made on the fly
and played with the system's player (afplay on a Mac, paplay or aplay on
Linux, winsound on Windows); with none, the computer's beep is used.

    python3 demo_clock.py [theme]
    python3 demo_clock.py --build-app [DIR]     # macOS "Clock.app"
"""

import datetime
import io
import json
import math
import os
import shutil
import struct
import subprocess
import sys
import tempfile
import time
import tkinter as tk
import wave

import retroui as ru

# app icon: a round clock face
ICON = ru.Icon.pixel_art([
    "................",
    "....KKKKKKKK....",
    "..KKWWWWWWWWKK..",
    ".KWWWWWKWWWWWWK.",
    ".KWWWWWKWWWWWWK.",
    "KWWWWWWKWWWWWWWK",
    "KWWWWWWKWWWWWWWK",
    "KWWWWWWKKKKWWWWK",
    "KWWWWWWWWWWWWWWK",
    "KWWWWWWWWWWWWWWK",
    ".KWWWWWWWWWWWWK.",
    ".KWWWWWWWWWWWWK.",
    "..KKWWWWWWWWKK..",
    "....KKKKKKKK....",
    "................",
    "................",
], {"K": (40, 40, 50), "W": (245, 240, 225)},
    plate=((200, 90, 70), (140, 40, 30)))
APP_OPTIONS = dict(name="Clock", icon=ICON)

DAY_NAMES = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")
SOUNDS = [("bell", "Alarm Bell"), ("beeper", "Digital Beeper"), ("chime", "Chimes"),
          ("buzzer", "Buzzer"), ("cuckoo", "Cuckoo"), ("silent", "Silent (just flash)")]
SNOOZES = (1, 5, 10, 15, 20, 30)
RING_SECONDS = 120               # an alarm rings this long, then counts as missed
TIMER_PRESETS = (1, 5, 10, 15, 30, 60)


# --------------------------------------------------------------------------
# Telling the time (no Tk here, so it can all be tested on its own)
# --------------------------------------------------------------------------
def display_hour(now, h24):
    """The hour as shown: 0-23, or 1-12 on a 12-hour clock."""
    if h24:
        return now.hour
    return now.hour % 12 or 12


def am_pm(now):
    return "AM" if now.hour < 12 else "PM"


def clock_digits(now, h24, seconds):
    """The digits to show, as a list of characters for hh mm (and ss); the
    first hour digit is a space on a 12-hour clock for hours 1-9."""
    h = display_hour(now, h24)
    hh = "%02d" % h if h24 else ("%2d" % h)
    out = [hh[0], hh[1], str(now.minute // 10), str(now.minute % 10)]
    if seconds:
        out += [str(now.second // 10), str(now.second % 10)]
    return out


def date_text(now):
    return now.strftime("%A, %B ") + str(now.day) + now.strftime(", %Y")


def hand_angles(now):
    """Degrees clockwise from 12 for the hour, minute and second hands, moving
    smoothly (the minute hand creeps with the seconds)."""
    s = now.second + now.microsecond / 1e6
    m = now.minute + s / 60.0
    h = (now.hour % 12) + m / 60.0
    return h * 30.0, m * 6.0, s * 6.0


def time_in_words_lines(now):
    """The time in words as two lines: ("It's quarter past", "three"),
    ("It's", "noon"), ("It's", "six o'clock")."""
    nums = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
            "ten", "eleven"]
    m, h = now.minute, now.hour
    if m >= 58 or m <= 2:
        if m >= 58:
            h = (h + 1) % 24
        if h == 0:
            return "It's", "midnight"
        if h == 12:
            return "It's", "noon"
        return "It's", "%s o'clock" % nums[h % 12]
    near = int(round(m / 5.0)) * 5
    hour = (h + 1) % 24 if near > 30 else h
    phrase = {5: "five past", 10: "ten past", 15: "quarter past", 20: "twenty past",
              25: "twenty-five past", 30: "half past", 35: "twenty-five to", 40: "twenty to",
              45: "quarter to", 50: "ten to", 55: "five to"}[near]
    return "It's " + phrase, nums[hour % 12]


def time_in_words(now):
    """'It's quarter past three', 'It's ten to six', 'It's noon'."""
    return " ".join(time_in_words_lines(now))


def bcd_columns(now, h24=True):
    """Binary-coded decimal: [(digit, [bits 8,4,2,1 as booleans])...] for h h m m s s."""
    digits = "%02d%02d%02d" % (display_hour(now, h24), now.minute, now.second)
    return [(int(ch), [bool(int(ch) & b) for b in (8, 4, 2, 1)]) for ch in digits]


def pendulum_angle(t, amplitude=9.0, period=2.0):
    """Degrees from the vertical of a pendulum at time ``t`` seconds."""
    return amplitude * math.sin(2 * math.pi * t / period)


def alarm_hand_angle(when):
    """Where the alarm hand points on a 12-hour dial for a datetime."""
    return ((when.hour % 12) + when.minute / 60.0) * 30.0


# --------------------------------------------------------------------------
# Alarms
# --------------------------------------------------------------------------
class Alarm:
    """An alarm: ``time`` ("HH:MM", 24-hour), the ``days`` it rings (0 is
    Monday; empty means once, the next time that time comes), a ``label``, a
    ``sound`` and a ``snooze`` length.  A ``kind`` "timer" rings once at
    ``due`` (seconds since the epoch)."""

    def __init__(self, time="07:00", label="", days=(), enabled=True, sound="bell",
                 snooze=5, kind="alarm", due=None):
        self.time = time if valid_time(time) else "07:00"
        self.label = str(label)
        self.days = tuple(sorted({d for d in days if d in range(7)}))
        self.enabled = bool(enabled)
        self.sound = sound if sound in dict(SOUNDS) else "bell"
        self.snooze = snooze if snooze in SNOOZES else 5
        self.kind = kind if kind in ("alarm", "timer") else "alarm"
        self.due = due if isinstance(due, (int, float)) else None
        self.last_fired = ""                 # "YYYY-MM-DD HH:MM" it last rang
        self.snoozed_until = None            # seconds since the epoch, while snoozed

    # ---- saving -----------------------------------------------------------------------
    def to_dict(self):
        return dict(time=self.time, label=self.label, days=list(self.days), enabled=self.enabled,
                    sound=self.sound, snooze=self.snooze, kind=self.kind, due=self.due,
                    last_fired=self.last_fired)

    @classmethod
    def from_dict(cls, d):
        if not isinstance(d, dict):
            return None
        a = cls(d.get("time", "07:00"), d.get("label", ""), d.get("days", ()) or (),
                d.get("enabled", True), d.get("sound", "bell"), d.get("snooze", 5),
                d.get("kind", "alarm"), d.get("due"))
        a.last_fired = str(d.get("last_fired", ""))
        return a

    # ---- when -----------------------------------------------------------------------------
    @property
    def hour(self):
        return int(self.time[:2])

    @property
    def minute(self):
        return int(self.time[3:])

    def next_fire(self, now):
        """The next time it will ring (a datetime), or None if it never will."""
        if not self.enabled:
            return None
        if self.snoozed_until is not None and self.snoozed_until > now.timestamp():
            return datetime.datetime.fromtimestamp(self.snoozed_until)
        if self.kind == "timer":
            if self.due is None or self.due < now.timestamp() - 1:
                return None
            return datetime.datetime.fromtimestamp(self.due)
        for ahead in range(0, 8):
            day = (now + datetime.timedelta(days=ahead)).replace(
                hour=self.hour, minute=self.minute, second=0, microsecond=0)
            if day <= now:
                continue
            if not self.days or day.weekday() in self.days:
                return day
        return None

    def is_due(self, now):
        """Should it ring now?"""
        if not self.enabled:
            return False
        stamp = now.timestamp()
        if self.snoozed_until is not None:
            return stamp >= self.snoozed_until
        if self.kind == "timer":
            return self.due is not None and stamp >= self.due
        key = now.strftime("%Y-%m-%d %H:%M")
        return (now.hour == self.hour and now.minute == self.minute and self.last_fired != key
                and (not self.days or now.weekday() in self.days))

    def describe(self, h24=True):
        """A one-line summary for the list: '07:00  Weekdays  Wake up'."""
        if self.kind == "timer":
            when = datetime.datetime.fromtimestamp(self.due).strftime("%H:%M:%S") if self.due else "?"
            return "Timer  %s  %s" % (when, self.label)
        return "%s  %s%s" % (format_alarm_time(self.time, h24), days_text(self.days),
                             ("  " + self.label) if self.label else "")


def valid_time(text):
    """True for a 24-hour 'HH:MM'."""
    if not isinstance(text, str) or len(text) != 5 or text[2] != ":":
        return False
    h, m = text[:2], text[3:]
    return h.isdigit() and m.isdigit() and int(h) < 24 and int(m) < 60


def parse_time(text, h24=True):
    """Read a time typed by a person: '7:05', '07:05', '7.05 pm', '1930', '7 am'.
    Returns 'HH:MM' (24-hour) or None."""
    t = text.strip().lower().replace(".", ":")
    pm = am = False
    for suffix, flag in (("pm", "pm"), ("p", "pm"), ("am", "am"), ("a", "am")):
        if t.endswith(suffix):
            t = t[:-len(suffix)].strip()
            pm, am = flag == "pm", flag == "am"
            break
    if ":" in t:
        h, _, m = t.partition(":")
    elif t.isdigit() and len(t) in (3, 4):
        h, m = t[:-2], t[-2:]
    else:
        h, m = t, "0"
    if not (h.isdigit() and m.isdigit()):
        return None
    h, m = int(h), int(m)
    if pm or am:
        if not 1 <= h <= 12:
            return None
        h = h % 12 + (12 if pm else 0)
    if not (0 <= h < 24 and 0 <= m < 60):
        return None
    return "%02d:%02d" % (h, m)


def format_alarm_time(time_text, h24):
    """'19:30' -> '7:30 PM' (or unchanged on a 24-hour clock)."""
    h, m = int(time_text[:2]), int(time_text[3:])
    if h24:
        return "%02d:%02d" % (h, m)
    return "%d:%02d %s" % (h % 12 or 12, m, "AM" if h < 12 else "PM")


def days_text(days):
    days = tuple(sorted(days))
    if not days:
        return "Once"
    if len(days) == 7:
        return "Every day"
    if days == (0, 1, 2, 3, 4):
        return "Weekdays"
    if days == (5, 6):
        return "Weekends"
    return " ".join(DAY_NAMES[d] for d in days)


class AlarmManager:
    """The list of alarms, saved in a file."""

    def __init__(self, path=None):
        self.path = path
        self.alarms = []

    def load(self):
        data = ru.read_json(self.path, []) if self.path else []
        self.alarms = [a for a in (Alarm.from_dict(d) for d in data if isinstance(d, dict)) if a]
        return self

    def save(self):
        if self.path:
            ru.write_json(self.path, [a.to_dict() for a in self.alarms])

    def add(self, alarm):
        self.alarms.append(alarm)
        self.save()
        return alarm

    def remove(self, alarm):
        if alarm in self.alarms:
            self.alarms.remove(alarm)
            self.save()

    def check(self, now):
        """The alarms that ring now.  Once-only alarms and timers switch themselves
        off; a snooze is used up."""
        rang = []
        for a in self.alarms:
            if a.is_due(now):
                a.last_fired = now.strftime("%Y-%m-%d %H:%M")
                a.snoozed_until = None
                if not a.days or a.kind == "timer":
                    a.enabled = False
                rang.append(a)
        if rang:
            self.alarms = [a for a in self.alarms if not (a.kind == "timer" and not a.enabled)]
            self.save()
        return rang

    def snooze(self, alarm, now, minutes=None):
        """Silence an alarm that is ringing and ring it again in a few minutes."""
        alarm.snoozed_until = now.timestamp() + 60 * (minutes or alarm.snooze)
        alarm.enabled = True
        if alarm not in self.alarms:
            self.alarms.append(alarm)
        self.save()

    def next_alarm(self, now):
        """(alarm, when) for the soonest alarm to ring, or (None, None)."""
        best = (None, None)
        for a in self.alarms:
            when = a.next_fire(now)
            if when is not None and (best[1] is None or when < best[1]):
                best = (a, when)
        return best

    def add_timer(self, minutes, now, label="Timer", sound="bell"):
        return self.add(Alarm(label=label, kind="timer", sound=sound, days=(),
                              due=now.timestamp() + 60 * minutes))


# --------------------------------------------------------------------------
# Sounds, made on the fly
# --------------------------------------------------------------------------
RATE = 16000


def _tone(freq, secs, amp=0.5, decay=0.0, partials=((1.0, 1.0),)):
    """A list of float samples for a (possibly decaying, multi-partial) tone."""
    n = int(secs * RATE)
    out = []
    for i in range(n):
        t = i / float(RATE)
        env = math.exp(-decay * t) if decay else 1.0
        attack = min(1.0, t / 0.004)
        v = sum(a * math.sin(2 * math.pi * freq * k * t) for k, a in partials_norm(partials))
        out.append(amp * env * attack * v)
    return out


def partials_norm(partials):
    total = sum(a for _, a in partials) or 1.0
    return [(k, a / total) for k, a in partials]


def _silence(secs):
    return [0.0] * int(secs * RATE)


def _mix(parts):
    out = []
    for p in parts:
        out.extend(p)
    return out


def _clatter(secs, freq=1760.0, rate=24.0):
    """The din of an alarm-clock hammer between two bells."""
    n = int(secs * RATE)
    out = []
    for i in range(n):
        t = i / float(RATE)
        gate = 1.0 if (t * rate) % 1.0 < 0.5 else 0.15           # the hammer hits left, right
        ring = math.exp(-((t * rate) % 0.5) * 9.0)
        v = (math.sin(2 * math.pi * freq * t) + 0.55 * math.sin(2 * math.pi * freq * 2.76 * t)
             + 0.3 * math.sin(2 * math.pi * freq * 5.4 * t)) / 1.85
        out.append(0.55 * gate * (0.35 + 0.65 * ring) * v)
    return out


def synth(name, strikes=1):
    """The samples (floats -1..1) of the sound ``name``; ``strikes`` is how many
    blows for "strike"."""
    if name == "bell":
        return _mix([_clatter(1.2), _silence(0.5), _clatter(1.2), _silence(0.5)])
    if name == "beeper":
        beep = _mix([_tone(1000, 0.09, 0.45), _silence(0.07)])
        return _mix([beep * 4, _silence(0.5)] * 2)
    if name == "chime":
        notes = (659.3, 523.3, 587.3, 392.0)                  # E C D G
        return _mix([_tone(f, 0.7, 0.5, decay=3.2, partials=((1, 1.0), (2, 0.35), (3, 0.12)))
                     for f in notes] + [_silence(0.6)])
    if name == "buzzer":
        n = int(0.6 * RATE)
        buzz = [0.35 * (1 if math.sin(2 * math.pi * 180 * i / RATE) >= 0 else -1) for i in range(n)]
        return _mix([buzz, _silence(0.35), buzz, _silence(0.35)])
    if name == "cuckoo":
        call = _mix([_tone(784, 0.28, 0.5, decay=1.5), _silence(0.04), _tone(622, 0.42, 0.5, decay=1.5),
                     _silence(0.35)])
        return _mix([call, call, call, _silence(0.4)])
    if name == "strike":                                     # a bell struck `strikes` times
        blows = max(1, min(12, strikes))
        one = _tone(220, 1.5, 0.6, decay=2.4, partials=((1, 1.0), (2.0, 0.55), (2.76, 0.4), (4.1, 0.2)))
        total = int(((blows - 1) * 1.1 + 1.5) * RATE)
        out = [0.0] * total
        for k in range(blows):                               # each blow rings on under the next
            start = int(k * 1.1 * RATE)
            for i, v in enumerate(one):
                if start + i < total:
                    out[start + i] += v
        return out
    return []


def wav_bytes(samples):
    """16-bit mono WAV file contents for float samples (scaled down if they would clip)."""
    peak = max((abs(v) for v in samples), default=0.0)
    scale = 30000.0 / max(1.0, peak)
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(b"".join(struct.pack("<h", int(v * scale)) for v in samples))
    return buf.getvalue()


def player_command(platform, path, which=shutil.which):
    """The command that plays ``path`` on this system, or None."""
    if platform == "darwin":
        return ["afplay", path] if which("afplay") else None
    if platform.startswith("linux"):
        for exe, args in (("paplay", []), ("aplay", ["-q"]), ("play", ["-q"]),
                          ("ffplay", ["-nodisp", "-autoexit", "-loglevel", "quiet"])):
            if which(exe):
                return [exe] + args + [path]
    return None


class Player:
    """Plays the alarm sounds with the system's player (if there is one)."""

    def __init__(self, platform=sys.platform, which=shutil.which):
        self.platform, self.which = platform, which
        self.proc = None
        self.dir = None

    def path_for(self, name, strikes=1):
        if self.dir is None:
            self.dir = tempfile.mkdtemp(prefix="retroui-clock-")
        path = os.path.join(self.dir, "%s%s.wav" % (name, strikes if name == "strike" else ""))
        if not os.path.exists(path):
            with open(path, "wb") as f:
                f.write(wav_bytes(synth(name, strikes)))
        return path

    def play(self, name, strikes=1):
        """Start the sound; returns True if something is playing."""
        self.stop()
        if name == "silent":
            return False
        path = self.path_for(name, strikes)
        if self.platform == "win32":
            try:
                import winsound
                winsound.PlaySound(path, winsound.SND_FILENAME | winsound.SND_ASYNC)
                self.proc = "winsound"
                return True
            except Exception:
                return False
        cmd = player_command(self.platform, path, self.which)
        if cmd is None:
            return False
        try:
            self.proc = subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                                         stderr=subprocess.DEVNULL)
        except OSError:
            self.proc = None
            return False
        return True

    def playing(self):
        if self.proc is None:
            return False
        if self.proc == "winsound":
            return True
        return self.proc.poll() is None

    def stop(self):
        proc, self.proc = self.proc, None
        if proc == "winsound":
            try:
                import winsound
                winsound.PlaySound(None, winsound.SND_PURGE)
            except Exception:
                pass
        elif proc is not None and proc.poll() is None:
            try:
                proc.terminate()
            except OSError:
                pass


# --------------------------------------------------------------------------
# Drawing helpers
# --------------------------------------------------------------------------
def sin_cos(angle):
    a = math.radians(angle)
    return math.sin(a), math.cos(a)


def polar(cx, cy, r, angle):
    """The point ``r`` from (cx, cy) at ``angle`` degrees clockwise from 12."""
    s, c = sin_cos(angle)
    return cx + r * s, cy - r * c


def oval(c, cx, cy, rx, ry=None, **kw):
    ry = rx if ry is None else ry
    return c.create_oval(cx - rx, cy - ry, cx + rx, cy + ry, **kw)


def hand(c, cx, cy, angle, length, width, tail=0.0, fill="#111", outline="", tip=None):
    """A tapered hand: wide at the hub, narrowing to ``tip`` (width) at the end."""
    s, co = sin_cos(angle)
    px, py = co, s                                    # perpendicular
    tip = 0.0 if tip is None else tip
    ex, ey = cx + s * length, cy - co * length
    pts = [ex + px * tip / 2, ey + py * tip / 2,
           cx + px * width / 2, cy + py * width / 2,
           cx - s * tail, cy + co * tail,
           cx - px * width / 2, cy - py * width / 2,
           ex - px * tip / 2, ey - py * tip / 2]
    return c.create_polygon(pts, fill=fill, outline=outline)


def thick_line(c, x1, y1, x2, y2, width, fill, **kw):
    return c.create_line(x1, y1, x2, y2, width=width, fill=fill, capstyle="round", **kw)


def tick_marks(c, cx, cy, r_out, r_in_minor, r_in_major, minor_w, major_w, fill, major_fill=None):
    for i in range(60):
        major = i % 5 == 0
        x1, y1 = polar(cx, cy, r_out, i * 6)
        x2, y2 = polar(cx, cy, r_in_major if major else r_in_minor, i * 6)
        c.create_line(x1, y1, x2, y2, width=major_w if major else minor_w,
                      fill=(major_fill or fill) if major else fill)


class Ctx:
    """Everything a clock face needs to draw itself."""

    def __init__(self, now, h24=False, seconds=True, date=True, next_alarm=None, any_alarm=False,
                 ringing=False, t=0.0, label=""):
        self.now, self.h24, self.seconds, self.date = now, h24, seconds, date
        self.next_alarm = next_alarm            # datetime of the next alarm, or None
        self.any_alarm = any_alarm
        self.ringing = ringing
        self.t = t                              # seconds, for animation
        self.label = label                      # what the ringing alarm is called

    @property
    def flash(self):
        """True half of the time while ringing (for blinking)."""
        return self.ringing and int(self.t * 3) % 2 == 0

    @property
    def colon(self):
        """The colon between hours and minutes stays lit (it doesn't blink)."""
        return True


def ring_border(c, ctx, w, h):
    """A flashing red frame round the clock while an alarm rings."""
    if ctx.flash:
        c.create_rectangle(2, 2, w - 2, h - 2, outline="#ff2a1a", width=4, fill="")


# --------------------------------------------------------------------------
# Digital: seven-segment displays (LED, LCD, VFD)
# --------------------------------------------------------------------------
SEGS = {"0": "abcdef", "1": "bc", "2": "abdeg", "3": "abcdg", "4": "bcfg", "5": "acdfg",
        "6": "acdefg", "7": "abc", "8": "abcdefg", "9": "abcdfg", " ": ""}


def seg_polys(x, y, w, h, t, skew=0.0):
    """The seven segments of a digit as polygons {name: [x1, y1, x2, y2...]}."""
    g, half = 1.6, t / 2.0
    xl, xr = x + half, x + w - half
    yt, ym, yb = y + half, y + h / 2.0, y + h - half

    def horiz(yc):
        x0, x1 = xl + half + g, xr - half - g
        return [(x0 - half, yc), (x0, yc - half), (x1, yc - half), (x1 + half, yc),
                (x1, yc + half), (x0, yc + half)]

    def vert(xc, ya, yb_):
        y0, y1 = ya + half + g, yb_ - half - g
        return [(xc, y0 - half), (xc + half, y0), (xc + half, y1), (xc, y1 + half),
                (xc - half, y1), (xc - half, y0)]

    raw = {"a": horiz(yt), "g": horiz(ym), "d": horiz(yb),
           "f": vert(xl, yt, ym), "b": vert(xr, yt, ym), "e": vert(xl, ym, yb), "c": vert(xr, ym, yb)}
    bottom = y + h
    return {k: [v for px, py in pts for v in (px + skew * (bottom - py), py)] for k, pts in raw.items()}


def draw_segment_digit(c, x, y, w, h, t, ch, pal):
    lit = SEGS.get(ch, "")
    polys = seg_polys(x, y, w, h, t, pal["skew"])
    for name, pts in polys.items():
        if name not in lit:
            c.create_polygon(pts, fill=pal["off"], outline="")
    for name, pts in polys.items():
        if name in lit:
            c.create_polygon(pts, fill=pal["on"], outline=pal["glow"] or pal["on"],
                             width=2 if pal["glow"] else 1)


def draw_colon(c, x, y, h, t, lit, pal, skew=0.0):
    bottom = y + h
    for yy in (y + h * 0.32, y + h * 0.68):
        xx = x + skew * (bottom - yy)
        c.create_rectangle(xx - t / 2, yy - t / 2, xx + t / 2, yy + t / 2,
                           fill=pal["on"] if lit else pal["off"],
                           outline=(pal["glow"] if lit and pal["glow"] else ""), width=2 if lit and pal["glow"] else 1)


class Style:
    key, title, group = "", "", ""
    size = (500, 240)

    def draw(self, c, ctx):
        raise NotImplementedError


class SegmentStyle(Style):
    group = "digital"
    size = (560, 260)

    def __init__(self, key, title, pal):
        self.key, self.title, self.pal = key, title, pal

    def draw(self, c, ctx):
        w, h = self.size
        pal = self.pal
        c.create_rectangle(0, 0, w, h, fill=pal["bezel"], outline="")
        c.create_rectangle(10, 10, w - 10, h - 10, fill=pal["bg"], outline=pal["off"], width=2)
        digits = clock_digits(ctx.now, ctx.h24, ctx.seconds)
        dw, dh, t = 74, 132, 15            # the big digits (hours and minutes)
        sw, sh, st = 44, 78, 9             # the small ones (seconds)
        gap, colon_w = 9, 26
        # lay the pieces out left to right, then centre the row
        parts = [("d", dw), ("d", dw), ("colon", colon_w), ("d", dw), ("d", dw)]
        if ctx.seconds:
            parts += [("scolon", 16), ("s", sw), ("s", sw)]
        total = sum(width for _, width in parts) + gap * (len(parts) - 1)
        x = (w - total) / 2.0
        y = 58 if ctx.date else 52
        skew = pal["skew"]
        di = 0
        for kind, width in parts:
            if kind in ("d", "s"):
                big = kind == "d"
                top = y if big else y + dh - sh
                draw_segment_digit(c, x, top, width, dh if big else sh, t if big else st, digits[di], pal)
                di += 1
            else:
                big = kind == "colon"
                top, height = (y, dh) if big else (y + dh - sh, sh)
                draw_colon(c, x + width / 2.0, top, height, (t - 2) if big else (st - 1), ctx.colon, pal, skew)
            x += width + gap
        small = ("Helvetica", -13, "bold")
        lamp = pal["text"]
        if not ctx.h24:
            c.create_text(26, 34, text=am_pm(ctx.now), anchor="w", fill=lamp, font=small)
        if ctx.ringing:
            if ctx.flash:
                c.create_text(w - 26, 34, text="RING!", anchor="e", fill=lamp, font=small)
        elif ctx.next_alarm is not None:
            c.create_text(w - 26, 34, text="ALARM %s" % format_alarm_time(
                ctx.next_alarm.strftime("%H:%M"), ctx.h24), anchor="e", fill=lamp, font=small)
        elif ctx.any_alarm:
            c.create_text(w - 26, 34, text="ALARM", anchor="e", fill=lamp, font=small)
        if ctx.date:
            c.create_text(w // 2, h - 34, text=date_text(ctx.now).upper(), fill=lamp,
                          font=("Helvetica", -15, "bold"))
        ring_border(c, ctx, w, h)


# --------------------------------------------------------------------------
# Digital: binary (BCD) and word clocks
# --------------------------------------------------------------------------
class BinaryStyle(Style):
    key, title, group, size = "binary", "Binary (BCD)", "digital", (560, 330)

    def draw(self, c, ctx):
        w, h = self.size
        c.create_rectangle(0, 0, w, h, fill="#1c1517", outline="")
        c.create_rectangle(10, 10, w - 10, h - 10, fill="#0b0506", outline="#3a2a2c", width=2)
        cols = bcd_columns(ctx.now, ctx.h24)
        if not ctx.seconds:
            cols = cols[:4]
        n = len(cols)
        spacing, left = 64, 0
        groups = [(0, 2, "HOURS"), (2, 4, "MINUTES"), (4, 6, "SECONDS")][: (3 if ctx.seconds else 2)]
        total = n * spacing + (len(groups) - 1) * 24
        x0 = (w - total) // 2 + 70 // 2 + 8
        valid = [2, 4, 3, 4, 3, 4]                       # how many bit rows each column really needs
        xs = []
        x = x0
        for i in range(n):
            xs.append(x)
            x += spacing + (24 if i in (1, 3) else 0)
        rows_y = [70, 120, 170, 220]
        for r, label in enumerate(("8", "4", "2", "1")):
            c.create_text(xs[0] - 52, rows_y[r], text=label, fill="#c98a82", font=("Helvetica", -15, "bold"))
        for i, (digit, bits) in enumerate(cols):
            for r in range(4):
                if r < 4 - valid[i]:
                    continue
                lit = bits[r]
                cx, cy = xs[i], rows_y[r]
                if lit:
                    oval(c, cx, cy, 19, fill="#ff3b2a", outline="#a31a10", width=4)
                    oval(c, cx - 6, cy - 7, 5, fill="#ff9a8c", outline="")
                else:
                    oval(c, cx, cy, 19, fill="#2b0b0b", outline="#451212", width=2)
            c.create_text(xs[i], 262, text=str(digit), fill="#ff6a58", font=("Helvetica", -26, "bold"))
        for a, b, name in groups:
            c.create_text((xs[a] + xs[b - 1]) // 2, 38, text=name, fill="#c98a82", font=("Helvetica", -13, "bold"))
        pm = "" if ctx.h24 else am_pm(ctx.now)
        c.create_text(26, 306, text=pm, anchor="w", fill="#ff6a58", font=("Helvetica", -13, "bold"))
        if ctx.date:
            c.create_text(w // 2, 306, text=date_text(ctx.now).upper(), fill="#ff6a58",
                          font=("Helvetica", -13, "bold"))
        if ctx.any_alarm or ctx.ringing:
            c.create_text(w - 26, 306, text="RING!" if ctx.ringing and ctx.flash else
                          ("ALARM" if not ctx.ringing else ""), anchor="e", fill="#ff6a58",
                          font=("Helvetica", -13, "bold"))
        ring_border(c, ctx, w, h)


class WordsStyle(Style):
    key, title, group, size = "words", "Word Clock", "digital", (560, 250)

    def draw(self, c, ctx):
        w, h = self.size
        c.create_rectangle(0, 0, w, h, fill="#14202b", outline="")
        c.create_rectangle(10, 10, w - 10, h - 10, fill="#0d1620", outline="#2a3d50", width=2)
        line1, line2 = time_in_words_lines(ctx.now)
        c.create_text(w // 2, 92, text=line1, fill="#f3e9c6", font=("Times", -44, "bold"))
        c.create_text(w // 2, 150, text=line2, fill="#f3e9c6", font=("Times", -44, "bold"))
        c.create_text(w // 2, 206, text=date_text(ctx.now) if ctx.date else "", fill="#8fa4b8",
                      font=("Times", -17, "italic"))
        if ctx.ringing and ctx.flash:
            c.create_text(w // 2, 36, text="— ALARM —", fill="#ff6a58", font=("Helvetica", -16, "bold"))
        elif ctx.any_alarm and ctx.next_alarm is not None:
            c.create_text(w - 24, 30, text="alarm %s" % format_alarm_time(
                ctx.next_alarm.strftime("%H:%M"), ctx.h24), anchor="e", fill="#8fa4b8",
                font=("Times", -14, "italic"))
        ring_border(c, ctx, w, h)


# --------------------------------------------------------------------------
# Digital: the mechanical flip-digit clock
# --------------------------------------------------------------------------
FLIP_SECS = 0.30                       # how long a card takes to fall
CARD, CARD_FLAP, CARD_EDGE, CARD_INK = "#252525", "#3c3c3c", "#0a0a0a", "#f1efe6"


def draw_flip_card(top, bottom, w, h, shown, flap=None, p=0.0):
    """Draw one flip card onto two canvases stacked at the hinge: ``top`` and
    ``bottom`` are each ``w`` x ``h // 2`` and clip the numeral to their half.
    ``shown`` is (numeral for the top half, numeral for the bottom half);
    ``flap`` is a flap in motion: "top" (the old top half folding down, ``p``
    from 0 to 1 of the first half of the fall) or "bottom" (the new bottom
    half dropping, ``p`` 0 to 1 of the second half)."""
    half = h // 2
    font = ("Helvetica", -int(h * 0.80), "bold")
    for cv, ch, ny, edge_y in ((top, shown[0], half, half - 1), (bottom, shown[1], 0, 0)):
        cv.create_rectangle(0, 0, w, half, fill=CARD, outline="")
        if ch.strip():
            cv.create_text(w // 2, ny + (1 if ny == 0 else 0), text=ch, fill=CARD_INK, font=font)
        cv.create_rectangle(0, 0, w, half, outline=CARD_EDGE, width=2, fill="")
        cv.create_line(0, edge_y, w, edge_y, fill="#000000", width=3)
        for sx in (4, w - 4):
            cv.create_oval(sx - 2, edge_y - 2 if edge_y else 0, sx + 2, (edge_y + 2) if edge_y else 4,
                           fill="#555555", outline="")
    if flap == "top":
        fh = int(half * (1.0 - p))
        if fh > 1:
            top.create_rectangle(2, half - fh, w - 2, half - 2, fill=CARD_FLAP, outline=CARD_EDGE)
            top.create_line(2, half - fh + 1, w - 2, half - fh + 1, fill="#6a6a6a", width=1)
    elif flap == "bottom":
        fh = int(half * p)
        if fh > 1:
            bottom.create_rectangle(2, 2, w - 2, fh, fill=CARD_FLAP, outline=CARD_EDGE)
            bottom.create_line(2, fh - 1, w - 2, fh - 1, fill="#6a6a6a", width=1)


def flip_frame(old, new, started, now):
    """What a card shows ``now`` seconds after it began to turn from ``old`` to
    ``new``: ((top numeral, bottom numeral), flap, p)."""
    if started is None or now - started >= FLIP_SECS or old == new:
        return (new, new), None, 0.0
    f = (now - started) / FLIP_SECS
    if f < 0.5:
        return (new, old), "top", f * 2.0
    return (new, old), "bottom", (f - 0.5) * 2.0


# --------------------------------------------------------------------------
# Analog faces
# --------------------------------------------------------------------------
ROMAN = ("XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI")


def draw_numerals(c, cx, cy, r, labels, font, fill, upright=True):
    for i, text in enumerate(labels):
        x, y = polar(cx, cy, r, i * 30)
        c.create_text(x, y, text=text, font=font, fill=fill)


class AlarmClockStyle(Style):
    key, title, group, size = "alarm", "Alarm Clock (twin bells)", "analog", (420, 450)

    def draw(self, c, ctx):
        w, h = self.size
        cx, cy, R = 210, 262, 120
        c.create_rectangle(0, 0, w, h, fill="#e8dfc8", outline="")
        oval(c, cx, cy + R + 30, R + 34, 12, fill="#d3c8aa", outline="")
        # legs
        for sx in (-1, 1):
            c.create_polygon(cx + sx * 58, cy + R - 6, cx + sx * 92, cy + R - 18, cx + sx * 112, cy + R + 26,
                             cx + sx * 96, cy + R + 28, fill="#7a5a1c", outline="#3d2c08", width=2)
        # carrying handle behind the bells
        c.create_arc(cx - 86, cy - R - 120, cx + 86, cy - R - 2, start=0, extent=180, style="arc",
                     outline="#b9bdc4", width=7)
        # the twin bells on their posts; they shake while ringing
        shake = math.sin(ctx.t * 55.0) * 4.0 if ctx.ringing else 0.0
        for sx in (-1, 1):
            bx, by = cx + sx * 70 + sx * shake, cy - R - 38
            c.create_line(bx, by + 26, cx + sx * 56, cy - R + 6, fill="#6a6f78", width=6)
            c.create_arc(bx - 48, by - 26, bx + 48, by + 78, start=0, extent=180, style="chord",
                         fill="#d4ac2d", outline="#6b5310", width=2)
            c.create_arc(bx - 36, by - 15, bx + 12, by + 40, start=65, extent=60, style="arc",
                         outline="#f4dd8a", width=3)
            oval(c, bx, by - 26, 5, fill="#8a6d1c", outline="#4b3a10")
            if ctx.ringing:                                    # the din: arcs round each bell
                for k, grow in enumerate((10, 18)):
                    c.create_arc(bx - 48 - grow, by - 26 - grow, bx + 48 + grow, by + 78 + grow,
                                 start=20 if sx > 0 else 140, extent=40, style="arc",
                                 outline="#a08a40", width=2)
        # the hammer between them
        hx0, hy0 = cx, cy - R + 4
        swing = math.sin(ctx.t * 55.0) * 38.0 if ctx.ringing else 0.0
        hx1, hy1 = polar(hx0, hy0, 56, swing)
        c.create_line(hx0, hy0, hx1, hy1, fill="#4a4e56", width=4)
        oval(c, hx1, hy1, 8, fill="#8a8f98", outline="#30343a", width=2)
        # the case, chrome with a bezel
        oval(c, cx, cy, R + 18, fill="#c3c7cd", outline="#5d626a", width=3)
        oval(c, cx, cy, R + 9, fill="#9aa0a8", outline="#6f747c", width=2)
        oval(c, cx - 6, cy - 6, R + 2, fill="", outline="#e5e8ec", width=2)
        oval(c, cx, cy, R, fill="#f8f3e3", outline="#44474d", width=2)
        tick_marks(c, cx, cy, R - 4, R - 11, R - 17, 1, 3, "#33363c")
        draw_numerals(c, cx, cy, R * 0.76, [str(i or 12) for i in range(12)], ("Helvetica", -25, "bold"), "#202226")
        c.create_text(cx, cy + R * 0.34, text="ALARM", fill="#9a1c12", font=("Helvetica", -10, "bold"))
        hrs, mins, secs = hand_angles(ctx.now)
        if ctx.next_alarm is not None:
            hand(c, cx, cy, alarm_hand_angle(ctx.next_alarm), R * 0.50, 9, tail=0, fill="#e0a020",
                 outline="#7a5200", tip=0)
        hand(c, cx, cy, hrs, R * 0.52, 13, tail=10, fill="#1b1c20", outline="#000", tip=6)
        hand(c, cx, cy, mins, R * 0.80, 9, tail=12, fill="#1b1c20", outline="#000", tip=3)
        hand(c, cx, cy, secs, R * 0.86, 3, tail=22, fill="#c0281c", outline="")
        oval(c, cx, cy, 8, fill="#1b1c20", outline="#000")
        oval(c, cx, cy, 3, fill="#c3c7cd", outline="")
        ring_border(c, ctx, w, h)


class GrandfatherStyle(Style):
    key, title, group, size = "grandfather", "Grandfather Clock", "analog", (330, 540)

    def draw(self, c, ctx):
        w, h = self.size
        cx = w // 2
        wood, dark, light, brass, brass_d = "#6c3d1c", "#472510", "#8d5629", "#d4ac2d", "#6b5310"
        c.create_rectangle(0, 0, w, h, fill="#d8ccb0", outline="")
        oval(c, cx, 516, 104, 10, fill="#bfb293", outline="")
        # base with its feet and panel
        c.create_rectangle(60, 424, w - 60, 496, fill=wood, outline=dark, width=2)
        c.create_rectangle(76, 438, w - 76, 482, fill=dark, outline="#2c150a", width=2)
        c.create_rectangle(84, 444, w - 84, 476, fill=light, outline=dark)
        c.create_rectangle(64, 496, 96, 510, fill=dark, outline="#2c150a")
        c.create_rectangle(w - 96, 496, w - 64, 510, fill=dark, outline="#2c150a")
        # the long trunk with its glass door and the pendulum behind
        c.create_rectangle(88, 240, w - 88, 424, fill=wood, outline=dark, width=2)
        c.create_rectangle(w - 108, 240, w - 88, 424, fill=dark, outline="")
        c.create_rectangle(104, 256, w - 112, 408, fill="#1d130b", outline=brass, width=3)
        px, py = cx - 4, 268
        ang = pendulum_angle(ctx.t, 7.0, 2.0)
        for wx, wy, wh in ((cx - 34, 292, 54), (cx + 26, 316, 54)):         # the two weights on their chains
            c.create_line(wx + 8, py - 4, wx + 8, wy, fill="#8a7a50", width=1)
            c.create_rectangle(wx, wy, wx + 16, wy + wh, fill="#b8922a", outline=brass_d, width=2)
            c.create_line(wx + 3, wy + 3, wx + 3, wy + wh - 3, fill="#efd37a")
        bx, by = polar(px, py, 106, 180 + ang)               # it hangs down from its pivot
        c.create_line(px, py, bx, by, fill="#c9a227", width=3)
        oval(c, bx, by, 19, fill=brass, outline=brass_d, width=2)
        oval(c, bx, by, 12, fill="#e8c84a", outline="#a8841a")
        oval(c, bx - 5, by - 5, 4, fill="#fff3b0", outline="")
        oval(c, px, py, 4, fill=brass_d, outline="")
        c.create_polygon(104, 256, 104, 408, 122, 392, 122, 272, fill="#2a1b10", outline="")      # glass shading
        # the hood: a dome over a case with the dial
        c.create_rectangle(70, 100, w - 70, 242, fill=wood, outline=dark, width=2)
        c.create_arc(70, 34, w - 70, 166, start=0, extent=180, style="pieslice", fill=wood, outline=dark, width=2)
        c.create_rectangle(62, 234, w - 62, 248, fill=light, outline=dark, width=2)
        c.create_rectangle(62, 92, w - 62, 102, fill=light, outline=dark, width=2)
        c.create_arc(86, 50, w - 86, 150, start=0, extent=180, style="pieslice", fill=dark, outline="")
        dx, dy, dr = cx, 148, 70
        oval(c, dx, dy, dr + 6, fill=brass, outline=brass_d, width=3)
        oval(c, dx, dy, dr, fill="#f6efd9", outline="#5b4a1c", width=2)
        tick_marks(c, dx, dy, dr - 3, dr - 8, dr - 14, 1, 2, "#2a2418")
        draw_numerals(c, dx, dy, dr * 0.70, ROMAN, ("Times", -14, "bold"), "#1f1a10")
        sx, sy = dx, dy + 24                                                   # seconds sub-dial
        oval(c, sx, sy, 14, fill="#efe5c8", outline="#5b4a1c")
        for i in range(12):
            a, b = polar(sx, sy, 13, i * 30), polar(sx, sy, 10, i * 30)
            c.create_line(a[0], a[1], b[0], b[1], fill="#2a2418")
        hrs, mins, secs = hand_angles(ctx.now)
        hand(c, sx, sy, secs, 11, 2, tail=3, fill="#9a1c12", outline="")
        spade(c, dx, dy, hrs, dr * 0.52, "#1b150c")
        spade(c, dx, dy, mins, dr * 0.80, "#1b150c", head=0.18, width=9)
        oval(c, dx, dy, 5, fill=brass, outline="#1b150c")
        ring_border(c, ctx, w, h)


def spade(c, cx, cy, angle, length, fill, head=0.28, width=14):
    """A fancy clock hand: a thin shaft ending in a spade."""
    s, co = sin_cos(angle)
    px, py = co, s

    def pt(along, across):
        return cx + s * along + px * across, cy - co * along + py * across

    a0 = length * (0.60 if head > 0.2 else 0.66)
    shaft = [pt(-length * 0.16, -2), pt(a0, -2), pt(a0, 2), pt(-length * 0.16, 2)]
    c.create_polygon([v for p in shaft for v in p], fill=fill, outline="")
    d1, d2 = length * 0.62, length * (0.62 + head)
    mid = (d1 + d2) / 2.0
    spade_pts = [pt(d1, 0), pt(mid, -width / 2.0), pt(d2, 0), pt(length, 0), pt(d2, 0), pt(mid, width / 2.0)]
    c.create_polygon([v for p in [pt(d1 - 2, 0), pt(mid, -width / 2.0), pt(length, 0), pt(mid, width / 2.0)] for v in p],
                     fill=fill, outline="")


class StationStyle(Style):
    key, title, group, size = "station", "Railway Station", "analog", (400, 400)

    def draw(self, c, ctx):
        w, h = self.size
        cx, cy, R = w // 2, h // 2, 176
        c.create_rectangle(0, 0, w, h, fill="#dedcd6", outline="")
        oval(c, cx + 4, cy + 6, R + 10, fill="#c4c2bc", outline="")
        oval(c, cx, cy, R + 10, fill="#161616", outline="")
        oval(c, cx, cy, R, fill="#fbfbf8", outline="")
        for i in range(60):
            major = i % 5 == 0
            x1, y1 = polar(cx, cy, R - 6, i * 6)
            x2, y2 = polar(cx, cy, R - (46 if major else 22), i * 6)
            c.create_line(x1, y1, x2, y2, width=11 if major else 3, fill="#161616", capstyle="butt")
        hrs, mins, secs = hand_angles(ctx.now)
        # the Swiss second hand sweeps round in 58.5 seconds and waits at 12
        s_angle = min(secs, 351.0) / 351.0 * 360.0 if secs < 351.0 else 360.0
        hand(c, cx, cy, hrs, R * 0.55, 19, tail=26, fill="#161616", outline="", tip=19)
        hand(c, cx, cy, mins, R * 0.90, 13, tail=30, fill="#161616", outline="", tip=13)
        hand(c, cx, cy, s_angle, R * 0.72, 4, tail=44, fill="#d3261c", outline="")
        dx, dy = polar(cx, cy, R * 0.72, s_angle)
        oval(c, dx, dy, 17, fill="#d3261c", outline="")
        oval(c, cx, cy, 10, fill="#d3261c", outline="")
        ring_border(c, ctx, w, h)


class RomanStyle(Style):
    key, title, group, size = "roman", "Roman Wall Clock", "analog", (400, 400)

    def draw(self, c, ctx):
        w, h = self.size
        cx, cy, R = w // 2, h // 2, 166
        c.create_rectangle(0, 0, w, h, fill="#d4c7a8", outline="")
        oval(c, cx + 4, cy + 6, R + 28, fill="#b9ab8a", outline="")
        oval(c, cx, cy, R + 26, fill="#4e2c12", outline="#2a1606", width=3)
        oval(c, cx, cy, R + 14, fill="#6e4020", outline="#3a2008", width=2)
        oval(c, cx, cy, R + 6, fill="#c9a227", outline="#6b5310", width=2)
        oval(c, cx, cy, R, fill="#f4ecd4", outline="#5b4a1c", width=2)
        oval(c, cx, cy, R - 40, fill="", outline="#b9ab8a", width=1)
        for i in range(60):
            if i % 5:
                x, y = polar(cx, cy, R - 10, i * 6)
                oval(c, x, y, 1.6, fill="#3a3220", outline="")
        draw_numerals(c, cx, cy, R * 0.78, ROMAN, ("Times", -34, "bold"), "#231c0e")
        hrs, mins, secs = hand_angles(ctx.now)
        spade(c, cx, cy, hrs, R * 0.56, "#1d160a", head=0.28, width=24)
        spade(c, cx, cy, mins, R * 0.86, "#1d160a", head=0.18, width=16)
        hand(c, cx, cy, secs, R * 0.88, 3, tail=30, fill="#7a1a10", outline="")
        oval(c, cx, cy, 9, fill="#c9a227", outline="#3a2008", width=2)
        oval(c, cx, cy, 3, fill="#1d160a", outline="")
        ring_border(c, ctx, w, h)


class ModernStyle(Style):
    key, title, group, size = "modern", "Modern Minimal", "analog", (400, 400)

    def draw(self, c, ctx):
        w, h = self.size
        cx, cy, R = w // 2, h // 2, 172
        c.create_rectangle(0, 0, w, h, fill="#2b2e34", outline="")
        oval(c, cx, cy, R + 8, fill="#a7adb6", outline="#6a7078", width=2)
        oval(c, cx, cy, R, fill="#1a1c20", outline="#0c0d0f", width=2)
        for i in range(60):
            if i % 5:
                x, y = polar(cx, cy, R - 10, i * 6)
                oval(c, x, y, 1.3, fill="#6b7179", outline="")
        for i in range(12):
            long_ = i % 3 == 0
            x1, y1 = polar(cx, cy, R - 10, i * 30)
            x2, y2 = polar(cx, cy, R - (44 if long_ else 30), i * 30)
            c.create_line(x1, y1, x2, y2, width=7 if long_ else 4, fill="#f2f2f2", capstyle="butt")
        if ctx.date:
            c.create_rectangle(cx + 66, cy - 14, cx + 112, cy + 14, fill="#f2f2f2", outline="#7b8088", width=2)
            c.create_text(cx + 89, cy, text=str(ctx.now.day), fill="#111", font=("Helvetica", -20, "bold"))
        if ctx.any_alarm:
            c.create_polygon(cx - 7, cy + 120, cx + 7, cy + 120, cx, cy + 108, fill="#ff7a1a", outline="")
        hrs, mins, secs = hand_angles(ctx.now)
        hand(c, cx, cy, hrs, R * 0.50, 13, tail=14, fill="#f2f2f2", outline="", tip=9)
        hand(c, cx, cy, mins, R * 0.80, 9, tail=14, fill="#f2f2f2", outline="", tip=5)
        hand(c, cx, cy, secs, R * 0.88, 2.5, tail=36, fill="#ff7a1a", outline="")
        oval(c, cx, cy, 8, fill="#ff7a1a", outline="")
        oval(c, cx, cy, 3, fill="#1a1c20", outline="")
        ring_border(c, ctx, w, h)


# --------------------------------------------------------------------------
# All the styles
# --------------------------------------------------------------------------
PALETTES = {
    "led": dict(bg="#0b0505", bezel="#2a2020", on="#ff3b2a", glow="#9c1a10", off="#2c0c0c",
                text="#ff5a48", skew=0.0),
    "lcd": dict(bg="#b3c2a0", bezel="#59624e", on="#1f2619", glow="", off="#a6b593",
                text="#1f2619", skew=0.14),
    "vfd": dict(bg="#071312", bezel="#1d2b2a", on="#76f9e6", glow="#1e8f84", off="#0f2e2b",
                text="#76f9e6", skew=0.0),
}
STYLES = [
    SegmentStyle("led", "LED (red seven-segment)", PALETTES["led"]),
    SegmentStyle("lcd", "LCD", PALETTES["lcd"]),
    SegmentStyle("vfd", "Vacuum Fluorescent (VFD)", PALETTES["vfd"]),
    Style(),                                       # replaced just below by the flip clock
    BinaryStyle(),
    WordsStyle(),
    AlarmClockStyle(),
    GrandfatherStyle(),
    StationStyle(),
    RomanStyle(),
    ModernStyle(),
]


class FlipStyle(Style):
    """The flip clock draws itself with widgets (see FlipFace); this entry
    just describes it."""
    key, title, group = "flip", "Mechanical Flip Clock", "digital"
    size = (600, 300)


STYLES[3] = FlipStyle()
STYLE_BY_KEY = {s.key: s for s in STYLES}
DEFAULT_STYLE = "led"


# --------------------------------------------------------------------------
# The flip clock's widgets
# --------------------------------------------------------------------------
class FlipFace(tk.Frame):
    """Four flip cards (hh:mm), each two stacked canvases so a numeral is
    clipped at the hinge, plus a line of small print underneath."""

    CW, CH = 104, 168

    def __init__(self, master):
        super().__init__(master, bg="#111111", bd=0, highlightthickness=0)
        self.pad = tk.Frame(self, bg="#111111", bd=0, highlightthickness=0)
        self.pad.pack(padx=6, pady=6)
        row = tk.Frame(self.pad, bg="#111111", bd=0, highlightthickness=0)
        row.pack(padx=24, pady=(26, 10))
        self.cards = []
        for i in range(5):
            if i == 2:
                colon = tk.Canvas(row, width=36, height=self.CH, bg="#111111", highlightthickness=0, bd=0)
                colon.pack(side="left")
                self.colon = colon
                continue
            holder = tk.Frame(row, bg="#111111", bd=0, highlightthickness=0)
            holder.pack(side="left", padx=7)
            top = tk.Canvas(holder, width=self.CW, height=self.CH // 2, bg=CARD, highlightthickness=0, bd=0)
            bottom = tk.Canvas(holder, width=self.CW, height=self.CH // 2, bg=CARD, highlightthickness=0, bd=0)
            top.pack(side="top")
            bottom.pack(side="top")
            self.cards.append({"top": top, "bottom": bottom, "cur": None, "prev": None, "t0": None,
                               "key": None})
        self.info = tk.Canvas(self.pad, width=self.CW * 4 + 36 + 8 * 14 + 48, height=44, bg="#111111",
                              highlightthickness=0, bd=0)
        self.info.pack(pady=(0, 14))
        self.info_key = None
        self.colon_key = None

    def animating(self):
        return any(c["t0"] is not None for c in self.cards)

    def update_face(self, ctx):
        t = ctx.t
        digits = clock_digits(ctx.now, ctx.h24, False)
        for card, ch in zip(self.cards, digits):
            if card["cur"] is None:
                card["cur"] = card["prev"] = ch
            elif ch != card["cur"]:
                card["prev"], card["cur"], card["t0"] = card["cur"], ch, t
            shown, flap, p = flip_frame(card["prev"], card["cur"], card["t0"], t)
            if flap is None:
                card["t0"] = None
            key = (shown, flap, int(p * 12))
            if key != card["key"]:
                card["key"] = key
                card["top"].delete("all")
                card["bottom"].delete("all")
                draw_flip_card(card["top"], card["bottom"], self.CW, self.CH, shown, flap, p)
        if ctx.colon != self.colon_key:
            self.colon_key = ctx.colon
            self.colon.delete("all")
            for y in (self.CH * 0.36, self.CH * 0.64):
                self.colon.create_rectangle(10, y - 7, 26, y + 7, fill="#e8e0c8" if ctx.colon else "#3a362c",
                                            outline="")
        parts = []
        if not ctx.h24:
            parts.append(am_pm(ctx.now))
        if ctx.date:
            parts.append(date_text(ctx.now).upper())
        if ctx.ringing:
            right = "RING!" if ctx.flash else ""
        elif ctx.next_alarm is not None:
            right = "ALARM " + format_alarm_time(ctx.next_alarm.strftime("%H:%M"), ctx.h24)
        else:
            right = "ALARM" if ctx.any_alarm else ""
        info_key = (tuple(parts), right)
        if info_key != self.info_key:
            self.info_key = info_key
            self.info.delete("all")
            w = int(self.info.cget("width"))
            if not ctx.h24:
                self.info.create_text(8, 22, text=am_pm(ctx.now), anchor="w", fill="#e8e0c8",
                                      font=("Helvetica", -15, "bold"))
            if ctx.date:
                self.info.create_text(w // 2, 22, text=date_text(ctx.now).upper(), fill="#e8e0c8",
                                      font=("Helvetica", -15, "bold"))
            self.info.create_text(w - 8, 22, text=right, anchor="e", fill="#ff6a58",
                                  font=("Helvetica", -15, "bold"))
        self.pad.configure(bg="#ff2a1a" if ctx.flash else "#111111")
        self.configure(bg="#ff2a1a" if ctx.flash else "#111111")


# --------------------------------------------------------------------------
# Dialogs
# --------------------------------------------------------------------------
def _dialog(parent, title):
    win = ru.RWindow(parent.app, title=title, size=(10, 10), kind="dialog",
                     resizable=False, modal=True, owner=parent)
    win.body.configure(padx=14, pady=12)
    return win


def ask_alarm(parent, alarm=None, h24=False, play=None):
    """Make or edit an alarm; returns an Alarm (a copy, when editing) or None.
    ``play(sound)`` plays a sound for the Test button."""
    now = datetime.datetime.now()
    start = alarm or Alarm("%02d:00" % ((now.hour + 1) % 24))
    win = _dialog(parent, "Edit Alarm" if alarm else "New Alarm")
    out = {"v": None}
    form = ru.RFrame(win.body)
    form.pack(fill="x")

    def row(r, text):
        ru.RLabel(form, text=text, anchor="e").grid(row=r, column=0, sticky="e", padx=(0, 8), pady=4)

    row(0, "Time:")
    time_entry = ru.REntry(form, width=10)
    time_entry.insert(0, format_alarm_time(start.time, h24))
    time_entry.grid(row=0, column=1, sticky="w", pady=4)
    row(1, "Label:")
    label_entry = ru.REntry(form, width=26)
    label_entry.insert(0, start.label)
    label_entry.grid(row=1, column=1, sticky="w", pady=4)
    row(2, "Repeat:")
    days_row = ru.RFrame(form)
    days_row.grid(row=2, column=1, sticky="w", pady=4)
    day_vars = []
    for i, name in enumerate(DAY_NAMES):
        v = tk.IntVar(value=1 if i in start.days else 0)
        day_vars.append(v)
        ru.RCheckbutton(days_row, text=name, variable=v).pack(side="left", padx=(0, 4))
    presets = ru.RFrame(form)
    presets.grid(row=3, column=1, sticky="w")

    def preset(days):
        for i, v in enumerate(day_vars):
            v.set(1 if i in days else 0)

    for text, days in (("Once", ()), ("Weekdays", (0, 1, 2, 3, 4)), ("Weekends", (5, 6)),
                       ("Every day", tuple(range(7)))):
        ru.RButton(presets, text=text, command=lambda d=days: preset(d)).pack(side="left", padx=(0, 6))
    row(4, "Sound:")
    sounds = ru.RFrame(form)
    sounds.grid(row=4, column=1, sticky="w", pady=4)
    sound_box = ru.ComboBox(sounds, items=[t for _, t in SOUNDS],
                            index=[k for k, _ in SOUNDS].index(start.sound))
    sound_box.pack(side="left")
    if play is not None:
        ru.RButton(sounds, text="Test", command=lambda: play(SOUNDS[max(0, sound_box.index)][0])).pack(
            side="left", padx=8)
    row(5, "Snooze:")
    snooze_box = ru.ComboBox(form, items=["%d minute%s" % (n, "" if n == 1 else "s") for n in SNOOZES],
                             index=SNOOZES.index(start.snooze))
    snooze_box.grid(row=5, column=1, sticky="w", pady=4)
    why = tk.StringVar()
    ru.RLabel(win.body, textvariable=why, font_key="small", anchor="w").pack(fill="x", pady=(4, 0))
    btns = ru.RFrame(win.body)
    btns.pack(fill="x", pady=(10, 0))

    def ok():
        t = parse_time(time_entry.get(), h24)
        if t is None:
            why.set("Type a time like 7:30, 19:30 or 7:30 pm.")
            return
        new = Alarm.from_dict(start.to_dict()) if alarm else Alarm()
        new.time, new.label = t, label_entry.get().strip()
        new.days = tuple(i for i, v in enumerate(day_vars) if v.get())
        new.sound = SOUNDS[max(0, sound_box.index)][0]
        new.snooze = SNOOZES[max(0, snooze_box.index)]
        new.enabled, new.last_fired, new.snoozed_until = True, "", None
        out["v"] = new
        win.destroy()

    ru.RButton(btns, text="OK", default=True, min_width=70, command=ok).pack(side="right", padx=(8, 0))
    ru.RButton(btns, text="Cancel", min_width=70, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(parent)
    time_entry.focus_set()
    time_entry.select_range(0, "end")
    win.wait_window()
    return out["v"]


def ask_timer(parent):
    """Ask how long to count down; returns (minutes, label, sound) or None."""
    win = _dialog(parent, "Set Timer")
    out = {"v": None}
    ru.RLabel(win.body, text="Ring in how many minutes?", anchor="w").pack(fill="x")
    entry = ru.REntry(win.body, width=10)
    entry.pack(anchor="w", pady=(4, 6))
    entry.insert(0, "10")
    presets = ru.RFrame(win.body)
    presets.pack(fill="x")
    for m in TIMER_PRESETS:
        ru.RButton(presets, text=str(m), min_width=34,
                   command=lambda m=m: (entry.delete(0, "end"), entry.insert(0, str(m)))).pack(
                       side="left", padx=(0, 5))
    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(10, 0))
    ru.RLabel(row, text="Label:").pack(side="left", padx=(0, 6))
    label = ru.REntry(row, width=18)
    label.pack(side="left")
    label.insert(0, "Timer")
    row = ru.RFrame(win.body)
    row.pack(fill="x", pady=(8, 0))
    ru.RLabel(row, text="Sound:").pack(side="left", padx=(0, 6))
    sound_box = ru.ComboBox(row, items=[t for _, t in SOUNDS], index=0)
    sound_box.pack(side="left")
    why = tk.StringVar()
    ru.RLabel(win.body, textvariable=why, font_key="small", anchor="w").pack(fill="x", pady=(6, 0))
    btns = ru.RFrame(win.body)
    btns.pack(fill="x", pady=(8, 0))

    def ok():
        try:
            minutes = float(entry.get())
        except ValueError:
            why.set("Enter the number of minutes.")
            return
        if not 0.1 <= minutes <= 1440:
            why.set("Between a tenth of a minute and 24 hours.")
            return
        out["v"] = (minutes, label.get().strip() or "Timer", SOUNDS[max(0, sound_box.index)][0])
        win.destroy()

    ru.RButton(btns, text="Start", default=True, min_width=70, command=ok).pack(side="right", padx=(8, 0))
    ru.RButton(btns, text="Cancel", min_width=70, command=win.destroy).pack(side="right")
    win.bind("<Return>", lambda e: ok())
    win.bind("<Escape>", lambda e: win.destroy())
    win.fit()
    win.center(parent)
    entry.focus_set()
    entry.select_range(0, "end")
    win.wait_window()
    return out["v"]


# --------------------------------------------------------------------------
# The Alarms window
# --------------------------------------------------------------------------
class AlarmsWindow:
    """A list of the alarms and timers, with New, Edit, Delete and On/Off."""

    def __init__(self, clock):
        self.clock = clock
        self.win = ru.RWindow(clock.app, "Alarms", size=(440, 300), owner=clock.win,
                              on_close=self.close)
        self.items = []
        top = ru.RFrame(self.win.body)
        top.pack(fill="both", expand=True, padx=8, pady=8)
        self.box = ru.ScrolledListbox(top, width=46, height=10, exportselection=False,
                                      selectmode="browse")
        self.box.pack(fill="both", expand=True)
        self.box.widget.bind("<Double-Button-1>", lambda e: self.edit())
        btns = ru.RFrame(top)
        btns.pack(fill="x", pady=(8, 0))
        for text, cmd in (("New…", self.new), ("Edit…", self.edit), ("Delete", self.delete),
                          ("On / Off", self.toggle)):
            ru.RButton(btns, text=text, command=cmd).pack(side="left", padx=(0, 6))
        ru.RButton(btns, text="Close", default=True, command=self.close).pack(side="right")
        self.refresh()

    def refresh(self):
        h24 = self.clock.h24
        self.items = list(self.clock.alarms.alarms)
        lb = self.box.widget
        lb.delete(0, "end")
        for a in self.items:
            lb.insert("end", "%s  %s" % ("●" if a.enabled else "○", a.describe(h24)))
        if not self.items:
            lb.insert("end", "No alarms.  Press New… to make one.")

    def selected(self):
        sel = self.box.widget.curselection()
        return self.items[sel[0]] if sel and sel[0] < len(self.items) else None

    def new(self):
        self.clock.new_alarm()
        self.refresh()

    def edit(self):
        a = self.selected()
        if a is None or a.kind == "timer":
            return
        self.clock.edit_alarm(a)
        self.refresh()

    def delete(self):
        a = self.selected()
        if a is not None:
            self.clock.alarms.remove(a)
            self.clock.alarms_changed()
            self.refresh()

    def toggle(self):
        a = self.selected()
        if a is not None:
            a.enabled = not a.enabled
            a.snoozed_until = None
            self.clock.alarms.save()
            self.clock.alarms_changed()
            self.refresh()

    def close(self):
        self.clock.alarms_window = None
        self.win.destroy()


# --------------------------------------------------------------------------
# The clock window
# --------------------------------------------------------------------------
class ClockWindow:
    def __init__(self, app, alarms=None, player=None):
        self.app = app
        cfg = ru.load_config()
        key = cfg.get("clock_style")
        self.style_key = key if key in STYLE_BY_KEY else DEFAULT_STYLE
        self.h24 = bool(cfg.get("clock_24h", False))
        self.seconds = bool(cfg.get("clock_seconds", False))      # just hours and minutes, unless asked
        self.date = bool(cfg.get("clock_date", True))
        self.chime = bool(cfg.get("clock_chime", False))
        self.alarms = alarms or AlarmManager(ru.data_path("clock-alarms.json")).load()
        self.player = player or Player()
        self.ringing = None                       # the alarm going off, with its state
        self.waiting = []                         # others that went off at the same moment
        self.alarms_window = None
        self.t0 = time.monotonic()
        self.last_second = None
        self.last_chime = None
        self.last_bell = 0.0
        self.last_sig = None
        self.next_info = (None, None)
        self.job = None
        self.win = win = ru.RWindow(app, "Clock", size=(600, 400), menubar=True, resizable=False)
        self.vars = {"style": tk.StringVar(value=self.style_key), "h24": tk.IntVar(value=int(self.h24)),
                     "seconds": tk.IntVar(value=int(self.seconds)), "date": tk.IntVar(value=int(self.date)),
                     "chime": tk.IntVar(value=int(self.chime))}
        self.build_menus()
        body = ru.RFrame(win.body)
        body.pack(fill="both", expand=True, padx=8, pady=8)
        self.stage = ru.RFrame(body)
        self.stage.pack()
        self.canvas = tk.Canvas(self.stage, highlightthickness=0, bd=0, bg="#000000")
        self.flip = FlipFace(self.stage)
        self.banner = ru.RFrame(body)
        self.banner_text = tk.StringVar()
        ru.RLabel(self.banner, textvariable=self.banner_text, anchor="w").pack(side="left", padx=(0, 12))
        self.stop_btn = ru.RButton(self.banner, text="Stop", default=True, command=self.stop_ringing)
        self.stop_btn.pack(side="right")
        self.snooze_btn = ru.RButton(self.banner, text="Snooze", command=self.snooze)
        self.snooze_btn.pack(side="right", padx=(0, 8))
        self.status = tk.StringVar()
        self.status_label = ru.RLabel(body, textvariable=self.status, font_key="small", anchor="w")
        self.status_label.pack(side="bottom", fill="x", pady=(6, 0))
        win.bind("<Escape>", lambda e: self.stop_ringing())
        win.bind("<space>", lambda e: self.snooze() if self.ringing else None)
        win.bind("<Destroy>", self.destroyed, add="+")
        self.apply_style()
        self.tick()

    # ---- menus --------------------------------------------------------------------------------
    def build_menus(self):
        bar = self.win.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About Clock…", command=lambda: ru.about(
            "Clock", version=ru.__version__,
            text="A RetroUI demo.\n\nEleven clock styles and alarms with sounds, snooze, "
                 "repeat days and a countdown timer.", parent=self.win))
        f = bar.add_menu("File")
        f.add_command("Close Window", accelerator="Cmd+W", command=self.win.destroy)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.app.quit)
        c = bar.add_menu("Clock")
        last_group = None
        for style in STYLES:
            if last_group is not None and style.group != last_group:
                c.add_separator()
            last_group = style.group
            c.add_radiobutton(("Digital: " if style.group == "digital" else "Analog: ") + style.title,
                              self.vars["style"], style.key, command=lambda k=style.key: self.set_style(k))
        c.add_separator()
        c.add_checkbutton("24-Hour Time", self.vars["h24"], command=self.set_options)
        c.add_checkbutton("Show Seconds", self.vars["seconds"], command=self.set_options)
        c.add_checkbutton("Show Date", self.vars["date"], command=self.set_options)
        c.add_checkbutton("Hourly Chime", self.vars["chime"], command=self.set_options)
        a = bar.add_menu("Alarm")
        a.add_command("Alarms…", accelerator="Cmd+L", command=self.show_alarms)
        a.add_command("New Alarm…", accelerator="Cmd+N", command=self.new_alarm)
        a.add_command("Set Timer…", accelerator="Cmd+T", command=self.new_timer)
        a.add_separator()
        a.add_command("Snooze", command=self.snooze)
        a.add_command("Stop Alarm", command=self.stop_ringing)
        a.add_separator()
        sounds = ru.RMenu()
        for key, title in SOUNDS:
            if key != "silent":
                sounds.add_command(title, command=lambda k=key: self.test_sound(k))
        sounds.add_command("Strike the Hour", command=lambda: self.test_sound("strike", 3))
        sounds.add_separator()
        sounds.add_command("Stop Sound", command=self.player.stop)
        a.add_cascade("Try a Sound", sounds)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name, command=lambda n=name: ru.set_theme(n, save=True))
        bar.bind_accelerators(self.win)

    # ---- styles and options ----------------------------------------------------------------------
    @property
    def style(self):
        return STYLE_BY_KEY[self.style_key]

    def set_style(self, key):
        self.style_key = key
        self.vars["style"].set(key)
        ru.save_config(clock_style=key)
        self.apply_style()

    def apply_style(self):
        st = self.style
        self.canvas.pack_forget()
        self.flip.pack_forget()
        if st.key == "flip":
            self.flip.pack()
            for card in self.flip.cards:                  # draw from scratch (no spurious flips)
                card["cur"] = card["prev"] = card["t0"] = card["key"] = None
            self.flip.colon_key = self.flip.info_key = None
        else:
            w, h = st.size
            self.canvas.configure(width=w, height=h)
            self.canvas.pack()
        self.last_sig = None
        self.win.title("Clock — " + st.title)
        self.win.fit()

    def set_options(self):
        self.h24 = bool(self.vars["h24"].get())
        self.seconds = bool(self.vars["seconds"].get())
        self.date = bool(self.vars["date"].get())
        self.chime = bool(self.vars["chime"].get())
        ru.save_config(clock_24h=self.h24, clock_seconds=self.seconds, clock_date=self.date,
                       clock_chime=self.chime)
        self.last_sig = None
        if self.style.key == "flip":
            self.flip.info_key = None
        if self.alarms_window is not None:
            self.alarms_window.refresh()

    # ---- the beat ----------------------------------------------------------------------------------------
    def make_ctx(self, now=None, t=None):
        now = now or datetime.datetime.now()
        t = (time.monotonic() - self.t0) if t is None else t
        alarm, when = self.next_info
        return Ctx(now, self.h24, self.seconds, self.date, when, any(a.enabled for a in self.alarms.alarms),
                   self.ringing is not None, t,
                   self.ringing["alarm"].label if self.ringing else "")

    def tick(self):
        """Runs ten times a second (faster while something moves)."""
        self.job = None
        try:
            now = datetime.datetime.now()
            if now.second != self.last_second:
                self.last_second = now.second
                self.each_second(now)
            ctx = self.make_ctx(now)
            if self.style.key == "flip":
                self.flip.update_face(ctx)
                fast = self.flip.animating()
            else:
                # digital faces change once a minute (once a second if they show seconds)
                tick_part = now.second if (self.seconds or self.style.group == "analog") else None
                sig = (now.hour, now.minute, tick_part, ctx.flash, ctx.any_alarm, ctx.next_alarm,
                       ctx.ringing)
                if self.style.group == "analog":
                    sig += (now.microsecond // 100000, int(ctx.t * (25 if ctx.ringing else 10)))
                if sig != self.last_sig:
                    self.last_sig = sig
                    self.canvas.delete("all")
                    self.style.draw(self.canvas, ctx)
                fast = ctx.ringing
            if self.ringing is not None:
                self.keep_ringing()
        except tk.TclError:
            return                                       # the window is going away
        try:
            self.job = self.win.after(40 if (fast or self.ringing) else 100, self.tick)
        except tk.TclError:
            self.job = None

    def each_second(self, now):
        """Once a second: ring due alarms, strike the hour, update the status line."""
        for a in self.alarms.check(now):
            if self.ringing is None:
                self.start_ringing(a)
            else:
                self.waiting.append(a)
            self.alarms_changed(False)
        if self.chime and now.minute == 0 and now.second == 0 and self.ringing is None \
                and self.last_chime != (now.date(), now.hour):
            self.last_chime = (now.date(), now.hour)
            self.player.play("strike", now.hour % 12 or 12)
        self.next_info = self.alarms.next_alarm(now)
        self.update_status(now)

    def update_status(self, now):
        alarm, when = self.next_info
        if self.ringing is not None:
            return
        if when is None:
            self.status.set("No alarms set.  Alarm > New Alarm… or Set Timer…")
            return
        mins = int((when - now).total_seconds() // 60)
        hours, rest = divmod(mins, 60)
        left = ("%d h %d min" % (hours, rest)) if hours else ("%d min" % rest if mins else "less than a minute")
        when_text = when.strftime("%a ") + format_alarm_time(when.strftime("%H:%M"), self.h24) if alarm.kind != "timer" \
            else when.strftime("%H:%M:%S")
        self.status.set("Next: %s%s — in %s" % (when_text, (" — " + alarm.label) if alarm.label else "", left))

    # ---- alarms ringing ------------------------------------------------------------------------------------
    def start_ringing(self, alarm):
        self.ringing = {"alarm": alarm, "started": time.monotonic()}
        label = alarm.label or ("Timer" if alarm.kind == "timer" else "Alarm")
        when = alarm.time if alarm.kind == "alarm" else datetime.datetime.now().strftime("%H:%M")
        self.banner_text.set("%s — %s" % (format_alarm_time(when, self.h24), label))
        self.snooze_btn.configure(text="Snooze %d min" % alarm.snooze)
        self.banner.pack(fill="x", pady=(8, 0), before=self.status_label)
        self.status.set("")
        try:
            self.win.lift()
            self.win.attributes("-topmost", True)
            self.win.after(3000, lambda: self.win.attributes("-topmost", False))
        except tk.TclError:
            pass
        self.last_bell = 0.0
        self.last_sig = None
        self.win.fit()

    def keep_ringing(self):
        r = self.ringing
        if time.monotonic() - r["started"] > RING_SECONDS:
            self.stop_ringing(missed=True)
            return
        sound = r["alarm"].sound
        if sound == "silent":
            return
        if not self.player.playing():
            if not self.player.play(sound) and time.monotonic() - self.last_bell > 1.0:
                self.last_bell = time.monotonic()
                self.win.bell()

    def stop_ringing(self, missed=False):
        """Silence the alarm (it keeps its place in the list; a repeating one rings again later)."""
        r, self.ringing = self.ringing, None
        if r is None:
            return
        self.player.stop()
        self.banner.pack_forget()
        self.last_sig = None
        self.next_info = self.alarms.next_alarm(datetime.datetime.now())
        self.alarms_changed()
        if missed:                                       # (after the usual status line, so it stays)
            self.status.set("Missed: %s" % (r["alarm"].label or "alarm"))
        self.win.fit()
        if self.waiting:
            self.start_ringing(self.waiting.pop(0))

    def snooze(self):
        r = self.ringing
        if r is None:
            self.win.bell()
            return
        alarm = r["alarm"]
        now = datetime.datetime.now()
        self.alarms.snooze(alarm, now)
        until = datetime.datetime.fromtimestamp(alarm.snoozed_until)
        self.stop_ringing()
        self.status.set("Snoozed until %s" % format_alarm_time(until.strftime("%H:%M"), self.h24))

    # ---- editing alarms --------------------------------------------------------------------------------------------
    def alarms_changed(self, refresh=True):
        self.next_info = self.alarms.next_alarm(datetime.datetime.now())
        self.last_sig = None
        if refresh and self.alarms_window is not None:
            self.alarms_window.refresh()
        if self.ringing is None:
            self.update_status(datetime.datetime.now())

    def test_sound(self, name, strikes=1):
        if not self.player.play(name, strikes):
            self.win.bell()

    def show_alarms(self):
        if self.alarms_window is None:
            self.alarms_window = AlarmsWindow(self)
        else:
            self.alarms_window.win.lift()

    def new_alarm(self):
        a = ask_alarm(self.win, None, self.h24, self.test_sound)
        self.player.stop()
        if a is not None:
            self.alarms.add(a)
            self.alarms_changed()

    def edit_alarm(self, alarm):
        new = ask_alarm(self.win, alarm, self.h24, self.test_sound)
        self.player.stop()
        if new is not None:
            alarm.time, alarm.label, alarm.days = new.time, new.label, new.days
            alarm.sound, alarm.snooze, alarm.enabled = new.sound, new.snooze, True
            alarm.last_fired, alarm.snoozed_until = "", None
            self.alarms.save()
            self.alarms_changed()

    def new_timer(self):
        got = ask_timer(self.win)
        if got is None:
            return
        minutes, label, sound = got
        self.alarms.add_timer(minutes, datetime.datetime.now(), label, sound)
        self.alarms_changed()
        self.status.set("Timer set for %g minute%s." % (minutes, "" if minutes == 1 else "s"))

    def destroyed(self, e):
        if e.widget is self.win:
            self.player.stop()
            if self.job is not None:
                try:
                    self.win.after_cancel(self.job)
                except tk.TclError:
                    pass
                self.job = None


def main(theme=None):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    ClockWindow(app)
    app.mainloop()


if __name__ == "__main__":
    if ru.handle_app_args(sys.argv[1:], __file__, **APP_OPTIONS):
        sys.exit()
    main(sys.argv[1] if len(sys.argv) > 1 else None)
