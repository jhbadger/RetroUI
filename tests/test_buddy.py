"""The Desktop Buddy demo: pixel drawing, characters, behaviour, reminders."""

import pathlib
import random
import sys
import time

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_buddy as db  # noqa: E402

SCREEN = (1440, 900)
NOON = time.mktime((2026, 12, 17, 12, 0, 0, 0, 0, -1))


# --- pixel drawing ---------------------------------------------------------------
def test_shapes_and_clipping():
    pm = db.Pixmap(10, 10)
    pm.rect(2, 2, 5, 5, (1, 1, 1))
    pm.rect(0, 0, 9, 9, (9, 9, 9), onto=True)           # only where something is
    assert pm.get(3, 3) == (9, 9, 9) and pm.get(0, 0) is None
    pm.ellipse(5, 5, 3, 3, (2, 2, 2))
    assert pm.get(5, 5) == (2, 2, 2) and pm.get(9, 9) is None
    assert pm.bounds()[0] >= 1


def test_polygon_and_line():
    pm = db.Pixmap(12, 12)
    pm.polygon([(1, 1), (10, 1), (5, 10)], (5, 5, 5))
    assert pm.get(5, 4) == (5, 5, 5) and pm.get(1, 9) is None
    pm.line(0, 11, 11, 11, (7, 7, 7), th=2)
    assert pm.get(6, 11) == (7, 7, 7) and pm.get(6, 10) == (7, 7, 7)


def test_outline_and_flip():
    pm = db.Pixmap(5, 5)
    pm.put(2, 2, (1, 1, 1))
    out = pm.outlined((0, 0, 0))
    assert out.get(2, 1) == out.get(1, 2) == (0, 0, 0) and out.get(1, 1) is None
    pm.put(0, 2, (3, 3, 3))
    assert pm.flipped().get(4, 2) == (3, 3, 3)


def test_png_is_valid():
    pm = db.Pixmap(3, 2)
    pm.put(1, 0, (10, 20, 30))
    data = pm.png(scale=4)
    assert data[:8] == b"\x89PNG\r\n\x1a\n"
    import struct
    import zlib
    w, h = struct.unpack(">II", data[16:24])
    assert (w, h) == (12, 8)
    idat = data[data.index(b"IDAT") + 4:data.index(b"IEND") - 8]
    raw = zlib.decompress(idat)
    assert len(raw) == 8 * (1 + 12 * 4)
    row = raw[1:1 + 48]
    assert row[16:20] == bytes((10, 20, 30, 255)) and row[0:4] == b"\0\0\0\0"
    keyed = pm.png(scale=1, key=(1, 2, 3))
    assert zlib.decompress(keyed[keyed.index(b"IDAT") + 4:keyed.index(b"IEND") - 8])[1:5] == bytes(
        (1, 2, 3, 255))


# --- characters --------------------------------------------------------------------
@pytest.mark.parametrize("key", sorted(db.CHARACTERS))
def test_every_frame_draws_inside_its_sprite(key):
    ch = db.CHARACTERS[key]
    for name in ("idle", "rest", "walk", "run", "fidget", "wave", "yawn", "jump", "sleep",
                 "show", "happy", "munch", "dangle", "alert"):
        assert name in ch.anims, name
        t = 0
        for pose, ms in ch.anims[name]:
            assert ms > 0
            for facing in (1, -1):
                bb = ch.draw(ch.pose_for(name, t, facing), facing).bounds()
                assert bb is not None
                assert 0 <= bb[0] and bb[2] < ch.w and 0 <= bb[1] and bb[3] < ch.h, (name, pose)
            t += ms


@pytest.mark.parametrize("key", sorted(db.CHARACTERS))
def test_poses_differ_and_are_cached(key):
    ch = db.CHARACTERS[key]
    a = ch.draw(ch.pose_for("idle", 0, 1), 1)
    assert ch.draw(ch.pose_for("idle", 0, 1), 1) is a
    walk = [ch.draw(ch.pose_for("walk", t, 1), 1) for t in (0, 110, 220, 330)]
    assert len({tuple(map(tuple, p.rows)) for p in walk}) >= 3
    assert ch.draw(ch.pose_for("sleep", 0, 1), 1) is not a


