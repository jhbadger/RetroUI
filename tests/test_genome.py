"""The Genome demo: GenBank parsing, translation, filtering, the feature table helpers, go-to."""

import gzip
import pathlib
import sys

import pytest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import demo_genome as dg  # noqa: E402

SEQ = "atgaaacccgggtttaaatagcatgcatgcatgcatgcatgcatgcatgcatgcatgcatgcatgcatgc"

GENBANK = """LOCUS       TEST1                   %d bp    DNA     circular BCT 01-JAN-2020
DEFINITION  Test organism chromosome.
ACCESSION   TEST1
FEATURES             Location/Qualifiers
     source          1..%d
                     /organism="Test organism"
     gene            1..21
                     /gene="abcA"
                     /locus_tag="T_0001"
     CDS             1..21
                     /gene="abcA"
                     /locus_tag="T_0001"
                     /product="test kinase"
                     /EC_number="2.7.1.1"
                     /transl_table=11
     gene            complement(30..60)
                     /locus_tag="T_0002"
     CDS             complement(30..60)
                     /locus_tag="T_0002"
                     /product="hypothetical protein"
     tRNA            62..%d
                     /product="tRNA-Gly"
ORIGIN
        1 %s
//
""" % (len(SEQ), len(SEQ), len(SEQ), SEQ)


def write_gb(folder, name="t.gb"):
    p = folder / name
    p.write_text(GENBANK)
    return str(p)


def load(folder):
    recs = dg.parse_genbank(write_gb(folder))
    return recs, dg.Scope(recs)


def test_parse_records_and_features(tmp_path):
    recs, sc = load(tmp_path)
    assert len(recs) == 1 and recs[0].name == "TEST1" and recs[0].length == len(SEQ)
    kinds = [f.type for f in sc.features]
    assert kinds.count("CDS") == 2 and "tRNA" in kinds and "source" in kinds
    cds = [f for f in sc.features if f.type == "CDS"]
    assert (cds[0].start, cds[0].end, cds[0].strand, cds[0].length) == (1, 21, 1, 21)
    assert cds[1].strand == -1 and (cds[1].start, cds[1].end) == (30, 60)
    assert cds[0].qual["product"] == "test kinase"
    assert "test kinase" in cds[0].ann


def test_gzip_files_open(tmp_path):
    p = tmp_path / "t.gbk.gz"
    with gzip.open(p, "wt") as f:
        f.write(GENBANK)
    assert len(dg.parse_genbank(str(p))) == 1


def test_sequence_and_translation(tmp_path):
    recs, sc = load(tmp_path)
    cds = [f for f in sc.features if f.type == "CDS"]
    assert dg.nt_of(cds[0]).upper() == SEQ[:21].upper()
    aa, computed = dg.protein_of(cds[0])
    assert aa.startswith("MKPGFK") and computed
    rev = dg.nt_of(cds[1])
    assert rev.lower() == dg.revcomp(SEQ[29:60]).lower()


def test_revcomp_and_translate():
    assert dg.revcomp("AAGC") == "GCTT"
    assert dg.translate("atgaaataa") == "MK*" or dg.translate("atgaaataa").startswith("MK")
    assert dg.wrap("A" * 130, 60).count("\n") == 2


def test_parse_location():
    assert dg.parse_location("join(1..10,20..30)") is not None
    assert dg.parse_location("complement(5..9)") is not None


def test_format_bp():
    assert dg.fmt_bp(500).startswith("500")
    assert "kb" in dg.fmt_bp(4600) or "k" in dg.fmt_bp(4600)
    assert "Mb" in dg.fmt_bp(4_600_000) or "M" in dg.fmt_bp(4_600_000)


def test_filter_query(tmp_path):
    recs, sc = load(tmp_path)
    feats = [f for f in sc.features if f.type != "source"]

    def hits(q):
        pred = dg.parse_query(q)
        return [f for f in feats if pred(f)]
    assert {f.type for f in hits("type:CDS")} == {"CDS"}
    assert all(f.strand < 0 for f in hits("strand:-"))
    assert [f.type for f in hits("kinase type:CDS")] == ["CDS"]
    assert hits("product:transpos") == []
    assert all("hypothetical" not in f.ann for f in hits("!hypothetical"))
    assert all(f.length > 25 for f in hits("len>25")) and hits("len>25")
    assert all(f.start >= 30 for f in hits("start>=30"))
    assert hits("EC_number:2.7") and hits("EC_number:2.7")[0].qual["EC_number"] == "2.7.1.1"
    assert dg.parse_query("")(feats[0])                         # an empty filter keeps everything
    assert dg.parse_query('"unbalanced')(feats[0]) in (True, False)


