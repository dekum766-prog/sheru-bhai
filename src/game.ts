import * as THREE from 'three';
import { Input } from './engine/input';
import { GameAudio } from './engine/audio';
import { clamp, rayAABB, raySphere } from './engine/collide';
import { buildCity, City, Ped } from './world/city';
import { POI, WORLD, DISTRICTS, districtAt, districtNameAt } from './world/layout';
import { Outskirts, regionName } from './world/outskirts';
import { PlayerController } from './game/player';
import { MarkerSystem, Goon, MarkerSpec } from './game/actors';
import { Hud, DialogueLine, MinimapData, TaxiDest, GigRow, GigsView } from './game/hud';
import { Weapons, WEAPON_ORDER, WeaponDef, WeaponId } from './game/weapons';
import { loadSave, writeSave, SaveData, MAIN_MISSION_COUNT } from './game/save';
import { SIDE_QUESTS, generateGig, QuestDef, QuestPt } from './game/quests';

type GameState = 'menu' | 'playing' | 'dialogue' | 'celebrate';

interface Prompt {
  text: string;
  action: () => void;
}

const COL_GOLD = 0xffc93c;
const COL_OGGY = 0x3f9be0;
const COL_SHARMA = 0x57d68a;
const COL_GOON = 0xff4a3d;
const COL_RED = 0xff3b2f;
const COL_SIDE = 0x4fd1c5;
const COL_GIG = 0xc084fc;
const COL_CP = 0x64b5ff;

/** Runtime state of the active side mission / generated gig. */
interface SideRun {
  def: QuestDef;
  step: number;
  kills: number;
  timer: number;
  countdown: boolean;
  cp: number; // race: 0 = heading to start gate, 1.. = racing
  rx: number;
  rz: number;
  rpts: QuestPt[]; // resolved race checkpoints
  goonsOn: boolean;
}

/** Goon hit volumes + framing for the aim UI. */
const GOON_CHEST_Y = 1.15;
const GOON_HEAD_Y = 1.72;
const GOON_CHEST_R = 0.62;
const GOON_HEAD_R = 0.36;
const GOON_HEIGHT = 2.15;
/** Pedestrian hit volumes. */
const PED_CHEST_Y = 1.05;
const PED_HEAD_Y = 1.55;
const PED_CHEST_R = 0.52;
const PED_HEAD_R = 0.3;
/** Ĝ$ rewards for dropping people in the street. */
const GOON_REWARD = 25;
const PED_REWARD = 15;
/** Ghop Auto Taxi fast-travel fare: base + per metre, rounded to Ĝ$5, never below the minimum. */
const AUTO_FARE_BASE = 15;
const AUTO_FARE_RATE = 0.3;
const AUTO_FARE_MIN = 20;
function autoFare(dist: number): number {
  return Math.max(AUTO_FARE_MIN, Math.round((AUTO_FARE_BASE + dist * AUTO_FARE_RATE) / 5) * 5);
}
/** How long after a shot the aim pose / over-the-shoulder camera stays up. */
const FIRE_POSE_TIME = 0.55;

/** District tag for the HUD: authored districts inside the city, comedic regions out in the outskirts. */
function worldNameAt(x: number, z: number): string {
  if (Math.abs(x) <= 216 && Math.abs(z) <= 216) return districtNameAt(x, z);
  return regionName(x, z);
}

function enterFullscreen(): void {
  if (document.fullscreenElement) return;
  try {
    const r = document.documentElement.requestFullscreen?.() as unknown as Promise<void> | undefined;
    if (r && typeof r.catch === 'function') r.catch(() => {});
  } catch {
    /* fullscreen unavailable / blocked — game still runs windowed */
  }
}

function exitFullscreen(): void {
  if (!document.fullscreenElement) return;
  try {
    const r = document.exitFullscreen?.() as unknown as Promise<void> | undefined;
    if (r && typeof r.catch === 'function') r.catch(() => {});
  } catch {
    /* noop */
  }
}

function toggleFullscreen(): void {
  if (document.fullscreenElement) exitFullscreen();
  else enterFullscreen();
}

export class Game {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private input: Input;
  private audio = new GameAudio();
  private city: City;
  private player: PlayerController;
  private outskirts!: Outskirts;
  private markers: MarkerSystem;
  private sideMarkers!: MarkerSystem;
  private goons: Goon[] = [];
  private streetGoons: Goon[] = [];
  private streetRespawn: number[] = [];
  private questGoons: Goon[] = [];
  private sideGoons: Goon[] = [];
  private weapons: Weapons;
  private hud: Hud;

  private state: GameState = 'menu';
  private time = 0;
  private last = performance.now();
  private raf = 0;
  private mapOpen = false;
  private taxiOpen = false;
  private gigsOpen = false;
  private tmpMuzzle = new THREE.Vector3();
  private tmpEnd = new THREE.Vector3();
  private tmpOrigin = new THREE.Vector3();
  private tmpDir = new THREE.Vector3();
  private tmpSpread = new THREE.Vector3();
  private tmpVec = new THREE.Vector3();
  private aimLock: Goon | null = null;
  private aimLockPrev: Goon | null = null;
  private firePoseT = 0;
  private fsLockArmed = false;
  private activePrev = false;
  private cursorHidden = false;

  private money = 0;
  private completed = 0;
  private sun!: THREE.DirectionalLight;
  private saved: SaveData | null = null;

  // mission runtime
  private mIdx = 0; // story mission 1..MAIN_MISSION_COUNT or 0 for free roam / none
  private mStage = 0;
  private md: Record<string, number | boolean> = {};
  private racePts: QuestPt[] = [];
  private curPrompt: Prompt | null = null;
  private promptDist = 0;

  // side missions + auto-generated gigs
  private sideDone = 0;
  private gigLevel = 0;
  private gigSeed = 101;
  private gigOffer!: QuestDef;
  private sideQuest: SideRun | null = null;
  private sideObjCur = '';

  // combat helpers
  private swingOn = false;
  private invulnT = 0;
  private hpLagT = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.input = new Input(canvas);
    const low = this.input.touchMode;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !low,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, low ? 1.5 : 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (!low) {
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFShadowMap;
    }

