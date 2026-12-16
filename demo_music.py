#!/usr/bin/env python3
"""RetroUI demo: a music player that searches and plays from many places.

Standard library only for the program itself; playback is done by mpv, and
YouTube / YouTube Music / SoundCloud audio is fetched with yt-dlp (the newest
yt-dlp found on the PATH or in Homebrew is used).

    python3 demo_music.py [theme] [search words | audio files / playlists]
    python3 demo_music.py --build-app [DIR]     # macOS "RetroUI Music.app"

Sources:
  YouTube Music     song search (YouTube Music's own search API)
  YouTube           video search via yt-dlp
  SoundCloud        track search via yt-dlp
  Bandcamp          artists / albums / tracks (full streams where the artist
                    allows it)
  Internet Archive  live recordings, netlabels, old 78s ...
  Radio             ~50,000 internet radio stations (radio-browser.info)
  Spotify           search only: Spotify does not allow other programs to
                    stream its audio, so a Spotify track is played from
                    YouTube Music (or opened in the Spotify app/web player).
                    Needs a free API key from developer.spotify.com, set as
                    spotify_client_id / spotify_client_secret in
                    ~/.config/retroui/music.json (or ~/.tkmusic.json) or
                    SPOTIFY_CLIENT_ID / _SECRET.
  A URL typed into the search box is played directly (or opened, for
  Bandcamp and Internet Archive pages).

Searching: the menu next to the source picks the field the words are
matched against (any, artist, album, title or genre), and fields can also
be typed into the search box, as in
    artist:radiohead album:kid a        (also by:, track:, song:, tag:)
Words before the first field go to the field in the menu.  Spotify and the
Internet Archive search fields themselves; YouTube Music, YouTube,
SoundCloud and Bandcamp results are searched for all the words and then
filtered on the field; sources that cannot search a field are skipped
(radio stations only have a genre).

The app opens audio files and playlists dropped on it or opened from Finder.

Album art is shown for the track playing and the album open, from the
source (or a cover image in a local file's folder, or the picture in the
file itself).  Tk cannot read JPEG, so covers are converted to PNG with
sips (macOS), ImageMagick, ffmpeg or Pillow, and cached in ~/Library/
Caches/tkmusic.  "Go to album" finds a track's album at its own source,
or on YouTube Music for sources without albums (YouTube, SoundCloud).

Keys:
  Return (search box)   search            Cmd/Ctrl-F or /   go to search box
  Return / double-click play (albums, artists and archive items open)
  BackSpace             back to the previous list
  A                     add to queue      N   play next
  F                     add to / remove from favourites
  G                     go to the album the selected track is on
  Cmd/Ctrl-G            go to the album of the track playing (or click
                        its cover art)
  Cmd/Ctrl-D            add the album of the track playing (or the radio
                        station playing) to favourites, or remove it; for
                        any track, right-click > Add album to favourites
The Favourites tab can show all favourites, or just songs, albums or
radio stations.
  Space                 pause / resume    Cmd/Ctrl-Left / Right  prev / next
  Delete (queue)        remove from queue
  Right-click           more actions (open web page, copy URL ...)
"""

import base64
import hashlib
import html
import json
import math
import os
import queue
import re
import shutil
import socket
import struct
import subprocess
import sys
import threading
import time
import tkinter as tk
import tkinter.font as tkfont
import unicodedata
import urllib.parse
import urllib.request
import webbrowser
import zlib

import retroui as ru

# app icon: a pair of beamed notes
ICON = ru.Icon.pixel_art([
    "................",
    "......KKKKKKKK..",
    "......KWWWWWWK..",
    "......KWWWWWWK..",
    "......KW....WK..",
    "......KW....WK..",
    "......KW....WK..",
    "......KW....WK..",
    "...KKKKW..KKKKK.",
    "..KWWWKW.KWWWWK.",
    "..KWWWWK.KWWWWK.",
    "..KWWWWK.KWWWWK.",
    "...KKKK...KKKK..",
    "................",
    "................",
    "................",
], {"K": (50, 20, 60), "W": (255, 255, 255)},
    plate=((236, 64, 122), (94, 53, 177)))
APP_OPTIONS = dict(name="RetroUI Music", icon=ICON,
                   documents=[("Audio file or playlist", [
                       "mp3", "m4a", "aac", "flac", "ogg", "opus", "wav", "aiff", "m3u", "m3u8",
                       "pls"])])

STATE_NAME = "music.json"
LEGACY_CONFIG = os.path.expanduser("~/.tkmusic.json")      # the standalone tkmusic's settings

# an app started from Finder gets a minimal PATH; mpv and yt-dlp (and the
# JavaScript runtime yt-dlp may need) usually live in these
for _d in ("/opt/homebrew/bin", "/usr/local/bin", os.path.expanduser("~/bin"),
           os.path.expanduser("~/.local/bin")):
    if _d not in os.environ.get("PATH", "").split(os.pathsep):
        os.environ["PATH"] = os.environ.get("PATH", "") + os.pathsep + _d
UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/140.0 Safari/537.36")
POLL_MS = 50
ART_NP = 96          # cover art size (pixels) under "now playing"
ART_VIEW = 48        # ... and beside the name of an open album
PLAYABLE = ("track", "station")
# the Favourites tab's filter: name -> the kinds of item shown (None: all;
# artists are only under All)
FAV_FILTERS = {"All": None, "Songs": ("track",),
               "Albums": ("album", "item"), "Radio stations": ("station",)}
KIND_NAMES = {"track": "Track", "station": "Station", "album": "Album",
              "artist": "Artist", "item": "Recording"}


# ---------------------------------------------------------------- helpers

def http_bytes(url, data=None, headers=None, timeout=15):
    h = {"User-Agent": UA}
    h.update(headers or {})
    if isinstance(data, (dict, list)):
        data = json.dumps(data).encode()
        h.setdefault("Content-Type", "application/json")
    elif isinstance(data, str):
        data = data.encode()
    req = urllib.request.Request(url, data=data, headers=h)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def http(url, data=None, headers=None, timeout=15):
    return http_bytes(url, data, headers, timeout).decode("utf-8", "replace")


def http_json(url, data=None, headers=None, timeout=15):
    return json.loads(http(url, data, headers, timeout))


