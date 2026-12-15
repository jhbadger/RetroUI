"""The browser demo's fetching: retry on a dropped connection, and spotting
bot-protection challenge pages."""

import pathlib
import socket
import sys
import threading

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_browser as db  # noqa: E402


def flaky_server(drops):
    """A local HTTP server that hangs up on the first `drops` connections."""
    sock = socket.socket()
    sock.bind(("127.0.0.1", 0))
    sock.listen(5)

    def serve():
        n = 0
        while True:
            c, _ = sock.accept()
            c.recv(65536)
            n += 1
            if n > drops:
                c.sendall(b"HTTP/1.1 200 OK\r\nContent-Type: text/html\r\n"
                          b"Content-Length: 5\r\nConnection: close\r\n\r\nhello")
            c.close()
    threading.Thread(target=serve, daemon=True).start()
    return "http://127.0.0.1:%d/" % sock.getsockname()[1]


@pytest.fixture(params=["urllib", "curl_cffi"])
def backend(request, monkeypatch):
    if request.param == "urllib":
        monkeypatch.setattr(db, "_curl", None)
    elif db._curl is None:
        pytest.skip("curl_cffi not installed")


def test_retries_once_after_dropped_connection(backend):
    assert db.fetch(flaky_server(1), timeout=5).body == b"hello"


def test_reports_server_hanging_up(backend):
    with pytest.raises(Exception) as e:
        db.fetch(flaky_server(2), timeout=5)
    assert "closed the connection without answering" in db.error_message(e.value)


def resp(status, body, **hdrs):
    return db.Resp("https://example.com/", status, "text/html", "text/html", body,
                   {k.replace("_", "-"): v for k, v in hdrs.items()})


@pytest.mark.parametrize("r, name", [
    (resp(403, b"<title>Just a moment...</title><script>cf_chl_opt={}</script>"), "Cloudflare"),
    (resp(200, b"x", cf_mitigated="challenge"), "Cloudflare"),
    (resp(202, b"x", x_amzn_waf_action="challenge"), "AWS WAF"),
    (resp(403, b"<h1>Access Denied</h1>", server="AkamaiGHost"), "Akamai"),
    (resp(503, b"<p>Checking your browser before accessing</p>", server="ddos-guard"),
     "DDoS-Guard"),
    (resp(200, b'<form><input name="js_challenge" value="1"></form>'), "Reddit"),
])
def test_spots_bot_walls(r, name):
    assert db.bot_wall(r) == name


def test_ordinary_pages_are_not_walls():
    # Cloudflare puts its bot script on every page it serves.
    page = b"<html>" + b"<p>text</p>" * 8000 + \
        b'<script src="/cdn-cgi/challenge-platform/scripts/jsd/main.js"></script>'
    assert db.bot_wall(resp(200, page)) is None
    assert db.bot_wall(resp(404, b"<h1>Not found</h1>")) is None