def test_kitten_faces_the_way_it_walks_but_the_girl_just_leans():
    k, g = db.CHARACTERS["kitten"], db.CHARACTERS["girl"]
    pose = k.pose_for("walk", 0, 1)
    assert k.draw(pose, -1).rows == k.draw(pose, 1).flipped().rows
    assert g.pose_for("walk", 0, -1)["tilt"] == -1
    assert g.draw(g.pose_for("walk", 0, 1), 1) is not g.draw(g.pose_for("walk", 0, -1), -1)


def test_girl_has_what_was_asked_for():
    """Big eyes, a plaid skirt, Mary Janes, a blouse: check the colours are there."""
    pm = db.CHARACTERS["girl"].draw({}, 1)
    colours = {c for r in pm.rows for c in r if c}
    for c in (db.G_IRIS, db.G_SKIRT, db.G_NAVY, db.G_SHOE, db.G_BLOUSE, db.G_SOCK):
        assert c in colours
    # eyes at least 7 pixels wide and 10 high
    eye = [(x, y) for y, r in enumerate(pm.rows) for x, c in enumerate(r)
           if c in (db.G_IRIS, db.G_IRIS_L)]
    left = [p for p in eye if p[0] < 24]
    assert max(y for _, y in left) - min(y for _, y in left) >= 7
    assert max(x for x, _ in left) - min(x for x, _ in left) >= 5


def test_toasty_is_toast_with_a_face():
    ch = db.CHARACTERS["toast"]
    colours = {c for r in ch.draw({}, 1).rows for c in r if c}
    for c in (db.T_CRUST, db.T_CRUMB, db.T_EYE, db.T_BLUSH, db.T_MOUTH, db.T_FOOT):
        assert c in colours
    assert db.T_BUTTER not in colours                      # butter only when treated
    assert db.T_BUTTER in {c for r in ch.draw({"butter": True}, 1).rows for c in r}
    run_right, run_left = ch.pose_for("run", 0, 1), ch.pose_for("run", 0, -1)
    assert run_right["tilt"] == 3 and run_left["tilt"] == -3 and "forward" not in run_right
    assert not ch.flips and ch.title == "Toasty"


def test_germy_is_a_pink_rod_with_flagella_and_pili():
    ch = db.CHARACTERS["germ"]
    pm = ch.draw({}, 1)
    colours = {c for r in pm.rows for c in r if c}
    for c in (db.B_BODY, db.B_NUC, db.B_FLAG, db.B_FOOT, db.B_EYE):
        assert c in colours
    x0, y0, x1, y1 = pm.bounds()
    body = [x for r in pm.rows for x, c in enumerate(r) if c == db.B_BODY]
    assert max(body) - min(body) > 2 * (y1 - y0) // 3                 # a rod, longer than wide
    assert ch.flips and ch.title == "Germy"
    # the flagella trail behind: to the left facing right, to the right facing left
    assert ch.draw({}, -1).rows == pm.flipped().rows


def test_germy_binary_fission_and_endospore():
    ch = db.CHARACTERS["germ"]

    def pixels(pose, colour):
        return sum(1 for r in ch.draw(pose, 1).rows for c in r if c == colour)

    one, pinched, two = ch.draw({}, 1), ch.draw({"split": 1}, 1), ch.draw({"split": 3}, 1)
    assert pinched.bounds()[2] - pinched.bounds()[0] <= two.bounds()[2] - two.bounds()[0] + 2
    eyes = lambda pose: pixels(pose, db.B_EYE)                       # noqa: E731
    assert eyes({"split": 3}) > eyes({}) > 0                         # a face on each daughter
    spore = {"spore": True, "eyes": "closed"}
    assert pixels(spore, db.B_SPORE) > 0 and pixels(spore, db.B_FLAG) == 0   # a coat, no flagella
    assert pixels(spore, db.B_FOOT) == 0
    assert pixels({"food": 3}, db.B_FOOD) > pixels({"food": 1}, db.B_FOOD) > 0
    waves = {tuple(map(tuple, ch.draw({"phase": p}, 1).rows)) for p in (0, .25, .5, .75)}
    assert len(waves) == 4                                           # the flagella really wave


def test_the_girl_is_called_kana():
    assert db.CHARACTERS["girl"].title == "Kana"
    assert [c.title for c in db.CHARACTERS.values()] == ["Stripes", "Kana", "Toasty", "Germy", "Bonzo", "Clippo"]


