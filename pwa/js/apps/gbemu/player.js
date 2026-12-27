// The emulator's sound, sent to the speakers a picture's worth at a time.
import { audio } from "../../sound.js";

const AHEAD = 0.06; // seconds kept ready

export class Player {
  constructor(volume) {
    this.ctx = audio();
    this.rate = this.ctx.sampleRate;
    this.gain = this.ctx.createGain();
    this.gain.connect(this.ctx.destination);
    this.volume = volume;
    this.at = 0;
  }
  set volume(v) { // 0 to 100
    this.gain.gain.value = (v / 100) ** 2;
  }
  /** a browser keeps quiet until something is pressed */
  wake() {
    if (this.ctx.state !== "running") audio();
  }
  play(sound) {
    const s = sound.take(), n = s.length / 2, now = this.ctx.currentTime;
    if (!n || this.ctx.state !== "running") return;
    if (this.at < now + 0.005) this.at = now + AHEAD; // (it ran dry)
    const ahead = this.at - now;
    // the screen's time and the speakers' are not quite the same: a few samples more or less, that nobody hears
    sound.per = (4194304 / this.rate) * (1 + Math.max(-0.005, Math.min(0.005, (ahead - AHEAD) * 0.1)));
    if (ahead > 0.25) return;
    const buf = this.ctx.createBuffer(2, n, this.rate), l = buf.getChannelData(0), r = buf.getChannelData(1), src = this.ctx.createBufferSource();
    for (let i = 0; i < n; i++) {
      l[i] = s[i * 2];
      r[i] = s[i * 2 + 1];
    }
    src.buffer = buf;
    src.connect(this.gain);
    src.start(this.at);
    this.at += n / this.rate;
  }
  end() {
    this.gain.disconnect();
  }
}
