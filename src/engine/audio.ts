/**
 * All game audio is synthesized with Web Audio (no asset downloads):
 * SFX, the "Turban Turban" mission-passed jingle, per-vehicle engine voices,
 * ambient street traffic, a wind bed and surface-aware footsteps.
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
  | 'switch'
  | 'bell';

/** Distinct engine voices: one per drivable vehicle family (see vehicleEngineKind in vehicles.ts). */
export type EngineKind =
  | 'bike'
  | 'scooter'
  | 'auto'
  | 'car'
  | 'van'
  | 'muscle'
  | 'sport'
  | 'super'
  | 'truck'
  | 'tractor'
  | 'cart'
  | 'heli';

/** Ground material under the player's feet. */
export type FootSurface = 'concrete' | 'grass' | 'dirt' | 'sand' | 'gravel';

/** One ambient street vehicle as seen by the mixer (world-space position). */
export interface TrafficAudio {
  key: string;
  kind: EngineKind;
  x: number;
  z: number;
  speed: number;
  top: number;
}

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

interface EngineProfile {
  wave: OscillatorType;
  wave2: OscillatorType;
  /** Hz at idle */
  base: number;
  /** Hz added at top speed */
  range: number;
  /** osc2 ratio to osc1 */
  sub: number;
  /** lowpass cut-off at idle */
  lp: number;
  /** lowpass added at top speed */
  lpRange: number;
  /** output gain at idle */
  vol: number;
  /** output gain added at top speed */
  volRange: number;
  /** tremolo (putt-putt / rotor chop) depth 0..1 */
  trem: number;
  tremHz: number;
  tremRange: number;
  /** bandpass noise layer (diesel rattle / blade slap) */
  nz: number;
  nzLp: number;
  nzQ: number;
}

const ENGINE_PROFILES: Record<EngineKind, EngineProfile> = {
  bike: { wave: 'sawtooth', wave2: 'square', base: 60, range: 128, sub: 0.5, lp: 520, lpRange: 1000, vol: 0.075, volRange: 0.135, trem: 0.38, tremHz: 9, tremRange: 14, nz: 0.035, nzLp: 950, nzQ: 0.7 },
  scooter: { wave: 'sawtooth', wave2: 'square', base: 96, range: 170, sub: 0.5, lp: 900, lpRange: 1500, vol: 0.05, volRange: 0.1, trem: 0.12, tremHz: 31, tremRange: 42, nz: 0.025, nzLp: 2600, nzQ: 0.9 },
  auto: { wave: 'square', wave2: 'sawtooth', base: 42, range: 60, sub: 0.5, lp: 540, lpRange: 460, vol: 0.065, volRange: 0.11, trem: 0.58, tremHz: 8.5, tremRange: 8, nz: 0.04, nzLp: 720, nzQ: 0.8 },
  car: { wave: 'sawtooth', wave2: 'triangle', base: 62, range: 118, sub: 0.5, lp: 480, lpRange: 820, vol: 0.05, volRange: 0.095, trem: 0.07, tremHz: 22, tremRange: 28, nz: 0.018, nzLp: 1250, nzQ: 0.6 },
  van: { wave: 'square', wave2: 'sawtooth', base: 45, range: 74, sub: 0.5, lp: 350, lpRange: 500, vol: 0.06, volRange: 0.095, trem: 0.2, tremHz: 13, tremRange: 12, nz: 0.05, nzLp: 600, nzQ: 0.7 },
  muscle: { wave: 'sawtooth', wave2: 'square', base: 44, range: 126, sub: 0.5, lp: 420, lpRange: 1150, vol: 0.075, volRange: 0.155, trem: 0.34, tremHz: 10, tremRange: 24, nz: 0.035, nzLp: 500, nzQ: 0.6 },
  sport: { wave: 'sawtooth', wave2: 'square', base: 68, range: 200, sub: 0.5, lp: 620, lpRange: 1650, vol: 0.065, volRange: 0.15, trem: 0.06, tremHz: 30, tremRange: 45, nz: 0.025, nzLp: 1500, nzQ: 0.6 },
  super: { wave: 'sawtooth', wave2: 'sawtooth', base: 80, range: 238, sub: 0.5, lp: 780, lpRange: 1950, vol: 0.065, volRange: 0.17, trem: 0.05, tremHz: 40, tremRange: 55, nz: 0.03, nzLp: 1850, nzQ: 0.6 },
  truck: { wave: 'square', wave2: 'sawtooth', base: 33, range: 54, sub: 0.5, lp: 260, lpRange: 380, vol: 0.085, volRange: 0.11, trem: 0.24, tremHz: 11, tremRange: 10, nz: 0.065, nzLp: 420, nzQ: 0.7 },
  tractor: { wave: 'square', wave2: 'triangle', base: 25, range: 40, sub: 0.5, lp: 310, lpRange: 270, vol: 0.08, volRange: 0.09, trem: 0.72, tremHz: 5.5, tremRange: 5, nz: 0.035, nzLp: 320, nzQ: 0.7 },
  cart: { wave: 'triangle', wave2: 'sine', base: 175, range: 210, sub: 2, lp: 1300, lpRange: 900, vol: 0.03, volRange: 0.055, trem: 0.05, tremHz: 55, tremRange: 35, nz: 0, nzLp: 1000, nzQ: 1 },
  heli: { wave: 'square', wave2: 'sawtooth', base: 56, range: 26, sub: 0.5, lp: 250, lpRange: 220, vol: 0.105, volRange: 0.1, trem: 0.86, tremHz: 13, tremRange: 9, nz: 0.13, nzLp: 260, nzQ: 0.5 },
};