    this.scene.fog = new THREE.Fog(0xf3b378, low ? 55 : 85, low ? 250 : 420);
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 900);

    const hemi = new THREE.HemisphereLight(0xffd7a8, 0x7a5a4a, 1.05);
    this.scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xffc07a, 2.3);
    dir.position.set(-60, 45, 20);
    this.sun = dir;
    if (!low) {
      dir.castShadow = true;
      dir.shadow.mapSize.set(2048, 2048);
      const sc = dir.shadow.camera;
      sc.left = -60;
      sc.right = 60;
      sc.top = 60;
      sc.bottom = -60;
      sc.near = 10;
      sc.far = 260;
      dir.shadow.bias = -0.0006;
      dir.shadow.normalBias = 0.02;
    }
    this.scene.add(dir);
    this.scene.add(dir.target);

    this.city = buildCity(this.scene);
    this.hud = new Hud(low, this.city.colliders);
    this.markers = new MarkerSystem(this.scene);
    this.sideMarkers = new MarkerSystem(this.scene, 6);
    this.player = new PlayerController(this.scene, this.camera, this.input, this.audio, this.city.colliders);
    this.weapons = new Weapons(this.scene, this.audio, this.player.rig.armL);
    this.outskirts = new Outskirts(this.scene, this.city.colliders, this.player, { low });
    this.hud.mapCards = this.outskirts.cards;

    this.goons = POI.goons.map(
      (g) => new Goon(this.scene, g.x, g.z, Math.atan2(POI.spawn.x - g.x, POI.spawn.z - g.z), this.city.colliders)
    );
    this.streetGoons = POI.streetGoons.map(
      (g) => new Goon(this.scene, g.x, g.z, Math.atan2(-g.x, -g.z), this.city.colliders)
    );
    this.streetRespawn = this.streetGoons.map(() => -1);
    this.questGoons = [0, 1, 2, 3].map(() => new Goon(this.scene, 0, 0, 0, this.city.colliders));
    this.sideGoons = [0, 1, 2, 3].map(() => new Goon(this.scene, 0, 0, 0, this.city.colliders));
    this.gigOffer = generateGig(this.gigSeed, this.gigLevel);

    this.hud.onSlotClick = (slot) => this.selectWeapon(WEAPON_ORDER[slot]);
    this.hud.onMapClose = () => this.setMapOpen(false);
    this.hud.onTaxiOpen = () => this.setTaxiOpen(true);
    this.hud.onTaxiPick = (id) => this.taxiTravel(id);
    this.hud.onTaxiClose = () => this.setTaxiOpen(false);
    this.hud.onGigsOpen = () => {
      if (this.state === 'playing') this.setGigsOpen(!this.gigsOpen);
    };
    this.hud.onGigsClose = () => this.setGigsOpen(false);
    this.hud.onGigsStart = (kind) => this.startSideQuest(kind);
    this.hud.onGigsReroll = () => this.rerollGig();
    this.hud.onGigsAbandon = () => this.abandonSideQuest();
    this.hud.onCelebrateVideoFail = () => this.audio.playJingle();
    window.addEventListener('keydown', (e) => {
      if (e.code !== 'Escape') return;
      if (this.mapOpen) this.setMapOpen(false);
      else if (this.taxiOpen) this.setTaxiOpen(false);
      else if (this.gigsOpen) this.setGigsOpen(false);
    });

    this.input.onAnyGesture = () => this.audio.ensure();

    // menu wiring
    const btnStart = document.getElementById('btn-start') as HTMLButtonElement;
    const btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
    this.saved = loadSave();
    if (this.saved) {
      btnContinue.classList.remove('ui-hidden');
      const label = this.saved.mission >= MAIN_MISSION_COUNT ? 'CONTINUE · FREE ROAM' : `CONTINUE · MISSION ${this.saved.mission + 1}`;
      btnContinue.textContent = `${label} · Ĝ$${this.saved.money}`;
    }
    btnStart.addEventListener('click', () => {
      this.audio.ensure();
      this.audio.sfx('click');
      enterFullscreen();
      this.startNewGame();
    });
    btnContinue.addEventListener('click', () => {
      this.audio.ensure();
      this.audio.sfx('click');
      enterFullscreen();
      this.startContinue();
    });

    // fullscreen: auto on Start/Continue (user gesture), toggle from HUD + menu buttons
    document.addEventListener('fullscreenchange', () => {
      const on = !!document.fullscreenElement;
      document.body.classList.toggle('fs', on);
      // capture the cursor right away so the arrow stays hidden in fullscreen
      if (on) this.fsLockArmed = true;
    });
    document.addEventListener('pointerlockerror', () => {
      this.fsLockArmed = false;
    });
    document.getElementById('fs-btn')?.addEventListener('click', () => {
      this.audio.sfx('click');
      toggleFullscreen();
    });
    document.getElementById('btn-fs')?.addEventListener('click', () => {
      this.audio.ensure();
      this.audio.sfx('click');
      toggleFullscreen();
    });

    window.addEventListener('resize', () => this.onResize());

    // first frame renders synchronously so the loading overlay can go away right after
    this.last = performance.now();
    this.renderer.render(this.scene, this.camera);
    document.getElementById('loading')?.classList.add('ui-hidden');
    (window as unknown as { __game?: Game }).__game = this;
    this.raf = requestAnimationFrame((t) => this.frame(t));
  }

  private onResize(): void {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
  }

  /* ================= MAIN LOOP ================= */
  private frame(now: number): void {
    this.raf = requestAnimationFrame((t) => this.frame(t));
    const dt = Math.min(0.05, Math.max(0.001, (now - this.last) / 1000));
    this.last = now;
    this.time += dt;

    if (this.input.consume('map') && this.state === 'playing' && !this.taxiOpen) this.toggleMap();
    if (this.input.consume('gigs') && this.state === 'playing' && !this.mapOpen) {
      if (this.gigsOpen) this.setGigsOpen(false);
      else this.setGigsOpen(true);
    }
    if (this.input.consume('taxi') && this.state === 'playing' && !this.mapOpen) {
      if (this.taxiOpen) this.setTaxiOpen(false);
      else this.setTaxiOpen(true);
    }
    if (this.taxiOpen && !this.isInAuto()) this.setTaxiOpen(false);

    const active = this.state === 'playing' && !this.mapOpen && !this.taxiOpen && !this.gigsOpen;
    const p = this.player;
    this.input.setLockAllowed(active);
    this.hud.setLockHint(active && !this.input.locked && !this.input.touchMode);

    // fullscreen keeps the arrow hidden: grab the cursor once gameplay is active (not while dialogue needs clicks)
    const inFs = !!document.fullscreenElement;
    if (inFs && active && !this.activePrev) this.fsLockArmed = true;
    if (this.fsLockArmed && active && !this.hud.dlgOpen && !this.input.touchMode) {
      if (!this.input.locked) this.input.requestLock();
      this.fsLockArmed = false;
    }
    this.activePrev = active;
    const hideCursor = inFs && active && !this.hud.dlgOpen && !this.input.touchMode;
    if (hideCursor !== this.cursorHidden) {
      this.cursorHidden = hideCursor;
      document.body.classList.toggle('nocursor', hideCursor);
    }

    // ambient world
    this.city.update(dt, this.time, p.x, p.z);
    this.outskirts.update(dt, this.time, p.x, p.z);
    this.markers.update(dt, this.time);
    this.sideMarkers.update(dt, this.time);
    // keep the sun + its shadow frustum centred on the player so shadows work across the whole expanded map
    this.sun.position.set(p.x - 60, 45, p.z + 20);
    this.sun.target.position.set(p.x, 0, p.z);
    this.sun.target.updateMatrixWorld();

    // gun aim pose inputs for the player
    if (this.firePoseT > 0) this.firePoseT -= dt;
    p.aiming = this.weapons.isGun && active && !p.inVehicle && (this.input.aimHeld || this.firePoseT > 0);
    p.recoilT = this.weapons.recoilT;
    p.reloadT = this.weapons.reloadT;
    p.reloadDur = this.weapons.reloadDur;

    // player (always updated so the intro camera/idle pose works)
    const hitPhase = p.update(dt, this.time, active);
    this.weapons.update(dt, p.inVehicle);

    // ambient soundscape: gusting wind bed + the nearest traffic engines (spatialized)
    const flying = p.inVehicle && !!p.riding && p.riding.def.kind === 'heli';
    const windAmt =
      (this.state === 'playing' ? 0.22 : 0.12) +
      p.envSpeed * (p.inVehicle ? 0.55 : 0.4) +
      (flying ? Math.min(0.55, (p.y / 46) * 0.6) : 0);
    this.audio.updateWind(this.time, windAmt);
    this.audio.updateTraffic([this.city.traffic, this.outskirts.traffic], p.x, p.z, p.camYaw);

    // goons
    if (this.invulnT > 0) this.invulnT -= dt;
    for (const g of this.allGoons()) {
      const attacked = g.update(dt, this.time, p.x, p.z, active);
      if (attacked && active && this.invulnT <= 0) {
        p.takeDamage(8);
        this.audio.sfx('hurt');
        this.hud.flashDamage();
      }
    }

    if (active) {
      this.updateStreetGoons(dt);
      this.gameplay(dt, hitPhase);
    }
    this.updateAimUi(active);

    // HUD
    if (this.state !== 'menu') {
      this.hud.setDistrict(worldNameAt(p.x, p.z));
      this.hud.setHp(p.hp, p.maxHp);
      const data = this.mapData();
      this.hud.drawMinimap(data);
      if (this.mapOpen) this.hud.drawFullMap(data);
      const def = this.weapons.def();
      const am = this.weapons.ammo();
      this.hud.setWeaponView({
        name: def.name,
        mag: am.mag,
        reserve: am.reserve,
        slot: WEAPON_ORDER.indexOf(def.id),
        melee: def.id === 'fists',
        reloading: this.weapons.reloadT > 0,
        reloadPct: this.weapons.reloadT > 0 ? 1 - this.weapons.reloadT / Math.max(0.01, this.weapons.reloadDur) : 0,
      });
    }
    document.body.classList.toggle('riding', this.state !== 'menu' && p.inVehicle);
    document.body.classList.toggle('taxi', this.state !== 'menu' && this.isInAuto());
    document.body.classList.toggle('heli', this.state !== 'menu' && !!p.riding && p.riding.def.kind === 'heli');

    this.input.endFrame();
    this.renderer.render(this.scene, this.camera);
  }

  private allGoons(): Goon[] {
    return this.goons.concat(this.streetGoons, this.questGoons, this.sideGoons);
  }

  private mapData(): MinimapData {
    const p = this.player;
    const bd = this.city.bulldozer.root;
    return {
      px: p.x,
      pz: p.z,
      yaw: p.yaw,
      vehicles: p.vehicles.map((v) => ({ x: v.x, z: v.z, ridden: p.riding === v, kind: v.def.kind })),
      markers: this.markers.list.concat(this.sideMarkers.list),
      goons: this.allGoons()
        .filter((g) => g.state !== 'ko' && g.rig.root.visible)
        .map((g) => ({ x: g.x, z: g.z, active: g.state === 'chase' })),
      bulldozer: { x: bd.position.x, z: bd.position.z, visible: bd.visible },
    };
  }

  /* ================= FULL MAP ================= */
  private toggleMap(): void {
    this.setMapOpen(!this.mapOpen);
  }

  private setMapOpen(open: boolean): void {
    if (this.state !== 'playing') open = false;
    if (open) {
      if (this.taxiOpen) this.setTaxiOpen(false);
      if (this.gigsOpen) this.setGigsOpen(false);
    }
    if (this.mapOpen === open) return;
    this.mapOpen = open;
    this.hud.showFullMap(open);
    this.audio.sfx('click');
    if (open) this.hud.drawFullMap(this.mapData());
  }

  /* ================= GHOP AUTO TAXI ================= */
  private isInAuto(): boolean {
    const r = this.player.riding;
    return this.state === 'playing' && this.player.inVehicle && !!r && r.def.id === 'auto';
  }

  private setTaxiOpen(open: boolean): void {
    if (open) {
      if (this.gigsOpen) this.setGigsOpen(false);
      if (this.mapOpen) this.setMapOpen(false);
    }
    if (!this.isInAuto() || this.mapOpen) open = false;
    if (this.taxiOpen === open) return;
    this.taxiOpen = open;
    this.hud.showTaxi(open);
    this.audio.sfx('click');
    if (open) this.hud.renderTaxi(this.taxiDestinations(), this.money);
  }

  private taxiDestinations(): TaxiDest[] {
    const p = this.player;
    const hereId = districtAt(p.x, p.z)?.id ?? '';
    return DISTRICTS.map((d) => {
      const dist = Math.hypot(d.anchor[0] - p.x, d.anchor[1] - p.z);
      const fare = autoFare(dist);
      return {
        id: d.id,
        name: d.name,
        sub: d.sub,
        emoji: d.emoji,
        ring: d.ring,
        fare,
        affordable: this.money >= fare,
        here: d.id === hereId,
      };
    });
  }

  /** A clear spot for the auto near (tx, tz): the point itself or the nearest free ring around it. */
  private findClearSpot(tx: number, tz: number, margin: number): { x: number; z: number } | null {
    const b = WORLD.bound - 3;
    const xMax = Math.min(b, WORLD.waterX - 3.5);
    const clear = (x: number, z: number): boolean =>
      Math.abs(x) <= b &&
      x <= xMax &&
      Math.abs(z) <= b &&
      !this.city.colliders.some((c) => x > c.minX - margin && x < c.maxX + margin && z > c.minZ - margin && z < c.maxZ + margin);
    if (clear(tx, tz)) return { x: tx, z: tz };
    for (let r = 1; r <= 46; r += 0.9) {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + (r % 2) * 0.13;
        const cx = tx + Math.cos(a) * r;
        const cz = tz + Math.sin(a) * r;
        if (clear(cx, cz)) return { x: cx, z: cz };
      }
    }
    return null;
  }

  /** Auto Taxi fast travel: pay the fare (Ĝ$) and the auto + Sheru hop to the chosen district. */
  private taxiTravel(id: string): void {
    if (!this.taxiOpen || !this.isInAuto()) return;
    const p = this.player;
    const v = p.riding;
    const d = DISTRICTS.find((x) => x.id === id);
    if (!d || !v) return;
    const fare = autoFare(Math.hypot(d.anchor[0] - p.x, d.anchor[1] - p.z));
    if (this.money < fare) {
      this.audio.sfx('hurt');
      this.hud.toast(`Ĝ$ ${fare} chahiye — abhi sirf Ĝ$ ${this.money} hai. Pehle kamao! 🛺`, 2.4);
      return;
    }
    const spot = this.findClearSpot(d.anchor[0], d.anchor[1], 1.7) ?? { x: POI.spawn.x, z: POI.spawn.z };
    const yaw = Math.atan2(-spot.x, -spot.z);
    this.money -= fare;
    this.hud.setMoney(this.money, true);
    this.taxiOpen = false;
    this.hud.showTaxi(false);
    p.placeVehicle(v, spot.x, spot.z, yaw);
    this.save();
    this.audio.sfx('jump');
    this.hud.toast(`🛺 Ghop Auto Taxi — ${d.name} pahunch gaye! −Ĝ$${fare}`, 2.4);
  }

  /* ================= GHOP GIGS PANEL (side missions + generated gigs) ================= */
  private setGigsOpen(open: boolean): void {
    if (this.state !== 'playing') open = false;
    if (open) {
      if (this.mapOpen) this.setMapOpen(false);
      if (this.taxiOpen) this.setTaxiOpen(false);
    }
    if (this.gigsOpen === open) return;
    this.gigsOpen = open;
    this.hud.showGigs(open);
    this.audio.sfx('click');
    if (open) this.hud.renderGigs(this.gigsView());
  }

  private rowOf(def: QuestDef, kind: 'side' | 'gig'): GigRow {
    return { kind, emoji: def.emoji, title: def.title, giver: def.giver, blurb: def.blurb, reward: def.reward };
  }

  private gigsView(): GigsView {
    const q = this.sideQuest;
    return {
      money: this.money,
      sideDone: this.sideDone,
      sideTotal: SIDE_QUESTS.length,
      side: this.sideDone < SIDE_QUESTS.length ? this.rowOf(SIDE_QUESTS[this.sideDone], 'side') : null,
      gig: this.rowOf(this.gigOffer, 'gig'),
      gigLevel: this.gigLevel,
      active: q ? { title: q.def.title, obj: this.sideObjCur || q.def.steps[q.step].label, gig: q.def.gig } : null,
    };
  }

  private refreshGigOffer(): void {
    this.gigOffer = generateGig(this.gigSeed, this.gigLevel);
    if (this.gigsOpen) this.hud.renderGigs(this.gigsView());
  }

  private rerollGig(): void {
    if (this.sideQuest) return;
    this.gigSeed = (Math.imul(this.gigSeed, 1664525) + 1013904223) >>> 0;
    this.refreshGigOffer();
    this.hud.renderGigs(this.gigsView());
    this.audio.sfx('click');
    this.save();
  }

  private startSideQuest(kind: 'side' | 'gig'): void {
    if (this.state !== 'playing' || this.sideQuest) return;
    const def = kind === 'side' ? SIDE_QUESTS[this.sideDone] : this.gigOffer;
    if (!def) return;
    this.setGigsOpen(false);
    this.audio.sfx('click');
    this.openDialogue(def.intro, () => {
      this.sideQuest = { def, step: 0, kills: 0, timer: 0, countdown: false, cp: 0, rx: 0, rz: 0, rpts: [], goonsOn: false };
      this.sideEnterStep();
      this.audio.sfx('pickup');
      this.hud.toast(`${def.emoji} ${def.title} shuru! Side objective mission bar mein dekho.`, 2.6);
    });
  }

  private abandonSideQuest(): void {
    if (!this.sideQuest) return;
    this.sideQuest = null;
    this.sideMarkers.set([]);
    this.sideGoons.forEach((g) => g.deactivate());
    this.hud.setSideQuest(null, '');
    this.audio.sfx('click');
    this.hud.toast('🏳️ Side mission chhod diya — G dabao kabhi bhi wapas lene ke liye', 2.2);
    if (this.gigsOpen) this.hud.renderGigs(this.gigsView());
  }

  /** Resolves the coordinates for the current step (clear spots for reach/race targets, spawns goons). */
  private sideEnterStep(): void {
    const q = this.sideQuest;
    if (!q) return;
    const st = q.def.steps[q.step];
    q.kills = 0;
    q.goonsOn = false;
    this.sideGoons.forEach((g) => g.deactivate());
    if (st.kind === 'reach') {
      const s = this.clearNear(st.x, st.z, 1.5);
      q.rx = s.x;
      q.rz = s.z;
      q.timer = st.timer ?? 0;
      q.countdown = !!st.timer;
    } else if (st.kind === 'kill') {
      const s = this.clearNear(st.x, st.z, 1.5);
      q.rx = s.x;
      q.rz = s.z;
      this.spawnSideGoons(this.ringSpots(s.x, s.z, st.count, st.spread ?? 7));
      q.goonsOn = true;
      this.audio.sfx('hit');
      this.hud.toast(`${st.count} goons aa gaye! Goli: LMB / FIRE · Slap: F`, 2.4);
    } else {
      q.rpts = st.pts.map((pt) => this.clearNear(pt.x, pt.z, 1.5));
      q.cp = 0;
      q.timer = st.time;
      q.countdown = false;
    }
  }

  private sideReachDone(): void {
    const q = this.sideQuest;
    if (!q) return;
    const st = q.def.steps[q.step];
    if (st.kind !== 'reach') return;
    if (q.step >= q.def.steps.length - 1) {
      this.completeSideQuest();
      return;
    }
    if (st.pickup) this.hud.toast(st.pickup, 2.4);
    this.audio.sfx('pickup');
    q.step += 1;
    this.sideEnterStep();
  }

  private completeSideQuest(): void {
    const q = this.sideQuest;
    if (!q) return;
    this.sideQuest = null;
    this.sideMarkers.set([]);
    this.sideGoons.forEach((g) => g.deactivate());
    this.hud.setSideQuest(null, '');
    const def = q.def;
    if (def.gig) {
      this.money += def.reward;
      this.gigLevel += 1;
      this.gigSeed = (Math.imul(this.gigSeed, 1664525) + 1013904223) >>> 0;
      this.hud.setMoney(this.money, true);
      this.refreshGigOffer();
      this.audio.sfx('deliver');
      this.audio.playJingle();
      this.hud.toast(`✅ Gig complete! +Ĝ$${def.reward} · Naya gig ready — G dabao`, 3);
      this.save();
    } else {
      this.sideDone = Math.min(SIDE_QUESTS.length, this.sideDone + 1);
      this.audio.sfx('deliver');
      this.passSideMission(def);
    }
  }

  /** Side missions celebrate like story missions but never touch the story progress. */
  private passSideMission(def: QuestDef): void {
    this.setMapOpen(false);
    if (this.taxiOpen) this.setTaxiOpen(false);
    if (this.gigsOpen) this.setGigsOpen(false);
    this.money += def.reward;
    this.state = 'celebrate';
    this.curPrompt = null;
    this.hud.setPrompt(null);
    this.hud.setMoney(this.money, true);
    this.save();
    this.hud.showCelebrate(def.reward, def.giver, () => {
      this.state = 'playing';
      this.hud.toast(`🎯 Side mission complete! ${this.sideDone}/${SIDE_QUESTS.length} — G dabao agla dekho`, 2.8);
    });
  }

  /** Runs every frame while playing: ticks timers, markers, prompts and step transitions of the side quest. */
  private updateSideQuest(dt: number): void {
    const q = this.sideQuest;
    if (!q) {
      this.hud.setSideQuest(null, '');
      this.sideMarkers.set([]);
      return;
    }
    const p = this.player;
    const st = q.def.steps[q.step];
    const col = q.def.gig ? COL_GIG : COL_SIDE;
    const mk: MarkerSpec[] = [];
    let obj = st.label;
    if (st.kind === 'reach') {
      if (q.countdown && st.timer) {
        q.timer -= dt;
        if (q.timer <= 0) {
          q.timer = st.timer;
          this.hud.toast(`⏱ Time out! Naya ${st.timer}s ka chance — jaldi bhaag!`, 2.4);
          this.audio.sfx('hurt');
        }
        obj = `${st.label} — ⏱ ${Math.ceil(q.timer)}s`;
      }
      if (st.needVehicle && !p.inVehicle) obj += ' — gaadi se';
      else if (st.needFoot && p.inVehicle) obj += ' — gaadi se utro';
      mk.push({ x: q.rx, z: q.rz, color: col });
      const d = Math.hypot(p.x - q.rx, p.z - q.rz);
      if (d < st.r && (!st.needVehicle || p.inVehicle) && (!st.needFoot || !p.inVehicle)) {
        this.consider(q.rx, q.rz, st.r, st.prompt ?? 'Yahan pahuncho', () => this.sideReachDone());
      }
    } else if (st.kind === 'kill') {
      obj = `${st.label} (${q.kills}/${st.count})`;
      for (const g of this.sideGoons) if (g.state === 'chase') mk.push({ x: g.x, z: g.z, color: COL_GOON });
      if (q.kills >= st.count) {
        if (q.step >= q.def.steps.length - 1) {
          this.sideObjCur = obj;
          this.completeSideQuest();
          return;
        }
        this.sideGoons.forEach((g) => g.deactivate());
        this.audio.sfx('pickup');
        q.step += 1;
        this.sideEnterStep();
      }
    } else {
      const n = q.rpts.length;
      if (q.cp === 0) {
        obj = `Start gate pahuncho — ${st.label}`;
        mk.push({ x: q.rpts[0].x, z: q.rpts[0].z, color: col });
        if (Math.hypot(p.x - q.rpts[0].x, p.z - q.rpts[0].z) < st.r) {
          q.cp = 1;
          q.timer = st.time;
          q.countdown = true;
          this.audio.sfx('jump');
          this.hud.toast(`⏱ ${st.time} second — GO GO GO!`, 2.2);
        }
      } else {
        q.timer -= dt;
        if (q.timer <= 0) {
          q.timer = st.time;
          q.cp = 1;
          this.hud.toast('⏱ Time out! Checkpoint 1 se restart!', 2.4);
          this.audio.sfx('hurt');
        }
        obj = `${st.label} — checkpoint ${q.cp}/${n - 1} — ⏱ ${Math.ceil(q.timer)}s`;
        for (let i = q.cp; i < Math.min(n, q.cp + 3); i++) mk.push({ x: q.rpts[i].x, z: q.rpts[i].z, color: i === q.cp ? col : COL_CP });
        const c = q.rpts[q.cp];
        if (Math.hypot(p.x - c.x, p.z - c.z) < st.r) {
          this.audio.sfx('pickup');
          q.cp += 1;
          if (q.cp >= n) {
            this.sideObjCur = obj;
            this.completeSideQuest();
            return;
          }
          this.hud.toast(`Checkpoint ${q.cp}/${n - 1}!`, 1.3);
        }
      }
    }
    this.sideObjCur = obj;
    this.sideMarkers.set(mk);
    this.hud.setSideQuest(`${q.def.gig ? '🎲 GIG' : '🎯 SIDE'} · ${q.def.title}`, obj);
  }

  /* ================= GAMEPLAY (state === 'playing') ================= */
  private gameplay(dt: number, hitPhase: boolean): void {
    const p = this.player;

    // slow regen
    if (p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + 2.2 * dt);

    // weapons (on foot)
    if (!p.inVehicle) {
      if (this.input.consume('reload')) this.weapons.startReload();
      if (this.input.consume('swap')) this.weapons.cycle();
      if (this.input.consume('w1')) this.weapons.select('fists');
      if (this.input.consume('w2')) this.weapons.select('pistol');
      if (this.input.consume('w3')) this.weapons.select('smg');
      if (this.input.consume('w4')) this.weapons.select('shotgun');
      const def = this.weapons.def();
      const pressed = this.input.consume('fire');
      if (def.id === 'fists') {
        this.aimLock = null;
        this.aimLockPrev = null;
        p.lockRate = 0;
        if (pressed) p.startPunch();
      } else {
        this.updateAimAssist(this.input.aimHeld);
        if (def.auto ? this.input.fireHeld || pressed : pressed) this.fireWeapon();
      }
    } else {
      this.aimLock = null;
      this.aimLockPrev = null;
      p.lockRate = 0;
      for (const a of ['fire', 'reload', 'swap', 'w1', 'w2', 'w3', 'w4'] as const) this.input.consume(a);
    }

    // punch
    if (this.input.consume('punch') && !p.inVehicle) p.startPunch();

    if (hitPhase && !this.swingOn) {
      this.swingOn = true;
      this.resolveSwing();
    } else if (!hitPhase) {
      this.swingOn = false;
    }

    // death / respawn
    if (p.hp <= 0) {
      p.hp = p.maxHp;
      if (this.mIdx === 3 && this.mStage === 1) this.goons.forEach((g) => g.activate());
      p.placeAt(POI.spawn.x, POI.spawn.z, POI.spawn.yaw);
      this.invulnT = 2.5;
      this.hud.toast('Sheru Bhai phir se khade ho gaye! 💪', 2.2);
      this.audio.sfx('pickup');
    }

    // mission + prompts
    this.curPrompt = null;
    this.promptDist = 1e9;
    this.updateMission(dt);
    this.updateSideQuest(dt);

    if (!this.curPrompt) {
      if (p.inVehicle && p.riding) {
        this.curPrompt = { text: `${p.riding.def.name} se utro`, action: () => p.dismount() };
      } else if (!p.inVehicle) {
        const v = p.nearestVehicle();
        if (v) {
          this.curPrompt = {
            text: `${v.def.name} chalao`,
            action: () => {
              if (p.tryMount(v)) {
                this.hud.toast(`🏁 ${v.def.name} — ${v.def.tag}`, 1.8);
              }
            },
          };
        }
      }
    }
    this.hud.setPrompt(this.curPrompt ? this.curPrompt.text : null);
    if (this.input.consume('interact')) {
      const act = this.curPrompt;
      if (act) act.action();
    }
  }

  private consider(x: number, z: number, radius: number, text: string, action: () => void): void {
    const d = Math.hypot(this.player.x - x, this.player.z - z);
    if (d < radius && d < this.promptDist) {
      this.promptDist = d;
      this.curPrompt = { text, action };
    }
  }

  private resolveSwing(): void {
    const p = this.player;
    const fx = Math.sin(p.yaw);
    const fz = Math.cos(p.yaw);
    for (const g of this.allGoons()) {
      if (g.state !== 'chase') continue;
      const dx = g.x - p.x;
      const dz = g.z - p.z;
      const d = Math.hypot(dx, dz) || 0.0001;
      if (d > 2.6) continue;
      const dot = (dx * fx + dz * fz) / d;
      if (dot < 0.2) continue;
      this.hitGoon(g, dx / d, dz / d, 1, 10);
    }
    for (const c of this.city.peds) {
      if (c.state !== 'walk' || !c.rig.root.visible) continue;
      const dx = c.x - p.x;
      const dz = c.z - p.z;
      const d = Math.hypot(dx, dz) || 0.0001;
      if (d > 2.4) continue;
      const dot = (dx * fx + dz * fz) / d;
      if (dot < 0.2) continue;
      this.hitPed(c, dx / d, dz / d);
    }
  }

  /* ================= WEAPONS ================= */
  private selectWeapon(id: WeaponId): void {
    if (this.player.inVehicle) return;
    this.weapons.select(id);
  }

  /**
   * GTA-style lock-on: picks the goon closest to the aim cone and steers the aim camera
   * onto it while the mouse rests. Aiming uses a wide cone, hip-fire a narrow one.
   */
  private updateAimAssist(aimHeld: boolean): void {
    const p = this.player;
    const def = this.weapons.def();
    p.aimRay(this.tmpOrigin, this.tmpDir);
    const px = this.tmpOrigin.x;
    const py = this.tmpOrigin.y;
    const pz = this.tmpOrigin.z;
    const fx = -Math.sin(p.camYaw);
    const fz = -Math.cos(p.camYaw);
    const sticky = this.aimLockPrev && this.aimLockPrev.state === 'chase' && this.aimLockPrev.rig.root.visible ? this.aimLockPrev : null;
    const locked = aimHeld || this.firePoseT > 0;
    const cosCone = Math.cos(locked ? 0.62 : 0.3);
    let best: Goon | null = null;
    let bestScore = Infinity;
    for (const g of this.allGoons()) {
      if (g.state !== 'chase' || !g.rig.root.visible) continue;
      const dx = g.x - px;
      const dz = g.z - pz;
      const d = Math.hypot(dx, dz);
      if (d < 1.2 || d > def.lockRange + (g === sticky ? 5 : 0)) continue;
      const dot = (dx * fx + dz * fz) / d;
      if (dot < (g === sticky ? 0.8 : cosCone)) continue;
      const score = Math.acos(Math.min(1, dot)) + d * 0.012 - (g === sticky ? 0.22 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = g;
      }
    }
    this.aimLock = best;
    this.aimLockPrev = best;
    if (!best) {
      p.lockRate = 0;
      return;
    }
    const dx = best.x - px;
    const dz = best.z - pz;
    const d = Math.hypot(dx, dz) || 1;
    p.lockYaw = Math.atan2(-dx, -dz);
    p.lockPitch = clamp(Math.atan2(py - GOON_CHEST_Y, d), -0.3, 0.6);
    p.lockRate = aimHeld ? 14 : this.firePoseT > 0 ? 9 : 0;
  }

  private fireWeapon(): void {
    const p = this.player;
    const req = this.weapons.requestShot();
    if (req === 'empty') {
      this.hud.toast('Ammo khatam! Q se Turban Slap lagao — goon giro toh ammo bonus milega', 2);
      return;
    }
    if (!req) return;
    const def: WeaponDef = req;
    this.firePoseT = FIRE_POSE_TIME;
    const origin = this.tmpOrigin;
    const dir = this.tmpDir;
    p.aimRay(origin, dir);
    // locked target: the shot homes onto its chest; otherwise it follows the crosshair ray
    const lock = this.aimLock;
    if (lock && lock.state === 'chase') {
      dir.set(lock.x - origin.x, GOON_CHEST_Y - origin.y, lock.z - origin.z).normalize();
    }
    const aimYaw = Math.atan2(dir.x, dir.z);
    p.yaw = aimYaw;
    p.rig.root.rotation.y = aimYaw;
    const muzzle = this.weapons.muzzlePos(this.tmpMuzzle);
    this.weapons.flashAt(muzzle);
    for (let i = 0; i < def.pellets; i++) {
      this.spreadDir(dir, def.spread, this.tmpSpread);
      this.fireRay(def, origin, this.tmpSpread, muzzle);
    }
    p.kickPitch(def.recoil * 0.16);
  }

  /** Applies yaw/pitch spread (radians) to a unit direction. */
  private spreadDir(base: THREE.Vector3, spread: number, out: THREE.Vector3): THREE.Vector3 {
    if (spread <= 0) return out.copy(base);
    const yaw = Math.atan2(base.x, base.z) + (Math.random() - 0.5) * 2 * spread;
    const pitch = Math.asin(clamp(base.y, -1, 1)) + (Math.random() - 0.5) * 1.5 * spread;
    const cp = Math.cos(pitch);
    return out.set(Math.sin(yaw) * cp, Math.sin(pitch), Math.cos(yaw) * cp);
  }

  /** 3D hitscan from the shoulder along the aim ray; pads colliders are still 2D boxes. */
  private fireRay(def: WeaponDef, origin: THREE.Vector3, dir: THREE.Vector3, muzzle: THREE.Vector3): void {
    const ox = origin.x;
    const oy = origin.y;
    const oz = origin.z;
    const dx = dir.x;
    const dy = dir.y;
    const dz = dir.z;
    let bestT = def.range;
    let target: Goon | null = null;
    let pedTarget: Ped | null = null;
    let wall = false;
    let ground = false;
    if (dy < -0.0001) {
      const tg = -oy / dy;
      if (tg > 0 && tg < bestT) {
        bestT = tg;
        ground = true;
      }
    }
    for (const g of this.allGoons()) {
      if (g.state === 'ko' || !g.rig.root.visible) continue;
      const tc = raySphere(ox, oy, oz, dx, dy, dz, g.x, GOON_CHEST_Y, g.z, GOON_CHEST_R);
      if (tc >= 0 && tc < bestT) {
        bestT = tc;
        target = g;
        pedTarget = null;
        wall = false;
        ground = false;
      }
      const th = raySphere(ox, oy, oz, dx, dy, dz, g.x, GOON_HEAD_Y, g.z, GOON_HEAD_R);
      if (th >= 0 && th < bestT) {
        bestT = th;
        target = g;
        pedTarget = null;
        wall = false;
        ground = false;
      }
    }
    for (const c of this.city.peds) {
      if (c.state !== 'walk' || !c.rig.root.visible) continue;
      const tc = raySphere(ox, oy, oz, dx, dy, dz, c.x, PED_CHEST_Y, c.z, PED_CHEST_R);
      if (tc >= 0 && tc < bestT) {
        bestT = tc;
        target = null;
        pedTarget = c;
        wall = false;
        ground = false;
      }
      const th = raySphere(ox, oy, oz, dx, dy, dz, c.x, PED_HEAD_Y, c.z, PED_HEAD_R);
      if (th >= 0 && th < bestT) {
        bestT = th;
        target = null;
        pedTarget = c;
        wall = false;
        ground = false;
      }
    }
    for (const c of this.city.colliders) {
      const t = rayAABB(ox, oz, dx, dz, c, bestT);
      if (t >= bestT) continue;
      // camera squeezed inside a thin prop: ignore it instead of blocking point-blank shots
      if (t < 0.5 && ox > c.minX && ox < c.maxX && oz > c.minZ && oz < c.maxZ) continue;
      if (oy + dy * t < 3.6) {
        bestT = t;
        target = null;
        pedTarget = null;
        wall = true;
        ground = false;
      }
    }
    const hx = ox + dx * bestT;
    const hy = oy + dy * bestT;
    const hz = oz + dz * bestT;
    this.weapons.tracer(muzzle, this.tmpEnd.set(hx, hy, hz));

    if (target) {
      if (target.state === 'idle') target.activate();
      const hl = Math.hypot(dx, dz) || 1;
      const ko = this.hitGoon(target, dx / hl, dz / hl, 1, def.knock);
      this.weapons.spark(hx, hy, hz, 0xff9c6b);
      this.hud.hitmark(ko);
    } else if (pedTarget) {
      const hl = Math.hypot(dx, dz) || 1;
      const ko = this.hitPed(pedTarget, dx / hl, dz / hl);
      this.weapons.spark(hx, hy, hz, 0xff9c6b);
      this.hud.hitmark(ko);
    } else if (wall) {
      this.weapons.spark(hx, hy, hz, 0xffe08a);
    } else if (ground) {
      this.weapons.spark(hx, 0.08, hz, 0xd8c3a0);
    }
  }

  /** Applies a hit to a goon and handles KO rewards + mission counting. Returns true on KO. */
  private hitGoon(g: Goon, dirX: number, dirZ: number, dmg: number, kb: number): boolean {
    if (g.state !== 'chase') return false;
    const ko = g.takeHit(dirX, dirZ, dmg, kb);
    if (!ko) {
      this.audio.sfx('hit');
      return false;
    }
    this.audio.sfx('cash');
    this.money += GOON_REWARD;
    this.hud.setMoney(this.money, true);
    this.weapons.addReserve(6);
    const missionGoon = this.mIdx === 3 && this.mStage === 1 && this.goons.includes(g);
    if (missionGoon) {
      const md = this.md as { ko: number };
      md.ko += 1;
      if (md.ko >= 3) {
        this.mStage = 2;
        this.hud.toast('Teeno goons down! Ab bulldozer ka RED button dabao.', 2.6);
        this.audio.sfx('deliver');
      } else {
        this.hud.toast(`Goon down (${md.ko}/3)! + Ĝ$${GOON_REWARD}`, 1.8);
      }
    } else if (this.questGoons.includes(g)) {
      const md = this.md as { kills?: number; killTarget?: number };
      if (md.killTarget && md.killTarget > 0) {
        md.kills = (md.kills ?? 0) + 1;
        this.hud.toast(`Goon down (${md.kills}/${md.killTarget})! + Ĝ$${GOON_REWARD}`, 1.8);
      } else {
        this.hud.toast(`Goon down! + Ĝ$${GOON_REWARD} · Ammo bonus`, 1.8);
      }
    } else if (this.sideGoons.includes(g)) {
      const q = this.sideQuest;
      const st = q ? q.def.steps[q.step] : null;
      if (q && st && st.kind === 'kill' && q.goonsOn) {
        q.kills += 1;
        this.hud.toast(`Goon down (${q.kills}/${st.count})! + Ĝ$${GOON_REWARD}`, 1.8);
      } else {
        this.hud.toast(`Goon down! + Ĝ$${GOON_REWARD} · Ammo bonus`, 1.8);
      }
    } else {
      this.hud.toast(`Goon down! + Ĝ$${GOON_REWARD} · Ammo bonus`, 1.8);
    }
    this.save();
    return true;
  }

  /** Knocks down a random pedestrian for cash. Returns true on KO. */
  private hitPed(ped: Ped, dirX: number, dirZ: number): boolean {
    if (!this.city.hitPed(ped, dirX, dirZ)) return false;
    this.audio.sfx('cash');
    this.money += PED_REWARD;
    this.hud.setMoney(this.money, true);
    this.hud.toast(`Banda down! + Ĝ$${PED_REWARD}`, 1.6);
    this.save();
    return true;
  }

  /** Crosshair mode + red lock brackets around the locked goon. */
  private updateAimUi(active: boolean): void {
    const p = this.player;
    if (!active || p.inVehicle || !this.weapons.isGun) {
      this.hud.setCrosshair('hidden');
      this.hud.setLockBox(null, 0, 0, 0);
      return;
    }
    const aiming = this.input.aimHeld || this.firePoseT > 0;
    if (!aiming) {
      this.hud.setCrosshair('hidden');
      this.hud.setLockBox(null, 0, 0, 0);
      return;
    }
    const g = this.aimLock;
    const locked = !!g && g.state === 'chase';
    this.hud.setCrosshair(locked ? 'locked' : 'aim');
    if (!locked || !g) {
      this.hud.setLockBox(null, 0, 0, 0);
      return;
    }
    const cam = this.camera;
    cam.updateMatrixWorld();
    cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    this.tmpVec.set(g.x, GOON_CHEST_Y, g.z).project(cam);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const sx = (this.tmpVec.x * 0.5 + 0.5) * w;
    const sy = (-this.tmpVec.y * 0.5 + 0.5) * h;
    const d = Math.max(1, Math.hypot(g.x - cam.position.x, g.z - cam.position.z));
    const pxPerM = h * 0.5 / (Math.tan((cam.fov * Math.PI) / 360) * d);
    this.hud.setLockBox(sx, sy, clamp(pxPerM * 1.25, 34, 220), clamp(pxPerM * GOON_HEIGHT, 46, 320));
  }

  /* ================= STREET GOONS (free roam) ================= */
  private spawnStreetGoons(): void {
    for (let i = 0; i < this.streetGoons.length; i++) {
      this.streetGoons[i].respawn();
      this.streetRespawn[i] = -1;
    }
  }

  private hideStreetGoons(): void {
    for (let i = 0; i < this.streetGoons.length; i++) {
      this.streetGoons[i].deactivate();
      this.streetRespawn[i] = -1;
    }
  }

  private updateStreetGoons(dt: number): void {
    if (this.mIdx !== 0 || this.completed < 3) return;
    const p = this.player;
    for (let i = 0; i < this.streetGoons.length; i++) {
      const g = this.streetGoons[i];
      if (g.state === 'idle' && g.rig.root.visible) {
        if (Math.hypot(g.x - p.x, g.z - p.z) < 14) g.activate();
      } else if (g.state === 'ko' && !g.rig.root.visible) {
        if (this.streetRespawn[i] < 0) {
          this.streetRespawn[i] = 11;
        } else {
          this.streetRespawn[i] -= dt;
          if (this.streetRespawn[i] <= 0) {
            g.respawn();
            this.streetRespawn[i] = -1;
          }
        }
      }
    }
  }

  /* ================= MISSIONS ================= */
  private startMission(n: number): void {
    this.mIdx = n;
    this.mStage = 0;
    this.markers.set([]);
    this.hud.setTimer(null);
    this.racePts = [];
    if (n === 1) this.md = { oggy: false, sharma: false };
    else if (n === 2) this.md = { timer: 0 };
    else if (n === 3) {
      this.md = { ko: 0, bulldozeT: -1 };
      this.resetGoons();
    } else if (n >= 4) {
      this.md = { kills: 0, killTarget: 0, timer: 0, cp: 0, x: 0, z: 0, bx: 0, bz: 0, cx: 0, cz: 0 };
      if (n === 4) this.setSpot('x', -170, -170);
      else if (n === 5) {
        this.setSpot('x', 76, -186);
        this.setSpot('b', 170, -189);
      } else if (n === 6) {
        this.setSpot('x', 170, -46);
        this.setSpot('b', 170, 50);
        this.setSpot('c', -180, 182);
      } else if (n === 7) {
        this.setSpot('x', -56, 193);
        this.setSpot('b', -171, -60);
      } else if (n === 8) this.setSpot('x', -171, -60);
      else if (n === 9) {
        this.setSpot('x', -180, 182);
        this.racePts = [this.clearNear(-112, 112, 1.5), this.clearNear(-112, -40, 1.5), this.clearNear(-56, -188, 1.5)];
      } else if (n === 10) this.setSpot('x', -176, 30);
      else if (n === 11) this.setSpot('x', 56, 171);
      else if (n === 12) this.setSpot('x', -2, -6);
    }
  }

  private resetGoons(): void {
    for (const g of this.goons) g.deactivate();
  }

  /** Clear spot near (x, z) for mission targets; far-outskirts points (beach) are used as-is. */
  private clearNear(x: number, z: number, margin = 1.4): { x: number; z: number } {
    if (Math.abs(x) > WORLD.bound - 4 || Math.abs(z) > WORLD.bound - 4 || x > WORLD.waterX - 3.5) return { x, z };
    return this.findClearSpot(x, z, margin) ?? { x, z };
  }

  private setSpot(prefix: 'x' | 'b' | 'c', tx: number, tz: number): void {
    const s = this.clearNear(tx, tz, 1.5);
    const kx = prefix === 'x' ? 'x' : prefix === 'b' ? 'bx' : 'cx';
    const kz = prefix === 'x' ? 'z' : prefix === 'b' ? 'bz' : 'cz';
    this.md[kx] = s.x;
    this.md[kz] = s.z;
  }

  private ringSpots(cx: number, cz: number, n: number, rad: number): { x: number; z: number }[] {
    const out: { x: number; z: number }[] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.5;
      out.push(this.clearNear(cx + Math.cos(a) * rad, cz + Math.sin(a) * rad, 0.9));
    }
    return out;
  }

  /** Places the shared quest-goon pool (hidden goons are deactivated). */
  private spawnQuestGoons(spots: { x: number; z: number }[]): void {
    for (let i = 0; i < this.questGoons.length; i++) {
      const g = this.questGoons[i];
      if (i < spots.length) g.activateAt(spots[i].x, spots[i].z);
      else g.deactivate();
    }
  }

  private liveQuestGoonMarkers(): MarkerSpec[] {
    const mk: MarkerSpec[] = [];
    for (const g of this.questGoons) if (g.state === 'chase') mk.push({ x: g.x, z: g.z, color: COL_GOON });
    return mk;
  }

  private spawnSideGoons(spots: { x: number; z: number }[]): void {
    for (let i = 0; i < this.sideGoons.length; i++) {
      const g = this.sideGoons[i];
      if (i < spots.length) g.activateAt(spots[i].x, spots[i].z);
      else g.deactivate();
    }
  }

  private updateMission(dt: number): void {
    const p = this.player;
    switch (this.mIdx) {
      case 1: {
        const md = this.md as { oggy: boolean; sharma: boolean };
        if (this.mStage === 0) {
          this.hud.setMission('Chai, Tapri aur Turban', 'Tapri se chai pickup karo');
          this.markers.set([{ x: POI.tapriFront.x, z: POI.tapriFront.z, color: COL_GOLD }]);
          this.consider(POI.tapriFront.x, POI.tapriFront.z, 3.2, 'Chai pickup karo', () => {
            this.audio.sfx('pickup');
            this.hud.toast('Kadak chai haath mein! 🔥 Ab Oggy aur Sharma ji ko pilao.', 2.6);
            this.mStage = 1;
          });
        } else if (this.mStage === 1) {
          const n = (md.oggy ? 1 : 0) + (md.sharma ? 1 : 0);
          this.hud.setMission(
            'Chai, Tapri aur Turban',
            `Chai pilao (${n}/2) — Hakla Oggy ${md.oggy ? '✅' : '⬜'} · Sharma Ji ${md.sharma ? '✅' : '⬜'}`
          );
          const mk: MarkerSpec[] = [];
          if (!md.oggy) mk.push({ x: POI.oggy.x, z: POI.oggy.z, color: COL_OGGY });
          if (!md.sharma) mk.push({ x: POI.sharma.x, z: POI.sharma.z, color: COL_SHARMA });
          this.markers.set(mk);
          const afterChai = () => {
            if (md.oggy && md.sharma && this.mStage === 1) {
              this.mStage = 2;
              this.hud.toast('Dono ko chai mil gayi! Papa Jack ke paas jao.', 2.4);
            }
          };
          if (!md.oggy) {
            this.consider(POI.oggy.x, POI.oggy.z, 2.9, 'Oggy ko chai do', () => {
              this.audio.sfx('deliver');
              md.oggy = true;
              this.openDialogue(
                [{ speaker: 'Hakla Oggy', text: 'C-c-chai! O-o-oggy ko c-c-chai mil gayi! Thank you S-s-sheru bhai!' }],
                afterChai
              );
            });
          }
          if (!md.sharma) {
            this.consider(POI.sharma.x, POI.sharma.z, 2.9, 'Sharma ji ko chai do', () => {
              this.audio.sfx('deliver');
              md.sharma = true;
              this.openDialogue(
                [{ speaker: 'Sharma Ji', text: 'Wah beta! Ekdum kadak chai. Ghop Ghop City ki sabse acchi chai — pakka.' }],
                afterChai
              );
            });
          }
        } else if (this.mStage === 2) {
          this.hud.setMission('Chai, Tapri aur Turban', 'Papa Jack ko report karo');
          this.markers.set([{ x: POI.papaJack.x, z: POI.papaJack.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(POI.papaJack.x, POI.papaJack.z, 3.7, 'Papa Jack se baat karo', () => {
              this.openDialogue(
                [
                  { speaker: 'Papa Jack', text: 'Sheru! Chai ki khushboo poore Chowk mein pahunch gayi.' },
                  { speaker: 'Papa Jack', text: 'Yeh chai sirf chai nahi, beta... yeh Ghop Ghop City ka nasha hai.' },
                  { speaker: 'Papa Jack', text: 'Rakh yeh 250 Ghop Ghop Dollars. Aur haan — turban sambhal ke rakhna!' },
                ],
                () => this.passMission(250, 'Papa Jack', 1, () => this.startMission(2))
              );
            });
          }
        }
        break;
      }

      case 2: {
        const md = this.md as { timer: number };
        if (this.mStage === 0) {
          this.hud.setMission('Ghop Ghop Express', 'Hakla Oggy se baat karo');
          this.markers.set([{ x: POI.oggy.x, z: POI.oggy.z, color: COL_OGGY }]);
          if (!p.inVehicle) {
            this.consider(POI.oggy.x, POI.oggy.z, 2.9, 'Oggy se baat karo', () => {
              this.openDialogue(
                [
                  { speaker: 'Hakla Oggy', text: 'S-s-sheru b-b-bhai! E-ek urgent d-d-delivery hai!' },
                  { speaker: 'Hakla Oggy', text: 'Ghotam P-port pe customer ka s-s-samaan pahunchana hai. K-koi bhi gaadi le jao!' },
                  { speaker: 'Hakla Oggy', text: '45 s-second mein pahunch jao... p-p-please j-j-jaldi karo!' },
                ],
                () => {
                  this.mStage = 1;
                  this.hud.toast('Koi bhi gaadi pakdo aur Ghotam Port bhaago!', 2.4);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          this.hud.setMission('Ghop Ghop Express', 'Gaadi pakdo — bike plaza mein khadi hai');
          this.markers.set([{ x: POI.bike.x, z: POI.bike.z, color: 0x2fd6c8 }]);
          if (p.inVehicle) {
            this.mStage = 2;
            md.timer = 45;
            this.hud.toast('⏱ 45 second! Ghotam Port ki taraf bhaag!', 2.4);
            this.audio.sfx('jump');
          }
        } else if (this.mStage === 2) {
          md.timer -= dt;
          if (md.timer <= 0) {
            md.timer = 45;
            this.hud.toast('⏱ Time out! Naya 45s ka chance — jaldi bhaag!', 2.4);
            this.audio.sfx('hurt');
          }
          this.hud.setMission('Ghop Ghop Express', 'Ghotam Port pe delivery do');
          this.hud.setTimer(md.timer);
          this.markers.set([{ x: POI.portDeliver.x, z: POI.portDeliver.z, color: COL_GOLD }]);
          this.consider(POI.portDeliver.x, POI.portDeliver.z, 5.0, 'Delivery do', () => {
            this.openDialogue(
              [{ speaker: 'Port Customer', text: 'Aa gaya s-samaan! Ghotam Port ka naya record — time se pehle!' }],
              () => {
                this.hud.setTimer(null);
                this.passMission(400, 'Hakla Oggy', 2, () => this.startMission(3));
              }
            );
          });
        }
        break;
      }

      case 3: {
        const md = this.md as { ko: number; bulldozeT: number };
        if (this.mStage === 0) {
          this.hud.setMission('Bulldozer Go Brrr', 'Papa Jack se baat karo');
          this.markers.set([{ x: POI.papaJack.x, z: POI.papaJack.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(POI.papaJack.x, POI.papaJack.z, 3.7, 'Papa Jack se baat karo', () => {
              this.openDialogue(
                [
                  { speaker: 'Papa Jack', text: 'Sheru! Bad news. Yogi Zi ka bulldozer Chai Chowk ki taraf aa raha hai!' },
                  {
                    speaker: 'Radio',
                    text: '...Yeh Yogi Zi ka bulldozer hai. Illegal construction? Bilkul allowed. Chai Chowk jaldi hi parking lot banega. Ghar jaao, beta.',
                  },
                  { speaker: 'Hakla Oggy', text: 'S-s-sheru b-b-bhai! B-b-bulldozer aa g-g-gaya! T-t-teen goons bhi saath hain!' },
                  { speaker: 'Papa Jack', text: 'Pehle teen goons ko Turban Slap (F) ya goli (LMB / FIRE) se giro. Phir bulldozer ka RED button daba dena.' },
                ],
                () => {
                  this.mStage = 1;
                  md.ko = 0;
                  this.goons.forEach((g) => g.activate());
                  this.audio.sfx('hit');
                  this.hud.toast('Goons aa gaye! Goli: LMB / FIRE · Slap: F', 2.6);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          this.hud.setMission('Bulldozer Go Brrr', `Goons ko Turban Slap ya goli do (${md.ko}/3)`);
          const mk: MarkerSpec[] = [];
          for (const g of this.goons) {
            if (g.state === 'chase') mk.push({ x: g.x, z: g.z, color: COL_GOON });
          }
          this.markers.set(mk);
        } else if (this.mStage === 2) {
          this.hud.setMission('Bulldozer Go Brrr', 'Bulldozer ka RED button dabao');
          this.markers.set([{ x: POI.bulldozer.x, z: POI.bulldozer.z, color: COL_RED }]);
          this.consider(POI.bulldozer.x, POI.bulldozer.z, 5.4, 'RED button dabao', () => {
            this.audio.sfx('click');
            this.removeBulldozerCollider();
            this.openDialogue(
              [{ speaker: 'Bulldozer', text: 'BEEP BEEP! Yogi Zi order cancel. Reverse gear: ON. Ghop Ghop!' }],
              () => {
                this.markers.set([]);
                md.bulldozeT = 0;
                this.mStage = 3;
                this.audio.sfx('jump');
                this.hud.toast('Bulldozer bhaag raha hai! 😂', 2.2);
              }
            );
          });
        } else if (this.mStage === 3) {
          md.bulldozeT += dt;
          this.hud.setMission('Bulldozer Go Brrr', 'Dekho bulldozer kahan bhaag raha hai...');
          this.slideBulldozer(md.bulldozeT);
          if (md.bulldozeT >= 3.6) {
            this.city.bulldozer.root.visible = false;
            this.mStage = 4;
            this.passMission(600, 'Papa Jack', 3, () => this.finishAct1());
          }
        }
        break;
      }

      /* ---------- ACT 2 ---------- */
      case 4: {
        const md = this.md as { kills: number; killTarget: number; x: number; z: number };
        if (this.mStage === 0) {
          this.hud.setMission('Duck City Audit', p.inVehicle ? 'Duck City pahuncho — gaadi se utro' : 'Doanld Duck ke office pahuncho — Duck City');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(md.x, md.z, 7, 'Doanld Duck se milo', () => {
              this.openDialogue(
                [
                  { speaker: 'Doanld Duck', text: 'Sheru! Doanld Duck bol raha hoon. You are hired! ...matlab, tumse kaam karwana hai.' },
                  { speaker: 'Doanld Duck', text: 'Mere Duck City tower pe teen goons ghus gaye hain. Fired karo sabko!' },
                  { speaker: 'Sheru Bhai', text: 'Duck City ka audit? Sheru Bhai ke liye yeh sirf warm-up hai.' },
                ],
                () => {
                  this.spawnQuestGoons(this.ringSpots(md.x, md.z, 3, 7));
                  md.kills = 0;
                  md.killTarget = 3;
                  this.mStage = 1;
                  this.audio.sfx('hit');
                  this.hud.toast('Goons aa gaye! Goli: LMB / FIRE · Slap: F', 2.6);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          this.hud.setMission('Duck City Audit', `Duck City ke goons ko giro (${md.kills}/3)`);
          this.markers.set(this.liveQuestGoonMarkers());
          if (md.kills >= md.killTarget) {
            md.killTarget = 0;
            this.spawnQuestGoons([]);
            this.mStage = 2;
            this.openDialogue(
              [{ speaker: 'Doanld Duck', text: 'Duck City saaf! You are hired... matlab, promoted! Rakh lo 500 Ghop Ghop Dollars.' }],
              () => this.passMission(500, 'Doanld Duck', 4, () => this.startMission(5))
            );
          }
        }
        break;
      }

      case 5: {
        const md = this.md as { timer: number; x: number; z: number; bx: number; bz: number };
        if (this.mStage === 0) {
          this.hud.setMission('TuskX Test Drive', 'TuskX Rocket Nagar pahuncho');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          this.consider(md.x, md.z, 8, 'Elon Rusk ka call lo', () => {
            this.openDialogue(
              [
                { speaker: 'Elon Rusk', text: 'Sheru! TuskX Robo-taxi prototype Gigafactory le jaana hai — Mars pe launch se pehle test drive.' },
                { speaker: 'Elon Rusk', text: 'Gaadi mein baitho aur 35 second mein Gigafactory pahuncho. Late hue toh launch postponed!' },
              ],
              () => {
                md.timer = 35;
                this.mStage = 1;
                this.audio.sfx('jump');
                this.hud.toast('⏱ 35 second! Gaadi pakdo aur Gigafactory bhaago!', 2.6);
              }
            );
          });
        } else if (this.mStage === 1) {
          let obj = 'Gaadi pakdo — timer gaadi mein baithte hi shuru hoga';
          this.hud.setTimer(null);
          if (p.inVehicle) {
            md.timer -= dt;
            if (md.timer <= 0) {
              md.timer = 35;
              this.hud.toast('⏱ Time out! Naya 35s ka chance — jaldi bhaag!', 2.4);
              this.audio.sfx('hurt');
            }
            obj = `Robo-taxi Gigafactory le jao — ⏱ ${Math.ceil(md.timer)}s`;
            this.hud.setTimer(md.timer);
          }
          this.hud.setMission('TuskX Test Drive', obj);
          this.markers.set([{ x: md.bx, z: md.bz, color: COL_GOLD }]);
          this.consider(md.bx, md.bz, 9, 'Prototype Gigafactory pe drop karo', () => {
            this.hud.setTimer(null);
            this.openDialogue(
              [{ speaker: 'Elon Rusk', text: 'Test drive successful! Ab yeh Robo-taxi Mars pe chalegi... ya Mars pe bhi traffic jam hoga. Rakh lo 600 Ghop Ghop Dollars!' }],
              () => this.passMission(600, 'Elon Rusk', 5, () => this.startMission(6))
            );
          });
        }
        break;
      }

      case 6: {
        const md = this.md as { x: number; z: number; bx: number; bz: number; cx: number; cz: number; timer: number };
        if (this.mStage === 0) {
          this.hud.setMission('Ghotam Port Heist', 'Ghotam Port (Cargo Docks) pahuncho');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          this.consider(md.x, md.z, 8, 'Ghotam Adani se baat karo', () => {
            this.openDialogue(
              [
                { speaker: 'Ghotam Adani', text: 'Sheru Bhai! Ghotam Port ka ek container warehouse mein hai — Suckercuck Colony pahunchna chahiye.' },
                { speaker: 'Ghotam Adani', text: 'Container uthao aur 60 second mein Suckercuck pahuncha do. Late hue toh demurrage lagega!' },
              ],
              () => {
                this.mStage = 1;
                this.audio.sfx('jump');
                this.hud.toast('Container Port ke warehouse mein hai — wahan se uthao!', 2.4);
              }
            );
          });
        } else if (this.mStage === 1) {
          this.hud.setMission('Ghotam Port Heist', 'Port warehouse se container uthao');
          this.markers.set([{ x: md.bx, z: md.bz, color: COL_GOLD }]);
          this.consider(md.bx, md.bz, 7, 'Container uthao', () => {
            this.audio.sfx('pickup');
            md.timer = 60;
            this.mStage = 2;
            this.audio.sfx('jump');
            this.hud.toast('Container utha liya! Ab Suckercuck Colony — ⏱ 60 second!', 2.6);
          });
        } else if (this.mStage === 2) {
          md.timer -= dt;
          if (md.timer <= 0) {
            md.timer = 60;
            this.hud.toast('⏱ Time out! Naya 60s ka chance — jaldi bhaag!', 2.4);
            this.audio.sfx('hurt');
          }
          this.hud.setMission('Ghotam Port Heist', `Container Suckercuck Colony pahunchao — ⏱ ${Math.ceil(md.timer)}s`);
          this.hud.setTimer(md.timer);
          this.markers.set([{ x: md.cx, z: md.cz, color: COL_GOLD }]);
          this.consider(md.cx, md.cz, 9, 'Container drop karo', () => {
            this.hud.setTimer(null);
            this.openDialogue(
              [{ speaker: 'Ghotam Adani', text: 'Container time pe pahunch gaya! Ghotam Port ka naya record. Rakh lo 750 Ghop Ghop Dollars!' }],
              () => this.passMission(750, 'Ghotam Adani', 6, () => this.startMission(7))
            );
          });
        }
        break;
      }

      case 7: {
        const md = this.md as { kills: number; killTarget: number; x: number; z: number; bx: number; bz: number };
        if (this.mStage === 0) {
          this.hud.setMission('Sarkar Chowk Showdown', p.inVehicle ? 'Sarkar Chowk pahuncho — gaadi se utro' : 'Sarkar Chowk pahuncho — Yogi Zi ke goons');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(md.x, md.z, 8, 'Sarkar Chowk pahuncho', () => {
              this.openDialogue(
                [
                  { speaker: 'Radio', text: '...Yeh Yogi Zi ka elaan hai. Sarkar Chowk pe Vikas ko rokne ki koshish ho rahi hai.' },
                  { speaker: 'Yogi Zi', text: 'Chaar goons bhejo! Sheru Bhai ko dekho... aur uska turban bhi utaar lo!' },
                  { speaker: 'Sheru Bhai', text: 'Turban? Isse pehle ki tumhara Vikas shuru ho, tumhare goons khatam.' },
                ],
                () => {
                  this.spawnQuestGoons(this.ringSpots(md.x, md.z, 4, 8));
                  md.kills = 0;
                  md.killTarget = 4;
                  this.mStage = 1;
                  this.audio.sfx('hit');
                  this.hud.toast('Chaar goons aa gaye! Goli: LMB / FIRE · Slap: F', 2.6);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          this.hud.setMission('Sarkar Chowk Showdown', `Yogi Zi ke goons ko giro (${md.kills}/4)`);
          this.markers.set(this.liveQuestGoonMarkers());
          if (md.kills >= md.killTarget) {
            md.killTarget = 0;
            this.spawnQuestGoons([]);
            this.mStage = 2;
            this.audio.sfx('deliver');
            this.hud.toast('Chaar goons saaf! Ab yeh "vikas ka bill" Mota Mahal le jao.', 2.6);
          }
        } else if (this.mStage === 2) {
          this.hud.setMission('Sarkar Chowk Showdown', 'Yogi Zi ka "bill" Mota Mahal pahunchao');
          this.markers.set([{ x: md.bx, z: md.bz, color: COL_GOLD }]);
          this.consider(md.bx, md.bz, 8, 'Mota Bhai ko report karo', () => {
            this.openDialogue(
              [
                { speaker: 'Mota Bhai', text: 'Arre yeh toh Yogi Zi ka hisaab hai! Sarkar Chowk ka bill Mota Mahal mein? Nice.' },
                { speaker: 'Mota Bhai', text: 'Rakh lo 900 Ghop Ghop Dollars, beta. 6G ke naam pe!' },
              ],
              () => this.passMission(900, 'Mota Bhai', 7, () => this.startMission(8))
            );
          });
        }
        break;
      }

      case 8: {
        const md = this.md as { x: number; z: number; timer: number };
        if (this.mStage === 0) {
          this.hud.setMission('Mota Mahal 6G Launch', 'Mota Mahal pahuncho');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          this.consider(md.x, md.z, 8, 'Mota Bhai se milo', () => {
            this.openDialogue(
              [
                { speaker: 'Mota Bhai', text: 'Sheru beta! Mota Mahal ka 6G launch aaj hai — par gift box Chai Chowk ke tapri pe reh gaya!' },
                { speaker: 'Mota Bhai', text: 'Jaldi se uthao aur 38 second mein yahan laao. Mota Bhai ka time bahut keemti hai.' },
              ],
              () => {
                this.mStage = 1;
                this.audio.sfx('jump');
                this.hud.toast('Gift box Chai Chowk ke tapri pe hai — bhaago!', 2.4);
              }
            );
          });
        } else if (this.mStage === 1) {
          this.hud.setMission('Mota Mahal 6G Launch', 'Chai Chowk se gift box uthao');
          this.markers.set([{ x: POI.tapriFront.x, z: POI.tapriFront.z, color: COL_GOLD }]);
          this.consider(POI.tapriFront.x, POI.tapriFront.z, 4.5, 'Gift box uthao', () => {
            this.audio.sfx('pickup');
            md.timer = 38;
            this.mStage = 2;
            this.audio.sfx('jump');
            this.hud.toast('Gift box utha liya! Ab Mota Mahal — ⏱ 38 second!', 2.6);
          });
        } else if (this.mStage === 2) {
          md.timer -= dt;
          if (md.timer <= 0) {
            md.timer = 38;
            this.hud.toast('⏱ Time out! Naya 38s ka chance — jaldi bhaag!', 2.4);
            this.audio.sfx('hurt');
          }
          this.hud.setMission('Mota Mahal 6G Launch', `Gift box Mota Mahal pahunchao — ⏱ ${Math.ceil(md.timer)}s`);
          this.hud.setTimer(md.timer);
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          this.consider(md.x, md.z, 8, 'Gift box Mota Bhai ko do', () => {
            this.hud.setTimer(null);
            this.openDialogue(
              [{ speaker: 'Mota Bhai', text: '6G connect ho gaya! Launch successful! Rakh lo 1000 Ghop Ghop Dollars — Mota Bhai khush hai!' }],
              () => this.passMission(1000, 'Mota Bhai', 8, () => this.startMission(9))
            );
          });
        }
        break;
      }

      case 9: {
        const md = this.md as { x: number; z: number; timer: number; cp: number };
        const cps = this.racePts;
        if (this.mStage === 0) {
          this.hud.setMission('Suckercuck Data Drop', p.inVehicle ? 'Suckercuck Colony pahuncho — gaadi se utro' : 'Suckercuck Colony pahuncho');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(md.x, md.z, 8, 'Mark Suckercuck se baat karo', () => {
              this.openDialogue(
                [
                  { speaker: 'Mark Suckercuck', text: 'Sheru! Sabse bada data-drop Suckercuck se Nividiya Nagar jaana hai — Jensen Bhau ke paas.' },
                  { speaker: 'Mark Suckercuck', text: 'Start gate cross karte hi 60 second ka timer. Checkpoints cross karte hue Nividiya pahuncho — warna data leak!' },
                ],
                () => {
                  md.cp = 0;
                  md.timer = 60;
                  this.mStage = 1;
                  this.audio.sfx('jump');
                  this.hud.toast('Start gate (West Ring corner) pe pahuncho — phir ⏱ 60 second!', 2.6);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          if (md.cp === 0) {
            this.hud.setMission('Suckercuck Data Drop', 'Start gate pe pahuncho — phir ⏱ 60s timer');
            const mk: MarkerSpec[] = [];
            for (let i = 0; i < cps.length; i++) mk.push({ x: cps[i].x, z: cps[i].z, color: i === 0 ? COL_GOLD : COL_OGGY });
            this.markers.set(mk);
            const gate = cps[0];
            if (Math.hypot(p.x - gate.x, p.z - gate.z) < 11) {
              md.cp = 1;
              md.timer = 60;
              this.audio.sfx('jump');
              this.hud.toast('⏱ 60 second — GO! Nividiya ki taraf bhaago!', 2.2);
            }
          } else {
            md.timer -= dt;
            if (md.timer <= 0) {
              md.timer = 60;
              md.cp = 1;
              this.hud.toast('⏱ Time out! Checkpoint 1 se restart!', 2.4);
              this.audio.sfx('hurt');
            }
            const total = cps.length - 1;
            this.hud.setMission('Suckercuck Data Drop', `Data Nividiya pahunchao — checkpoint ${md.cp}/${total} — ⏱ ${Math.ceil(md.timer)}s`);
            this.hud.setTimer(md.timer);
            const mk: MarkerSpec[] = [];
            for (let i = md.cp; i < Math.min(cps.length, md.cp + 3); i++) mk.push({ x: cps[i].x, z: cps[i].z, color: i === md.cp ? COL_GOLD : COL_OGGY });
            this.markers.set(mk);
            const c = cps[md.cp];
            if (Math.hypot(p.x - c.x, p.z - c.z) < 11) {
              this.audio.sfx('pickup');
              md.cp += 1;
              if (md.cp >= cps.length) {
                this.hud.setTimer(null);
                this.mStage = 2;
                this.openDialogue(
                  [{ speaker: 'Jensen Bhau', text: 'Data mil gaya! Jensen Bhau ka naya model aur bhi tez chalega. Rakh lo 1200 Ghop Ghop Dollars — intelligence ka koi shortcut nahi hota!' }],
                  () => this.passMission(1200, 'Jensen Bhau', 9, () => this.startMission(10))
                );
              } else {
                this.hud.toast(`Checkpoint ${md.cp}/${total}!`, 1.3);
              }
            }
          }
        }
        break;
      }

      case 10: {
        const md = this.md as { kills: number; killTarget: number; x: number; z: number };
        if (this.mStage === 0) {
          this.hud.setMission('Vantara Zoo Breakout', p.inVehicle ? 'Bhot Mota Mahal pahuncho — gaadi se utro' : 'Bhot Mota Mahal pahuncho');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(md.x, md.z, 8, 'Bhot Mota Bhai se milo', () => {
              this.openDialogue(
                [
                  { speaker: 'Bhot Mota Bhai', text: 'Sheru beta! Vantara Vatika ke gate se teen goons ghus gaye hain — sher, hathi, sab dare hue hain!' },
                  { speaker: 'Sheru Bhai', text: 'Sheru Bhai hi asli sher hai. Main dekhta hoon.' },
                ],
                () => {
                  this.spawnQuestGoons(this.ringSpots(md.x, md.z, 3, 8));
                  md.kills = 0;
                  md.killTarget = 3;
                  this.mStage = 1;
                  this.audio.sfx('hit');
                  this.hud.toast('Goons aa gaye! Goli: LMB / FIRE · Slap: F', 2.6);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          this.hud.setMission('Vantara Zoo Breakout', `Vantara Vatika ke goons ko giro (${md.kills}/3)`);
          this.markers.set(this.liveQuestGoonMarkers());
          if (md.kills >= md.killTarget) {
            md.killTarget = 0;
            this.spawnQuestGoons([]);
            this.mStage = 2;
            this.openDialogue(
              [{ speaker: 'Bhot Mota Bhai', text: 'Zoo safe! Sher, hathi aur... mera wallet, sab khush hain. Rakh lo 1300 Ghop Ghop Dollars!' }],
              () => this.passMission(1300, 'Bhot Mota Bhai', 10, () => this.startMission(11))
            );
          }
        }
        break;
      }

      case 11: {
        const md = this.md as { kills: number; killTarget: number; x: number; z: number };
        if (this.mStage === 0) {
          this.hud.setMission('Stadium Siege', p.inVehicle ? 'Papa Jack se baat karo — gaadi se utro' : 'Papa Jack se baat karo');
          this.markers.set([{ x: POI.papaJack.x, z: POI.papaJack.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(POI.papaJack.x, POI.papaJack.z, 3.7, 'Papa Jack se baat karo', () => {
              this.openDialogue(
                [
                  { speaker: 'Papa Jack', text: 'Beta, bada problem! Ghop Cricket Stadium mein final match chal raha hai aur Yogi Zi ke goons stadium gher rahe hain.' },
                  { speaker: 'Radio', text: '...Stadium mein aaj ka final: Ghop XI vs Chai Chowk Challengers. Par ticket counter pe goons ka kabza hai!' },
                  { speaker: 'Papa Jack', text: 'Stadium jaao, goons ko giro aur match bachao. Ghop Ghop Dollars ka double bonus milega!' },
                ],
                () => {
                  this.mStage = 1;
                  this.audio.sfx('jump');
                  this.hud.toast('Ghop Cricket Stadium bhaago — goons wahi hain!', 2.4);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          this.hud.setMission('Stadium Siege', 'Ghop Cricket Stadium pahuncho');
          this.markers.set([{ x: md.x, z: md.z, color: COL_GOLD }]);
          this.consider(md.x, md.z, 9, 'Stadium pahuncho', () => {
            this.spawnQuestGoons(this.ringSpots(md.x, md.z, 4, 8));
            md.kills = 0;
            md.killTarget = 4;
            this.mStage = 2;
            this.audio.sfx('hit');
            this.hud.toast('Chaar goons stadium pe! Goli: LMB / FIRE · Slap: F', 2.6);
          });
        } else if (this.mStage === 2) {
          this.hud.setMission('Stadium Siege', `Stadium ke goons ko giro (${md.kills}/4)`);
          this.markers.set(this.liveQuestGoonMarkers());
          if (md.kills >= md.killTarget) {
            md.killTarget = 0;
            this.spawnQuestGoons([]);
            this.mStage = 3;
            this.openDialogue(
              [
                { speaker: 'Radio', text: '...Aur SIXER! Ghop XI jeet gayi! Stadium ke bahar goons saaf — Sheru Bhai ka shukriya!' },
                { speaker: 'Papa Jack', text: 'Stadium bach gaya, beta. Rakh lo 1600 Ghop Ghop Dollars. Ab ek aakhri kaam — Big Boss Club.' },
              ],
              () => this.passMission(1600, 'Papa Jack', 11, () => this.startMission(12))
            );
          }
        }
        break;
      }

      /* ---------- ACT 3 ---------- */
      case 12: {
        const md = this.md as { kills: number; killTarget: number; x: number; z: number };
        if (this.mStage === 0) {
          this.hud.setMission('Big Boss: Final Over', p.inVehicle ? 'Papa Jack se baat karo — gaadi se utro' : 'Papa Jack se baat karo');
          this.markers.set([{ x: POI.papaJack.x, z: POI.papaJack.z, color: COL_GOLD }]);
          if (!p.inVehicle) {
            this.consider(POI.papaJack.x, POI.papaJack.z, 3.7, 'Papa Jack se baat karo', () => {
              this.openDialogue(
                [
                  { speaker: 'Papa Jack', text: 'Sheru! Big Boss Club ke chaar goons Chai Chowk gher rahe hain — saare district bosses ne haath mila liye hain.' },
                  { speaker: 'Radio', text: '...Yeh Big Boss ka final over hai. Sheru Bhai ko out karna hai. Ghop Ghop City ki satta daanv pe hai.' },
                  { speaker: 'Sheru Bhai', text: 'Turban pehna hai toh ghabrana kya? Aao, final over khelte hain!' },
                ],
                () => {
                  this.spawnQuestGoons(this.ringSpots(md.x, md.z, 4, 7));
                  md.kills = 0;
                  md.killTarget = 4;
                  this.mStage = 1;
                  this.audio.sfx('hit');
                  this.hud.toast('Big Boss ke 4 goons aa gaye! Goli: LMB / FIRE · Slap: F', 2.6);
                }
              );
            });
          }
        } else if (this.mStage === 1) {
          this.hud.setMission('Big Boss: Final Over', `Big Boss ke goons ko giro (${md.kills}/4)`);
          this.markers.set(this.liveQuestGoonMarkers());
          if (md.kills >= md.killTarget) {
            md.killTarget = 0;
            this.spawnQuestGoons([]);
            this.mStage = 2;
            this.passMission(2500, 'Papa Jack', 12, () => this.finishStory());
          }
        }
        break;
      }
    }
  }

  private removeBulldozerCollider(): void {
    const col = this.city.bulldozer.collider;
    const i = this.city.colliders.indexOf(col);
    if (i >= 0) this.city.colliders.splice(i, 1);
  }

  private slideBulldozer(t: number): void {
    const bd = this.city.bulldozer.root;
    const x0 = POI.bulldozer.x;
    const z0 = POI.bulldozer.z;
    const revT = 0.45;
    if (t < revT) {
      bd.position.x = x0 + Math.sin(t * 78) * 0.05;
      bd.position.z = z0;
      bd.rotation.y = POI.bulldozer.yaw + Math.sin(t * 52) * 0.05;
      bd.rotation.z = Math.sin(t * 60) * 0.02;
      return;
    }
    const u = t - revT;
    // swing round to face east along the main road
    const turn = smooth01(Math.min(1, u / 0.75));
    const targetYaw = Math.PI / 2;
    bd.rotation.y = POI.bulldozer.yaw + (targetYaw - POI.bulldozer.yaw) * turn;
    // accelerate east, drifting onto the road centre
    const s = u < 1 ? 7.5 * u * u : 7.5 + 15 * (u - 1);
    bd.position.x = x0 + s;
    const zt = smooth01(Math.min(1, u / 1.1));
    bd.position.z = z0 + (-4.4 - z0) * zt;
    bd.rotation.z = Math.sin(u * 24) * 0.05 * Math.max(0, 1 - u / 2.2);
    bd.position.y = Math.abs(Math.sin(u * 30)) * 0.06 * Math.max(0, 1 - u / 2.0);
  }

  private finishAct1(): void {
    this.openDialogue(
      [
        { speaker: 'Papa Jack', text: 'Ha! Dekha? Ghop Ghop City mein bulldozer bhi reverse chalta hai!' },
        { speaker: 'Papa Jack', text: 'Act 1 — Chai Chowk ab tumhara hai. Par asli khel toh ab shuru hoga: Duck City, TuskX, Ghotam Port aur Mota Mahal.' },
        { speaker: 'Papa Jack', text: 'Pehla kaam: Duck City jaao, Doanld Duck tumhe hire karna chahta hai. Aur haan — G dabao toh Ghop Gigs (side missions + endless gigs) bhi milte hain!' },
      ],
      () => this.startMission(4)
    );
  }

  private finishStory(): void {
    this.openDialogue(
      [
        { speaker: 'Papa Jack', text: 'Sheru! Big Boss ke saare goons saaf. Ghop Ghop City ke saare district ab tumhare naam pe hain!' },
        { speaker: 'Radio', text: '...Yeh Ghop FM 91.1 hai. Breaking news: Sheru Bhai — Ghop Ghop City ke naye Big Boss. Turban Turban!' },
        { speaker: 'Papa Jack', text: 'Ab free roam karo, beta. Ghop Gigs (G) endless hain — naye auto-generated kaam hamesha milte rahenge!' },
      ],
      () => this.freeRoam()
    );
  }

  private freeRoam(): void {
    this.mIdx = 0;
    this.mStage = 0;
    this.md = {};
    this.markers.set([]);
    this.hud.setTimer(null);
    this.hud.setMission('Free Roam — Ghop Ghop City', `G (Ghop Gigs) se endless gigs + side missions karo · street goons (Ĝ$${GOON_REWARD}) aur log (Ĝ$${PED_REWARD}) giro`);
    this.spawnStreetGoons();
    this.save();
    this.hud.toast('Story complete! Free roam + endless Ghop Gigs unlocked 🎉', 2.8);
  }

  /* ================= FLOW ================= */
  private openDialogue(lines: DialogueLine[], onDone?: () => void): void {
    this.setMapOpen(false);
    if (this.taxiOpen) this.setTaxiOpen(false);
    if (this.gigsOpen) this.setGigsOpen(false);
    this.state = 'dialogue';
    this.curPrompt = null;
    this.hud.setPrompt(null);
    this.audio.sfx('talk');
    this.hud.showDialogue(lines, () => {
      this.state = 'playing';
      onDone?.();
    });
  }

  private passMission(reward: number, giver: string, completed: number, next: () => void): void {
    this.setMapOpen(false);
    if (this.taxiOpen) this.setTaxiOpen(false);
    if (this.gigsOpen) this.setGigsOpen(false);
    this.completed = Math.max(this.completed, completed);
    this.money += reward;
    this.state = 'celebrate';
    this.curPrompt = null;
    this.hud.setPrompt(null);
    this.hud.setTimer(null);
    this.markers.set([]);
    this.hud.setMoney(this.money, true);
    this.save();
    this.hud.showCelebrate(reward, giver, () => {
      this.state = 'playing';
      next();
    });
  }

  private save(): void {
    const data: SaveData = { money: this.money, mission: this.completed, side: this.sideDone, gigLevel: this.gigLevel, gigSeed: this.gigSeed };
    this.saved = data;
    writeSave(data);
  }

  private resetWorldForProgress(): void {
    this.goons.forEach((g) => g.deactivate());
    this.questGoons.forEach((g) => g.deactivate());
    this.sideGoons.forEach((g) => g.deactivate());
    this.hideStreetGoons();
    this.sideQuest = null;
    this.sideObjCur = '';
    this.sideMarkers.set([]);
    this.hud.setSideQuest(null, '');
    this.gigsOpen = false;
    this.hud.showGigs(false);
    this.mapOpen = false;
    this.hud.showFullMap(false);
    this.taxiOpen = false;
    this.hud.showTaxi(false);
    this.weapons.reset();
    const bd = this.city.bulldozer;
    bd.root.visible = true;
    bd.root.position.set(POI.bulldozer.x, 0, POI.bulldozer.z);
    bd.root.rotation.set(0, POI.bulldozer.yaw, 0);
    if (!this.city.colliders.includes(bd.collider)) this.city.colliders.push(bd.collider);
    this.markers.set([]);
    this.hud.setTimer(null);
    this.hpLagT = 0;
    this.swingOn = false;
    this.invulnT = 0;
  }

  private enterPlay(): void {
    document.getElementById('menu')?.classList.add('ui-hidden');
    this.state = 'playing';
    this.hud.showHud(true);
    this.hud.setMoney(this.money);
    this.hud.setHp(this.player.hp, this.player.maxHp);
  }

  private startNewGame(): void {
    this.money = 0;
    this.completed = 0;
    this.sideDone = 0;
    this.gigLevel = 0;
    this.gigSeed = ((Date.now() % 900000) | 0) + 101;
    this.refreshGigOffer();
    this.player.hp = this.player.maxHp;
    this.resetWorldForProgress();
    this.player.placeAt(POI.spawn.x, POI.spawn.z, POI.spawn.yaw);
    this.enterPlay();
    this.hud.toast('Chai Chowk mein swagat hai! 🦁', 2.4);
    this.openDialogue(
      [
        { speaker: 'Papa Jack', text: 'Sheru! Idhar aa, beta. Chai thandi ho rahi hai.' },
        { speaker: 'Sheru Bhai', text: 'Papa Jack, aaj ka pehla kaam batao. Sheru Bhai ka time = Ghop Ghop Dollars.' },
        { speaker: 'Papa Jack', text: 'Chai Chowk ke log bhookhe hain. Do kadak chai bana ke Oggy aur Sharma ji ko pahuncha de.' },
        { speaker: 'Sheru Bhai', text: 'Chai delivery? Hah! Sheru Bhai ke liye toh yeh sirf warm-up hai.' },
        { speaker: 'Papa Jack', text: 'Counter se chai uthana, phir dono ko pilana. Aur turban mat bhoolna!' },
      ],
      () => this.startMission(1)
    );
  }

  private startContinue(): void {
    const s = this.saved;
    if (!s) {
      this.startNewGame();
      return;
    }
    this.money = s.money;
    this.completed = s.mission;
    this.sideDone = s.side ?? 0;
    this.gigLevel = s.gigLevel ?? 0;
    this.gigSeed = s.gigSeed && s.gigSeed > 0 ? s.gigSeed : ((Date.now() % 900000) | 0) + 101;
    this.refreshGigOffer();
    this.player.hp = this.player.maxHp;
    this.resetWorldForProgress();
    this.player.placeAt(POI.spawn.x, POI.spawn.z, POI.spawn.yaw);
    this.enterPlay();
    this.hud.toast('Welcome back, Sheru Bhai! 🦁', 2.2);
    if (this.completed < MAIN_MISSION_COUNT) this.startMission(this.completed + 1);
    else this.freeRoam();
  }
}

function smooth01(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}
