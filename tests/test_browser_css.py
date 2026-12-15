"""The browser demo's page-stylesheet and Cloudflare handling (no network)."""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_browser as db  # noqa: E402
import demo_js  # noqa: E402


def hidden_ids(src, css):
    page = db.html_page("https://example.com/", src)
    db.hide_by_stylesheets(page, [css])
    return {n.attrs.get("id") for n in demo_js._iter_elements(page.dom) if n.css_hidden}


def test_hiding_rules():
    src = '<p id="a" class="sr">x</p><p id="b">y</p><div id="c"><span id="d">z</span></div>'
    css = """.sr { position: absolute; clip: rect(0, 0, 0, 0) }
             #c > span { visibility: hidden }
             p { color: red }"""
    assert hidden_ids(src, css) == {"a", "d"}


def test_cascade_and_media():
    src = '<nav id="n" class="menu">m</nav><p id="p" class="x">p</p><p id="q" class="y">q</p>'
    css = """.menu { display: none }
             @media (min-width: 40em) { .menu { display: block } }
             @media (max-width: 600px) { #p { display: none } }
             @media print { #q { display: none } }
             .y { display: none } p.y { display: block }
             :is(p, nav) { display: none }"""
    assert hidden_ids(src, css) == set()


def test_specificity_beats_order():
    src = '<div id="w"><p id="p" class="t">x</p></div>'
    assert hidden_ids(src, "#w .t { display: none } .t { display: block }") == {"p"}


def test_media_queries():
    assert db.media_matches("screen and (min-width: 768px)")
    assert not db.media_matches("print")
    assert db.media_matches("not print, braille")
    assert not db.media_matches("(max-width: 30em)")


def test_cloudflare_email_and_rocket_loader():
    page = db.html_page("https://example.com/",
                        '<a id="m" href="/cdn-cgi/l/email-protection#36454257505076545959444318594451">'
                        'mail</a>'
                        '<script type="6cdea6915ea9af66976386dc-text/javascript">var x;</script>'
                        '<script src="/cdn-cgi/scripts/x/cloudflare-static/rocket-loader.min.js">'
                        '</script>')
    db.cf_emails(page.dom)
    els = list(demo_js._iter_elements(page.dom))
    assert next(n for n in els if n.tag == "a").attrs["href"] == "mailto:staff@booru.org"
    scripts = [n for n in els if n.tag == "script"]
    assert demo_js.script_type(scripts[0]) == "text/javascript"
    assert demo_js.script_type(scripts[1]) is None
