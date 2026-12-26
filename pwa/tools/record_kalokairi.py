#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10,<3.14"
# dependencies = ["piper-tts[alignment]==1.9.2", "lameenc==1.9.0"]
# ///
"""Records the Greek that Kalokairi says aloud, for browsers without a Greek voice.

    uv run pwa/tools/record_kalokairi.py                    # fetches the voice the first time
    uv run pwa/tools/record_kalokairi.py --voice FILE.onnx  # or use one copied from elsewhere
    uv run pwa/tools/record_kalokairi.py --only 20          # just a few lines, to try it

It makes one file, pwa/voice/kalokairi.voice, which git leaves alone, as it does the
voice itself (63 MB, kept in pwa/tools/voice/; its .onnx.json goes with it).  This file,
kalokairi_lines.json and, without a network, the voice's two files are all that another
computer needs, besides uv (https://docs.astral.sh/uv/), or Python with
`pip install 'piper-tts[alignment]' lameenc`.

The game finds the recordings by itself if they are on the server with the rest of pwa/.
If they are not, copy the file to the phone or tablet, and choose it there with Greek
Voice File…, in the Game menu while Kalokairi is being played.  Either way the browser
keeps a copy, and needs no network after that.

The voice is Piper's el_GR-rapunzelina-medium (its recordings are in the public domain,
CC0; the collection it comes from is under the MIT licence).

A .voice file is "RETROVOICE1\\n", the length of what follows as eight hex digits and a
newline, JSON ({"lines": {line: [where, how long]}}, counted from the end of the JSON),
and then the MP3s, one after another.
"""
import argparse
import concurrent.futures
import hashlib
import json
import os
import re
import sys
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
LINES = os.path.join(HERE, "kalokairi_lines.json")
VOICE = os.path.join(HERE, "voice", "el_GR-rapunzelina-medium.onnx")
OUT = os.path.join(os.path.dirname(HERE), "voice", "kalokairi.voice")
FROM = "https://huggingface.co/rhasspy/piper-voices/resolve/6992629d6fdfcf57cbf19cae34e747a532a390f6/el/el_GR/rapunzelina/medium/"
SUMS = {".onnx": "02d4d1ad78f26f6931672536b77034efdc55dbc827ce3cdbedec14fbf8d0288d",
        ".onnx.json": "b612d17c62dd01b48ccfa9b0b11ab147ec50eb3802dd4f76e6a6838900b018c1"}
SLOWER = 1.25           # for learners
# Left to itself the voice babbles for seconds round a short word, so every sentence is
# put after one of these, which is cut off again at the colon.
BEFORE = ["Η λέξη είναι: ", "Τώρα λέμε: ", "Και μετά λέμε αυτό: "]
FINE = (0.03, 0.17)     # seconds a sound may take, on average: outside this, try again
KBPS = 32


def fetch():
    """The voice, if it isn't here yet."""
    os.makedirs(os.path.dirname(VOICE), exist_ok=True)
    for ending, digest in SUMS.items():
        path = VOICE[:-len(".onnx")] + ending
        if os.path.exists(path):
            continue
        print("Fetching " + os.path.basename(path), flush=True)
        seen = hashlib.sha256()
        with urllib.request.urlopen(FROM + os.path.basename(path), timeout=60) as far, open(path + ".part", "wb") as fh:
            while data := far.read(1 << 20):
                seen.update(data)
                fh.write(data)
        if seen.hexdigest() != digest:
            os.remove(path + ".part")
            sys.exit("What came is not the voice that was asked for: " + path)
        os.replace(path + ".part", path)


voice = None


def begin(path):
    """In each worker: the voice, on one thread, as there are several workers."""
    global voice
    import onnxruntime
    from piper_tts import PiperVoice
    options = onnxruntime.SessionOptions

    def alone():
        o = options()
        o.intra_op_num_threads = o.inter_op_num_threads = 1
        return o
    onnxruntime.SessionOptions = alone
    try:
        voice = PiperVoice.load(path, include_alignments=True)
    finally:
        onnxruntime.SessionOptions = options