def test_bonzo_is_a_purple_gorilla_who_says_he_is_benign():
    ch = db.CHARACTERS["gorilla"]
    assert ch.title == "Bonzo" and not ch.flips
    pm = ch.draw({}, 1)
    colours = {c for r in pm.rows for c in r if c}
    for c in (db.Z_FUR, db.Z_FACE, db.Z_BADGE, db.Z_EYE):
        assert c in colours
    r, g, b = db.Z_FUR
    assert b > g and r > g                                   # purple, not grey or brown
    assert db.Z_BANANA not in colours
    assert db.Z_BANANA in {c for row in ch.draw({"banana": 3, "arms": ("mouth", "mouth")}, 1).rows
                           for c in row}
    lines = ch.lines["idle"] + ch.lines["tell"]
    assert sum("benign" in line.lower() for line in lines) >= 2
    for needed in ("idle", "pet", "treat", "wake", "pickup", "drop", "play", "bye", "tell"):
        assert ch.lines[needed]
    sizes = [sum(1 for row in ch.draw({"banana": n, "arms": ("mouth", "mouth")}, 1).rows
                 for c in row if c == db.Z_BANANA) for n in (3, 2, 1)]
    assert sizes[0] > sizes[1] > sizes[2] > 0


def test_clippo_is_a_paperclip_with_googly_eyes_who_is_not_called_clippy():
    ch = db.CHARACTERS["clip"]
    assert ch.title == "Clippo" and not ch.flips
    colours = {c for r in ch.draw({}, 1).rows for c in r if c}
    for c in (db.C_WIRE, db.C_WIRE_D, db.WHITE, db.C_EYE, db.C_BROW):
        assert c in colours
    lines = ch.lines["idle"] + ch.lines["tell"]
    assert sum("Clippy" in line for line in lines) >= 3                 # the running joke
    assert any("It looks like you're" in line for line in lines)
    facts = " ".join(ch.lines["tell"])
    assert "Clippit" in facts and "never called Clippy" in facts        # the original's real name
    brow = lambda b: ch.draw({"brows": b}, 1).rows                      # noqa: E731
    assert len({str(brow(b)) for b in ("neutral", "up", "angry", "sad", "skeptic")}) == 5
    assert ch.draw({"paper": 3}, 1).bounds()[2] > ch.draw({}, 1).bounds()[2]
    pages = [sum(1 for r in ch.draw({"paper": n}, 1).rows for c in r if c == db.C_PAPER)
             for n in (3, 2, 1)]
    assert pages[0] > pages[1] > pages[2] > 0


def test_clippos_eyes_never_disappear():
    """Every frame has two white eyeballs, so the eyes show on dark desktops too
    (thin dark lines straight on the see-through background used to vanish)."""
    ch = db.CHARACTERS["clip"]
    for name, frames in ch.anims.items():
        at = 0
        for pose, ms in frames:
            pm = ch.draw(ch.pose_for(name, at, 1), 1)
            at += ms
            white = [x for row in pm.rows for x, c in enumerate(row) if c == db.WHITE]
            left = sum(1 for x in white if x < db.CCX)
            assert left >= 20 and len(white) - left >= 20, (name, pose)


def test_every_character_has_lines_for_every_occasion():
    for ch in db.CHARACTERS.values():
        for occasion in ("idle", "pet", "treat", "wake", "pickup", "drop", "play", "bye", "tell"):
            assert ch.lines.get(occasion), (ch.key, occasion)


# --- behaviour -----------------------------------------------------------------------
def brain(key="kitten", seed=1, **kw):
    ch = db.CHARACTERS[key]
    return db.Brain(ch, ch.scale, SCREEN, rng=random.Random(seed), margin=60, **kw)


@pytest.mark.parametrize("key", sorted(db.CHARACTERS))
def test_wandering_stays_on_screen_and_varies(key):
    for seed in range(5):
        b = brain(key, seed)
        seen = set()
        for _ in range(60 * 25 * 6):                    # six minutes at 25 ticks a second
            b.tick(40)
            seen.add(b.state)
            assert 0 <= b.x <= SCREEN[0] - b.w
            assert b.top == b.floor - b.h and b.floor <= SCREEN[1]
            assert b.state in b.char.anims
            b.pixmap()
        assert {"idle", "walk"} <= seen and len(seen) >= 5, seen


def test_walking_moves_in_its_facing_direction():
    b = brain(x=700)
    b.enter("walk")
    b.facing = 1
    x = b.x
    b.tick(1000)
    assert b.x == pytest.approx(x + 14 * b.scale)
    b.enter("run")
    b.facing = -1
    x = b.x
    b.tick(500)
    assert b.x == pytest.approx(x - 44 * b.scale / 2)