def test_parse_position():
    assert dg.parse_position("1234567") == (1234567.0, None)
    assert dg.parse_position("1,234") == (1234.0, None)
    assert dg.parse_position("1.2m") == (1.2e6, None)
    assert dg.parse_position("500k") == (500e3, None)
    assert dg.parse_position("1000-2000") == (1000.0, 2000.0)
    assert dg.parse_position("1k..2k") == (1000.0, 2000.0)
    assert dg.parse_position("dnaA") is None
    assert dg.parse_position("") is None


def test_find_feature(tmp_path):
    recs, sc = load(tmp_path)
    assert dg.find_feature(sc, "abcA").type in ("gene", "CDS")
    assert dg.find_feature(sc, "t_0002").qual["locus_tag"] == "T_0002"
    assert dg.find_feature(sc, "kinase").type == "CDS"          # falls back to a text match
    assert dg.find_feature(sc, "no such gene") is None


def test_table_formatting():
    cols = dg.table_columns(False)
    assert [c[0] for c in cols] == ["id", "type", "start", "end", "len", "strand", "ann"]
    assert dg.table_columns(True)[1][0] == "rec"
    cells = {"id": "abcA_long_identifier", "type": "CDS", "start": 5, "end": 99, "len": 95,
             "strand": "+", "ann": "kinase"}
    line = dg.format_row(cells, cols)
    parts = line.split("  ")
    assert parts[0] == "abcA_long_ident"[:14].ljust(14) or parts[0].startswith("abcA_long_id")
    assert line.index("kinase") == line.rindex("kinase")
    assert "         5" in line                                 # numbers are right-aligned
    head = dg.format_header(cols, "start", False)
    assert "Start▲" in head and "End" in head
    assert "Start▼" in dg.format_header(cols, "start", True)


def test_column_at_maps_clicks_to_columns():
    cols = dg.table_columns(False)
    assert dg.column_at(cols, 0) == "id"
    assert dg.column_at(cols, 14 + 2 + 1) == "type"
    assert dg.column_at(cols, 14 + 2 + 8 + 2 + 3) == "start"
    assert dg.column_at(cols, 500) == "ann"


def test_sort_key():
    assert dg.sort_key("start", {"start": "9"}) < dg.sort_key("start", {"start": "10"})
    assert dg.sort_key("id", {"id": "B"}) > dg.sort_key("id", {"id": "a"})


def test_feature_cells(tmp_path):
    recs, sc = load(tmp_path)
    f = [x for x in sc.features if x.type == "CDS"][1]
    cells = dg.feature_cells(f, True)
    assert cells["strand"] == "-" and cells["rec"] == "TEST1" and cells["len"] == f.length
    assert dg.feature_cells(f, False)["rec"] == ""


def test_svg_painter_renders(tmp_path):
    recs, sc = load(tmp_path)
    p = dg.SVGPainter(300, 300)
    p.arc(150, 150, 100, 0, 90, "#ff0000", 4)
    p.text(10, 10, "a<b", "#000000")
    out = p.svg()
    assert out.startswith("<?xml") or out.lstrip().startswith("<svg")
    assert "a&lt;b" in out


def test_window(tmp_path, root, real_tk):
    if not real_tk:
        pytest.skip("needs real Tk")
    import retroui as ru
    app = ru.RetroApp(theme="platinum")
    app.quit_on_last_close = False
    w = dg.GenomeWindow(app)
    root.update()
    w.goto()                                                    # nothing open: harmless
    w.load(write_gb(tmp_path))
    root.update()
    assert w.scope is not None and w.table.ids
    w.search_var.set("kinase")
    w.refresh()
    assert len(w.table.ids) == 1
    w.search_var.set("")
    w.sort_by("len")
    w.set_selection([w.table.ids[0]], w.table.ids[0])
    assert "MKPGFK" in w.texts["Protein"].widget.get("1.0", "end")
    w.goto_var.set("T_0002")
    w.goto()
    assert w.primary is not None
    assert w.tsv_text().startswith("record\t")
    w.quit()
