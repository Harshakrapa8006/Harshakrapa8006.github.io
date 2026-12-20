// Every sound is synthesised: filtered noise for physical clicks, a few sine sweeps for the CRT.
// No audio files to load, nothing plays until the visitor turns sound on.
type SoundKind = 'click' | 'key' | 'can' | 'toggle' | 'powerdown' | 'boot' | 'shutter' | 'bounce';

class DeskAudio {
  private ctx: AudioContext | null = null;
  // Sound remembers the visitor's last choice; playback still waits for a gesture.
  enabled = (() => {
    try {
      return localStorage.getItem('desk-audio') === 'on';
    } catch {
      return false;
    }
  })();
  private noise: AudioBuffer | null = null;
  private room: AudioBufferSourceNode | null = null;

  setEnabled(next: boolean) {
    this.enabled = next;
    try {
      localStorage.setItem('desk-audio', next ? 'on' : 'off');
    } catch {
      /* private browsing: just don't persist */
    }
    if (next) {
      this.play('toggle');
      this.startRoomTone();
    } else {
      this.room?.stop();
      this.room = null;
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      this.ctx = new Ctx();
      // 2 s of brown-ish noise, reused by every burst and looped for the room tone.
      const len = this.ctx.sampleRate * 2;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.04;
        data[i] = last * 3.5 + (Math.random() * 2 - 1) * 0.35;
      }
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  // A short band-passed noise burst: the basis of clicks, keys, shutters and fizz.
  private burst(at: number, dur: number, freq: number, q: number, gain: number, type: BiquadFilterType = 'bandpass') {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(filter).connect(g).connect(ctx.destination);
    src.start(at, Math.random() * 1.5, dur + 0.02);
  }

  private sweep(at: number, dur: number, from: number, to: number, gain: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(to, at + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  }

  private startRoomTone() {
    const ctx = this.ensureContext();
    if (!ctx || this.room) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 320;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.018, ctx.currentTime + 1.2);
    src.connect(lp).connect(g).connect(ctx.destination);
    src.start();
    this.room = src;
  }

  play(kind: SoundKind) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    // A preference restored on load has no gesture yet; the room tone starts with the first click.
    if (!this.room) this.startRoomTone();
    const t = ctx.currentTime;
    const jitter = 1 + (Math.random() - 0.5) * 0.2;

    switch (kind) {
      case 'click': // mouse: press + release
        this.burst(t, 0.012, 3400 * jitter, 2.2, 0.16);
        this.burst(t + 0.05, 0.01, 2800 * jitter, 2.2, 0.09);
        break;
      case 'toggle':
        this.burst(t, 0.016, 2400, 1.6, 0.14);
        break;
      case 'key': // keycap tick + case thock
        this.burst(t, 0.018, 2600 * jitter, 1.4, 0.12);
        this.burst(t, 0.04, 260 * jitter, 0.9, 0.22, 'lowpass');
        break;
      case 'can': // tab crack, then fizz
        this.burst(t, 0.02, 1800, 1.2, 0.3);
        this.burst(t + 0.015, 0.55, 5200, 0.6, 0.08, 'highpass');
        break;
      case 'shutter': // leaf shutter: open, close
        this.burst(t, 0.014, 2100, 2.5, 0.22);
        this.burst(t + 0.065, 0.02, 1500, 2.5, 0.16);
        break;
      case 'bounce': // three hollow thuds, each softer and sooner
        [0, 0.42, 0.72].forEach((d, i) => this.burst(t + d, 0.09, 150, 1.2, 0.42 / (i + 1), 'lowpass'));
        break;
      case 'powerdown':
        this.burst(t, 0.03, 900, 1, 0.12);
        this.sweep(t, 0.4, 420, 45, 0.08);
        break;
      case 'boot': // relay thunk + CRT hum swelling in
        this.burst(t, 0.05, 160, 0.8, 0.3, 'lowpass');
        this.sweep(t + 0.05, 0.9, 60, 120, 0.05);
        break;
    }
  }
}

export const deskAudio = new DeskAudio();
