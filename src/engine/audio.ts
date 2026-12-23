/**
 * All game audio is synthesized with Web Audio (no asset downloads):
 * SFX, the "Turban Turban" mission-passed jingle, and a little bike engine hum.
 */
export type SfxName =
  | 'click'
  | 'cash'
  | 'pickup'
  | 'punch'
  | 'hit'
  | 'hurt'
  | 'jump'
  | 'deliver'
  | 'talk'
  | 'pistol'
  | 'smg'
  | 'shotgun'
  | 'reload'
  | 'empty'
  | 'switch';

const N: Record<string, number> = {
  A2: 110.0,
  D3: 146.83,
  A4: 440.0,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  A5: 880.0,
  B5: 987.77,
  D6: 1174.66,
  E6: 1318.51,
};

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private eng: { o1: OscillatorNode; o2: OscillatorNode; f: BiquadFilterNode; g: GainNode } | null = null;
  private engOn = false;

  ensure(): void {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(this.ctx.destination);
      // white noise buffer for thumps
      const len = Math.floor(this.ctx.sampleRate * 0.4);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }

  private tone(
    freq: number,
    t0: number,
    dur: number,
    type: OscillatorType,
    vol: number,
    slideTo?: number,
    dest?: AudioNode
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest ?? this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.04);
  }

  private noise(t0: number, dur: number, vol: number, freq: number, q = 1): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.noiseBuf) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  private kick(t0: number, vol = 0.5): void {
    this.tone(130, t0, 0.16, 'sine', vol, 42);
  }

  sfx(name: SfxName): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    switch (name) {
      case 'click':
        this.tone(620, t, 0.06, 'triangle', 0.16, 520);
        break;
      case 'cash':
        this.tone(N.B5, t, 0.09, 'triangle', 0.22);
        this.tone(N.E6, t + 0.07, 0.2, 'triangle', 0.22);
        break;
      case 'pickup':
        this.tone(N.C5, t, 0.1, 'triangle', 0.2);
        this.tone(N.A5, t + 0.08, 0.16, 'triangle', 0.2);
        break;
      case 'deliver':
        this.tone(N.D5, t, 0.09, 'triangle', 0.2);
        this.tone(N.D5, t + 0.1, 0.09, 'triangle', 0.2);
        this.tone(N.A5, t + 0.2, 0.22, 'triangle', 0.24);
        break;
      case 'punch':
        this.noise(t, 0.12, 0.35, 900, 0.8);
        this.tone(160, t, 0.14, 'sine', 0.4, 55);
        break;
      case 'hit':
        this.tone(220, t, 0.16, 'square', 0.2, 70);
        this.noise(t, 0.08, 0.25, 1400, 1);
        break;
      case 'hurt':
        this.tone(330, t, 0.2, 'sawtooth', 0.18, 110);
        break;
      case 'jump':
        this.tone(280, t, 0.14, 'triangle', 0.16, 520);
        break;
      case 'talk':
        this.tone(440, t, 0.05, 'triangle', 0.12, 480);
        break;
      case 'pistol':
        this.noise(t, 0.14, 0.5, 1700, 0.6);
        this.noise(t, 0.05, 0.35, 4200, 1.2);
        this.tone(210, t, 0.13, 'sine', 0.5, 55);
        break;
      case 'smg':
        this.noise(t, 0.07, 0.32, 2300, 0.8);
        this.tone(260, t, 0.07, 'square', 0.2, 85);
        break;
      case 'shotgun':
        this.noise(t, 0.3, 0.7, 800, 0.4);
        this.noise(t, 0.06, 0.4, 3500, 1);
        this.tone(130, t, 0.26, 'sine', 0.65, 36);
        break;
      case 'reload':
        this.tone(760, t, 0.035, 'square', 0.1, 520);
        this.noise(t, 0.04, 0.14, 2600, 1.5);
        break;
      case 'empty':
        this.tone(180, t, 0.04, 'square', 0.14, 130);
        this.noise(t, 0.03, 0.12, 3000, 2);
        break;
      case 'switch':
        this.tone(520, t, 0.07, 'triangle', 0.14, 760);
        this.noise(t, 0.04, 0.12, 2200, 1.5);
        break;
    }
  }

  /** Original bouncy victory riff: "Turban Turban!" */
  playJingle(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const beat = 0.42;
    const t0 = ctx.currentTime + 0.06;
    const at = (b: number) => t0 + b * beat;

    const melody: [number, number, number][] = [
      [N.D5, 0, 0.22], [N.D5, 0.25, 0.22], [N.D5, 0.5, 0.22], [N.E5, 0.75, 0.22],
      [N.D5, 1.0, 0.45], [N.A4, 1.5, 0.22], [N.C5, 1.75, 0.22],
      [N.D5, 2, 0.22], [N.D5, 2.25, 0.22], [N.D5, 2.5, 0.22], [N.Fs5, 2.75, 0.22],
      [N.E5, 3.0, 0.45], [N.D5, 3.5, 0.22], [N.C5, 3.75, 0.22],
      [N.A4, 4, 0.22], [N.C5, 4.25, 0.22], [N.D5, 4.5, 0.45], [N.D5, 5.0, 0.95],
    ];
    for (const [f, b, d] of melody) {
      this.tone(f, at(b), d * beat, 'triangle', 0.26);
      this.tone(f * 1.005, at(b), d * beat * 0.8, 'square', 0.05);
    }
    const bass: [number, number, number][] = [
      [N.D3, 0, 0.8], [N.D3, 1, 0.8], [N.A2, 2, 0.8], [N.D3, 3, 0.8], [N.A2, 4, 0.8], [N.D3, 5, 1.25],
    ];
    for (const [f, b, d] of bass) {
      this.tone(f, at(b), d * beat, 'sawtooth', 0.11);
      this.tone(f / 2, at(b), d * beat, 'sine', 0.14);
    }
    for (const b of [0, 0.75, 1.5, 2, 2.75, 3.5, 4, 4.75, 5.5]) this.kick(at(b), 0.42);
    for (const b of [0.5, 1.25, 2.5, 3.25, 4.5, 5.25, 6]) this.noise(at(b), 0.05, 0.14, 3200, 1.5);
  }

  engineStart(): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || this.eng) return;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o2.type = 'square';
    o1.frequency.value = 58;
    o2.frequency.value = 29;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 360;
    const g = ctx.createGain();
    g.gain.value = 0.0001;
    o1.connect(f);
    o2.connect(f);
    f.connect(g);
    g.connect(this.master);
    o1.start();
    o2.start();
    this.eng = { o1, o2, f, g };
    this.engOn = true;
  }

  engineSet(normalizedSpeed: number, throttle: number): void {
    const ctx = this.ctx;
    const e = this.eng;
    if (!ctx || !e) return;
    const t = ctx.currentTime;
    const n = Math.min(1.2, Math.max(0, normalizedSpeed));
    const targetF = 52 + n * 92 + Math.abs(throttle) * 14;
    e.o1.frequency.setTargetAtTime(targetF, t, 0.06);
    e.o2.frequency.setTargetAtTime(targetF * 0.5, t, 0.06);
    e.f.frequency.setTargetAtTime(300 + n * 420, t, 0.08);
    const targetG = this.engOn ? 0.028 + n * 0.042 + Math.abs(throttle) * 0.012 : 0.0001;
    e.g.gain.setTargetAtTime(targetG, t, 0.08);
  }

  engineStop(): void {
    this.engOn = false;
    const ctx = this.ctx;
    if (this.eng && ctx) this.eng.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.06);
  }
}