def sentence(text):
    """(the sound of one sentence, from -1 to 1; how long each sound in it takes)"""
    import numpy as np
    from piper_tts import SynthesisConfig
    tries = []
    for before in BEFORE * 2:
        chunk = next(iter(voice.synthesize(before + text, SynthesisConfig(length_scale=SLOWER), include_alignments=True)))
        rate, at, colon, spoken = chunk.sample_rate, 0, None, 0
        for a in chunk.phoneme_alignments:
            if colon is None and a.phoneme == ":":
                colon = at, at + a.num_samples
            elif colon and a.phoneme.isalpha():
                spoken += 1
            at += a.num_samples
        wave = np.array(chunk.audio_float_array)
        # cut where it is quietest, from the middle of the colon to a little after it
        step, first = rate // 200, sum(colon) // 2
        last = min(colon[1] + rate // 25, len(wave) - step)
        cut = min(range(first, max(last, first + 1), step), key=lambda i: float(np.abs(wave[i:i + 2 * step]).max()))
        wave = wave[cut:]
        loud = np.flatnonzero(np.abs(wave) > 0.015)
        wave = wave[max(0, loud[0] - rate // 50):loud[-1] + rate // 12].copy() if len(loud) else wave[:0]
        n = min(len(wave), rate // 200)
        if n:
            wave[:n] *= np.linspace(0, 1, n)
            wave[-n:] *= np.linspace(1, 0, n)
        each = len(wave) / rate / max(1, spoken)
        tries.append((abs(each - 0.09), each, wave))
        if FINE[0] < each < FINE[1]:
            break
    _, each, wave = min(tries, key=lambda t: t[0])
    return wave, each


def record(text):
    """(an MP3 of the text, how many seconds, the slowest or quickest it goes)"""
    import lameenc
    import numpy as np
    rate, parts, odd = voice.config.sample_rate, [], 0.09
    for part in re.findall(r"[^.;!?…\n]+[.;!?…]*", text):
        if not any(c.isalnum() for c in part):
            continue
        said = re.sub(r"[.…]{2,}|…", "", part).strip()
        wave, each = sentence(said if said[-1:] in ".;!?" else said + ".")
        odd = max(odd, each, key=lambda v: abs(v - 0.09))
        parts += [wave, np.zeros(int(rate * (0.6 if "..." in part else 0.3)), dtype=wave.dtype)]
    parts[-1] = parts[-1][:rate // 10]          # (without any, the end is clipped)
    pcm = (np.clip(np.concatenate(parts), -1, 1) * 32767).astype("<i2").tobytes()
    mp3 = lameenc.Encoder()
    mp3.set_channels(1)
    mp3.set_in_sample_rate(rate)
    mp3.set_bit_rate(KBPS)
    mp3.set_quality(2)
    mp3.silence()
    return bytes(mp3.encode(pcm) + mp3.flush()), len(pcm) / 2 / rate, odd


def main():
    ask = argparse.ArgumentParser(description="Records the Greek that Kalokairi says aloud.")
    ask.add_argument("--voice", help="a Piper voice (.onnx, with its .onnx.json beside it) to use instead")
    ask.add_argument("--out", default=OUT, help="where to put the recordings")
    ask.add_argument("--only", type=int, help="just this many lines")
    ask.add_argument("--jobs", type=int, default=max(1, (os.cpu_count() or 2) // 2), help="how many to record at a time")
    args = ask.parse_args()
    if not args.voice:
        fetch()
    path = os.path.abspath(args.voice or VOICE)
    for p in (path, path + ".json"):
        if not os.path.exists(p):
            sys.exit("There is no " + p)
    with open(LINES, encoding="utf-8") as fh:
        lines = list(json.load(fh).items())[:args.only]
    texts = list(dict.fromkeys(read or line for line, read in lines))       # (some are read alike)
    start, made, seconds, strange = time.time(), {}, 0, []
    with concurrent.futures.ProcessPoolExecutor(args.jobs, initializer=begin, initargs=(path,)) as pool:
        for n, (text, (mp3, secs, odd)) in enumerate(zip(texts, pool.map(record, texts, chunksize=4)), 1):
            made[text] = mp3
            seconds += secs
            if not FINE[0] < odd < FINE[1]:
                strange.append("%s (%.2f)" % (text, odd))
            if n % 200 == 0 or n == len(texts):
                print("%d of %d" % (n, len(texts)), flush=True)
    at, where = 0, {}
    for text, mp3 in made.items():
        where[text] = [at, len(mp3)]
        at += len(mp3)
    head = json.dumps({"lines": {line: where[read or line] for line, read in lines}}, ensure_ascii=False, separators=(",", ":")).encode()
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    with open(args.out + ".part", "wb") as fh:
        fh.write(b"RETROVOICE1\n%08x\n" % len(head) + head)
        for mp3 in made.values():
            fh.write(mp3)
    os.replace(args.out + ".part", args.out)
    if strange:
        print("%d may sound strange:" % len(strange), *strange[:30], sep="\n    ")
    print("%s: %d lines, %d minutes, %.1f MB, in %d seconds" % (args.out, len(lines), seconds / 60, os.path.getsize(args.out) / 1e6, time.time() - start))


if __name__ == "__main__":
    main()