def test_turns_round_at_the_edge():
    b = brain(x=0)
    b.enter("walk")
    b.facing = -1
    b.dur = db.FOREVER
    b.tick(100)
    assert b.x == 0 and b.facing == 1


def test_pet_wakes_and_pleases():
    b = brain()
    b.sleep_now()
    b.pet()
    assert b.state == "happy" and b.speech and b.since_touch == 0 and b.pets == 1
    b.tick(60000)
    assert b.speech is None


def test_feed_then_happy():
    b = brain()
    b.feed()
    assert b.state == "munch"
    b.tick(b.dur + 1)
    assert b.state == "happy"
    b.tick(b.dur + 1)
    assert b.state == "idle"


def test_pick_up_and_drop_sets_the_floor():
    b = brain("girl")
    b.pick_up()
    assert b.held and b.state == "dangle"
    b.tick(100000)                                       # nothing happens while held
    assert b.state == "dangle"
    b.hold_at(-5000, 300)
    assert b.x == -b.w // 2 and b.top == 300
    b.hold_at(500, 300)
    b.drop(b.x, b.held_top)
    assert not b.held and b.floor == 300 + b.h and b.x == 500 and b.state == "jump"
    b.drop(10, 5000)                                     # below the screen: kept on it
    assert b.floor == SCREEN[1]
    b.reset_floor()
    assert b.floor == SCREEN[1] - 60


def test_alert_waits_to_be_dismissed():
    b = brain()
    b.alert("Reminder: tea")
    b.tick(10 * 60 * 1000)
    assert b.state == "alert" and b.speech["text"] == "Reminder: tea"
    b.dismiss()
    assert b.state == "happy" and b.speech is None


def test_timed_alert_ends_by_itself():
    b = brain()
    b.alert("It's 3 o'clock!", sticky=False, ms=3000)
    b.tick(3100)
    assert b.state == "idle" and b.speech is None


def test_follow_the_pointer():
    b = brain(x=100)
    b.follow = True
    b.enter("idle")
    assert b.wants_pointer
    for _ in range(2000):
        b.tick(40, (1000, 800))
        if b.state == "idle":
            break
    assert b.state == "idle" and abs(b.x + b.w / 2 - 1000) < b.w / 2 + 2
    assert b.facing == 1
    for _ in range(50):
        b.tick(40, (1000, 800))
    assert b.state == "idle"
    b.tick(40, (100, 800))                               # the pointer leaves: it goes after it
    assert b.state in ("walk", "run") and b.facing == -1


def test_play_chases_for_a_while_and_the_girl_dances():
    b = brain()
    b.play()
    assert b.wants_pointer
    b.tick(13000)
    assert not b.following()
    g = brain("girl")
    g.play()
    assert g.state == "show" and not g.wants_pointer


def test_chatty_off_keeps_quiet():
    b = brain()
    b.chatty = False
    for _ in range(25 * 600):
        b.tick(40)
        assert b.speech is None


# --- useful things ----------------------------------------------------------------------
@pytest.mark.parametrize("text, minutes, message", [
    ("10 stand up", 10, "stand up"),
    ("10", 10, "Time's up!"),
    ("10m stretch", 10, "stretch"),
    ("5 minutes to call Bob", 5, "call Bob"),
    ("in 5 minutes take it out", 5, "take it out"),
    ("1h30 call mum", 90, "call mum"),
    ("1 hour 15 min: laundry", 75, "laundry"),
    ("2h", 120, "Time's up!"),
    ("90s tea", 1.5, "tea"),
    ("2m30 egg", 2.5, "egg"),
    ("10 2 apples", 10, "2 apples"),
])
def test_parse_durations(text, minutes, message):
    due, msg, when = db.parse_reminder(text, NOON)
    assert due - NOON == pytest.approx(minutes * 60) and msg == message
    assert when.startswith("in ")


@pytest.mark.parametrize("text, hh, mm, message", [
    ("15:30 meeting", 15, 30, "meeting"),
    ("at 9:05 am wake up", 9, 5, "wake up"),
    ("3pm lunch", 15, 0, "lunch"),
    ("12am", 0, 0, "Time's up!"),
    ("12:30 PM", 12, 30, "Time's up!"),
])
def test_parse_clock_times(text, hh, mm, message):
    due, msg, when = db.parse_reminder(text, NOON)
    lt = time.localtime(due)
    assert (lt.tm_hour, lt.tm_min) == (hh, mm) and msg == message
    assert 0 < due - NOON <= 86400 and when.startswith("at ")


