import { POI, DISTRICTS, CRANES, SHIPS, WORLD, RING_ROAD_NAME } from '../world/layout';
import { MapCard, regionName } from '../world/outskirts';
import { rng } from '../engine/textures';
import sheruImg from '../assets/portraits/sheru.jpg';
import papaImg from '../assets/portraits/papa.jpg';
import oggyImg from '../assets/portraits/oggy.jpg';
import turbanUrl from '../assets/turban-turban.mp4';

export interface DialogueLine {
  speaker: string;
  text: string;
  portrait?: string;
}

export interface MinimapData {
  px: number;
  pz: number;
  yaw: number;
  vehicles: { x: number; z: number; ridden: boolean; kind: 'bike' | 'car' | 'heli' }[];
  markers: { x: number; z: number; color: number }[];
  goons: { x: number; z: number; active: boolean }[];
  bulldozer?: { x: number; z: number; visible: boolean };
}

export interface WeaponView {
  name: string;
  mag: number;
  reserve: number;
  slot: number;
  melee: boolean;
  reloading: boolean;
  reloadPct: number;
}

/** One row in the Ghop Auto Taxi fast-travel panel. */
export interface TaxiDest {
  id: string;
  name: string;
  sub: string;
  emoji: string;
  ring: string;
  fare: number;
  affordable: boolean;
  here: boolean;
}

/** One mission row in the Ghop Gigs panel (side mission or generated gig). */
export interface GigRow {
  kind: 'side' | 'gig';
  emoji: string;
  title: string;
  giver: string;
  blurb: string;
  reward: number;
}

/** Data shown in the Ghop Gigs panel. */
export interface GigsView {
  money: number;
  sideDone: number;
  sideTotal: number;
  side: GigRow | null;
  gig: GigRow;
  gigLevel: number;
  active: { title: string; obj: string; gig: boolean } | null;
}

const MAP_S = 1.15; // px per metre on the static map
const MAP_HALF = 240; // static minimap covers the whole expanded city (±240 m)
const MAP_SIZE = Math.round(MAP_HALF * 2 * MAP_S); // 552

const FULL_MAP_SIZE = 1024;
const FULL_MAP_EXT = 228; // world half-extent (m) shown on the full map

/** Rounded-rect path (avoids depending on ctx.roundRect). */
function rrect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

const PORTRAITS: Record<string, string> = {
  'Papa Jack': papaImg,
  'Sheru Bhai': sheruImg,
  'Hakla Oggy': oggyImg,
};

const AVATAR_COLORS: Record<string, string> = {
  'Sharma Ji': '#2f7d46',
  'Port Customer': '#0b3f66',
  'Radio': '#b3261e',
  'Bulldozer': '#c79a0a',
  'Doanld Duck': '#1f5fa8',
  'Elon Rusk': '#8a2f2a',
  'Mota Bhai': '#0e7f78',
  'Yogi Zi': '#b56a12',
  'Ghotam Adani': '#0f5a8a',
  'Jensen Bhau': '#3f7a12',
  'Mark Suckercuck': '#2a4d8f',
  'Bhot Mota Bhai': '#a3457a',
  'Auto Chacha': '#7a5a1a',
  'Ghop FM 91.1': '#a8241c',
  'Ghop Courier Co.': '#7a4a1c',
  'Ghop Gig Board': '#5b3fa0',
  'Ghop Race Club': '#a83a1c',
  'Ghop Times': '#3a4a5a',
  'Ghop Cricket Stadium': '#2f7a3a',
};