/** How far ambient traffic engines carry, in metres. */
const TRAFFIC_RANGE = 80;
/** Loudness trim for the ambient traffic mix. */
const TRAFFIC_MIX = 0.95;
/** Most ambient engines mixed at once (nearest first). */
const MAX_TRAFFIC_VOICES = 10;

interface Voice {
  kind: EngineKind;
  o1: OscillatorNode;
  o2: OscillatorNode;
  lp: BiquadFilterNode;
  trem: GainNode;
  out: GainNode;
  pan: StereoPannerNode | null;
  lfo: OscillatorNode;
  lfoGain: GainNode;
  nz: AudioBufferSourceNode | null;
  nzF: BiquadFilterNode | null;
  nzG: GainNode | null;
}

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  /** Longer looping noise for wind and engine textures. */
  private loopBuf: AudioBuffer | null = null;
  private engine: Voice | null = null;
  private engOn = false;
  private trafficVoices = new Map<string, Voice>();
  private wind: { src: AudioBufferSourceNode; lp: BiquadFilterNode; g: GainNode; bp: BiquadFilterNode; g2: GainNode } | null = null;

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
      const llen = Math.floor(this.ctx.sampleRate * 2.4);
      const lbuf = this.ctx.createBuffer(1, llen, this.ctx.sampleRate);
      const ldata = lbuf.getChannelData(0);
      for (let i = 0; i < llen; i++) ldata[i] = Math.random() * 2 - 1;
      this.loopBuf = lbuf;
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

  private noise(t0: number, dur: number, vol: number, freq: number, q = 1, freqTo?: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.noiseBuf) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freq, t0);
    if (freqTo !== undefined) f.frequency.exponentialRampToValueAtTime(Math.max(40, freqTo), t0 + dur);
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
      case 'bell':
        // cycle bell: tring-tring
        this.tone(1568, t, 0.5, 'triangle', 0.15);
        this.tone(2093, t + 0.008, 0.42, 'sine', 0.09);
        this.tone(1568, t + 0.17, 0.55, 'triangle', 0.12);
        this.tone(2093, t + 0.178, 0.45, 'sine', 0.07);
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

  /* ================= ENGINES ================= */

  private buildVoice(kind: EngineKind, dest: AudioNode, panned: boolean): Voice | null {
    const ctx = this.ctx;
    if (!ctx) return null;
    const p = ENGINE_PROFILES[kind];
    const o1 = ctx.createOscillator();
    o1.type = p.wave;
    o1.frequency.value = p.base;
    const o2 = ctx.createOscillator();
    o2.type = p.wave2;
    o2.frequency.value = p.base * p.sub;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = p.lp;
    lp.Q.value = 0.7;
    const trem = ctx.createGain();
    trem.gain.value = 1 - p.trem * 0.5;
    const out = ctx.createGain();
    out.gain.value = 0;
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = p.tremHz;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = p.trem * 0.5;
    lfo.connect(lfoGain);
    lfoGain.connect(trem.gain);
    o1.connect(lp);
    o2.connect(lp);
    lp.connect(trem);
    trem.connect(out);
    let pan: StereoPannerNode | null = null;
    if (panned && typeof ctx.createStereoPanner === 'function') {
      pan = ctx.createStereoPanner();
      out.connect(pan);
      pan.connect(dest);
    } else {
      out.connect(dest);
    }
    let nz: AudioBufferSourceNode | null = null;
    let nzF: BiquadFilterNode | null = null;
    let nzG: GainNode | null = null;
    if (p.nz > 0 && this.loopBuf) {
      nz = ctx.createBufferSource();
      nz.buffer = this.loopBuf;
      nz.loop = true;
      nzF = ctx.createBiquadFilter();
      nzF.type = 'bandpass';
      nzF.frequency.value = p.nzLp;
      nzF.Q.value = p.nzQ;
      nzG = ctx.createGain();
      nzG.gain.value = 0;
      nz.connect(nzF);
      nzF.connect(nzG);
      nzG.connect(trem);
    }
    o1.start();
    o2.start();
    lfo.start();
    if (nz) nz.start();
    return { kind, o1, o2, lp, trem, out, pan, lfo, lfoGain, nz, nzF, nzG };
  }

  private disposeVoice(v: Voice | null): void {
    if (!v) return;
    const stop = (n: AudioScheduledSourceNode): void => {
      try {
        n.stop();
      } catch {
        /* already stopped */
      }
    };
    stop(v.o1);
    stop(v.o2);
    stop(v.lfo);
    if (v.nz) stop(v.nz);
    try {
      v.lp.disconnect();
      v.trem.disconnect();
      v.out.disconnect();
      v.lfoGain.disconnect();
      if (v.pan) v.pan.disconnect();
      if (v.nzF) v.nzF.disconnect();
      if (v.nzG) v.nzG.disconnect();
    } catch {
      /* already disconnected */
    }
  }

  private driveVoice(v: Voice, n: number, throttle: number, on: boolean, gainScale: number, t: number): void {
    const p = ENGINE_PROFILES[v.kind];
    const th = Math.min(1, Math.abs(throttle));
    const f = p.base + n * p.range + th * p.range * 0.07;
    v.o1.frequency.setTargetAtTime(f, t, 0.07);
    v.o2.frequency.setTargetAtTime(f * p.sub, t, 0.07);
    v.lp.frequency.setTargetAtTime(p.lp + n * p.lpRange + th * p.lpRange * 0.15, t, 0.08);
    v.lfo.frequency.setTargetAtTime(p.tremHz + n * p.tremRange + th * p.tremRange * 0.15, t, 0.09);
    if (v.nzF) v.nzF.frequency.setTargetAtTime(p.nzLp * (0.75 + 0.5 * n + 0.2 * th), t, 0.1);
    if (v.nzG) v.nzG.gain.setTargetAtTime(on ? p.nz * (0.35 + 0.65 * n + 0.4 * th) * gainScale : 0, t, 0.08);
    v.out.gain.setTargetAtTime(on ? (p.vol + n * p.volRange + th * p.volRange * 0.25) * gainScale : 0, t, 0.09);
  }

  /** Starts (or switches to) the player's engine voice for a vehicle family. */
  engineStart(kind: EngineKind): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    if (this.engine && this.engine.kind === kind) {
      this.engOn = true;
      return;
    }
    this.disposeVoice(this.engine);
    this.engine = this.buildVoice(kind, this.master, false);
    this.engOn = true;
  }

  engineSet(normalizedSpeed: number, throttle: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.engine) return;
    const n = Math.min(1.2, Math.max(0, normalizedSpeed));
    this.driveVoice(this.engine, n, throttle, this.engOn, 1, ctx.currentTime);
  }

  engineStop(): void {
    this.engOn = false;
    const ctx = this.ctx;
    const v = this.engine;
    this.engine = null;
    if (!v || !ctx) return;
    const t = ctx.currentTime;
    v.out.gain.setTargetAtTime(0, t, 0.08);
    if (v.nzG) v.nzG.gain.setTargetAtTime(0, t, 0.08);
    window.setTimeout(() => this.disposeVoice(v), 450);
  }

  /**
   * Mixes the nearest ambient vehicles (city traffic + highway runners) as
   * distance-attenuated, stereo-panned engine voices.
   */
  updateTraffic(lists: readonly (readonly TrafficAudio[])[], px: number, pz: number, camYaw: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const now = ctx.currentTime;
    const rx = Math.cos(camYaw);
    const rz = -Math.sin(camYaw);
    const heard: { e: TrafficAudio; d: number; pan: number }[] = [];
    for (const list of lists) {
      for (const e of list) {
        const dx = e.x - px;
        const dz = e.z - pz;
        const d = Math.hypot(dx, dz);
        if (d > TRAFFIC_RANGE) continue;
        const inv = d > 0.5 ? 1 / d : 0;
        heard.push({ e, d, pan: (dx * rx + dz * rz) * inv });
      }
    }
    heard.sort((a, b) => a.d - b.d);
    const seen = new Set<Voice>();
    const count = Math.min(heard.length, MAX_TRAFFIC_VOICES);
    for (let i = 0; i < count; i++) {
      const { e, d, pan } = heard[i];
      let v = this.trafficVoices.get(e.key);
      if (v && v.kind !== e.kind) {
        this.disposeVoice(v);
        this.trafficVoices.delete(e.key);
        v = undefined;
      }
      if (!v) {
        const nv = this.buildVoice(e.kind, this.master, true);
        if (!nv) continue;
        this.trafficVoices.set(e.key, nv);
        v = nv;
      }
      seen.add(v);
      const k = Math.max(0, 1 - d / TRAFFIC_RANGE);
      const att = k * k * TRAFFIC_MIX;
      const n = Math.min(1, Math.max(0, e.speed / Math.max(1, e.top)));
      this.driveVoice(v, n, 0.35, true, att, now);
      if (v.pan) v.pan.pan.setTargetAtTime(Math.max(-0.85, Math.min(0.85, pan * 0.85)), now, 0.08);
    }
    for (const v of this.trafficVoices.values()) {
      if (seen.has(v)) continue;
      v.out.gain.setTargetAtTime(0, now, 0.12);
      if (v.nzG) v.nzG.gain.setTargetAtTime(0, now, 0.12);
    }
  }

  /* ================= AMBIENT WIND ================= */

  private ensureWind(): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.loopBuf || this.wind) return;
    const src = ctx.createBufferSource();
    src.buffer = this.loopBuf;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    lp.Q.value = 0.4;
    const g = ctx.createGain();
    g.gain.value = 0;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 720;
    bp.Q.value = 0.9;
    const g2 = ctx.createGain();
    g2.gain.value = 0;
    src.connect(lp);
    lp.connect(g);
    g.connect(this.master);
    src.connect(bp);
    bp.connect(g2);
    g2.connect(this.master);
    src.start(0, 1.1);
    this.wind = { src, lp, g, bp, g2 };
  }

  /** Continuous wind bed: amount ~0.2 = calm air, 0.6 = brisk, 1 = sprint / fast drive, 1.5 = heli high up. */
  updateWind(time: number, amount: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.ensureWind();
    const w = this.wind;
    if (!w) return;
    const a = Math.max(0, Math.min(2, amount));
    const t = ctx.currentTime;
    const gust = 0.72 + 0.2 * Math.sin(time * 0.37) + 0.14 * Math.sin(time * 0.83 + 1.7) + 0.08 * Math.sin(time * 1.7 + 0.6);
    w.g.gain.setTargetAtTime((0.035 + 0.085 * a) * gust, t, 0.25);
    w.lp.frequency.setTargetAtTime(300 + 620 * Math.min(1.2, a) + 140 * Math.sin(time * 0.31), t, 0.3);
    w.bp.frequency.setTargetAtTime(620 + 520 * a, t, 0.3);
    w.g2.gain.setTargetAtTime(Math.max(0, a - 0.5) * 0.055 * gust, t, 0.25);
  }

  /* ================= FOOTSTEPS ================= */

  /** Footstep on a ground material; `vol` scales loudness, `heavy` adds a landing thump. */
  footstep(surface: FootSurface, vol = 1, heavy = false): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const t = ctx.currentTime + 0.004;
    const r = 0.86 + Math.random() * 0.28;
    switch (surface) {
      case 'concrete':
        this.noise(t, 0.055, 0.17 * vol, 1900 * r, 1.1);
        this.tone(122 * r, t, 0.055, 'sine', 0.15 * vol, 68);
        break;
      case 'grass':
        this.noise(t, 0.12, 0.1 * vol, 640 * r, 0.5, 480 * r);
        this.noise(t + 0.02, 0.07, 0.06 * vol, 1550 * r, 0.8);
        this.tone(92, t, 0.06, 'sine', 0.06 * vol, 55);
        break;
      case 'dirt':
        this.noise(t, 0.09, 0.14 * vol, 840 * r, 0.7, 560 * r);
        this.tone(88, t, 0.07, 'sine', 0.09 * vol, 50);
        break;
      case 'sand':
        this.noise(t, 0.15, 0.12 * vol, 1300 * r, 0.4, 700 * r);
        this.noise(t + 0.03, 0.09, 0.07 * vol, 660 * r, 0.6);
        break;
      case 'gravel':
        this.noise(t, 0.075, 0.15 * vol, 1050 * r, 0.8);
        this.noise(t + 0.025, 0.055, 0.1 * vol, 2450 * r, 1.4);
        this.tone(96, t, 0.05, 'sine', 0.075 * vol, 60);
        break;
    }
    if (heavy) {
      this.tone(84, t, 0.13, 'sine', 0.24 * vol, 40);
      this.noise(t, 0.085, 0.12 * vol, 700, 0.6);
    }
  }
}