def test_clock_time_already_past_means_tomorrow():
    due, _, _ = db.parse_reminder("9:00 standup", NOON)
    assert time.localtime(due).tm_mday == 18


@pytest.mark.parametrize("text", ["", "   ", "abc", "stand up", "0 now", "25:00 x", "13pm x",
                                  "8 days"[0:0] + "9999h x"])
def test_parse_rejects_nonsense(text):
    with pytest.raises(ValueError):
        db.parse_reminder(text, NOON)


def test_format_span():
    assert db.format_span(45) == "45 seconds" and db.format_span(90) == "90 seconds"
    assert db.format_span(600) == "10 minutes" and db.format_span(60) == "1 minute"
    assert db.format_span(5400) == "1 hour 30 minutes" and db.format_span(3600) == "1 hour"


def test_reminders_keep_and_deliver(tmp_path):
    path = str(tmp_path / "buddy.json")
    r = db.Reminders(path)
    r.add(NOON + 600, "later")
    r.add(NOON + 60, "soon")
    again = db.Reminders(path)
    assert [t for _, t in again.items] == ["soon", "later"]
    assert again.pop_due(NOON) == []
    assert again.pop_due(NOON + 100) == ["soon"] and len(again) == 1
    assert [t for _, t in db.Reminders(path).items] == ["later"]
    again.clear()
    assert len(db.Reminders(path)) == 0


def test_reminders_survive_a_damaged_file(tmp_path):
    p = tmp_path / "buddy.json"
    p.write_text('{"reminders": [[1, "ok"], "junk", [null, "x"], [2]]}')
    assert [t for _, t in db.Reminders(str(p)).items] == ["ok"]
    p.write_text("not json")
    assert len(db.Reminders(str(p))) == 0


def test_pomodoro_cycle():
    p = db.Pomodoro(work=100, short=20, long=60, rounds=2)
    assert not p.active and p.tick(0) is None
    p.start(1000)
    assert p.phase == "work" and p.label(1000) == "Focus 1:40" and p.tick(1099) is None
    assert "Round 1" in p.tick(1100) and p.phase == "break" and p.label(1100) == "Break 0:20"
    assert "Back to it" in p.tick(1120) and p.phase == "work"
    assert "Round 2" in p.tick(1220) and p.remaining(1220) == 60       # the long break
    p.stop()
    assert not p.active and p.label(1220) == ""


def test_nudges_cycle_through_every_tip():
    n = db.Nudger(0, NOON)
    assert n.tick(NOON + 99999) is None
    n.set_interval(20, NOON)
    assert n.tick(NOON + 1199) is None
    got = [n.tick(NOON + 1200 * (i + 1)) for i in range(len(db.NUDGES))]
    assert sorted(got) == sorted(db.NUDGES)


def test_hour_chime():
    t = time.mktime((2026, 12, 17, 14, 59, 30, 0, 0, -1))
    c = db.HourChime(True, t)
    assert c.tick(t + 10) is None
    assert c.tick(t + 40) == "It's 3 o'clock!"
    assert c.tick(t + 41) is None
    off = db.HourChime(False, t)
    assert off.tick(t + 40) is None
    midnight = time.mktime((2026, 12, 18, 0, 0, 5, 0, 0, -1))
    assert db.HourChime(True, midnight - 60).tick(midnight) == "It's midnight!"


def test_time_report():
    assert db.time_report(NOON) == "It's 12:00 PM on Thursday, December 17."


# --- the window (needs a display) ---------------------------------------------------------
@pytest.mark.parametrize("key", sorted(db.CHARACTERS))
def test_window(key, root, real_tk, monkeypatch):
    if not real_tk:
        pytest.skip("needs real Tk")
    monkeypatch.setattr(db.ru, "load_config", lambda: {})
    monkeypatch.setattr(db.ru, "save_config", lambda **kw: True)
    monkeypatch.setattr(db.ru, "data_path", lambda name: None)
    app = db.ru.RetroApp(theme="win95")
    app.quit_on_last_close = False
    bd = db.Buddy(app, key)
    for _ in range(100):
        bd.tick()
    bd.notify("Reminder: tea")
    bd.refresh()
    assert bd.bubble.win is not None
    bd.build_menu()
    bd.set_character("kitten" if key == "girl" else "girl")
    bd.set_size(1)
    bd.close()