function avatarFor(name: string): string {
  const initial = (name.trim()[0] ?? '?').toUpperCase();
  const bg = AVATAR_COLORS[name] ?? '#5b4636';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><rect width='160' height='160' rx='28' fill='${bg}'/><text x='80' y='112' font-size='84' font-family='Arial Black, Arial, sans-serif' font-weight='900' text-anchor='middle' fill='#fff'>${initial}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function el<T extends HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

export class Hud {
  private hud = el('hud');
  private moneyEl = el('money');
  private currencyEl = el('currency');
  private missionTitleEl = el('mission-title');
  private missionObjEl = el('mission-obj');
  private missionTimerEl = el('mission-timer');
  private promptEl = el('prompt');
  private promptKeyEl = el('prompt-key');
  private promptTextEl = el('prompt-text');
  private toastWrap = el('toast-wrap');
  private hpFill = el('hp-fill');
  private flashEl = el('flash');
  private crosshairEl = el('crosshair');
  private lockBoxEl = el('lock-box');
  private hitmarkEl = el('hitmark');
  private lockHintEl = el('lock-hint');
  private lockHintShown = false;
  private crossMode = '';
  private lockShown = false;
  private hitTimeout = 0;
  private joyEl = el('joy');
  private touchBtns = el('touch-btns');
  private dialogueEl = el('dialogue');
  private dlgPortrait = el<HTMLImageElement>('dlg-portrait');
  private dlgName = el('dlg-name');
  private dlgText = el('dlg-text');
  private dlgNext = el('dlg-next');
  private celebrateEl = el('celebrate');
  private confettiEl = el('confetti');
  private celReward = el('cel-reward');
  private celFrom = el('cel-from');
  private celContinue = el<HTMLButtonElement>('cel-continue');
  private celVideo = el<HTMLVideoElement>('cel-video');
  private ytRetry = el<HTMLButtonElement>('yt-retry');
  private celFallbackDone = false;
  /** Called when the bundled celebration clip cannot autoplay (plays the synth jingle instead). */
  onCelebrateVideoFail: (() => void) | null = null;

  private mapCanvas = el<HTMLCanvasElement>('minimap');
  private mapCtx: CanvasRenderingContext2D;
  private staticMap: HTMLCanvasElement;
  /** Procedural outskirts chunk cards (shared, mutated in place by the streamer). */
  mapCards: MapCard[] = [];

  // weapon panel
  private weaponNameEl = el('weapon-name');
  private weaponAmmoEl = el('weapon-ammo');
  private weaponMagEl = el('weapon-mag');
  private weaponReserveEl = el('weapon-reserve');
  private weaponReloadEl = el('weapon-reload');
  private weaponReloadFill = el('weapon-reload-fill');
  private btnFire = el<HTMLButtonElement>('btn-fire');
  private wslots = Array.from(document.querySelectorAll<HTMLButtonElement>('.wslot'));
  private lastWeaponKey = '';
  /** Called with the weapon slot index (0..3) when a slot chip is clicked. */
  onSlotClick: ((slot: number) => void) | null = null;

  // full map
  private fullMapEl = el('fullmap');
  private fullMapCanvas = el<HTMLCanvasElement>('fullmap-canvas');
  private fullMapCtx: CanvasRenderingContext2D;
  private fullStaticMap: HTMLCanvasElement;
  private mapCloseBtn = el<HTMLButtonElement>('map-close');
  /** Called when the close button / backdrop is clicked. */
  onMapClose: (() => void) | null = null;
  mapOpen = false;

  // Ghop Auto Taxi fast travel
  private taxiEl = el('taxi');
  private taxiListEl = el('taxi-list');
  private taxiMoneyEl = el('taxi-money');
  private taxiCloseBtn = el<HTMLButtonElement>('taxi-close');
  private taxiBtnEl = el<HTMLButtonElement>('taxi-btn');
  /** Called when the taxi panel asks to open (HUD button). */
  onTaxiOpen: (() => void) | null = null;
  /** Called when the player picks a destination in the taxi panel. */
  onTaxiPick: ((id: string) => void) | null = null;
  /** Called when the taxi close button / backdrop is clicked. */
  onTaxiClose: (() => void) | null = null;
  taxiOpen = false;
  private taxiOpenedAt = 0;

  // Ghop Gigs (side missions + auto-generated gigs)
  private gigsEl = el('gigs');
  private gigsListEl = el('gigs-list');
  private gigsMoneyEl = el('gigs-money');
  private gigsLevelEl = el('gigs-level');
  private gigsCloseBtn = el<HTMLButtonElement>('gigs-close');
  private gigsChipEl = el<HTMLButtonElement>('gigs-chip');
  /** Called when the HUD gigs chip asks to open the panel. */
  onGigsOpen: (() => void) | null = null;
  /** Called when the player starts a side mission or the current generated gig. */
  onGigsStart: ((kind: 'side' | 'gig') => void) | null = null;
  /** Called when the player asks for a fresh generated gig. */
  onGigsReroll: (() => void) | null = null;
  /** Called when the player abandons the active side quest / gig. */
  onGigsAbandon: (() => void) | null = null;
  /** Called when the panel close button / backdrop is clicked. */
  onGigsClose: (() => void) | null = null;
  gigsOpen = false;
  private gigsOpenedAt = 0;

  // side quest / gig objective strip inside the mission bar
  private sideBarEl = el('side-bar');
  private sideTitleEl = el('side-title');
  private sideObjEl = el('side-obj');
  private lastSideTitle = '';
  private lastSideObj = '';
  private sideShown = false;

  private lastMoney = -1;
  private lastPrompt: string | null = null;
  private lastTimerVal = '';
  private timerVisible = false;
  private flashTimeout = 0;

  // dialogue state
  private dlgQueue: DialogueLine[] = [];
  private dlgIndex = 0;
  private dlgOnDone: (() => void) | null = null;
  dlgOpen = false;

  // celebrate state
  private celebrateOnContinue: (() => void) | null = null;
  celebrateOpen = false;

  constructor(
    private touchMode: boolean,
    colliders: { minX: number; maxX: number; minZ: number; maxZ: number }[]
  ) {
    this.mapCtx = this.mapCanvas.getContext('2d')!;
    this.staticMap = this.buildStaticMap(colliders);
    this.fullMapCtx = this.fullMapCanvas.getContext('2d')!;
    this.fullStaticMap = this.buildFullMap(colliders);

    // weapon slot chips
    for (const b of this.wslots) {
      b.addEventListener('click', () => this.onSlotClick?.(Number(b.dataset.slot)));
    }

    // full map close
    this.mapCloseBtn.addEventListener('click', () => this.onMapClose?.());
    this.fullMapEl.addEventListener('pointerdown', (e) => {
      if (e.target === this.fullMapEl) this.onMapClose?.();
    });

    // auto taxi panel
    this.taxiCloseBtn.addEventListener('click', () => this.onTaxiClose?.());
    this.taxiEl.addEventListener('pointerdown', (e) => {
      if (e.target === this.taxiEl) this.onTaxiClose?.();
    });
    this.taxiBtnEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.onTaxiOpen?.();
    });

    // gigs panel
    this.gigsCloseBtn.addEventListener('click', () => this.onGigsClose?.());
    this.gigsEl.addEventListener('pointerdown', (e) => {
      if (e.target === this.gigsEl) this.onGigsClose?.();
    });
    // stop the event so the minimap-wrap "open map" listener underneath doesn't fire
    this.gigsChipEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.onGigsOpen?.();
    });

    // dialogue controls
    this.dlgNext.addEventListener('click', () => this.advanceDialogue());
    window.addEventListener('keydown', (e) => {
      if (!this.dlgOpen) return;
      if (e.code === 'KeyE' || e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        if (e.repeat) return;
        this.advanceDialogue();
      }
    });
    this.dialogueEl.addEventListener('pointerdown', (e) => {
      if (!this.dlgOpen) return;
      // tap anywhere on the dialogue card/overlay advances
      if ((e.target as HTMLElement).closest('#dlg-next')) return;
      this.advanceDialogue();
    });

    // celebrate controls
    this.celVideo.src = turbanUrl;
    this.celVideo.addEventListener('error', () => {
      if (this.celebrateOpen) this.videoFallback();
    });
    this.celContinue.addEventListener('click', () => {
      if (!this.celebrateOpen) return;
      const cb = this.celebrateOnContinue;
      this.hideCelebrate();
      cb?.();
    });
    this.ytRetry.addEventListener('click', () => {
      if (this.celebrateOpen) this.playCelVideo();
    });
  }

  /* ---------------- HUD visibility ---------------- */
  showHud(v: boolean): void {
    this.hud.classList.toggle('ui-hidden', !v);
    if (!v) {
      this.setCrosshair('hidden');
      this.setLockBox(null, 0, 0, 0);
      this.setLockHint(false);
    }
    const showTouch = v && this.touchMode;
    this.joyEl.classList.toggle('ui-hidden', !showTouch);
    this.touchBtns.classList.toggle('ui-hidden', !showTouch);
  }

  /* ---------------- money / mission / hp ---------------- */
  setMoney(v: number, pop = false): void {
    this.moneyEl.textContent = String(Math.floor(v));
    if (pop) {
      this.currencyEl.classList.remove('pop');
      void this.currencyEl.offsetWidth;
      this.currencyEl.classList.add('pop');
    }
    this.lastMoney = v;
  }

  setMission(title: string, obj: string): void {
    if (title !== this.lastMissionTitle) {
      this.lastMissionTitle = title;
      this.missionTitleEl.textContent = title;
    }
    if (obj !== this.lastMissionObj) {
      this.lastMissionObj = obj;
      this.missionObjEl.textContent = obj;
    }
  }

  private lastMissionTitle = '';
  private lastMissionObj = '';

  private districtEl = el('district-tag');
  private lastDistrict = '';

  /** Updates the small district tag under the minimap (only touches the DOM when it changes). */
  setDistrict(name: string): void {
    if (name === this.lastDistrict) return;
    this.lastDistrict = name;
    this.districtEl.textContent = name;
  }

  setTimer(seconds: number | null): void {
    if (seconds === null) {
      if (this.timerVisible) {
        this.missionTimerEl.classList.add('ui-hidden');
        this.timerVisible = false;
      }
      return;
    }
    if (!this.timerVisible) {
      this.missionTimerEl.classList.remove('ui-hidden');
      this.timerVisible = true;
    }
    const s = Math.max(0, Math.ceil(seconds));
    const label = `⏱ ${s}s`;
    if (label !== this.lastTimerVal) {
      this.lastTimerVal = label;
      this.missionTimerEl.textContent = label;
    }
    this.missionTimerEl.classList.toggle('low', s <= 10);
  }

  setPrompt(text: string | null): void {
    if (text === this.lastPrompt) return;
    this.lastPrompt = text;
    if (!text) {
      this.promptEl.classList.add('ui-hidden');
      return;
    }
    this.promptKeyEl.textContent = this.touchMode ? 'ACT' : 'E';
    this.promptTextEl.textContent = text;
    this.promptEl.classList.remove('ui-hidden');
  }

  setHp(hp: number, max: number): void {
    const pct = Math.max(0, Math.min(100, (hp / max) * 100));
    this.hpFill.style.width = `${pct}%`;
  }

  flashDamage(): void {
    this.flashEl.classList.add('on');
    window.clearTimeout(this.flashTimeout);
    this.flashTimeout = window.setTimeout(() => this.flashEl.classList.remove('on'), 150);
  }

  /* ---------------- crosshair / lock-on / hit feedback ---------------- */
  setCrosshair(mode: 'hidden' | 'aim' | 'locked'): void {
    if (mode === this.crossMode) return;
    this.crossMode = mode;
    this.crosshairEl.classList.toggle('ui-hidden', mode === 'hidden');
    this.crosshairEl.classList.toggle('aim', mode === 'aim');
    this.crosshairEl.classList.toggle('locked', mode === 'locked');
  }

  /** Positions the red target brackets around a locked goon (screen px); pass null to hide. */
  setLockBox(x: number | null, y: number, w: number, h: number): void {
    if (x === null) {
      if (this.lockShown) {
        this.lockShown = false;
        this.lockBoxEl.classList.add('ui-hidden');
      }
      return;
    }
    if (!this.lockShown) {
      this.lockShown = true;
      this.lockBoxEl.classList.remove('ui-hidden');
    }
    this.lockBoxEl.style.left = `${x.toFixed(1)}px`;
    this.lockBoxEl.style.top = `${y.toFixed(1)}px`;
    this.lockBoxEl.style.width = `${w.toFixed(1)}px`;
    this.lockBoxEl.style.height = `${h.toFixed(1)}px`;
  }

  /** Shows the "click to capture the mouse" hint while the desktop cursor is not locked. */
  setLockHint(v: boolean): void {
    if (v === this.lockHintShown) return;
    this.lockHintShown = v;
    this.lockHintEl.classList.toggle('ui-hidden', !v);
  }

  /** Flashes the crosshair X; red + bigger when the hit was a KO. */
  hitmark(kill: boolean): void {
    const e = this.hitmarkEl;
    e.classList.remove('ui-hidden', 'on', 'kill');
    void e.offsetWidth;
    e.classList.toggle('kill', kill);
    e.classList.add('on');
    window.clearTimeout(this.hitTimeout);
    this.hitTimeout = window.setTimeout(() => e.classList.add('ui-hidden'), 170);
  }

  /* ---------------- weapon panel ---------------- */
  setWeaponView(v: WeaponView): void {
    const key = `${v.name}|${v.mag}|${v.reserve}|${v.slot}|${v.melee ? 1 : 0}|${v.reloading ? Math.round(v.reloadPct * 24) : -1}`;
    if (key === this.lastWeaponKey) return;
    this.lastWeaponKey = key;
    this.weaponNameEl.textContent = v.name;
    this.weaponMagEl.textContent = v.melee ? '∞' : String(v.mag);
    this.weaponReserveEl.textContent = v.melee ? '' : `/ ${v.reserve}`;
    this.weaponAmmoEl.classList.toggle('low', !v.melee && v.mag === 0);
    this.weaponReloadEl.classList.toggle('on', v.reloading);
    this.weaponReloadFill.style.width = `${Math.round(v.reloadPct * 100)}%`;
    this.btnFire.textContent = v.melee ? 'SLAP' : 'FIRE';
    for (const b of this.wslots) b.classList.toggle('on', Number(b.dataset.slot) === v.slot);
  }

  toast(text: string, life = 2.2): void {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = text;
    t.style.setProperty('--life', `${life}s`);
    this.toastWrap.appendChild(t);
    while (this.toastWrap.children.length > 4) this.toastWrap.removeChild(this.toastWrap.firstChild!);
    window.setTimeout(() => t.remove(), (life + 0.55) * 1000);
  }

  /* ---------------- dialogue ---------------- */
  showDialogue(lines: DialogueLine[], onDone?: () => void): void {
    this.dlgQueue = lines;
    this.dlgIndex = 0;
    this.dlgOnDone = onDone ?? null;
    this.dlgOpen = true;
    this.dialogueEl.classList.remove('ui-hidden');
    this.renderDialogueLine();
    this.setPrompt(null);
  }

  private renderDialogueLine(): void {
    const line = this.dlgQueue[this.dlgIndex];
    if (!line) return;
    this.dlgName.textContent = line.speaker;
    this.dlgText.textContent = line.text;
    this.dlgPortrait.src = line.portrait ?? PORTRAITS[line.speaker] ?? avatarFor(line.speaker);
    this.dlgNext.textContent =
      this.dlgIndex >= this.dlgQueue.length - 1 ? 'CHALO ▶' : 'NEXT ▶';
    // restart the little pop-in animation on the card
    const card = document.getElementById('dlg-card');
    if (card) {
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = '';
    }
  }

  advanceDialogue(): void {
    if (!this.dlgOpen) return;
    this.dlgIndex++;
    if (this.dlgIndex >= this.dlgQueue.length) {
      this.dlgOpen = false;
      this.dialogueEl.classList.add('ui-hidden');
      const cb = this.dlgOnDone;
      this.dlgOnDone = null;
      cb?.();
      return;
    }
    this.renderDialogueLine();
  }

  /* ---------------- celebrate ---------------- */
  showCelebrate(reward: number, from: string, onContinue: () => void): void {
    this.celebrateOnContinue = onContinue;
    this.celebrateOpen = true;
    this.celReward.textContent = String(reward);
    this.celFrom.textContent = from;
    this.celebrateEl.classList.remove('ui-hidden');
    this.setPrompt(null);

    // confetti burst
    this.confettiEl.innerHTML = '';
    const colors = ['#ffc93c', '#ff8a2a', '#ff5d4d', '#4fd1c5', '#b9e37f', '#f2a4b4', '#ffffff'];
    const R = rng(Math.floor(Date.now() % 100000) + 3);
    for (let i = 0; i < 84; i++) {
      const bit = document.createElement('div');
      bit.className = 'confetti-bit';
      const dur = 2.2 + R() * 2.2;
      const delay = R() * 1.6;
      bit.style.left = `${R() * 100}%`;
      bit.style.background = colors[Math.floor(R() * colors.length)];
      bit.style.width = `${6 + R() * 7}px`;
      bit.style.height = `${9 + R() * 10}px`;
      bit.style.animationDuration = `${dur}s`;
      bit.style.animationDelay = `${delay}s`;
      bit.style.transform = `rotate(${R() * 360}deg)`;
      this.confettiEl.appendChild(bit);
    }

    // bundled Turban Turban clip (local mp4, loops with its own audio)
    this.celFallbackDone = false;
    this.playCelVideo();
  }

  private playCelVideo(): void {
    const v = this.celVideo;
    try {
      v.currentTime = 0;
    } catch {
      /* not loaded yet */
    }
    const p = v.play();
    if (p) p.catch(() => this.videoFallback());
  }

  private videoFallback(): void {
    if (this.celFallbackDone) return;
    this.celFallbackDone = true;
    this.onCelebrateVideoFail?.();
  }

  hideCelebrate(): void {
    this.celebrateOpen = false;
    this.celebrateOnContinue = null;
    this.celebrateEl.classList.add('ui-hidden');
    this.celVideo.pause();
    this.confettiEl.innerHTML = '';
  }

  /* ---------------- minimap ---------------- */
  private buildStaticMap(
    colliders: { minX: number; maxX: number; minZ: number; maxZ: number }[]
  ): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = MAP_SIZE;
    c.height = MAP_SIZE;
    const ctx = c.getContext('2d')!;
    const S = MAP_S;
    const W = MAP_SIZE;
    const SEA = WORLD.waterX;
    const P = (v: number) => (v + MAP_HALF) * S;
    const rectW = (x0: number, z0: number, x1: number, z1: number) =>
      ctx.fillRect(P(x0), P(z0), (x1 - x0) * S, (z1 - z0) * S);

    // authored core only — clipped to the city box so procedural chunk cards show through elsewhere
    ctx.save();
    ctx.beginPath();
    ctx.rect(P(-216), P(-216), 432 * S, 432 * S);
    ctx.clip();
    ctx.fillStyle = '#2a3136';
    ctx.fillRect(P(-216), P(-216), 432 * S, 432 * S);

    // district lots
    for (const d of DISTRICTS) {
      ctx.fillStyle = d.color;
      rectW(d.rect[0], d.rect[1], d.rect[2], d.rect[3]);
    }

    // sidewalks
    ctx.fillStyle = '#3d4750';
    rectW(-MAP_HALF, -10.5, SEA, 10.5);
    rectW(-10.5, -MAP_HALF, 10.5, MAP_HALF);
    for (const s of [-1, 1]) {
      rectW(-MAP_HALF, s < 0 ? -122.5 : 101.5, SEA, s < 0 ? -101.5 : 122.5);
      rectW(s < 0 ? -122.5 : 101.5, -MAP_HALF, s < 0 ? -101.5 : 122.5, MAP_HALF);
    }

    // roads
    ctx.fillStyle = '#707b86';
    rectW(-MAP_HALF, -7, SEA, 7);
    rectW(-6, -MAP_HALF, 6, MAP_HALF);
    for (const s of [-1, 1]) {
      rectW(-MAP_HALF, s < 0 ? -119 : 105, SEA, s < 0 ? -105 : 119);
      rectW(s < 0 ? -119 : 105, -MAP_HALF, s < 0 ? -105 : 119, MAP_HALF);
    }

    // centre dashes (main + ring)
    ctx.strokeStyle = 'rgba(226, 182, 82, 0.7)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(0, P(0));
    ctx.lineTo(P(SEA), P(0));
    ctx.moveTo(P(0), 0);
    ctx.lineTo(P(0), W);
    for (const s of [-1, 1]) {
      ctx.moveTo(0, P(s * 112));
      ctx.lineTo(P(SEA), P(s * 112));
      ctx.moveTo(P(s * 112), 0);
      ctx.lineTo(P(s * 112), W);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // plaza
    ctx.fillStyle = '#c9965a';
    ctx.beginPath();
    ctx.arc(P(0), P(0), 16 * S, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8d6238';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(P(0), P(0), 11.6 * S, 0, Math.PI * 2);
    ctx.stroke();

    // colliders -> buildings / trees / props
    for (const col of colliders) {
      const w = col.maxX - col.minX;
      const h = col.maxZ - col.minZ;
      if (w > 70 || h > 70) continue; // sea barrier
      if (col.minX >= SEA - 1) continue; // ships / anything out at sea
      const px = P(col.minX);
      const py = P(col.minZ);
      const pw = w * S;
      const ph = h * S;
      if (w > 4.5 && h > 4.5) {
        ctx.fillStyle = '#8a97a5';
        ctx.fillRect(px, py, pw, ph);
      } else if (w < 0.9 && h < 0.9) {
        ctx.fillStyle = '#5a8f5e';
        ctx.beginPath();
        ctx.arc(px + pw / 2, py + ph / 2, Math.max(1.6, 1.4 * S), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#7e8b99';
        ctx.fillRect(px, py, pw, ph);
      }
    }
    // tapri highlight
    ctx.fillStyle = '#ffb347';
    ctx.beginPath();
    ctx.arc(P(POI.tapri.x - 0.4), P(POI.tapri.z), 3.2, 0, Math.PI * 2);
    ctx.fill();
    // port gate
    ctx.strokeStyle = '#7fd4ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(P(POI.portGate.x), P(-7));
    ctx.lineTo(P(POI.portGate.x), P(7));
    ctx.stroke();

    // district + road names (readable on the zoomed minimap)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = 'rgba(12, 10, 8, 0.75)';
    ctx.fillStyle = 'rgba(255, 241, 214, 0.92)';
    ctx.font = "900 7px 'Segoe UI', 'Arial', sans-serif";
    for (let i = 1; i < DISTRICTS.length; i++) {
      const d = DISTRICTS[i];
      ctx.strokeText(d.name, P(d.label[0]), P(d.label[1]));
      ctx.fillText(d.name, P(d.label[0]), P(d.label[1]));
    }
    ctx.font = "900 6.5px 'Segoe UI', 'Arial', sans-serif";
    ctx.fillStyle = 'rgba(255, 228, 164, 0.92)';
    const roadLabel = (txt: string, x: number, z: number, rot: number) => {
      ctx.save();
      ctx.translate(P(x), P(z));
      ctx.rotate(rot);
      ctx.strokeText(txt, 0, 0);
      ctx.fillText(txt, 0, 0);
      ctx.restore();
    };
    roadLabel('GHOP GHOP MARG', -46, 0, 0);
    roadLabel('GHOP GHOP MARG', 152, 0, 0);
    roadLabel('CHAI MARG', 0, -44, -Math.PI / 2);
    roadLabel('CHAI MARG', 0, 56, -Math.PI / 2);
    roadLabel(RING_ROAD_NAME, 0, -112, 0);
    roadLabel(RING_ROAD_NAME, 0, 112, 0);
    roadLabel(RING_ROAD_NAME, 112, 56, -Math.PI / 2);
    roadLabel(RING_ROAD_NAME, -112, -56, -Math.PI / 2);
    ctx.restore();

    // sea + quay (Ghotam Sea runs past the authored map at every z)
    const seaG = ctx.createLinearGradient(P(SEA), 0, W, 0);
    seaG.addColorStop(0, '#3189b4');
    seaG.addColorStop(1, '#1c5a86');
    ctx.fillStyle = seaG;
    ctx.fillRect(P(SEA), 0, W - P(SEA), W);
    ctx.fillStyle = '#d9d6cc';
    ctx.fillRect(P(SEA - 2), 0, 2 * S, W);
    // a few wave ticks so the sea reads as water
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
    for (let wz = -MAP_HALF + 6; wz < MAP_HALF; wz += 9) {
      const wx = SEA + 6 + ((wz * 7) % 36 + 36) % 36;
      ctx.beginPath();
      ctx.moveTo(P(wx), P(wz));
      ctx.lineTo(P(wx + 4), P(wz));
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(220, 245, 255, 0.6)';
    ctx.fillRect(P(SEA), 0, 1.2, W);
    return c;
  }

  drawMinimap(data: MinimapData): void {
    const ctx = this.mapCtx;
    const S = MAP_S;
    const W = 140;
    const R = 70;
    const zoom = 1.35; // zoomed-in view of the static map
    const s = S * zoom;
    ctx.clearRect(0, 0, W, W);
    ctx.save();
    ctx.beginPath();
    ctx.arc(R, R, 67, 0, Math.PI * 2);
    ctx.clip();
    // background: open sea so the east edge stays blue beyond the authored map
    ctx.fillStyle = '#2374a0';
    ctx.fillRect(0, 0, W, W);
    const sx = (wx: number) => R + (wx - data.px) * s;
    const sy = (wz: number) => R + (wz - data.pz) * s;
    // procedural outskirts chunk cards around the player
    for (const c of this.mapCards) {
      const cx0 = sx(c.x0);
      const cy0 = sy(c.z0);
      const cw = (c.x1 - c.x0) * s;
      const chh = (c.z1 - c.z0) * s;
      if (cx0 > W + 2 || cy0 > W + 2 || cx0 + cw < -2 || cy0 + chh < -2) continue;
      ctx.drawImage(c.canvas, cx0, cy0, cw, chh);
    }
    // static map crop centred on player (authored city only; transparent outside so the cards show)
    const srcW = W / zoom;
    ctx.drawImage(
      this.staticMap,
      (data.px + MAP_HALF) * S - srcW / 2,
      (data.pz + MAP_HALF) * S - srcW / 2,
      srcW,
      srcW,
      0,
      0,
      W,
      W
    );

    // vehicles (only nearby ones clutter the zoomed minimap)
    for (const v of data.vehicles) {
      if (v.ridden) continue;
      const ddx = v.x - data.px;
      const ddz = v.z - data.pz;
      if (ddx * ddx + ddz * ddz > 46 * 46) continue;
      const x = sx(v.x);
      const y = sy(v.z);
      if (x < -6 || x > W + 6 || y < -6 || y > W + 6) continue;
      ctx.fillStyle = '#2fd6c8';
      ctx.strokeStyle = '#06302c';
      ctx.lineWidth = 1.1;
      if (v.kind === 'car') {
        rrect(ctx, x - 2.7, y - 2.7, 5.4, 5.4, 1.5);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, v.kind === 'heli' ? 3.4 : 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    // goons
    for (const g of data.goons) {
      if (!g.active) continue;
      const x = sx(g.x);
      const y = sy(g.z);
      ctx.fillStyle = '#ff4a3d';
      ctx.strokeStyle = '#3a0a06';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // mission markers
    for (const m of data.markers) {
      let x = sx(m.x);
      let y = sy(m.z);
      // clamp to minimap edge so the player can always see the direction
      const dx = x - R;
      const dy = y - R;
      const d = Math.hypot(dx, dy);
      const lim = 60;
      if (d > lim) {
        x = R + (dx / d) * lim;
        y = R + (dy / d) * lim;
      }
      const hex = `#${m.color.toString(16).padStart(6, '0')}`;
      const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.25;
      ctx.fillStyle = hex;
      ctx.strokeStyle = '#1a0f08';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, 5 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // player arrow (at centre unless clamped; keep at centre)
    ctx.save();
    ctx.translate(R, R);
    ctx.rotate(Math.PI - data.yaw);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1a0f08';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -8.5);
    ctx.lineTo(5.6, 6);
    ctx.lineTo(0, 3);
    ctx.lineTo(-5.6, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // north indicator
    ctx.fillStyle = 'rgba(255, 233, 176, 0.9)';
    ctx.font = '900 10px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', R, 11);
    ctx.restore();
  }

  /* ---------------- full map ---------------- */
  showFullMap(open: boolean): void {
    this.mapOpen = open;
    this.fullMapEl.classList.toggle('ui-hidden', !open);
  }

  /* ---------------- auto taxi ---------------- */
  showTaxi(open: boolean): void {
    this.taxiOpen = open;
    if (open) this.taxiOpenedAt = performance.now();
    this.taxiEl.classList.toggle('ui-hidden', !open);
  }

  /** Fills the Auto Taxi destination list with fares for the player's current spot. */
  renderTaxi(dests: TaxiDest[], money: number): void {
    this.taxiMoneyEl.textContent = String(Math.floor(money));
    this.taxiListEl.textContent = '';
    for (const d of dests) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'taxi-row' + (d.here ? ' here' : '') + (!d.affordable && !d.here ? ' cant' : '');
      const em = document.createElement('span');
      em.className = 'tx-emoji';
      em.textContent = d.emoji;
      em.style.borderColor = d.ring;
      const info = document.createElement('span');
      info.className = 'tx-info';
      const nm = document.createElement('b');
      nm.textContent = d.name;
      const sub = document.createElement('i');
      sub.textContent = d.sub;
      info.append(nm, sub);
      const fare = document.createElement('span');
      fare.className = 'tx-fare';
      fare.textContent = d.here ? 'YAHIN HO' : `Ĝ$ ${d.fare}` + (d.affordable ? '' : ' · kam hai');
      row.append(em, info, fare);
      // the tap/click that opened the panel lands on a row now under the finger — ignore that ghost click
      if (!d.here) row.addEventListener('click', () => { if (performance.now() - this.taxiOpenedAt > 350) this.onTaxiPick?.(d.id); });
      this.taxiListEl.appendChild(row);
    }
  }

  /* ---------------- side quest strip ---------------- */
  /** Shows (or hides, with title = null) the side mission / gig objective under the main mission. */
  setSideQuest(title: string | null, obj: string): void {
    if (!title) {
      if (this.sideShown) {
        this.sideShown = false;
        this.sideBarEl.classList.add('ui-hidden');
      }
      return;
    }
    if (!this.sideShown) {
      this.sideShown = true;
      this.sideBarEl.classList.remove('ui-hidden');
    }
    if (title !== this.lastSideTitle) {
      this.lastSideTitle = title;
      this.sideTitleEl.textContent = title;
    }
    if (obj !== this.lastSideObj) {
      this.lastSideObj = obj;
      this.sideObjEl.textContent = obj;
    }
  }

  /* ---------------- Ghop Gigs panel ---------------- */
  showGigs(open: boolean): void {
    this.gigsOpen = open;
    if (open) this.gigsOpenedAt = performance.now();
    this.gigsEl.classList.toggle('ui-hidden', !open);
  }

  /** Fills the Gigs panel: active quest banner, next side mission and the current generated gig. */
  renderGigs(v: GigsView): void {
    this.gigsMoneyEl.textContent = String(Math.floor(v.money));
    this.gigsLevelEl.textContent = `LVL ${v.gigLevel + 1} · ${v.gigLevel} done`;
    this.gigsListEl.textContent = '';
    // the tap/click that opened the panel lands on a button now under the finger — ignore that ghost click
    const fresh = (): boolean => performance.now() - this.gigsOpenedAt > 350;

    if (v.active) {
      const box = document.createElement('div');
      box.className = 'gig-active';
      const info = document.createElement('div');
      info.className = 'gig-info';
      const b = document.createElement('b');
      b.textContent = `▶ ACTIVE ${v.active.gig ? 'GIG' : 'SIDE'}: ${v.active.title}`;
      const i = document.createElement('i');
      i.textContent = v.active.obj;
      info.append(b, i);
      const ab = document.createElement('button');
      ab.type = 'button';
      ab.className = 'gig-abandon';
      ab.textContent = '✕ CHHODO';
      ab.addEventListener('click', () => {
        if (fresh()) this.onGigsAbandon?.();
      });
      box.append(info, ab);
      this.gigsListEl.appendChild(box);
    }

    const addSec = (label: string, meta: string): void => {
      const d = document.createElement('div');
      d.className = 'gig-sec';
      const s = document.createElement('span');
      s.textContent = meta;
      d.append(label, s);
      this.gigsListEl.appendChild(d);
    };

    const addRow = (r: GigRow, reroll: boolean): void => {
      const row = document.createElement('div');
      row.className = 'gig-row' + (v.active ? ' cant' : '');
      const em = document.createElement('span');
      em.className = 'tx-emoji';
      em.textContent = r.emoji;
      const info = document.createElement('span');
      info.className = 'gig-info';
      const nm = document.createElement('b');
      nm.textContent = r.title;
      const sub = document.createElement('i');
      sub.textContent = `${r.giver} · ${r.blurb}`;
      info.append(nm, sub);
      const right = document.createElement('span');
      right.className = 'gig-right';
      const rw = document.createElement('b');
      rw.className = 'gig-reward';
      rw.textContent = `Ĝ$ ${r.reward}`;
      const go = document.createElement('button');
      go.type = 'button';
      go.className = 'gig-go';
      go.textContent = 'START ▶';
      if (!v.active) {
        go.addEventListener('click', () => {
          if (fresh()) this.onGigsStart?.(r.kind);
        });
      }
      right.append(rw, go);
      if (reroll) {
        const rr = document.createElement('button');
        rr.type = 'button';
        rr.className = 'gig-reroll';
        rr.title = 'Naya gig generate karo';
        rr.textContent = '🔀';
        if (!v.active) {
          rr.addEventListener('click', () => {
            if (fresh()) this.onGigsReroll?.();
          });
        }
        right.append(rr);
      }
      row.append(em, info, right);
      this.gigsListEl.appendChild(row);
    };

    addSec('🎯 SIDE MISSIONS', `${v.sideDone}/${v.sideTotal} complete`);
    if (v.side) {
      addRow(v.side, false);
    } else {
      const done = document.createElement('div');
      done.className = 'gig-empty';
      done.textContent = '✅ Saare side missions complete! Ab endless Ghop Gigs khelo.';
      this.gigsListEl.appendChild(done);
    }
    addSec('🎲 GHOP GIGS · AUTO-GENERATED', `LVL ${v.gigLevel + 1} · ${v.gigLevel} done`);
    addRow(v.gig, true);
  }

  private buildFullMap(
    colliders: { minX: number; maxX: number; minZ: number; maxZ: number }[]
  ): HTMLCanvasElement {
    const M = FULL_MAP_SIZE;
    const EXT = FULL_MAP_EXT;
    const F = M / (EXT * 2);
    const X = (wx: number) => (wx + EXT) * F;
    const Y = (wz: number) => (wz + EXT) * F;
    const SEA = WORLD.waterX;
    const c = document.createElement('canvas');
    c.width = M;
    c.height = M;
    const g = c.getContext('2d')!;
    const R = rng(4242);

    // authored city only — transparent outside the city box so the panned map shows chunk cards + open sea
    g.fillStyle = '#1c252b';
    g.fillRect(X(-216), Y(-216), 432 * F, 432 * F);
    g.save();
    g.beginPath();
    g.rect(X(-216), Y(-216), 444 * F, 432 * F); // x up to 228 so the GHOTAM SEA labels sit on the water
    g.clip();

    // faint city grid
    g.strokeStyle = 'rgba(255, 255, 255, 0.024)';
    g.lineWidth = 1;
    for (let v = -224; v <= 224; v += 16) {
      g.beginPath();
      g.moveTo(X(v), 0);
      g.lineTo(X(v), M);
      g.stroke();
      g.beginPath();
      g.moveTo(0, Y(v));
      g.lineTo(M, Y(v));
      g.stroke();
    }

    const rectW = (x0: number, z0: number, x1: number, z1: number) =>
      g.fillRect(X(x0), Y(z0), (x1 - x0) * F, (z1 - z0) * F);

    // district lots (Chai Chowk blocks + the 12 outer districts)
    for (const d of DISTRICTS) {
      g.fillStyle = d.color;
      rectW(d.rect[0], d.rect[1], d.rect[2], d.rect[3]);
    }
    g.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    g.lineWidth = 1.5;
    for (let i = 1; i < DISTRICTS.length; i++) {
      const r = DISTRICTS[i].rect;
      g.strokeRect(X(r[0]) + 1, Y(r[1]) + 1, (r[2] - r[0]) * F - 2, (r[3] - r[1]) * F - 2);
    }

    // ---- Ghotam Sea is painted live in drawFullMap (it runs past the authored map) ----
    // quay strip + edge (clipped to the city box)
    g.fillStyle = '#d9d6cc';
    rectW(SEA - 2, -EXT, SEA, EXT);
    g.fillStyle = '#8f8b80';
    g.fillRect(X(SEA - 2), Y(-EXT), 1.5, EXT * 2 * F);

    // ---- sidewalks (kerb bands) ----
    g.fillStyle = '#39434c';
    rectW(-EXT, -10.5, SEA, 10.5);
    rectW(-10.5, -EXT, 10.5, EXT);
    rectW(-EXT, -122.5, SEA, -101.5);
    rectW(-EXT, 101.5, SEA, 122.5);
    rectW(-122.5, -EXT, -101.5, EXT);
    rectW(101.5, -EXT, 122.5, EXT);

    // ---- roads: main cross + Ghop Ring Road ----
    g.fillStyle = '#69747f';
    rectW(-EXT, -7, SEA, 7);
    rectW(-6, -EXT, 6, EXT);
    rectW(-EXT, -119, SEA, -105);
    rectW(-EXT, 105, SEA, 119);
    rectW(-119, -EXT, -105, EXT);
    rectW(105, -EXT, 119, EXT);

    // road edge lines
    g.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    g.lineWidth = 2;
    g.beginPath();
    for (const s of [-7, 7]) {
      g.moveTo(X(-EXT), Y(s));
      g.lineTo(X(SEA), Y(s));
    }
    for (const s of [-6, 6]) {
      g.moveTo(X(s), 0);
      g.lineTo(X(s), M);
    }
    for (const dir of [-1, 1]) {
      for (const k of [-7, 7]) {
        g.moveTo(X(-EXT), Y(dir * 112 + k));
        g.lineTo(X(SEA), Y(dir * 112 + k));
        g.moveTo(X(dir * 112 + k), 0);
        g.lineTo(X(dir * 112 + k), M);
      }
    }
    g.stroke();

    // centre dashes (main + ring)
    g.strokeStyle = '#e2b652';
    g.lineWidth = 3.2;
    g.setLineDash([16, 14]);
    g.beginPath();
    g.moveTo(X(-EXT), Y(0));
    g.lineTo(X(SEA), Y(0));
    g.moveTo(X(0), 0);
    g.lineTo(X(0), M);
    for (const dir of [-1, 1]) {
      g.moveTo(X(-EXT), Y(dir * 112));
      g.lineTo(X(SEA), Y(dir * 112));
      g.moveTo(X(dir * 112), 0);
      g.lineTo(X(dir * 112), M);
    }
    g.stroke();
    g.setLineDash([]);

    // zebra crossings around the plaza
    g.fillStyle = 'rgba(255, 255, 255, 0.5)';
    for (const cx of [-19.5, 19.5]) {
      for (let dx = -1.8; dx <= 1.8; dx += 1.2) {
        g.fillRect(X(cx + dx - 0.3), Y(-6.3), 0.6 * F, 12.6 * F);
      }
    }
    for (const cz of [-19.5, 19.5]) {
      for (let dx = -1.8; dx <= 1.8; dx += 1.2) {
        g.fillRect(X(-6.3), Y(cz + dx - 0.3), 12.6 * F, 0.6 * F);
      }
    }

    // plaza
    const cx = X(0);
    const cy = Y(0);
    g.fillStyle = 'rgba(0, 0, 0, 0.28)';
    g.beginPath();
    g.arc(cx, cy + 4, 16 * F, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(120, 80, 40, 0.32)';
    g.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * 5.2 * F, cy + Math.sin(a) * 5.2 * F);
      g.lineTo(cx + Math.cos(a) * 15.4 * F, cy + Math.sin(a) * 15.4 * F);
      g.stroke();
    }
    g.fillStyle = '#c9965a';
    g.beginPath();
    g.arc(cx, cy, 16 * F, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#8d6238';
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(cx, cy, 16 * F, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 1.6;
    g.beginPath();
    g.arc(cx, cy, 11.6 * F, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(cx, cy, 5.2 * F, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#f2d27a';
    g.beginPath();
    g.arc(cx, cy, Math.max(4, 1.5 * F), 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#6b4a22';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, cy, Math.max(4, 1.5 * F), 0, Math.PI * 2);
    g.stroke();

    // ---- colliders -> buildings / trees / props ----
    const near = (
      col: { minX: number; maxX: number; minZ: number; maxZ: number },
      x: number,
      z: number,
      r: number
    ) => Math.hypot((col.minX + col.maxX) / 2 - x, (col.minZ + col.maxZ) / 2 - z) < r;
    for (const col of colliders) {
      if (near(col, POI.tapri.x - 0.2, POI.tapri.z, 2.2)) continue; // tapri drawn below
      if (near(col, POI.bulldozer.x, POI.bulldozer.z, 3.2)) continue; // bulldozer is a live marker
      const w = col.maxX - col.minX;
      const h = col.maxZ - col.minZ;
      if (w > 70 || h > 70) continue; // sea barrier
      if (col.minX >= SEA - 1) continue; // ships / anything out in the water
      const px = X(col.minX);
      const py = Y(col.minZ);
      const pw = w * F;
      const ph = h * F;
      if (w > 4.5 && h > 4.5) {
        g.fillStyle = 'rgba(0, 0, 0, 0.32)';
        rrect(g, px + 3, py + 4, pw, ph, 6);
        g.fill();
        g.fillStyle = '#8794a3';
        rrect(g, px, py, pw, ph, 5);
        g.fill();
        g.strokeStyle = '#566270';
        g.lineWidth = 2;
        rrect(g, px, py, pw, ph, 5);
        g.stroke();
        g.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(px + 7, py + 7);
        g.lineTo(px + pw - 7, py + 7);
        g.stroke();
        g.fillStyle = 'rgba(18, 26, 34, 0.24)';
        for (let wy = py + 12; wy < py + ph - 8; wy += 15) {
          for (let wx = px + 9; wx < px + pw - 8; wx += 15) g.fillRect(wx, wy, 4.5, 4.5);
        }
      } else if (w < 0.9 && h < 0.9) {
        const tx = px + pw / 2;
        const tz = py + ph / 2;
        const r = Math.max(2.6, 1.45 * F);
        g.fillStyle = '#3f7f4a';
        g.beginPath();
        g.arc(tx, tz, r, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#62a866';
        g.beginPath();
        g.arc(tx - r * 0.25, tz - r * 0.25, r * 0.62, 0, Math.PI * 2);
        g.fill();
      } else if (near(col, POI.parkedAuto.x, POI.parkedAuto.z, 2.6)) {
        g.fillStyle = '#2f9e5b';
        rrect(g, px, py, pw, ph, 4);
        g.fill();
        g.strokeStyle = '#12552e';
        g.lineWidth = 1.6;
        rrect(g, px, py, pw, ph, 4);
        g.stroke();
      } else {
        g.fillStyle = near(col, POI.portGate.x, 0, 12) ? '#9fd8f5' : '#7e8b99';
        rrect(g, px, py, pw, ph, 3);
        g.fill();
        g.strokeStyle = 'rgba(20, 28, 34, 0.6)';
        g.lineWidth = 1.6;
        rrect(g, px, py, pw, ph, 3);
        g.stroke();
      }
    }

    // tapri
    const tx0 = X(6.5);
    const tz0 = Y(-8.3);
    const tw = 3.25 * F;
    const th = 4.6 * F;
    g.fillStyle = 'rgba(0, 0, 0, 0.3)';
    rrect(g, tx0 + 3, tz0 + 4, tw, th, 6);
    g.fill();
    g.fillStyle = '#ff9d3d';
    rrect(g, tx0, tz0, tw, th, 6);
    g.fill();
    g.strokeStyle = '#7a3d0c';
    g.lineWidth = 2;
    rrect(g, tx0, tz0, tw, th, 6);
    g.stroke();
    g.fillStyle = '#fff3d6';
    g.beginPath();
    g.arc(tx0 + tw / 2, tz0 + th / 2, Math.max(2.5, 0.8 * F), 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#7a3d0c';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(tx0 + tw / 2, tz0 + th / 2, Math.max(2.5, 0.8 * F), 0, Math.PI * 2);
    g.stroke();

    // old port gate arch on Ghop Ghop Marg
    g.lineCap = 'round';
    g.strokeStyle = '#9fdcff';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(X(POI.portGate.x), Y(-7.5));
    g.lineTo(X(POI.portGate.x), Y(7.5));
    g.stroke();
    g.strokeStyle = 'rgba(10, 40, 60, 0.65)';
    g.lineWidth = 2;
    g.setLineDash([4, 4]);
    g.beginPath();
    g.moveTo(X(POI.portGate.x), Y(-7.5));
    g.lineTo(X(POI.portGate.x), Y(7.5));
    g.stroke();
    g.setLineDash([]);
    g.lineCap = 'butt';

    // ---- quay gantry cranes (yellow booms reaching over the moored ships) ----
    for (const [crx, crz] of CRANES) {
      const by = Y(crz);
      g.lineCap = 'round';
      g.strokeStyle = 'rgba(10, 14, 18, 0.75)';
      g.lineWidth = 8.5;
      g.beginPath();
      g.moveTo(X(crx - 10), by);
      g.lineTo(X(crx + 18), by);
      g.stroke();
      g.strokeStyle = '#ffc93c';
      g.lineWidth = 4.5;
      g.beginPath();
      g.moveTo(X(crx - 10), by);
      g.lineTo(X(crx + 18), by);
      g.stroke();
      g.lineCap = 'butt';
      // portal legs block
      g.fillStyle = '#f2a11a';
      rrect(g, X(crx - 3), Y(crz - 4.9), 6 * F, 9.8 * F, 4);
      g.fill();
      g.strokeStyle = '#7a4a08';
      g.lineWidth = 2;
      rrect(g, X(crx - 3), Y(crz - 4.9), 6 * F, 9.8 * F, 4);
      g.stroke();
      // trolley
      g.fillStyle = '#fff0b8';
      g.strokeStyle = '#7a4a08';
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(X(crx + 12), by, 3.4, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }

    // ---- cargo ships moored along the quay ----
    const shipCols = ['#d9573a', '#3f8fd6', '#57b56b', '#e9b23c', '#c95a8f', '#6fc7c1'];
    const cargoRows = [-11, -4.4, 2.2, 8.8, 15.4, 21.4];
    for (const sh of SHIPS) {
      const half = sh.len / 2;
      const hx = X(sh.x - 5.5);
      const hy = Y(sh.z - half);
      const hw = 11 * F;
      const hl = sh.len * F;
      // bow wedge
      g.fillStyle = '#24466e';
      g.beginPath();
      g.moveTo(X(sh.x - 5.5), Y(sh.z + half - 1.5));
      g.lineTo(X(sh.x), Y(sh.z + half + 8));
      g.lineTo(X(sh.x + 5.5), Y(sh.z + half - 1.5));
      g.closePath();
      g.fill();
      // hull
      rrect(g, hx, hy, hw, hl, 7);
      g.fill();
      g.strokeStyle = 'rgba(159, 216, 245, 0.9)';
      g.lineWidth = 2;
      rrect(g, hx, hy, hw, hl, 7);
      g.stroke();
      // deck
      g.fillStyle = 'rgba(143, 154, 165, 0.5)';
      rrect(g, hx + 2.5, hy + 3, hw - 5, hl - 6, 4);
      g.fill();
      // deck cargo
      for (let ri = 0; ri < cargoRows.length; ri++) {
        for (const cxo of [-2.75, 2.75]) {
          g.fillStyle = shipCols[(ri + (cxo > 0 ? 2 : 0)) % shipCols.length];
          rrect(g, X(sh.x + cxo - 2.4), Y(sh.z + cargoRows[ri] - 3.1), 4.8 * F, 6.2 * F, 2);
          g.fill();
        }
      }
      // bridge (white block near the stern) + glow windows
      const bby = Y(sh.z - half + 9);
      g.fillStyle = '#f0f2f5';
      rrect(g, X(sh.x - 4.5), bby - 4.5 * F, 9 * F, 9 * F, 3);
      g.fill();
      g.fillStyle = '#7fc8f0';
      g.fillRect(X(sh.x - 4), bby - 2.4, 8 * F, 2.2);
      // funnel
      g.fillStyle = '#d9452f';
      g.beginPath();
      g.arc(X(sh.x), Y(sh.z - half + 5.4), 3.2, 0, Math.PI * 2);
      g.fill();
    }

    // ---- NPC badges ----
    const badge = (wx: number, wz: number, color: string, letter: string) => {
      const bx = X(wx);
      const by = Y(wz);
      g.fillStyle = color;
      g.beginPath();
      g.arc(bx, by, 8, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#0e1418';
      g.lineWidth = 2.2;
      g.beginPath();
      g.arc(bx, by, 8, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#fff';
      g.font = '900 10px Segoe UI, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(letter, bx, by + 0.5);
    };
    badge(POI.papaJack.x, POI.papaJack.z, '#57d68a', 'P');
    badge(POI.oggy.x, POI.oggy.z, '#3f9be0', 'O');
    badge(POI.sharma.x, POI.sharma.z, '#1f9b6c', 'S');
    badge(POI.portCustomer.x, POI.portCustomer.z, '#8fb6d8', 'C');

    // ---- outer district pins (dark disc + coloured ring + emoji) ----
    const pin = (wx: number, wz: number, ring: string, emoji: string) => {
      const bx = X(wx);
      const by = Y(wz);
      const r = 19;
      g.save();
      g.shadowColor = 'rgba(0, 0, 0, 0.6)';
      g.shadowBlur = 9;
      g.shadowOffsetY = 3;
      g.fillStyle = 'rgba(13, 18, 23, 0.94)';
      g.beginPath();
      g.arc(bx, by, r, 0, Math.PI * 2);
      g.fill();
      g.restore();
      g.strokeStyle = ring;
      g.lineWidth = 3.2;
      g.beginPath();
      g.arc(bx, by, r, 0, Math.PI * 2);
      g.stroke();
      g.font = '18px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(emoji, bx, by + 1.5);
    };
    for (let i = 1; i < DISTRICTS.length; i++) {
      const d = DISTRICTS[i];
      pin(d.anchor[0], d.anchor[1], d.ring, d.emoji);
    }

    // ---- labels with dark halo ----
    const label = (
      text: string,
      wx: number,
      wz: number,
      size: number,
      color: string,
      opts?: { weight?: number; rot?: number; dy?: number; halo?: number }
    ) => {
      g.save();
      g.translate(X(wx), Y(wz) + (opts?.dy ?? 0));
      if (opts?.rot) g.rotate(opts.rot);
      g.font = `${opts?.weight ?? 900} ${size}px 'Segoe UI', 'Trebuchet MS', sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineJoin = 'round';
      g.strokeStyle = 'rgba(10, 8, 5, 0.85)';
      g.lineWidth = opts?.halo ?? Math.max(3, size * 0.28);
      g.strokeText(text, 0, 0);
      g.fillStyle = color;
      g.fillText(text, 0, 0);
      g.restore();
    };

    // district names + taglines
    for (let i = 1; i < DISTRICTS.length; i++) {
      const d = DISTRICTS[i];
      label(d.name, d.label[0], d.label[1], 14.5, '#fff3d6', { weight: 900 });
      label(d.sub, d.label[0], d.label[1], 9.5, 'rgba(255, 240, 214, 0.9)', {
        weight: 700,
        dy: d.label[1] < 0 ? -11.5 : 11.5,
        halo: 3,
      });
    }
    label('CHAI CHOWK', 0, 22.5, 15, '#ffe9b8', { weight: 900 });
    label('GHOP GHOP MARG', -46, 0, 15, '#ffe9b8', { weight: 700 });
    label('GHOP GHOP MARG', 152, 0, 11.5, 'rgba(255, 233, 184, 0.85)', { weight: 700 });
    label('CHAI MARG', 0, -44, 15, '#ffe9b8', { weight: 700, rot: -Math.PI / 2 });
    label('CHAI MARG', 0, 58, 15, '#ffe9b8', { weight: 700, rot: -Math.PI / 2 });
    label('CHAI MARG', 0, -170, 11.5, 'rgba(255, 233, 184, 0.85)', { weight: 700, rot: -Math.PI / 2 });
    label('CHAI MARG', 0, 170, 11.5, 'rgba(255, 233, 184, 0.85)', { weight: 700, rot: -Math.PI / 2 });
    label(RING_ROAD_NAME, 0, -112, 13, '#ffe9b8', { weight: 700 });
    label(RING_ROAD_NAME, 0, 112, 13, '#ffe9b8', { weight: 700 });
    label(RING_ROAD_NAME, 112, 54, 11.5, 'rgba(255, 233, 184, 0.85)', { weight: 700, rot: -Math.PI / 2 });
    label(RING_ROAD_NAME, -112, -54, 11.5, 'rgba(255, 233, 184, 0.85)', { weight: 700, rot: -Math.PI / 2 });
    label('GHOTAM SEA', 217, 0, 13, '#cdeeff', { weight: 700, rot: -Math.PI / 2 });
    label('GHOTAM SEA', 217, 104, 11, 'rgba(205, 238, 255, 0.8)', { weight: 700, rot: -Math.PI / 2 });

    g.restore();
    return c;
  }

  drawFullMap(data: MinimapData): void {
    const ctx = this.fullMapCtx;
    const M = FULL_MAP_SIZE;
    const EXT = FULL_MAP_EXT;
    const F = M / (EXT * 2);
    // pan the map so the player stays in the centre, even deep in the procedural outskirts
    const vx = data.px;
    const vz = data.pz;
    const X = (wx: number) => (wx - vx + EXT) * F;
    const Y = (wz: number) => (wz - vz + EXT) * F;
    ctx.clearRect(0, 0, M, M);

    // land backdrop + endless Ghotam Sea east of the quay
    ctx.fillStyle = '#35412f';
    ctx.fillRect(0, 0, M, M);
    const seaX = X(WORLD.waterX);
    if (seaX < M) {
      const sx0 = Math.max(0, seaX);
      const sg = ctx.createLinearGradient(sx0, 0, M, 0);
      sg.addColorStop(0, '#338cb7');
      sg.addColorStop(0.45, '#2374a0');
      sg.addColorStop(1, '#164a74');
      ctx.fillStyle = sg;
      ctx.fillRect(sx0, 0, M - sx0, M);
      if (seaX >= 0) {
        ctx.fillStyle = 'rgba(220, 245, 255, 0.5)';
        ctx.fillRect(seaX, 0, 2, M);
      }
    }

    // procedural outskirts chunk cards (already loaded around the player)
    for (const c of this.mapCards) {
      const dx = X(c.x0);
      const dy = Y(c.z0);
      const dw = (c.x1 - c.x0) * F;
      const dh = (c.z1 - c.z0) * F;
      if (dx > M || dy > M || dx + dw < 0 || dy + dh < 0) continue;
      ctx.drawImage(c.canvas, dx, dy, dw, dh);
    }

    // authored city, panned with the view
    ctx.drawImage(this.fullStaticMap, X(-EXT), Y(-EXT));

    // soft vignette
    const vg = ctx.createRadialGradient(M / 2, M / 2, M * 0.34, M / 2, M / 2, M * 0.74);
    vg.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vg.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, M, M);

    // outskirts region names (324 m cells that don't touch the authored city)
    ctx.font = "900 15px 'Segoe UI', 'Trebuchet MS', sans-serif";
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    const REG = 324;
    for (let rz = Math.floor((vz - EXT) / REG); rz <= Math.floor((vz + EXT) / REG); rz++) {
      for (let rx = Math.floor((vx - EXT) / REG); rx <= Math.floor((vx + EXT) / REG); rx++) {
        const rx0 = rx * REG;
        const rz0 = rz * REG;
        if (rx0 < 216 && rx0 + REG > -216 && rz0 < 216 && rz0 + REG > -216) continue;
        const nm = regionName(rx0 + REG / 2, rz0 + REG / 2);
        const lx = X(rx0 + REG / 2);
        const ly = Y(rz0 + REG / 2);
        if (lx < -90 || lx > M + 90 || ly < -20 || ly > M + 20) continue;
        ctx.strokeStyle = 'rgba(10, 8, 5, 0.85)';
        ctx.lineWidth = 4.5;
        ctx.strokeText(nm, lx, ly);
        ctx.fillStyle = '#ffe9b8';
        ctx.fillText(nm, lx, ly);
      }
    }
    const now = performance.now();

    // bulldozer
    if (data.bulldozer && data.bulldozer.visible) {
      const x = X(data.bulldozer.x);
      const y = Y(data.bulldozer.z);
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#f2c21a';
      ctx.strokeStyle = '#4a3606';
      ctx.lineWidth = 3;
      rrect(ctx, -11, -14, 22, 28, 5);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(40, 28, 4, 0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-7, 9);
      ctx.lineTo(7, -9);
      ctx.stroke();
      ctx.restore();
    }

    // vehicles
    for (const v of data.vehicles) {
      if (v.ridden) continue;
      const x = X(v.x);
      const y = Y(v.z);
      ctx.fillStyle = '#3fd6c9';
      ctx.strokeStyle = '#06302c';
      ctx.lineWidth = 2.4;
      if (v.kind === 'car') {
        rrect(ctx, x - 7.5, y - 7.5, 15, 15, 4.5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#06302c';
        ctx.beginPath();
        ctx.arc(x - 3.2, y, 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 3.2, y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      } else if (v.kind === 'heli') {
        ctx.beginPath();
        ctx.moveTo(x, y - 11);
        ctx.lineTo(x + 10, y + 8);
        ctx.lineTo(x - 10, y + 8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // goons
    for (const gm of data.goons) {
      const x = X(gm.x);
      const y = Y(gm.z);
      if (gm.active) {
        const pulse = 1 + Math.sin(now * 0.007) * 0.25;
        ctx.strokeStyle = 'rgba(255, 74, 61, 0.45)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, 13 * pulse, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = gm.active ? '#ff4a3d' : 'rgba(255, 90, 78, 0.7)';
      ctx.strokeStyle = '#3a0a06';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // mission markers
    for (const m of data.markers) {
      const x = X(m.x);
      const y = Y(m.z);
      const hex = `#${m.color.toString(16).padStart(6, '0')}`;
      const pulse = 1 + Math.sin(now * 0.006) * 0.22;
      ctx.strokeStyle = hex;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, y, 22 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = hex;
      ctx.strokeStyle = '#1a0f08';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1a0f08';
      ctx.font = '900 13px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('!', x, y + 1);
    }

    // player: facing cone + arrow
    const px = X(data.px);
    const py = Y(data.pz);
    const ang = Math.atan2(Math.cos(data.yaw), Math.sin(data.yaw));
    ctx.save();
    ctx.translate(px, py);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 54, ang - 0.5, ang + 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.rotate(Math.PI - data.yaw);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#1a0f08';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(10, 11);
    ctx.lineTo(0, 5.5);
    ctx.lineTo(-10, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // compass rose
    ctx.save();
    ctx.translate(M - 64, 68);
    ctx.fillStyle = 'rgba(12, 9, 6, 0.72)';
    ctx.strokeStyle = 'rgba(255, 201, 60, 0.6)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffc93c';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(7, 2);
    ctx.lineTo(0, -4);
    ctx.lineTo(-7, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, 24);
    ctx.lineTo(7, -2);
    ctx.lineTo(0, 4);
    ctx.lineTo(-7, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe9b0';
    ctx.font = '900 15px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', 0, -46);
    ctx.restore();
  }
}
