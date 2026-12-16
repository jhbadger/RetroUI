"""The Music demo: query parsing, field matching, list formatting, the queue and config handling."""

import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_music as dm  # noqa: E402


def track(title="Song", artist="Band", album="LP", src="YouTube Music", **kw):
    return dm.item(src, "track", title, artist, album, kw.pop("dur", 200), **kw)


def test_fmt_and_parse_time():
    assert dm.fmt_time(None) == "" and dm.fmt_time(-1) == ""
    assert dm.fmt_time(59) == "0:59" and dm.fmt_time(245) == "4:05"
    assert dm.fmt_time(3723) == "1:02:03"
    assert dm.parse_time("3:59") == 239.0 and dm.parse_time("1:02:03") == 3723.0
    assert dm.parse_time("245.5") == 245.5 and dm.parse_time("x") is None
    assert dm.parse_time(None) is None and dm.parse_time(7) == 7.0


def test_query_plain_words_go_to_the_menu_field():
    q = dm.Query("kid a")
    assert q.any == "kid a" and q.f == {}
    q = dm.Query("kid a", "album")
    assert q.any == "" and q.f == {"album": "kid a"}


def test_query_typed_fields():
    q = dm.Query("artist:radiohead album:kid a")
    assert q.f == {"artist": "radiohead", "album": "kid a"} and q.any == ""
    q = dm.Query("by:Bowie track:Heroes tag:glam")
    assert q.f == {"artist": "Bowie", "title": "Heroes", "genre": "glam"}
    q = dm.Query("live artist:miles davis", "album")
    assert q.f == {"album": "live", "artist": "miles davis"}
    q = dm.Query('artist:"the band" rest', None)
    assert q.f["artist"] == "the band" and q.any == "rest"
    assert dm.Query("   ").any == "" and not dm.Query("   ").f


def test_query_text_and_str():
    q = dm.Query("lead artist:a album:b")
    assert q.text() == "lead a b"
    assert str(q) == '"lead", artist "a", album "b"'


def test_norm_and_words_in():
    assert dm.norm("Beyoncé") == "beyonce"
    assert dm.words_in("beyonce", "Beyoncé - Halo")
    assert dm.words_in("halo beyonce", "Beyoncé - Halo")
    assert not dm.words_in("halo adele", "Beyoncé - Halo")
    assert dm.words_in("", "anything")


def test_field_match():
    t = track("Halo", "Beyoncé", "I Am...")
    assert dm.field_match(t, "artist", "beyonce") and not dm.field_match(t, "artist", "adele")
    assert dm.field_match(t, "album", "i am") and dm.field_match(t, "title", "halo")
    yt = dm.item("YouTube", "track", "Miles Davis - So What", "", "", 500)
    assert dm.field_match(yt, "artist", "miles davis")       # uploads put the artist in the title
    alb = dm.album_item("Bandcamp", "Kind of Blue", "Miles Davis")
    assert dm.field_match(alb, "album", "kind of blue")
    assert not dm.field_match(alb, "title", "kind of blue")  # titles are for tracks
    assert dm.field_match(track(genre="jazz"), "genre", "jazz")
    assert dm.field_match(t, "unknown", "x")


def test_item_defaults():
    it = dm.item("File", "track", "")
    assert it["title"] == "(untitled)" and it["artist"] == "" and it["alb"] is None


def test_cell_text():
    t = track("Halo", dur=245)
    assert dm.cell_text(t, "len") == "4:05" and dm.cell_text(t, "kind") == "Track"
    assert dm.cell_text(t, "src") == "YouTube Music" and dm.cell_text(t, "title") == "Halo"
    alb = dm.album_item("Bandcamp", "Kind of Blue", "Miles Davis", info="5 tracks")
    assert dm.cell_text(alb, "title") == "Kind of Blue  ▸"       # albums open rather than play
    assert dm.cell_text(alb, "len") == "5 tracks"                 # no length: the info instead
    assert dm.cell_text(alb, "artist") == "Miles Davis" and dm.cell_text(alb, "genre") == ""


def test_clip_and_rows():
    assert dm.clip("abc", 5) == "abc  "
    assert dm.clip("abcdefgh", 5) == "abcd…" and len(dm.clip("abcdefgh", 5)) == 5
    assert dm.clip("a\n b", 6) == "a b   "
    cols = (("title", "Title", 6), ("artist", "Artist", 4))
    assert dm.format_cells(["Halo", "Bey"], cols) == "Halo   Bey"
    assert dm.format_cells(["", ""], cols) == ""
    assert dm.format_heading(cols) == "Title  Arti…" or dm.format_heading(cols).startswith("Title")


