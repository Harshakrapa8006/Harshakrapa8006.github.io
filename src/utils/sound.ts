// Every sound is synthesised: filtered noise for physical clicks, a few sine sweeps for the CRT,
// and a slow synth pad for the room's music. No audio files to load, nothing plays until the
// visitor turns sound on.
type SoundKind = 'click' | 'key' | 'can' | 'toggle' | 'powerdown' | 'boot' | 'shutter' | 'bounce';

// The pad walks Am → F → C → G forever. Frequencies in Hz, one per voice.
const PAD_CHORDS: number[][] = [
  [110.0, 164.81, 220.0, 261.63],
  [87.31, 130.81, 174.61, 220.0],
  [130.81, 196.0, 261.63, 329.63],
  [98.0, 146.83, 196.0, 246.94],
];
// Sparse plucks from the A-minor pentatonic, so the room occasionally answers a click.
const PLUCK_NOTES = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0];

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
  private music: {
    oscs: OscillatorNode[];
    lfo: OscillatorNode;
    filter: BiquadFilterNode;
    gain: GainNode;
    chordTimer: number;
    pluckTimer: number;
  } | null = null;
  private chordIdx = 0;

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
      this.startMusic();
    } else {
      this.room?.stop();
      this.room = null;
      this.stopMusic();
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

  // A quiet four-voice pad that glides between chords and a slow brightness sweep.
  // Everything runs behind the same enabled flag as the room tone.
  private startMusic() {
    const ctx = this.ensureContext();
    if (!ctx || this.music) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    filter.Q.value = 0.4;
    // Breathing: brightness drifts up and down over ~24 s.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 1 / 24;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 250;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.026, ctx.currentTime + 6);
    filter.connect(gain).connect(ctx.destination);

    const oscs = PAD_CHORDS[this.chordIdx].map((f) => {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = f;
      o.detune.value = (Math.random() - 0.5) * 6;
      o.connect(filter);
      o.start();
      return o;
    });

    const chordTimer = window.setInterval(() => {
      this.chordIdx = (this.chordIdx + 1) % PAD_CHORDS.length;
      const t = ctx.currentTime;
      PAD_CHORDS[this.chordIdx].forEach((f, i) => {
        oscs[i].frequency.exponentialRampToValueAtTime(f, t + 5);
      });
    }, 11000);

    const pluck = () => {
      if (!this.enabled || !this.ctx || !this.music) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = PLUCK_NOTES[Math.floor(Math.random() * PLUCK_NOTES.length)];
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.035, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
      o.connect(g).connect(this.ctx.destination);
      o.start(t);
      o.stop(t + 2.3);
      this.music.pluckTimer = window.setTimeout(pluck, 6000 + Math.random() * 9000);
    };
    const pluckTimer = window.setTimeout(pluck, 4000 + Math.random() * 6000);

    this.music = { oscs, lfo, filter, gain, chordTimer, pluckTimer };
  }

  private stopMusic() {
    const m = this.music;
    if (!m || !this.ctx) return;
    this.music = null;
    window.clearInterval(m.chordTimer);
    window.clearTimeout(m.pluckTimer);
    const t = this.ctx.currentTime;
    m.gain.gain.cancelScheduledValues(t);
    m.gain.gain.setValueAtTime(Math.max(m.gain.gain.value, 0.0001), t);
    m.gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
    window.setTimeout(() => {
      m.oscs.forEach((o) => o.stop());
      m.lfo.stop();
      m.filter.disconnect();
      m.gain.disconnect();
    }, 1700);
  }

  play(kind: SoundKind) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    // A preference restored on load has no gesture yet; the room starts with the first click.
    if (!this.room) {
      this.startRoomTone();
      this.startMusic();
    }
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