def fmt_time(s):
    if s is None or s < 0:
        return ""
    s = int(s)
    if s >= 3600:
        return "%d:%02d:%02d" % (s // 3600, s // 60 % 60, s % 60)
    return "%d:%02d" % (s // 60, s % 60)


def parse_time(t):
    """'3:59', '1:02:03' or '245.3' -> seconds (or None)."""
    if t is None:
        return None
    if isinstance(t, (int, float)):
        return float(t)
    try:
        secs = 0.0
        for part in str(t).strip().split(":"):
            secs = secs * 60 + float(part)
        return secs
    except ValueError:
        return None


def item(src, kind, title, artist="", album="", dur=None, url="", page="",
         key="", info="", genre="", art="", alb=None):
    """A search result.  art is a cover image URL (or local file); alb, for
    a track, is the album item it belongs to, when that is known."""
    return {"src": src, "kind": kind, "title": title or "(untitled)",
            "artist": artist or "", "album": album or "", "dur": dur,
            "url": url, "page": page, "key": key, "info": info,
            "genre": genre or "", "art": art or "", "alb": alb}


def album_item(src, title, artist="", page="", key="", art="", info=""):
    return item(src, "album", title, artist, title, None, "", page, key,
                info=info, art=art)


def run_ytdlp_json(args, timeout=40):
    out = subprocess.run([TOOLS.ytdlp, "--no-update", "--no-warnings"] + args,
                         capture_output=True, text=True, timeout=timeout)
    if out.returncode != 0 and not out.stdout:
        lines = out.stderr.strip().splitlines()
        raise RuntimeError(lines[-1] if lines else "yt-dlp failed")
    return json.loads(out.stdout)


class Tools:
    """Locates mpv and the newest yt-dlp."""

    def __init__(self):
        self.mpv = shutil.which("mpv") or next(
            (p for p in ("/opt/homebrew/bin/mpv", "/usr/local/bin/mpv")
             if os.path.exists(p)), None)
        self.ytdlp = shutil.which("yt-dlp") or "yt-dlp"
        self.ytdlp_version = ""

    def find_ytdlp(self):
        dirs = os.environ.get("PATH", "").split(os.pathsep)
        dirs += ["/opt/homebrew/bin", "/usr/local/bin",
                 os.path.expanduser("~/.local/bin")]
        seen, best = set(), ("", None)
        for d in dirs:
            p = os.path.join(d, "yt-dlp")
            if not os.access(p, os.X_OK):
                continue
            real = os.path.realpath(p)
            if real in seen:
                continue
            seen.add(real)
            try:
                v = subprocess.run([p, "--version"], capture_output=True,
                                   text=True, timeout=20).stdout.strip()
            except (OSError, subprocess.SubprocessError):
                continue
            if v > best[0]:
                best = (v, p)
        if best[1]:
            self.ytdlp_version, self.ytdlp = best


TOOLS = Tools()


# ---------------------------------------------------------------- sources

# ---------------------------------------------------------------- queries

FIELDS = ("artist", "album", "title", "genre")
FIELD_NAMES = {"artist": "artist", "by": "artist", "album": "album",
               "title": "title", "track": "title", "song": "title",
               "genre": "genre", "tag": "genre"}
FIELD_MENU = ["Any field", "Artist", "Album", "Title", "Genre"]


class Query:
    """Search words, optionally split into fields.

    'artist:radiohead album:kid a' searches by artist and album; words
    before the first field go to `default` (a field name, or None for any).
    """

    def __init__(self, text, default=None):
        self.any = ""
        self.f = {}
        parts = re.split(r"(?i)(?:^|\s)(%s):" % "|".join(FIELD_NAMES), text)
        self.add(default, parts[0])
        for name, value in zip(parts[1::2], parts[2::2]):
            # a quoted value ends at its closing quote; words after it
            # go to the default field
            m = re.match(r'\s*"([^"]*)"?(.*)', value, re.S)
            if m:
                value = m.group(1)
                self.add(default, m.group(2))
            self.add(FIELD_NAMES[name.lower()], value)

    def add(self, field, value):
        value = value.strip().strip('"').strip()
        if not value:
            return
        if field:
            self.f[field] = (self.f[field] + " " + value
                             if field in self.f else value)
        else:
            self.any = (self.any + " " + value).strip()

    def text(self):
        """Everything, for sources with no field search of their own."""
        return " ".join([self.any] + [self.f[k] for k in FIELDS
                                      if k in self.f]).strip()

    def __str__(self):
        bits = ['"%s"' % self.any] if self.any else []
        bits += ['%s "%s"' % (k, self.f[k]) for k in FIELDS if k in self.f]
        return ", ".join(bits)


def norm(text):
    text = unicodedata.normalize("NFKD", text or "")
    return "".join(c for c in text if not unicodedata.combining(c)).lower()


def words_in(words, text):
    text = norm(text)
    return all(w in text for w in re.findall(r"\w+", norm(words)))


def field_match(it, field, value):
    """Whether a result fits a field search (for sources without one)."""
    kind = it["kind"]
    if field == "artist":
        who = it["artist"]
        if it["src"] in ("YouTube", "SoundCloud"):
            who += " " + it["title"]     # uploads are often "Artist - Song"
        return words_in(value, who)
    if field == "album":
        if kind in ("album", "item"):
            return words_in(value, it["title"] + " " + it["album"])
        return kind == "track" and words_in(value, it["album"])
    if field == "title":
        return kind == "track" and words_in(value, it["title"])
    if field == "genre":
        return words_in(value, it["genre"])
    return True


# ---------------------------------------------------------------- sources

YTM_SONGS = "EgWKAQIIAWoKEAkQBRAKEAMQBA%3D%3D"
YTM_ALBUMS = "EgWKAQIYAWoKEAkQAxAEEAkQBQ%3D%3D"


def ytm_call(endpoint, body):
    body["context"] = {"client": {"clientName": "WEB_REMIX",
                                  "clientVersion": "1.20250101.01.00",
                                  "hl": "en"}}
    return http_json("https://music.youtube.com/youtubei/v1/%s"
                     "?prettyPrint=false" % endpoint, body,
                     {"Origin": "https://music.youtube.com"})


def ytm_rows(d):
    """(renderer, flex-column texts) for each list row in a response."""
    def walk(o):
        if isinstance(o, dict):
            if "musicResponsiveListItemRenderer" in o:
                yield o["musicResponsiveListItemRenderer"]
            for v in o.values():
                yield from walk(v)
        elif isinstance(o, list):
            for v in o:
                yield from walk(v)

    for r in walk(d):
        cols = []
        for c in r.get("flexColumns", []):
            runs = c.get("musicResponsiveListItemFlexColumnRenderer", {}) \
                    .get("text", {}).get("runs", [])
            cols.append("".join(x.get("text", "") for x in runs))
        yield r, cols


def ytm_thumb(r, size=300):
    """The (resized) thumbnail URL of a list row or page header."""
    th = (r.get("thumbnail") or {}).get("musicThumbnailRenderer", {}) \
        .get("thumbnail", {}).get("thumbnails") or []
    if not th:
        return ""
    return re.sub(r"=w\d+-h\d+", "=w%d-h%d" % (size, size),
                  th[-1].get("url", ""))


def ytm_album_link(r):
    """(title, browseId) of the album a song row links to, or None."""
    for c in r.get("flexColumns", [])[1:]:
        for run in c.get("musicResponsiveListItemFlexColumnRenderer", {}) \
                .get("text", {}).get("runs", []):
            bid = run.get("navigationEndpoint", {}) \
                .get("browseEndpoint", {}).get("browseId", "")
            if bid.startswith("MPREb"):
                return run.get("text", ""), bid
    return None


def ytm_songs(text):
    out = []
    for r, cols in ytm_rows(ytm_call("search", {"query": text,
                                                "params": YTM_SONGS})):
        vid = (r.get("playlistItemData") or {}).get("videoId")
        if not vid:
            continue
        title = cols[0] if cols else ""
        parts = [p.strip() for p in (cols[1] if len(cols) > 1 else "")
                 .split(" • ")]
        if parts and parts[0] in ("Song", "Video"):
            parts = parts[1:]
        dur = None
        if parts and re.fullmatch(r"\d+(:\d+)+", parts[-1]):
            dur = parse_time(parts.pop())
        artist = parts[0] if parts else ""
        album = parts[1] if len(parts) > 1 else ""
        art = ytm_thumb(r)
        link = ytm_album_link(r)
        alb = album_item("YouTube Music", link[0], artist,
                         "https://music.youtube.com/browse/" + link[1],
                         link[1], art) if link else None
        out.append(item("YouTube Music", "track", title, artist, album, dur,
                        "https://music.youtube.com/watch?v=" + vid,
                        "https://music.youtube.com/watch?v=" + vid,
                        info=cols[2] if len(cols) > 2 else "", art=art,
                        alb=alb))
    return out


def ytm_albums(text):
    out = []
    for r, cols in ytm_rows(ytm_call("search", {"query": text,
                                                "params": YTM_ALBUMS})):
        bid = r.get("navigationEndpoint", {}).get("browseEndpoint", {}) \
               .get("browseId")
        if not bid or not cols:
            continue
        # "Album • Radiohead • 1997" (or Single / EP)
        parts = [p.strip() for p in (cols[1] if len(cols) > 1 else "")
                 .split(" • ")]
        kind = parts.pop(0) if len(parts) > 2 else "Album"
        year = parts.pop() if parts and re.fullmatch(r"\d{4}", parts[-1]) \
            else ""
        info = year if kind == "Album" else ("%s %s" % (kind, year)).strip()
        out.append(album_item("YouTube Music", cols[0], " ".join(parts),
                              "https://music.youtube.com/browse/" + bid,
                              bid, ytm_thumb(r), info))
    return out


def ytm_album_tracks(it):
    d = ytm_call("browse", {"browseId": it["key"]})
    artist = it["artist"]

    def walk(o):
        if isinstance(o, dict):
            if "musicResponsiveHeaderRenderer" in o:
                yield o["musicResponsiveHeaderRenderer"]
            for v in o.values():
                yield from walk(v)
        elif isinstance(o, list):
            for v in o:
                yield from walk(v)

    art = it.get("art", "")
    for h in walk(d):
        runs = h.get("straplineTextOne", {}).get("runs", [])
        artist = "".join(x.get("text", "") for x in runs) or artist
        art = ytm_thumb(h) or art
        break
    it["art"] = art
    out = []
    for r, cols in ytm_rows(d):
        vid = (r.get("playlistItemData") or {}).get("videoId")
        if not vid or not cols:
            continue
        dur = None
        for c in r.get("fixedColumns", []):
            runs = c.get("musicResponsiveListItemFixedColumnRenderer", {}) \
                    .get("text", {}).get("runs", [])
            dur = parse_time("".join(x.get("text", "") for x in runs)) or dur
        url = "https://music.youtube.com/watch?v=" + vid
        out.append(item("YouTube Music", "track", cols[0],
                        (cols[1] if len(cols) > 1 else "") or artist,
                        it["title"], dur, url, url, art=art,
                        alb=album_ref(it)))
    return out


def album_ref(it):
    """A copy of album item it, for its tracks to point back to."""
    return dict(it, alb=None)


def search_ytm(q, cfg):
    text = q.text()
    songs = ytm_songs(text)
    if "title" in q.f:
        return songs
    albums = ytm_albums(text)
    if "album" in q.f:
        return albums + songs
    return songs + albums[:8]


def _ytdlp_search(prefix, q, src, n=25):
    d = run_ytdlp_json(["--flat-playlist", "-J",
                        "%s%d:%s" % (prefix, n, q.text())])
    out = []
    for e in d.get("entries") or []:
        url = e.get("webpage_url") or e.get("url")
        if not url:
            continue
        artist = e.get("uploader") or e.get("channel") or ""
        thumbs = e.get("thumbnails") or []
        art = thumbs[-1].get("url", "") if thumbs else ""
        if src == "YouTube" and e.get("id"):
            art = "https://i.ytimg.com/vi/%s/mqdefault.jpg" % e["id"]
        out.append(item(src, "track", e.get("title"), artist, "",
                        e.get("duration"), url, url,
                        genre=", ".join(e.get("genres") or []), art=art))
    return out


def search_yt(q, cfg):
    return _ytdlp_search("ytsearch", q, "YouTube")


def search_sc(q, cfg):
    return _ytdlp_search("scsearch", q, "SoundCloud")


def search_bc(q, cfg):
    # Bandcamp's search can be limited to tracks, albums or artists
    flt = "t" if "title" in q.f else "a" if "album" in q.f else ""
    d = http_json("https://bandcamp.com/api/bcsearch_public_api/1/"
                  "autocomplete_elastic",
                  {"search_text": q.text(), "search_filter": flt,
                   "full_page": False, "fan_id": None})
    out = []
    for r in d.get("auto", {}).get("results", []):
        t = r.get("type")
        art = bc_art(r.get("art_id")) or r.get("img") or ""
        if t == "b":
            tags = ", ".join(r.get("tag_names") or [])
            out.append(item("Bandcamp", "artist", r.get("name"),
                            r.get("name"), "", None, "",
                            r.get("item_url_root"), info=tags, genre=tags,
                            art=art))
        elif t == "a":
            out.append(album_item("Bandcamp", r.get("name"),
                                  r.get("band_name"),
                                  r.get("item_url_path"), art=art))
        elif t == "t":
            # the album's page is only on the track's own page; it is
            # looked up when wanted (album_of)
            out.append(item("Bandcamp", "track", r.get("name"),
                            r.get("band_name"), r.get("album_name"), None,
                            "", r.get("item_url_path"), art=art))
    return out


def bc_art(art_id, size=2):
    """Bandcamp cover URL (size 2 is 350 pixels square)."""
    try:
        return "https://f4.bcbits.com/img/a%010d_%d.jpg" % (int(art_id), size)
    except (TypeError, ValueError):
        return ""


def bc_album_ref(d, page, text=""):
    """The album item of a Bandcamp album or track page, if any."""
    root = re.match(r"https?://[^/]+", page).group(0)
    art = bc_art(d.get("art_id"))
    artist = d.get("artist", "")
    if d.get("item_type") == "album":
        title = (d.get("current") or {}).get("title", "")
        return album_item("Bandcamp", title, artist, page, art=art)
    u = d.get("album_url")
    if not u:
        return None
    m = re.search(r'class="fromAlbum"[^>]*>\s*([^<]+?)\s*<', text)
    title = html.unescape(m.group(1)) if m else "Album"
    return album_item("Bandcamp", title, artist,
                      u if u.startswith("http") else root + u, art=art)


def bc_tralbum(page):
    text = http(page)
    m = re.search(r'data-tralbum="([^"]+)"', text)
    if not m:
        return None, text
    return json.loads(html.unescape(m.group(1))), text


def bc_expand(it):
    if it["kind"] == "artist":
        # an artist's /music page is a grid of albums, unless the artist
        # has a single release, in which case it is that album's page
        page = it["page"].rstrip("/")
        if not page.endswith("/music"):
            page += "/music"
        d, text = bc_tralbum(page)
        out = bc_discography(text, it)
        if out or d is None:
            return out
        return bc_tracks(d, page, text)
    d, text = bc_tralbum(it["page"])
    if d and it["kind"] == "album":
        it["art"] = bc_art(d.get("art_id")) or it.get("art", "")
    return bc_tracks(d, it["page"], text) if d else []


def bc_tracks(d, page, text=""):
    root = re.match(r"https?://[^/]+", page).group(0)
    artist = d.get("artist", "")
    alb = bc_album_ref(d, page, text)
    album = alb["title"] if alb else ""
    art = bc_art(d.get("art_id"))
    out = []
    for t in d.get("trackinfo", []):
        url = (t.get("file") or {}).get("mp3-128", "")
        link = t.get("title_link")
        tpage = root + link if link else page
        it = item("Bandcamp", "track", t.get("title"),
                  t.get("artist") or artist, album, t.get("duration"),
                  url, tpage, info="" if url else "not streamable",
                  art=art, alb=alb)
        out.append(it)
    return out


def bc_discography(text, it):
    root = re.match(r"https?://[^/]+", it["page"]).group(0)
    out, seen = [], set()
    for m in re.finditer(r'<a href="((?:https?://[^"]+)?/(album|track)/[^"]+)"'
                         r'.*?<p class="title">\s*(.*?)\s*(?:<br|</p>)',
                         text, re.S):
        href, kind, title = m.groups()
        url = href if href.startswith("http") else root + href
        if url in seen:
            continue
        seen.add(url)
        title = html.unescape(re.sub(r"<[^>]+>", "", title)).strip()
        out.append(item("Bandcamp", "album" if kind == "album" else "track",
                        title, it["artist"], title if kind == "album" else "",
                        None, "", url))
    m = re.search(r'data-client-items="([^"]+)"', text)
    if m:
        for e in json.loads(html.unescape(m.group(1))):
            url = root + e.get("page_url", "")
            if url in seen:
                continue
            seen.add(url)
            kind = "album" if e.get("type") == "album" else "track"
            out.append(item("Bandcamp", kind, e.get("title"),
                            e.get("artist") or it["artist"],
                            e.get("title") if kind == "album" else "",
                            None, "", url, art=bc_art(e.get("art_id"))))
    return out


def search_ia(q, cfg):
    if q.f:
        # fielded: creator = artist, title = album, subject = genre
        terms = ["(%s)" % q.any] if q.any else []
        for field, ia in (("artist", "creator"), ("album", "title"),
                          ("genre", "subject")):
            if field in q.f:
                terms.append("%s:(%s)" % (ia, q.f[field]))
        tries = ((" AND ".join(terms), [("sort[]", "downloads desc")]),)
    else:
        # matches in title or creator, most downloaded first; failing
        # that, anywhere in the description, most relevant first
        tries = (("(title:(%s) OR creator:(%s))" % (q.any, q.any),
                  [("sort[]", "downloads desc")]), ("(%s)" % q.any, []))
    docs = []
    for query, sort in tries:
        params = urllib.parse.urlencode([
            ("q", query + " AND mediatype:(audio OR etree)"),
            ("fl[]", "identifier"), ("fl[]", "title"), ("fl[]", "creator"),
            ("fl[]", "date"), ("rows", "40"), ("output", "json")] + sort)
        d = http_json("https://archive.org/advancedsearch.php?" + params)
        docs = d.get("response", {}).get("docs", [])
        if docs:
            break
    out = []
    for r in docs:
        creator = r.get("creator", "")
        if isinstance(creator, list):
            creator = ", ".join(creator)
        ident = r["identifier"]
        out.append(item("Internet Archive", "item", r.get("title", ident),
                        creator, r.get("title", ident), None, "",
                        "https://archive.org/details/" + ident, ident,
                        info=(r.get("date") or "")[:10], art=ia_art(ident)))
    return out


def ia_art(ident):
    return "https://archive.org/services/img/" + urllib.parse.quote(ident)


IA_FORMATS = ("VBR MP3", "MP3", "128Kbps MP3", "64Kbps MP3", "Ogg Vorbis",
              "Flac", "Apple Lossless Audio", "WAVE")


def ia_expand(it):
    ident = it["key"]
    d = http_json("https://archive.org/metadata/" + urllib.parse.quote(ident))
    md = d.get("metadata", {})
    creator = md.get("creator", it["artist"])
    if isinstance(creator, list):
        creator = ", ".join(creator)
    files = d.get("files", [])
    present = {f.get("format") for f in files}
    fmt = next((f for f in IA_FORMATS if f in present), None)
    if fmt is None:
        return []

    def order(f):
        tr = re.match(r"\d+", str(f.get("track", "")))
        return (int(tr.group(0)) if tr else 9999, f["name"])

    it["art"] = it.get("art") or ia_art(ident)
    alb = album_ref(it)
    out = []
    for f in sorted((f for f in files if f.get("format") == fmt), key=order):
        title = f.get("title") or os.path.splitext(
            os.path.basename(f["name"]))[0]
        url = "https://archive.org/download/%s/%s" % (
            urllib.parse.quote(ident), urllib.parse.quote(f["name"]))
        out.append(item("Internet Archive", "track", title,
                        f.get("creator") or creator,
                        md.get("title", it["title"]),
                        parse_time(f.get("length")), url, it["page"],
                        art=it["art"], alb=alb))
    return out


RADIO_API = "https://all.api.radio-browser.info/json/stations/search?"


def search_radio(q, cfg):
    if "genre" in q.f:
        tries = [{"tag": q.f["genre"], "name": q.any} if q.any
                 else {"tag": q.f["genre"]}]
    else:
        tries = [{"name": q.any}, {"tag": q.any}]
    seen, out = set(), []
    for t in tries:
        params = urllib.parse.urlencode(dict(
            t, limit=60, hidebroken="true", order="clickcount",
            reverse="true"))
        try:
            rows = http_json(RADIO_API + params, headers={"User-Agent":
                                                          "tkmusic/1.0"})
        except Exception:
            if out:
                break
            raise
        for r in rows:
            if r["stationuuid"] in seen:
                continue
            seen.add(r["stationuuid"])
            info = " ".join(x for x in (
                "%dk" % r["bitrate"] if r.get("bitrate") else "",
                r.get("codec", "")) if x)
            tags = ", ".join(r.get("tags", "").split(",")[:4])
            out.append(item("Radio", "station", r["name"].strip(), tags,
                            r.get("country", ""), None,
                            r.get("url_resolved") or r["url"],
                            r.get("homepage", ""), r["stationuuid"], info,
                            genre=r.get("tags", ""),
                            art=r.get("favicon") or ""))
    return out


class Spotify:
    token = None
    expires = 0

    @staticmethod
    def creds(cfg):
        cid = os.environ.get("SPOTIFY_CLIENT_ID") or cfg.get(
            "spotify_client_id")
        sec = os.environ.get("SPOTIFY_CLIENT_SECRET") or cfg.get(
            "spotify_client_secret")
        return (cid, sec) if cid and sec else None

    @classmethod
    def get(cls, cfg, path):
        if cls.token is None or time.time() > cls.expires - 60:
            cr = cls.creds(cfg)
            if not cr:
                raise RuntimeError(
                    "Spotify needs an API key: create an app at "
                    "developer.spotify.com and put spotify_client_id and "
                    "spotify_client_secret in ~/.config/retroui/music.json")
            auth = base64.b64encode(("%s:%s" % cr).encode()).decode()
            d = http_json("https://accounts.spotify.com/api/token",
                          "grant_type=client_credentials",
                          {"Authorization": "Basic " + auth,
                           "Content-Type":
                           "application/x-www-form-urlencoded"})
            cls.token = d["access_token"]
            cls.expires = time.time() + d.get("expires_in", 3600)
        return http_json("https://api.spotify.com/v1/" + path,
                         headers={"Authorization": "Bearer " + cls.token})


def sp_album(a):
    imgs = a.get("images") or []      # largest first: 640, 300, 64
    art = (imgs[1] if len(imgs) > 1 else imgs[0])["url"] if imgs else ""
    return album_item("Spotify", a["name"],
                      ", ".join(x["name"] for x in a.get("artists", [])),
                      a.get("external_urls", {}).get("spotify", ""),
                      a["id"], art, (a.get("release_date") or "")[:4])


def sp_track(t, alb=None):
    if alb is None and t.get("album"):
        alb = sp_album(t["album"])
    return item("Spotify", "track", t["name"],
                ", ".join(a["name"] for a in t.get("artists", [])),
                alb["title"] if alb else "",
                t.get("duration_ms", 0) / 1000 or None, "",
                t.get("external_urls", {}).get("spotify", ""), t["uri"],
                art=alb["art"] if alb else "", alb=alb)


def search_spotify(q, cfg):
    text = " ".join([q.any] + ['%s:"%s"' % ("track" if k == "title" else k,
                                            q.f[k])
                               for k in FIELDS if k in q.f]).strip()
    types = "track" if "title" in q.f else "track,album"
    d = Spotify.get(cfg, "search?" + urllib.parse.urlencode(
        {"q": text, "type": types, "limit": 20}))
    out = [sp_track(t) for t in d.get("tracks", {}).get("items", []) if t]
    out += [sp_album(a) for a in d.get("albums", {}).get("items", []) if a]
    return out


def sp_expand(it, cfg):
    d = Spotify.get(cfg, "albums/%s/tracks?limit=50" % it["key"])
    alb = album_ref(it)
    return [sp_track(t, alb) for t in d.get("items", []) if t]


def url_items(q):
    """Something typed into the search box that looks like a URL."""
    if "bandcamp.com" in q:
        kind = "album" if "/album/" in q else (
            "track" if "/track/" in q else "artist")
        return bc_expand(item("Bandcamp", kind, q, "", "", None, "", q))
    m = re.match(r"https?://archive\.org/details/([^/?#]+)", q)
    if m:
        return ia_expand(item("Internet Archive", "item", m.group(1), "", "",
                              None, "", q, m.group(1)))
    return [item("URL", "track", q, "", "", None, q, q)]


def needs_ytdlp(url):
    host = urllib.parse.urlparse(url).netloc.lower()
    return any(h in host for h in ("youtube.com", "youtu.be", "soundcloud.com"))


def resolve(it, cfg):
    """Return (stream url, fetch-with-yt-dlp?) for a playable item."""
    src = it["src"]
    if src in ("YouTube Music", "YouTube", "SoundCloud"):
        return it["url"], True
    if src == "Bandcamp":
        if it["page"]:
            try:
                d, _ = bc_tralbum(it["page"])
                if d:
                    for t in d.get("trackinfo", []):
                        f = (t.get("file") or {}).get("mp3-128")
                        if f and (len(d["trackinfo"]) == 1 or
                                  t.get("title") == it["title"]):
                            return f, False
            except Exception:
                pass
        if it["url"]:
            return it["url"], False
        raise RuntimeError("Bandcamp does not stream this track")
    if src == "Spotify":
        hits = ytm_songs("%s %s" % (it["artist"], it["title"]))
        if not hits:
            raise RuntimeError("no YouTube Music match for this track")
        return hits[0]["url"], True
    return it["url"], needs_ytdlp(it["url"])


SOURCES = [
    ("All", None),
    ("YouTube Music", search_ytm),
    ("YouTube", search_yt),
    ("SoundCloud", search_sc),
    ("Bandcamp", search_bc),
    ("Internet Archive", search_ia),
    ("Radio", search_radio),
    ("Spotify", search_spotify),
]

# The fields each source can search: "native" ones are searched by the
# source itself, "filter" ones by searching all the words and keeping the
# results whose field matches.
FIELD_SUPPORT = {
    "YouTube Music": {"artist": "filter", "album": "filter",
                      "title": "filter"},
    "YouTube": {"artist": "filter", "title": "filter"},
    "SoundCloud": {"artist": "filter", "title": "filter", "genre": "filter"},
    "Bandcamp": {"artist": "filter", "album": "filter", "title": "filter"},
    "Internet Archive": {"artist": "native", "album": "native",
                         "genre": "native"},
    "Radio": {"genre": "native"},
    "Spotify": {"artist": "native", "album": "native", "title": "native",
                "genre": "native"},
}


def run_search(name, fn, q, cfg):
    results = fn(q, cfg)
    for field, value in q.f.items():
        if FIELD_SUPPORT[name].get(field) == "filter":
            results = [it for it in results if field_match(it, field, value)]
    return results


# ---------------------------------------------------------------- albums

def album_of(it):
    """The album item a track is on (looked up if need be), or raise."""
    if it["kind"] in ("album", "item"):
        return it
    if it.get("alb"):
        return it["alb"]
    if it["kind"] != "track" or it["src"] in ("URL",):
        raise RuntimeError("%s is not on an album" % it["title"])
    if it["src"] == "Bandcamp" and it["page"]:
        d, text = bc_tralbum(it["page"])
        alb = d and bc_album_ref(d, it["page"], text)
        if alb:
            return alb
        raise RuntimeError("%s is a single, not on an album" % it["title"])
    # anything else: find it on YouTube Music
    if it["album"]:
        for a in ytm_albums("%s %s" % (it["artist"], it["album"])):
            if words_in(it["album"], a["title"]):
                return a
    for s in ytm_songs("%s %s" % (it["artist"], it["title"])):
        if s.get("alb") and (words_in(s["title"], it["title"]) or
                             words_in(it["title"], s["title"])):
            return s["alb"]
    raise RuntimeError("could not find an album for %s" % it["title"])


AUDIO_EXTS = (
    ".mp3", ".m4a", ".aac", ".flac", ".ogg", ".opus", ".wav", ".aif",
    ".aiff", ".wma", ".alac")
IMAGE_EXTS = (".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp")


def folder_art(d):
    """A cover image in folder d, if it has one."""
    try:
        names = sorted(os.listdir(d))
    except OSError:
        return ""
    pics = [n for n in names if n.lower().endswith(IMAGE_EXTS)]
    for want in ("cover", "folder", "front", "album"):
        for n in pics:
            if os.path.splitext(n)[0].lower() == want:
                return os.path.join(d, n)
    return os.path.join(d, pics[0]) if pics else ""


def file_item(path):
    path = os.path.abspath(path)
    d = os.path.dirname(path)
    # no cover in the folder: try the picture embedded in the file
    art = folder_art(d) or path
    alb = album_item("File", os.path.basename(d) or d, "", "", d, art)
    return item("File", "track", os.path.basename(path), "", d, None, path,
                "", art=art, alb=alb)


def folder_tracks(it):
    d = it["key"]
    names = sorted(n for n in os.listdir(d)
                   if n.lower().endswith(AUDIO_EXTS))
    return [file_item(os.path.join(d, n)) for n in names]


# ---------------------------------------------------------------- art

ART_DIR = os.path.expanduser("~/Library/Caches/tkmusic/art"
                             if sys.platform == "darwin"
                             else "~/.cache/tkmusic/art")


def art_convert(src, dst, size):
    """Scale image (or audio file with a picture) src into PNG dst."""
    is_audio = not src.lower().endswith(IMAGE_EXTS + (".ico", ".svg")) \
        and os.path.splitext(src)[1].lower() in AUDIO_EXTS
    cmds = []
    ff = shutil.which("ffmpeg")
    ffcmd = [ff, "-v", "error", "-y", "-i", src, "-an", "-frames:v", "1",
             "-vf", "scale=%d:%d:force_original_aspect_ratio=decrease" %
             (size, size), "-f", "image2", "-c:v", "png", dst] if ff else None
    if is_audio:
        cmds = [ffcmd] if ff else []
    else:
        if sys.platform == "darwin" and shutil.which("sips"):
            cmds.append(["sips", "-s", "format", "png", "-Z", str(size), src,
                         "--out", dst])
        mg = shutil.which("magick")
        if mg:
            cmds.append([mg, src + "[0]", "-resize", "%dx%d" % (size, size),
                         "png:" + dst])
        if ff:
            cmds.append(ffcmd)
    for cmd in cmds:
        try:
            r = subprocess.run(cmd, capture_output=True, timeout=30)
        except (OSError, subprocess.SubprocessError):
            continue
        if r.returncode == 0 and os.path.exists(dst) and \
                os.path.getsize(dst) > 0:
            return True
    if is_audio:
        return False
    try:
        from PIL import Image
        im = Image.open(src)
        im.thumbnail((size, size))
        im.convert("RGBA").save(dst, "PNG")
        return True
    except Exception:       # noqa: BLE001 - no Pillow, or not an image
        return False


def art_file(url, size):
    """A cached PNG, at most size pixels square, of the image at url (a URL
    or a local file); None if it cannot be had."""
    name = hashlib.sha1(url.encode()).hexdigest()[:20]
    dst = os.path.join(ART_DIR, "%s_%d.png" % (name, size))
    if os.path.exists(dst):
        return dst
    os.makedirs(ART_DIR, exist_ok=True)
    tmp = dst + ".%d.tmp" % threading.get_ident()
    src = url
    try:
        if re.match(r"https?://", url):
            src = tmp + ".src"
            with open(src, "wb") as f:
                f.write(http_bytes(url, timeout=20))
        elif not os.path.exists(url):
            return None
        if not art_convert(src, tmp, size):
            return None
        os.replace(tmp, dst)
        return dst
    finally:
        for p in (tmp, tmp + ".src"):
            if os.path.exists(p):
                os.remove(p)


# ---------------------------------------------------------------- player

class Player:
    """One mpv process per track, controlled through its JSON IPC.

    mpv talks to us over one end of a socket pair that it inherits
    (--input-ipc-client), and quits when the other end closes.  The other end
    is only ever open in this process, so however tkmusic ends - quitting,
    a crash, Force Quit or kill -9 - the operating system closes it and mpv
    exits rather than playing on as an orphan.
    """

    def __init__(self):
        self.events = queue.Queue()
        self.gen = 0
        self.procs = []
        self.mpv = None
        self.sock = None
        self.lock = threading.Lock()
        self.errors = []

    def play(self, url, via_ytdlp, volume, start=0):
        self.stop()
        self.gen += 1
        gen = self.gen
        ours, theirs = socket.socketpair()
        args = [TOOLS.mpv, "--no-video", "--force-window=no",
                "--input-terminal=no", "--term-osd=no",
                "--msg-level=all=error", "--volume=%d" % volume,
                "--input-ipc-client=fd://%d" % theirs.fileno(), "--cache=yes",
                "--demuxer-max-bytes=256MiB", "--demuxer-max-back-bytes=256MiB",
                "--script-opts=ytdl_hook-ytdl_path=" + TOOLS.ytdlp]
        if start:
            args.append("--start=%d" % start)
        self.errors = []
        try:
            if via_ytdlp:
                # yt-dlp exits when its output pipe closes, i.e. with mpv
                y = subprocess.Popen(
                    [TOOLS.ytdlp, "--no-update", "-q", "--no-warnings",
                     "-f", "bestaudio/best", "-o", "-", url],
                    stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                    stdin=subprocess.DEVNULL)
                self.procs = [y]
                m = subprocess.Popen(args + ["-"], stdin=y.stdout,
                                     stdout=subprocess.DEVNULL,
                                     stderr=subprocess.PIPE,
                                     pass_fds=(theirs.fileno(),))
                y.stdout.close()
                self.procs = [m, y]
                self._collect(y)
            else:
                m = subprocess.Popen(args + ["--", url],
                                     stdin=subprocess.DEVNULL,
                                     stdout=subprocess.DEVNULL,
                                     stderr=subprocess.PIPE,
                                     pass_fds=(theirs.fileno(),))
                self.procs = [m]
        except OSError:
            ours.close()
            self.stop()
            raise
        finally:
            theirs.close()
        self.mpv = m
        self._collect(m)
        with self.lock:
            self.sock = ours
        for i, p in enumerate(("time-pos", "duration", "pause", "metadata",
                               "media-title", "seekable",
                               "partially-seekable")):
            self.command("observe_property", i + 1, p)
        threading.Thread(target=self._reader, args=(gen, ours),
                         daemon=True).start()

    def _collect(self, proc):
        """Keep the last few lines of proc's stderr; reap it when done."""
        errors = self.errors

        def run():
            for line in proc.stderr:
                line = line.decode("utf-8", "replace").strip()
                if line:
                    errors.append(line)
                    del errors[:-5]
            proc.wait()
        threading.Thread(target=run, daemon=True).start()

    def _reader(self, gen, sock):
        try:
            for line in sock.makefile("rb"):
                if gen != self.gen:
                    break
                try:
                    ev = json.loads(line)
                except ValueError:
                    continue
                if ev.get("event") == "property-change":
                    self.events.put((gen, ev["name"], ev.get("data")))
        except (OSError, ValueError):
            pass

    def command(self, *args):
        with self.lock:
            if self.sock is None:
                return
            try:
                self.sock.sendall((json.dumps({"command": list(args)}) +
                                   "\n").encode())
            except OSError:
                pass

    def finished(self):
        """None while playing, else the mpv exit code."""
        if self.mpv is None:
            return None
        return self.mpv.poll()

    def stop(self):
        self.gen += 1
        with self.lock:
            if self.sock is not None:
                try:
                    self.sock.shutdown(socket.SHUT_RDWR)
                except OSError:
                    pass
                self.sock.close()
            self.sock = None
        for p in self.procs:
            if p.poll() is None:
                p.terminate()
        for p in self.procs:
            try:
                p.wait(timeout=2)
            except subprocess.TimeoutExpired:
                p.kill()
                p.wait()
        self.procs = []
        self.mpv = None


# ---------------------------------------------------------------- app


# ---------------------------------------------------------------- lists

def cell_text(it, col):
    """The text of column ``col`` for a search-result item."""
    if col == "len":
        return fmt_time(it["dur"]) or it.get("info", "")
    if col == "kind":
        return KIND_NAMES.get(it["kind"], it["kind"])
    if col == "src":
        return it["src"]
    if col == "title" and it["kind"] not in PLAYABLE:
        return it["title"] + "  ▸"
    return str(it.get(col, "") or "")


def clip(s, width):
    """``s`` padded or cut (with an ellipsis) to exactly ``width`` characters."""
    s = " ".join(str(s).split())
    if len(s) > width:
        s = s[:max(0, width - 1)] + "…"
    return s.ljust(width)


def format_cells(values, cols):
    """One row of a list: ``values`` are the cell texts, ``cols`` are
    (key, heading, width in characters); the last column is not padded."""
    out = []
    for v, (_k, _h, w) in zip(values, cols):
        out.append(clip(v, w))
    return " ".join(out).rstrip()


def format_heading(cols):
    return format_cells([h for _k, h, _w in cols], cols)


def is_dead(it):
    return it["kind"] == "track" and it.get("info") == "not streamable"


def queue_after_removal(queue_items, qpos, remove):
    """The queue with the entries at the indexes in ``remove`` taken out, and the
    new position of the entry that was playing (it keeps playing even if it is
    no longer in the queue)."""
    remove = set(remove)
    keep = [x for i, x in enumerate(queue_items) if i not in remove]
    return keep, qpos - sum(1 for i in remove if i <= qpos)


class ItemList(ru.RFrame):
    """A multi-selection list of items shown as fixed-width columns under a
    heading line (a list box in a monospaced font, so the columns line up)."""

    def __init__(self, master, cols, family="Courier"):
        super().__init__(master)
        self.cols = cols
        self.items = []
        self.font = tkfont.Font(root=master, family=family, size=-12)
        self.head = ru.RLabel(self, text=format_heading(cols), anchor="w", font=self.font)
        self.head.pack(fill="x", padx=(2, 0))
        self.box = ru.ScrolledListbox(self, selectmode="extended", exportselection=False,
                                      font=self.font, activestyle="none")
        self.box.pack(fill="both", expand=True)
        self.lb = self.box.listbox

    def set_items(self, items, cell_fn=cell_text, marked=None):
        """Show ``items``; the first selected row stays selected if it can."""
        sel = self.lb.curselection()[:1]
        self.lb.delete(0, "end")
        self.items = list(items)
        for i, it in enumerate(self.items):
            self.lb.insert("end", format_cells([cell_fn(it, k) for k, _h, _w in self.cols],
                                               self.cols))
            if is_dead(it):
                self.lb.itemconfigure(i, foreground="#999999")
        if self.items:
            self.select(sel[0] if sel and sel[0] < len(self.items) else 0, see=False)

    def selected_indexes(self):
        return [i for i in self.lb.curselection() if i < len(self.items)]

    def selected_items(self):
        return [self.items[i] for i in self.selected_indexes()]

    def select(self, i, see=True):
        self.lb.selection_clear(0, "end")
        if 0 <= i < len(self.items):
            self.lb.selection_set(i)
            self.lb.activate(i)
            if see:
                self.lb.see(i)

    def index_at(self, y):
        i = self.lb.nearest(y)
        return i if 0 <= i < len(self.items) else None


# ---------------------------------------------------------------- window

def load_config():
    for path in (ru.data_path(STATE_NAME), LEGACY_CONFIG):
        cfg = ru.read_json(path, None)
        if isinstance(cfg, dict):
            return cfg
    return {}


def mono_family(widget):
    try:
        have = set(tkfont.families(widget))
    except tk.TclError:
        return "Courier"
    for f in ("Menlo", "Monaco", "Consolas", "DejaVu Sans Mono", "Liberation Mono",
              "Courier New", "Courier"):
        if f in have:
            return f
    return "Courier"


RESULT_COLS = (("title", "Title", 34), ("artist", "Artist / tags", 22),
               ("album", "Album / where", 22), ("len", "Length", 7),
               ("kind", "Type", 8), ("src", "Source", 14))
FAV_COLS = (("title", "Title", 36), ("artist", "Artist / tags", 24),
            ("kind", "Type", 8), ("src", "Source", 14))
QUEUE_COLS = (("mark", "", 2), ("title", "Title", 22), ("artist", "Artist", 14))


class MusicWindow:
    def __init__(self, app, initial="", files=()):
        self.app = app
        self.cfg = load_config()
        self.ui_q = queue.Queue()
        self.player = Player()
        self.history = []            # stack of (title, items, art) for Back
        self.view_items = []
        self.view_title = ""
        self.search_id = 0
        self.queue = []              # list of items
        self.qpos = -1
        self.current = None
        self.state = {}
        self.paused = False
        self.seeking = False
        self.seek_job = None
        self.failures = 0
        self.play_token = 0
        self.pending = set()
        self.skip_note = ""
        self.started = 0
        self.art_mem = {}            # (url, size) -> PhotoImage
        self.view_art = ""           # cover of the album being shown
        self.np_art_url = ""
        self.closed = False

        self.win = win = ru.RWindow(app, "RetroUI Music", size=(1100, 660), menubar=True,
                                    on_close=self.quit)
        self.mono = mono_family(win)
        self.build_menus()
        self.build_ui()
        self.refresh_favourites()
        self.refresh_queue()
        win.after(POLL_MS, self.poll)
        threading.Thread(target=self.bg_find_tools, daemon=True).start()
        if not TOOLS.mpv:
            self.status("mpv was not found - install it (brew install mpv) to play anything")
        if files:
            win.after(100, lambda: self.open_files(files))
        elif initial:
            self.search_var.set(initial)
            win.after(100, self.do_search)
        else:
            self.entry.focus_set()

    @property
    def menubar(self):
        return self.win.menubar

    # ------------------------------------------------------------ config

    def save_config(self):
        self.cfg["volume"] = int(self.volume.value)
        self.cfg["source"] = self.source_box.text
        self.cfg["field"] = self.field_box.text
        self.cfg["fav_filter"] = self.fav_filter.get()
        if not ru.write_json(ru.data_path(STATE_NAME), self.cfg):
            self.status("could not save settings")

    # ------------------------------------------------------------ UI

    def build_menus(self):
        bar = self.menubar
        apple = bar.add_menu(ru.APPLE)
        apple.add_command("About RetroUI Music…", command=lambda: ru.about(
            "RetroUI Music", version=ru.__version__, icon=ICON, parent=self.win,
            text="Search and play music from YouTube Music, YouTube, SoundCloud, "
                 "Bandcamp, the Internet Archive, internet radio and your own files. "
                 "Playback uses mpv."))
        f = bar.add_menu("File")
        f.add_command("Open Audio Files…", accelerator="Cmd+O", command=self.open_dialog)
        f.add_separator()
        f.add_command("Close Window", accelerator="Cmd+W", command=self.quit)
        f.add_command("Quit", accelerator="Cmd+Q", command=self.quit)
        p = bar.add_menu("Playback")
        p.add_command("Play / Pause   (Space)", command=self.toggle_pause)
        p.add_command("Next", accelerator="Cmd+Right", command=self.next)
        p.add_command("Previous", accelerator="Cmd+Left", command=self.prev)
        p.add_command("Stop", command=self.stop)
        g = bar.add_menu("Go")
        g.add_command("Search", accelerator="Cmd+F", command=self.focus_search)
        g.add_command("Back   (BackSpace)", command=self.go_back)
        g.add_separator()
        g.add_command("Album of the Playing Track", accelerator="Cmd+G",
                      command=self.go_to_playing_album)
        g.add_command("Favourite the Playing Album or Station", accelerator="Cmd+D",
                      command=self.toggle_playing_album_favourite)
        theme_var = tk.StringVar(value=ru.get_theme().name)
        ru.on_theme_change(lambda th: theme_var.set(th.name))
        th = bar.add_menu("Theme")
        for name, title in ru.available_themes():
            th.add_radiobutton(title, theme_var, name,
                               command=lambda n=name: ru.set_theme(n, save=True))

    def build_ui(self):
        win = self.win
        body = win.body
        top = ru.RFrame(body)
        top.pack(fill="x", padx=8, pady=(8, 4))
        self.search_var = tk.StringVar()
        self.entry = ru.REntry(top, textvariable=self.search_var)
        self.entry.pack(side="left", fill="x", expand=True, ipady=3)
        self.entry.bind("<Return>", lambda e: self.do_search())
        names = [s for s, _ in SOURCES]
        self.source_box = ru.ComboBox(top, items=names,
                                      index=names.index(self.cfg.get("source", "All"))
                                      if self.cfg.get("source", "All") in names else 0,
                                      command=lambda i: self.do_search())
        self.source_box.pack(side="left", padx=6)
        self.field_box = ru.ComboBox(top, items=FIELD_MENU,
                                     index=FIELD_MENU.index(self.cfg.get("field", FIELD_MENU[0]))
                                     if self.cfg.get("field", FIELD_MENU[0]) in FIELD_MENU else 0,
                                     command=lambda i: self.do_search())
        self.field_box.pack(side="left", padx=(0, 6))
        ru.RButton(top, text="Search", default=True, command=self.do_search).pack(side="left")

        # bottom first, so the lists take what is left
        self.status_label = ru.RLabel(body, text="", font_key="small", anchor="w")
        self.status_label.pack(side="bottom", fill="x", padx=8, pady=(2, 6))
        self.build_transport(body)
        self.build_now_playing(body)
        ru.RSeparator(body).pack(side="bottom", fill="x")

        mid = ru.RFrame(body)
        mid.pack(fill="both", expand=True, padx=8)
        mid.grid_rowconfigure(0, weight=1)
        mid.grid_columnconfigure(0, weight=3)
        mid.grid_columnconfigure(1, weight=1, minsize=250)
        left = ru.RFrame(mid)
        left.grid(row=0, column=0, sticky="nsew", padx=(0, 6))
        tabs = ru.RFrame(left)
        tabs.pack(fill="x")
        self.tab_var = tk.StringVar(value="Results")
        for name in ("Results", "Favourites"):
            ru.RRadiobutton(tabs, text=name, variable=self.tab_var, value=name,
                            command=self.show_tab).pack(side="left", padx=(0, 10))
        self.res_frame = res = ru.RFrame(left)
        bar = ru.RFrame(res)
        bar.pack(fill="x", pady=(4, 2))
        self.back_btn = ru.RButton(bar, text="◀ Back", command=self.go_back, state="disabled")
        self.back_btn.pack(side="left")
        self.view_art_label = tk.Label(bar, bd=0, highlightthickness=0)     # packed when there is art
        ru.adopt(self.view_art_label, "label")
        self.view_label = ru.RLabel(bar, text="", font_key="title")
        self.view_label.pack(side="left", padx=8)
        ru.RButton(bar, text="Play all", command=self.play_all).pack(side="right")
        self.tree = ItemList(res, RESULT_COLS, self.mono)
        self.tree.pack(fill="both", expand=True)
        self.fav_frame = fav = ru.RFrame(left)
        fbar = ru.RFrame(fav)
        fbar.pack(fill="x", pady=(4, 2))
        ru.RLabel(fbar, text="Show:").pack(side="left", padx=(4, 6))
        self.fav_filter = tk.StringVar(value=self.cfg.get("fav_filter", "All"))
        for name in FAV_FILTERS:
            ru.RRadiobutton(fbar, text=name, variable=self.fav_filter, value=name,
                            command=self.refresh_favourites).pack(side="left", padx=(0, 8))
        self.fav_tree = ItemList(fav, FAV_COLS, self.mono)
        self.fav_tree.pack(fill="both", expand=True)
        res.pack(fill="both", expand=True)

        right = ru.RFrame(mid)
        right.grid(row=0, column=1, sticky="nsew")
        qbar = ru.RFrame(right)
        qbar.pack(fill="x", pady=(4, 2))
        ru.RLabel(qbar, text="Queue", font_key="title").pack(side="left", padx=4)
        ru.RButton(qbar, text="Clear", command=self.clear_queue).pack(side="right")
        self.qtree = ItemList(right, QUEUE_COLS, self.mono)
        self.qtree.pack(fill="both", expand=True)
        for lst in (self.tree, self.fav_tree, self.qtree):
            self.bind_list(lst)
        self.qtree.lb.bind("<Delete>", lambda e: self.queue_remove())
        self.qtree.lb.bind("<BackSpace>", lambda e: self.queue_remove())

        self.menubar.bind_accelerators(win)
        win.bind("<space>", self.key_space)
        win.bind("<slash>", self.key_slash)

    def build_now_playing(self, body):
        np = ru.RFrame(body)
        np.pack(side="bottom", fill="x", padx=8, pady=(6, 2))
        try:                  # the app icon stands in for missing cover art
            self.art_blank = ICON.photo(self.win, ART_NP)
        except Exception:                      # noqa: BLE001
            self.art_blank = tk.PhotoImage(width=ART_NP, height=ART_NP)
        self.np_art = tk.Label(np, image=self.art_blank, cursor="hand2", bd=0,
                               highlightthickness=0)
        ru.adopt(self.np_art, "label")
        self.np_art.configure(image=self.art_blank)
        self.np_art.pack(side="left", padx=(0, 10))
        self.np_art.bind("<Button-1>", lambda e: self.go_to_playing_album())
        txt = ru.RFrame(np)
        txt.pack(side="left", fill="x", expand=True)
        self.np_title = ru.RLabel(txt, text="Nothing playing", font_key="title", anchor="w")
        self.np_title.pack(fill="x")
        self.np_sub = ru.RLabel(txt, text="", anchor="w")
        self.np_sub.pack(fill="x")
        btns = ru.RFrame(txt)
        btns.pack(anchor="w", pady=(4, 0))
        self.np_album_btn = ru.RButton(btns, text="Go to album ▸", state="disabled",
                                       command=self.go_to_playing_album)
        self.np_album_btn.pack(side="left")
        self.np_fav_album_btn = ru.RButton(btns, text="☆ Favourite album", state="disabled",
                                           command=self.toggle_playing_album_favourite)
        self.np_fav_album_btn.pack(side="left", padx=(6, 0))

    def build_transport(self, body):
        tr = ru.RFrame(body)
        tr.pack(side="bottom", fill="x", padx=8, pady=(2, 4))
        for text, cmd in (("◀◀", self.prev), ("▶", None), ("▶▶", self.next), ("■", self.stop)):
            b = ru.RButton(tr, text=text, min_width=36, command=cmd or self.toggle_pause)
            b.pack(side="left", padx=(0, 2))
            if cmd is None:
                self.pause_btn = b
        self.pos_label = ru.RLabel(tr, text="", width=8, anchor="e", font_key="small")
        self.pos_label.pack(side="left", padx=(10, 4))
        self.scale = ru.Slider(tr, "horizontal", minimum=0, maximum=1, value=0, step=5, page=15,
                               command=self.seek_to)
        self.scale.pack(side="left", fill="x", expand=True)
        self.dur_label = ru.RLabel(tr, text="", width=8, anchor="w", font_key="small")
        self.dur_label.pack(side="left", padx=4)
        ru.RLabel(tr, text="Vol", font_key="small").pack(side="left", padx=(10, 2))
        self.volume = ru.Slider(tr, "horizontal", minimum=0, maximum=100,
                                value=int(self.cfg.get("volume", 80)), step=5, page=10,
                                command=self.set_volume, width=110)
        self.volume.pack(side="left")

    def bind_list(self, lst):
        lb = lst.lb
        lb.bind("<Double-1>", lambda e: self.activate(lst))
        lb.bind("<Return>", lambda e: self.activate(lst))
        lb.bind("<BackSpace>", lambda e: self.go_back())
        lb.bind("<space>", lambda e: (self.toggle_pause(), "break")[1])
        for seq in ("<Button-3>", "<Button-2>", "<Control-Button-1>"):
            lb.bind(seq, lambda e, l=lst: self.popup(l, e))
        for k, fn in (("a", self.add_queue), ("n", self.play_next),
                      ("f", self.toggle_favourite), ("g", self.go_to_selected_album)):
            lb.bind("<KeyPress-%s>" % k, lambda e, fn=fn, l=lst: fn(l))
            lb.bind("<KeyPress-%s>" % k.upper(), lambda e, fn=fn, l=lst: fn(l))

    def show_tab(self):
        if self.tab_var.get() == "Results":
            self.fav_frame.pack_forget()
            self.res_frame.pack(fill="both", expand=True)
        else:
            self.res_frame.pack_forget()
            self.fav_frame.pack(fill="both", expand=True)

    def select_tab(self, name):
        self.tab_var.set(name)
        self.show_tab()

    def focus_search(self, event=None):
        self.entry.focus_set()
        self.entry.select_range(0, "end")
        return "break"

    def in_text(self):
        return isinstance(self.win.focus_get(), tk.Entry)

    def key_space(self, event):
        if self.in_text():
            return None
        self.toggle_pause()
        return "break"

    def key_slash(self, event):
        if self.in_text():
            return None
        return self.focus_search()

    def status(self, text):
        self.status_label.configure(text=text)

    # ------------------------------------------------------------ threads

    def bg(self, work, done, fail=None):
        """Run work() in a thread; done(result) / fail(exc) on the UI."""
        def run():
            try:
                r = work()
            except Exception as e:      # noqa: BLE001 - reported to the user
                # bind e now: Python deletes it when the except block ends
                self.ui_q.put(lambda e=e: (fail or self.bg_error)(e))
            else:
                self.ui_q.put(lambda: done(r))
        threading.Thread(target=run, daemon=True).start()

    def bg_error(self, e):
        self.status("Error: %s" % e)

    def bg_find_tools(self):
        TOOLS.find_ytdlp()
        if not TOOLS.ytdlp_version:
            self.ui_q.put(lambda: self.status(
                "yt-dlp not found: YouTube and SoundCloud will not work"))

    def poll(self):
        if self.closed:
            return
        # reschedule first, so an error in a callback cannot stop polling
        self.win.after(POLL_MS, self.poll)
        try:
            while True:
                self.ui_q.get_nowait()()
        except queue.Empty:
            pass
        try:
            while True:
                gen, name, data = self.player.events.get_nowait()
                if gen == self.player.gen:
                    self.on_property(name, data)
        except queue.Empty:
            pass
        if self.current is not None:
            rc = self.player.finished()
            if rc is not None:
                self.on_track_end(rc)

    # ------------------------------------------------------------ search

    def do_search(self):
        text = self.search_var.get().strip()
        if not text:
            return
        self.search_id += 1
        sid = self.search_id
        self.history = []
        self.select_tab("Results")
        if re.match(r"https?://", text):
            self.pending = set()
            self.show_items("URL", [])
            self.status("Opening %s ..." % text)
            self.bg(lambda: url_items(text), lambda r: self.search_done(sid, "URL", r, 1))
            return
        field = self.field_box.text.lower()
        q = Query(text, None if field not in FIELDS else field)
        if not q.any and not q.f:
            return
        name = self.source_box.text
        cands = [(n, f) for n, f in SOURCES if f is not None and
                 (n == name or name == "All" and (n != "Spotify" or Spotify.creds(self.cfg)))]
        srcs = [(n, f) for n, f in cands if all(k in FIELD_SUPPORT[n] for k in q.f)]
        skipped = [n for n, _ in cands if n not in dict(srcs)]
        self.show_items(str(q), [])
        self.pending = {n for n, _ in srcs}
        self.skip_note = ("%s can't search by %s" % (", ".join(skipped), " and ".join(sorted(q.f)))
                          if skipped else "")
        if not srcs:
            self.status(self.skip_note)
            return
        self.status("Searching %s ..." % ", ".join(sorted(self.pending)))
        cfg = self.cfg
        for n, f in srcs:
            self.bg(lambda n=n, f=f: run_search(n, f, q, cfg),
                    lambda r, n=n: self.search_done(sid, n, r, len(srcs)),
                    lambda e, n=n: self.search_failed(sid, n, e))

    def search_done(self, sid, name, results, nsrc):
        if sid != self.search_id:
            return
        self.pending.discard(name)
        if nsrc == 1:
            self.view_items = []
        self.view_items.extend(results)
        self.show_items(self.view_title, self.view_items)
        self.search_status()

    def search_failed(self, sid, name, e):
        if sid != self.search_id:
            return
        self.pending.discard(name)
        self.search_status("%s: %s" % (name, e))

    def search_status(self, extra=""):
        if self.skip_note:
            extra = (extra + "  -  " if extra else "") + self.skip_note
        n = len(self.view_items)
        if self.pending:
            msg = "%d results so far, waiting for %s" % (n, ", ".join(sorted(self.pending)))
        else:
            msg = "%d results" % n
        self.status(msg + ("  -  " + extra if extra else ""))

    def show_items(self, title, items, art=""):
        self.view_title = title
        self.view_items = items
        self.view_label.configure(text=title)
        self.back_btn.configure(state="normal" if self.history else "disabled")
        self.view_art = art
        self.view_art_label.pack_forget()
        if art:
            def show(img):
                if img is not None and self.view_art == art:
                    self.view_art_label.configure(image=img)
                    self.view_art_label.image = img
                    self.view_art_label.pack(side="left", padx=(8, 0), before=self.view_label)
            self.load_art(art, ART_VIEW, show)
        self.tree.set_items(items)

    def selected(self, lst):
        return lst.selected_items()

    def tree_items(self, lst):
        return list(lst.items)

    # ------------------------------------------------------------ actions

    def activate(self, lst):
        sel = self.selected(lst)
        if not sel:
            return "break"
        it = sel[0]
        if lst is self.qtree:
            self.play_index(self.queue.index(it) if it in self.queue else 0)
        elif it["kind"] in PLAYABLE:
            if it["kind"] == "station":
                self.set_queue([it], 0)
            else:
                items = [x for x in self.tree_items(lst) if x["kind"] == "track"]
                self.set_queue(items, items.index(it))
        else:
            self.open_item(it)
        return "break"

    def open_item(self, it, then=None):
        self.select_tab("Results")
        self.status("Opening %s ..." % it["title"])
        cfg = self.cfg

        def work():
            if it["src"] == "Bandcamp":
                return bc_expand(it)
            if it["src"] == "Internet Archive":
                return ia_expand(it)
            if it["src"] == "Spotify":
                return sp_expand(it, cfg)
            if it["src"] == "YouTube Music":
                return ytm_album_tracks(it)
            if it["src"] == "File":
                return folder_tracks(it)
            return []

        def done(items):
            if not items:
                self.status("Nothing playable in %s" % it["title"])
                return
            self.search_id += 1
            self.pending = set()
            self.history.append((self.view_title, self.view_items, self.view_art))
            title = it["title"]
            if it["artist"] and it["artist"] != it["title"]:
                title += " - " + it["artist"]
            art = it.get("art") if it["kind"] != "artist" else ""
            self.show_items(title, items, art or "")
            self.status("%d items" % len(items))
            if then:
                then(items)
        self.bg(work, done)

    def go_back(self):
        if self.history:
            title, items, art = self.history.pop()
            self.search_id += 1
            self.pending = set()
            self.show_items(title, items, art)
        return "break"

    # ------------------------------------------------------------ albums

    def go_to_album(self, it):
        """Show the album a track is on, with that track selected."""
        if it is None:
            return
        if it["kind"] in ("station", "artist"):
            self.status("%s is not on an album" % it["title"])
            return
        if it["kind"] != "track":
            self.open_item(it)
            return
        self.status("Finding the album of %s ..." % it["title"])

        def found(alb):
            self.open_item(alb, lambda items: self.select_track(items, it))
        self.bg(lambda: album_of(it), found)

    def select_track(self, items, it):
        """Select it (or the item with its title) in the results list."""
        def same(x):
            return x["title"] == it["title"] or (
                (x["url"] or x["page"]) and (x["url"] or x["page"]) == (it["url"] or it["page"]))
        hits = [i for i, x in enumerate(items) if same(x)] or \
            [i for i, x in enumerate(items) if words_in(it["title"], x["title"])]
        for i in hits[:1]:
            self.tree.select(i)
            self.tree.lb.focus_set()

    def go_to_selected_album(self, lst):
        sel = self.selected(lst)
        if sel:
            self.go_to_album(sel[0])
        return "break"

    def now_item(self):
        if self.current is not None:
            return self.current
        if 0 <= self.qpos < len(self.queue):
            return self.queue[self.qpos]
        return None

    def go_to_playing_album(self):
        self.go_to_album(self.now_item())
        return "break"

    def load_art(self, url, size, done):
        """done(PhotoImage) on the UI thread once url's art is loaded
        (done(None) if it cannot be)."""
        if not url:
            done(None)
            return
        key = (url, size)
        if key in self.art_mem:
            done(self.art_mem[key])
            return

        def ok(path):
            img = None
            if path:
                try:
                    img = tk.PhotoImage(master=self.win, file=path)
                except tk.TclError:
                    img = None
            if img is not None:
                if len(self.art_mem) > 300:
                    self.art_mem.clear()
                self.art_mem[key] = img
            done(img)
        self.bg(lambda: art_file(url, size), ok, lambda e: done(None))

    def show_np_art(self, it):
        url = it.get("art") or (it.get("alb") or {}).get("art", "") if it else ""
        self.np_art_url = url
        self.np_art.configure(image=self.art_blank)
        self.np_album_btn.configure(
            state="normal" if it and it["kind"] == "track" and it["src"] != "URL" else "disabled")
        self.update_fav_album_btn()

        def show(img):
            if img is not None and self.np_art_url == url:
                self.np_art.configure(image=img)
                self.np_art.image = img
        self.load_art(url, ART_NP, show)

    def play_all(self):
        items = [x for x in self.view_items if x["kind"] == "track"]
        if items:
            self.set_queue(items, 0)

    def expand_for_queue(self, it, fn):
        """Albums etc. are opened, then fn(tracks) is called."""
        if it["kind"] in PLAYABLE:
            fn([it])
        else:
            self.open_item(it, lambda items: fn([x for x in items if x["kind"] == "track"]))

    def add_queue(self, lst):
        for it in self.selected(lst):
            self.expand_for_queue(it, self.queue_extend)
        return "break"

    def queue_extend(self, items):
        self.queue.extend(items)
        self.refresh_queue()
        self.status("Added %d to the queue" % len(items))
        if self.current is None and items and self.qpos < 0:
            self.play_index(len(self.queue) - len(items))

    def play_next(self, lst):
        for it in reversed(self.selected(lst)):
            def ins(items):
                pos = self.qpos + 1
                self.queue[pos:pos] = items
                self.refresh_queue()
                self.status("%d will play next" % len(items))
            self.expand_for_queue(it, ins)
        return "break"

    def set_queue(self, items, pos):
        self.queue = list(items)
        self.play_index(pos)

    def clear_queue(self):
        self.queue = [self.current] if self.current else []
        self.qpos = 0 if self.current else -1
        self.refresh_queue()

    def queue_remove(self):
        sel = self.qtree.selected_indexes()
        if sel:
            self.queue, self.qpos = queue_after_removal(self.queue, self.qpos, sel)
            self.refresh_queue()
        return "break"

    def refresh_queue(self):
        def cell(it, key):
            if key == "mark":
                return "▶" if self.queue and 0 <= self.qpos < len(self.queue) \
                    and it is self.queue[self.qpos] else ""
            return cell_text(it, key)
        self.qtree.set_items(self.queue, cell)
        if 0 <= self.qpos < len(self.queue):
            self.qtree.lb.see(self.qpos)

    # ------------------------------------------------------------ favourites

    def favourites(self):
        return self.cfg.setdefault("favourites", [])

    def fav_key(self, it):
        return (it["src"], it["kind"], it["page"] or it["url"], it["title"])

    def toggle_favourite(self, lst):
        for it in self.selected(lst):
            self.toggle_fav_item(it)
        return "break"

    def is_favourite(self, it):
        return it is not None and self.fav_key(it) in [self.fav_key(f) for f in self.favourites()]

    def toggle_fav_item(self, it):
        favs = self.favourites()
        keys = [self.fav_key(f) for f in favs]
        k = self.fav_key(it)
        if k in keys:
            del favs[keys.index(k)]
            self.status("Removed %s from favourites" % it["title"])
        else:
            favs.append(dict(it))
            self.status("Added %s to favourites" % it["title"])
        self.refresh_favourites()
        self.save_config()
        self.update_fav_album_btn()

    def toggle_album_favourite(self, it):
        """Add (or remove) the whole album a track is on to favourites."""
        if it is None or it["kind"] != "track" or it["src"] == "URL":
            return
        if it.get("alb"):
            self.toggle_fav_item(album_ref(it["alb"]))
            return
        self.status("Finding the album of %s ..." % it["title"])

        def found(alb):
            alb = album_ref(alb)
            it["alb"] = alb          # remembered for next time
            self.toggle_fav_item(alb)
        self.bg(lambda: album_of(it), found)

    def toggle_playing_album_favourite(self):
        """The now-playing favourite button: the station, for radio, else
        the album of the track."""
        it = self.now_item()
        if it is not None and it["kind"] == "station":
            self.toggle_fav_item(it)
        else:
            self.toggle_album_favourite(it)
        return "break"

    def update_fav_album_btn(self):
        it = self.now_item()
        if it is not None and it["kind"] == "station":
            what, ok, fav = "station", True, self.is_favourite(it)
        else:
            ok = it is not None and it["kind"] == "track" and it["src"] != "URL"
            what = "album"
            fav = ok and it.get("alb") and self.is_favourite(it["alb"])
        self.np_fav_album_btn.configure(state="normal" if ok else "disabled",
                                        text=("★" if fav else "☆") + " Favourite " + what)

    def refresh_favourites(self):
        kinds = FAV_FILTERS.get(self.fav_filter.get())
        favs = [f for f in self.favourites() if kinds is None or f["kind"] in kinds]
        self.fav_tree.set_items(favs)

    # ------------------------------------------------------------ menu

    def popup(self, lst, event):
        i = lst.index_at(event.y)
        if i is None:
            return "break"
        if i not in lst.selected_indexes():
            lst.select(i, see=False)
        lst.lb.focus_set()
        it = lst.items[i]
        m = ru.RMenu()
        if lst is self.qtree:
            m.add_command("Play", command=lambda: self.activate(lst))
            m.add_command("Remove from queue", command=self.queue_remove)
            self.album_menu_items(m, it)
        else:
            if it["kind"] in PLAYABLE:
                m.add_command("Play", command=lambda: self.activate(lst))
                self.album_menu_items(m, it)
            else:
                m.add_command("Open", command=lambda: self.open_item(it))
                m.add_command("Play all", command=lambda: self.expand_for_queue(
                    it, lambda x: self.set_queue(x, 0)))
            m.add_command("Play next   (N)", command=lambda: self.play_next(lst))
            m.add_command("Add to queue   (A)", command=lambda: self.add_queue(lst))
        m.add_command(("Remove from" if self.is_favourite(it) else "Add to") +
                      " favourites   (F)", command=lambda: self.toggle_favourite(lst))
        m.add_separator()
        if it["page"]:
            m.add_command("Open web page", command=lambda: webbrowser.open(it["page"]))
        if it["src"] == "Spotify" and it["key"].startswith("spotify:"):
            m.add_command("Open in Spotify app",
                          command=lambda: subprocess.Popen(["open", it["key"]]))
        m.add_command("Copy link", command=lambda: self.copy(it["page"] or it["url"]))
        m.popup(lst.lb, event=event)
        return "break"

    def album_menu_items(self, m, it):
        if it["kind"] != "track" or it["src"] == "URL":
            return
        m.add_command("Go to album   (G)", command=lambda: self.go_to_album(it))
        fav = it.get("alb") and self.is_favourite(it["alb"])
        m.add_command(("Remove album from" if fav else "Add album to") + " favourites",
                      command=lambda: self.toggle_album_favourite(it))

    def copy(self, text):
        self.win.clipboard_clear()
        self.win.clipboard_append(text)
        self.status("Copied %s" % text)

    # ------------------------------------------------------------ playback

    def play_index(self, i):
        if not (0 <= i < len(self.queue)):
            return
        if not TOOLS.mpv:
            self.status("Cannot play: mpv is not installed")
            return
        self.qpos = i
        it = self.queue[i]
        self.refresh_queue()
        self.player.stop()
        self.current = None
        self.state = {}
        self.paused = False
        self.pause_btn.configure(text="❚❚")
        self.np_title.configure(text=it["title"])
        self.np_sub.configure(text=self.sub_text(it, "loading ..."))
        self.show_np_art(it)
        self.scale.value = 0
        self.pos_label.configure(text="")
        self.dur_label.configure(text=fmt_time(it["dur"]))
        self.win.title("%s - RetroUI Music" % it["title"])
        self.play_token += 1
        token = self.play_token
        cfg = self.cfg

        def done(r):
            if token != self.play_token:
                return
            url, via = r
            self.current = it
            self.started = time.time()
            self.player.play(url, via, int(self.volume.value))
            self.np_sub.configure(text=self.sub_text(it, "buffering ..."))
            self.status("Playing from %s" % it["src"] +
                        (" (matched on YouTube Music)" if it["src"] == "Spotify" else ""))

        def fail(e):
            if token != self.play_token:
                return
            self.status("Cannot play %s: %s" % (it["title"], e))
            self.np_sub.configure(text=self.sub_text(it, "unavailable"))
            self.failures += 1
            if self.failures < 3:
                self.win.after(800, self.next)
        self.bg(lambda: resolve(it, cfg), done, fail)

    def sub_text(self, it, extra=""):
        parts = [x for x in (it["artist"], it["album"]) if x]
        if it["kind"] == "station":
            parts = [x for x in (it.get("info"), it["album"]) if x]
        s = "  —  ".join(parts)
        if extra:
            s = (s + "   " if s else "") + "[" + extra + "]"
        return s

    def on_property(self, name, data):
        self.state[name] = data
        it = self.current
        if it is None:
            return
        if name == "time-pos" and data is not None:
            if self.failures or "[" in self.np_sub.cget("text") and it["kind"] != "station":
                self.np_sub.configure(text=self.sub_text(it))
            self.failures = 0
            self.pos_label.configure(text=fmt_time(data))
            dur = self.duration()
            if dur and not self.seeking:
                self.scale.set_range(0, int(dur))
                self.scale.value = min(data, dur)
        elif name == "duration":
            self.dur_label.configure(text=fmt_time(self.duration()))
        elif name == "pause":
            self.paused = bool(data)
            self.pause_btn.configure(text="▶" if self.paused else "❚❚")
        elif name in ("metadata", "media-title"):
            md = self.state.get("metadata") or {}
            icy = md.get("icy-title")
            if it["kind"] == "station" and icy:
                self.np_sub.configure(text="Now: " + icy + "   —  " + self.sub_text(it))

    def duration(self):
        it = self.current
        if it is None or it["kind"] == "station":
            return None
        d = self.state.get("duration")
        return d if d and d > 0 else it["dur"]

    def on_track_end(self, rc):
        it = self.current
        played = time.time() - self.started
        self.current = None
        failed = rc != 0 or (played < 2 and not self.state.get("time-pos"))
        if failed:
            errs = self.player.errors
            msg = errs[-1] if errs else "exit status %s" % rc
            msg = re.sub(r"^ERROR: (\[\w+\] [\w-]+: )?", "", msg)
            self.status("Cannot play %s: %s" % (it["title"], msg[:200]))
            self.np_sub.configure(text=self.sub_text(it, "failed"))
            self.failures += 1
            if self.failures >= 3:
                return
        if it["kind"] == "station":
            if not failed:
                self.np_sub.configure(text=self.sub_text(it, "stream ended"))
            return
        if self.qpos + 1 < len(self.queue):
            if failed:
                self.win.after(1500, lambda: self.current is None and
                               self.play_index(self.qpos + 1))
            else:
                self.play_index(self.qpos + 1)
        elif failed:
            self.pause_btn.configure(text="▶")
        else:
            self.np_sub.configure(text=self.sub_text(it, "finished"))
            self.pause_btn.configure(text="▶")
            self.win.title("RetroUI Music")

    def toggle_pause(self):
        if self.current is None:
            if self.queue:
                self.play_index(max(self.qpos, 0))
            return
        self.player.command("cycle", "pause")

    def next(self):
        if self.qpos + 1 < len(self.queue):
            self.play_index(self.qpos + 1)

    def prev(self):
        if self.current is not None and (self.state.get("time-pos") or 0) > 4:
            self.player.command("seek", 0, "absolute")
        elif self.qpos > 0:
            self.play_index(self.qpos - 1)

    def stop(self):
        self.play_token += 1
        self.player.stop()
        self.current = None
        self.np_sub.configure(text="stopped")
        self.pause_btn.configure(text="▶")
        self.scale.value = 0
        self.pos_label.configure(text="")
        self.win.title("RetroUI Music")

    def seek_to(self, value):
        """The seek slider was moved: seek once it has rested for a moment."""
        self.seeking = True
        if self.seek_job:
            self.win.after_cancel(self.seek_job)

        def go():
            self.seek_job = None
            self.seeking = False
            if self.current is not None and self.duration():
                self.player.command("seek", value, "absolute")
        self.seek_job = self.win.after(250, go)

    def set_volume(self, value=None):
        self.player.command("set_property", "volume", int(self.volume.value))

    def open_dialog(self):
        exts = " ".join("." + e for e in APP_OPTIONS["documents"][0][1])
        path = ru.ask_open_filename(self.win, "Open Audio", filetypes=[
            ("Audio files and playlists", exts)])
        if path:
            self.open_files([path])

    def open_files(self, paths):
        items = [file_item(p) for p in paths]
        if not items:
            return
        if self.current is None:
            self.set_queue(items, 0)
        else:
            self.queue_extend(items)

    def quit(self):
        if self.closed:
            return True
        self.closed = True
        self.play_token += 1
        self.player.stop()
        try:
            self.save_config()
        finally:
            self.win.destroy()
            self.app.quit()
        return True


def main(theme=None, args=()):
    app = ru.RetroApp(theme=theme or ru.saved_theme("platinum"), icon=ICON)
    args = list(args)
    if args and all(os.path.isfile(a) for a in args):
        mw = MusicWindow(app, files=args)
    else:
        mw = MusicWindow(app, " ".join(args))
    app.on_open_files(mw.open_files)
    app.mainloop()


if __name__ == "__main__":
    argv = sys.argv[1:]
    if ru.handle_app_args(argv, __file__, **APP_OPTIONS):
        sys.exit()
    themes = {n for n, _ in ru.available_themes()}
    th = argv.pop(0) if argv and argv[0] in themes else None
    main(th, argv)