def test_is_dead():
    assert dm.is_dead(track(info="not streamable"))
    assert not dm.is_dead(track()) and not dm.is_dead(dm.album_item("X", "a", info="not streamable"))


def test_queue_after_removal():
    q = ["a", "b", "c", "d", "e"]
    assert dm.queue_after_removal(q, 2, [0]) == (["b", "c", "d", "e"], 1)       # earlier: shifts
    assert dm.queue_after_removal(q, 2, [4]) == (["a", "b", "c", "d"], 2)       # later: unchanged
    assert dm.queue_after_removal(q, 2, [2]) == (["a", "b", "d", "e"], 1)       # the playing one
    assert dm.queue_after_removal(q, 2, [0, 1, 2]) == (["d", "e"], -1)
    assert dm.queue_after_removal(q, -1, [1]) == (["a", "c", "d", "e"], -1)
    assert dm.queue_after_removal([], 0, []) == ([], 0)


def test_file_item(tmp_path):
    song = tmp_path / "Album" / "01 Intro.mp3"
    song.parent.mkdir()
    song.write_bytes(b"")
    it = dm.file_item(str(song))
    assert it["src"] == "File" and it["kind"] == "track" and it["url"] == str(song)
    assert it["title"] == "01 Intro.mp3" and it["alb"]["title"] == "Album"
    (song.parent / "cover.jpg").write_bytes(b"x")
    assert dm.file_item(str(song))["art"].endswith("cover.jpg")
    other = song.parent / "02 Next.mp3"
    other.write_bytes(b"")
    names = [t["title"] for t in dm.folder_tracks(dm.file_item(str(song))["alb"])]
    assert names == ["01 Intro.mp3", "02 Next.mp3"]


def test_url_items_for_plain_links():
    got = dm.url_items("https://example.com/stream.mp3")
    assert len(got) == 1 and got[0]["src"] == "URL" and got[0]["url"].endswith("stream.mp3")


def test_needs_ytdlp():
    assert dm.needs_ytdlp("https://www.youtube.com/watch?v=x")
    assert dm.needs_ytdlp("https://youtu.be/x") and dm.needs_ytdlp("https://soundcloud.com/a/b")
    assert not dm.needs_ytdlp("https://example.com/a.mp3")


def test_sources_and_field_support_agree():
    names = [n for n, _ in dm.SOURCES]
    assert names[0] == "All" and "Radio" in names and "Spotify" in names
    for n in names:
        if n != "All":
            assert n in dm.FIELD_SUPPORT


def test_config_loading(tmp_path, monkeypatch):
    monkeypatch.setenv("XDG_CONFIG_HOME", str(tmp_path / "cfg"))
    monkeypatch.setattr(dm, "LEGACY_CONFIG", str(tmp_path / "old.json"))
    assert dm.load_config() == {}
    (tmp_path / "old.json").write_text('{"volume": 42, "favourites": []}')
    assert dm.load_config()["volume"] == 42                      # carried over from tkmusic
    assert dm.ru.write_json(dm.ru.data_path(dm.STATE_NAME), {"volume": 7})
    assert dm.load_config() == {"volume": 7}                     # then this app's own file wins
    (tmp_path / "old.json").write_text("garbage")
    assert dm.load_config() == {"volume": 7}


def test_window(tmp_path, root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk (fonts, list boxes)")
    import retroui as ru
    app = ru.RetroApp(theme="platinum")
    app.quit_on_last_close = False
    w = dm.MusicWindow(app)
    root.update()
    items = [track("One"), track("Two"), track("Three")]
    w.show_items("Test", items)
    assert w.tree.items == items and w.tree.selected_items() == [items[0]]
    w.queue_extend(items) if dm.TOOLS.mpv else w.queue.extend(items)
    w.refresh_queue()
    assert len(w.qtree.items) == 3
    w.qtree.select(1)
    w.queue_remove()
    assert [x["title"] for x in w.queue] == ["One", "Three"]
    w.toggle_fav_item(items[0])
    assert w.is_favourite(items[0]) and w.fav_tree.items
    w.toggle_fav_item(items[0])
    assert not w.is_favourite(items[0])
    w.select_tab("Favourites")
    w.select_tab("Results")
    w.quit()
