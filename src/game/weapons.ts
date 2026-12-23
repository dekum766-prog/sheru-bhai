import * as THREE from 'three';
import { GameAudio } from '../engine/audio';
import { buildGunMesh, GunId, GunMesh } from '../world/characters';

export type WeaponId = 'fists' | GunId;

export interface WeaponDef {
  id: WeaponId;
  name: string;
  tag: string;
  auto: boolean;
  cooldown: number;
  pellets: number;
  spread: number;
  range: number;
  /** Max distance (m) for auto lock-on while aiming. */
  lockRange: number;
  magSize: number;
  reserveMax: number;
  reloadTime: number;
  recoil: number;
  knock: number;
  sfx: 'pistol' | 'smg' | 'shotgun' | 'switch';
}

export const WEAPON_ORDER: WeaponId[] = ['fists', 'pistol', 'smg', 'shotgun'];

export const WEAPON_DEFS: Record<WeaponId, WeaponDef> = {
  fists: {
    id: 'fists', name: 'Turban Slap', tag: 'SLAP', auto: false, cooldown: 0.34,
    pellets: 0, spread: 0, range: 0, lockRange: 0, magSize: 0, reserveMax: 0, reloadTime: 0,
    recoil: 0, knock: 10, sfx: 'switch',
  },
  pistol: {
    id: 'pistol', name: 'Ghop Gun', tag: 'GHOP GUN', auto: false, cooldown: 0.24,
    pellets: 1, spread: 0.016, range: 46, lockRange: 26, magSize: 12, reserveMax: 72, reloadTime: 1.05,
    recoil: 0.12, knock: 7, sfx: 'pistol',
  },
  smg: {
    id: 'smg', name: 'Ghop Ghop Blaster', tag: 'BLASTER', auto: true, cooldown: 0.085,
    pellets: 1, spread: 0.06, range: 38, lockRange: 24, magSize: 30, reserveMax: 150, reloadTime: 1.4,
    recoil: 0.06, knock: 5, sfx: 'smg',
  },
  shotgun: {
    id: 'shotgun', name: 'Bara Bhai', tag: 'BARA BHAI', auto: false, cooldown: 0.82,
    pellets: 6, spread: 0.17, range: 17, lockRange: 15, magSize: 6, reserveMax: 30, reloadTime: 1.6,
    recoil: 0.22, knock: 11, sfx: 'shotgun',
  },
};

const GUN_IDS: GunId[] = ['pistol', 'smg', 'shotgun'];
const START_RESERVE: Record<GunId, number> = { pistol: 48, smg: 90, shotgun: 18 };

interface Fading {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  t: number;
  life: number;
}

function makeFlashTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,255,240,1)');
  grad.addColorStop(0.25, 'rgba(255,220,130,0.9)');
  grad.addColorStop(0.6, 'rgba(255,150,50,0.35)');
  grad.addColorStop(1, 'rgba(255,120,20,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  g.save();
  g.translate(64, 64);
  g.fillStyle = 'rgba(255,240,200,0.85)';
  for (let i = 0; i < 6; i++) {
    g.rotate(Math.PI / 3);
    g.beginPath();
    g.moveTo(0, -6);
    g.lineTo(58, 0);
    g.lineTo(0, 6);
    g.closePath();
    g.fill();
  }
  g.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Player gun state: ammo, fire rate, reload, muzzle flash / tracer / spark effects. */
export class Weapons {
  current: WeaponId = 'pistol';
  cooldown = 0;
  recoilT = 0;
  reloadT = 0;
  reloadDur = 1;

  private mags: Record<GunId, number>;
  private reserves: Record<GunId, number>;
  private guns: Record<GunId, GunMesh>;
  private tracers: Fading[] = [];
  private sparks: (Fading & { scaleTo: number })[] = [];
  private flash: THREE.Sprite;
  private flashMat: THREE.SpriteMaterial;
  private flashT = 0;
  private light: THREE.PointLight;
  private lightT = 0;
  private emptyCd = 0;

  constructor(scene: THREE.Scene, private audio: GameAudio, arm: THREE.Group) {
    this.mags = { pistol: WEAPON_DEFS.pistol.magSize, smg: WEAPON_DEFS.smg.magSize, shotgun: WEAPON_DEFS.shotgun.magSize };
    this.reserves = { ...START_RESERVE };
    this.guns = {} as Record<GunId, GunMesh>;

    // gun arm is the camera-side shoulder so the gun stays visible in the aim cam
    for (const id of GUN_IDS) {
      const gun = buildGunMesh(id);
      gun.root.rotation.x = Math.PI / 2;
      // clamped on the outer side of the bulky fist so the barrel stays clear of the mane
      gun.root.position.set(-0.17, -0.84, 0.02);
      gun.root.scale.setScalar(1.3);
      gun.root.visible = false;
      arm.add(gun.root);
      this.guns[id] = gun;
    }

    const tracerGeo = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < 12; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfff0a8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const mesh = new THREE.Mesh(tracerGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.tracers.push({ mesh, mat, t: 0, life: 0.085 });
    }

    const sparkGeo = new THREE.OctahedronGeometry(0.14, 0);
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffe08a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false,
      });
      const mesh = new THREE.Mesh(sparkGeo, mat);
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.sparks.push({ mesh, mat, t: 0, life: 0.16, scaleTo: 2.4 });
    }

    this.flashMat = new THREE.SpriteMaterial({
      map: makeFlashTexture(), color: 0xffe9a0, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
    });
    this.flash = new THREE.Sprite(this.flashMat);
    this.flash.visible = false;
    this.flash.renderOrder = 6;
    scene.add(this.flash);

    this.light = new THREE.PointLight(0xffc46b, 0, 11, 2);
    scene.add(this.light);
  }

  def(): WeaponDef {
    return WEAPON_DEFS[this.current];
  }

  get isGun(): boolean {
    return this.current !== 'fists';
  }

  ammo(): { mag: number; reserve: number; magSize: number } {
    const d = this.def();
    if (d.id === 'fists') return { mag: 0, reserve: 0, magSize: 0 };
    return { mag: this.mags[d.id], reserve: this.reserves[d.id], magSize: d.magSize };
  }

  reset(): void {
    this.current = 'pistol';
    for (const id of GUN_IDS) {
      this.mags[id] = WEAPON_DEFS[id].magSize;
      this.reserves[id] = START_RESERVE[id];
    }
    this.cooldown = 0;
    this.recoilT = 0;
    this.reloadT = 0;
    this.emptyCd = 0;
  }

  addReserve(n: number): void {
    for (const id of GUN_IDS) {
      this.reserves[id] = Math.min(WEAPON_DEFS[id].reserveMax, this.reserves[id] + n);
    }
  }

  select(id: WeaponId): boolean {
    if (id === this.current) return false;
    this.current = id;
    this.reloadT = 0;
    this.cooldown = Math.max(this.cooldown, 0.1);
    this.recoilT = 0;
    this.audio.sfx('switch');
    return true;
  }

  cycle(): void {
    const i = WEAPON_ORDER.indexOf(this.current);
    this.select(WEAPON_ORDER[(i + 1) % WEAPON_ORDER.length]);
  }

  startReload(): boolean {
    const d = this.def();
    if (d.id === 'fists' || this.reloadT > 0) return false;
    if (this.mags[d.id] >= d.magSize || this.reserves[d.id] <= 0) return false;
    this.reloadT = d.reloadTime;
    this.reloadDur = d.reloadTime;
    this.audio.sfx('reload');
    return true;
  }

  /**
   * Attempts to fire. Consumes ammo + sets cooldown on success and returns the weapon def.
   * Returns 'empty' when the trigger is pulled on a dry gun, null when nothing should happen.
   */
  requestShot(): WeaponDef | 'empty' | null {
    const d = this.def();
    if (d.id === 'fists' || this.reloadT > 0 || this.cooldown > 0) return null;
    const id = d.id;
    if (this.mags[id] <= 0) {
      if (this.reserves[id] > 0) {
        this.startReload();
        return null;
      }
      if (this.emptyCd <= 0) {
        this.emptyCd = 0.3;
        this.audio.sfx('empty');
        return 'empty';
      }
      return null;
    }
    this.mags[id] -= 1;
    this.cooldown = d.cooldown;
    this.recoilT = Math.max(this.recoilT, d.recoil * 1.15);
    this.audio.sfx(d.sfx);
    if (this.mags[id] === 0 && this.reserves[id] > 0) this.startReload();
    return d;
  }

  muzzlePos(out: THREE.Vector3): THREE.Vector3 {
    if (this.current === 'fists') return out.set(0, 1.3, 0);
    return this.guns[this.current].muzzle.getWorldPosition(out);
  }

  flashAt(at: THREE.Vector3): void {
    this.flash.position.copy(at);
    this.flashMat.rotation = Math.random() * Math.PI * 2;
    const s = 0.55 + Math.random() * 0.35;
    this.flash.scale.set(s, s, 1);
    this.flashMat.opacity = 1;
    this.flash.visible = true;
    this.flashT = 0.055;
    this.light.position.set(at.x, at.y + 0.15, at.z);
    this.light.intensity = 30;
    this.lightT = 0.07;
  }

  tracer(from: THREE.Vector3, to: THREE.Vector3): void {
    const tr = this.tracers.find((t) => t.t <= 0);
    if (!tr) return;
    const len = from.distanceTo(to);
    if (len < 0.2) return;
    tr.mesh.position.copy(from).lerp(to, 0.5);
    tr.mesh.lookAt(to);
    tr.mesh.scale.set(0.04, 0.04, len);
    tr.mesh.visible = true;
    tr.t = tr.life;
    tr.mat.opacity = 0.95;
  }

  spark(x: number, y: number, z: number, color = 0xffe08a): void {
    const sp = this.sparks.find((s) => s.t <= 0);
    if (!sp) return;
    sp.mesh.position.set(x, y, z);
    sp.mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    sp.mesh.visible = true;
    sp.t = sp.life;
    sp.mat.color.setHex(color);
    sp.mat.opacity = 1;
    sp.mesh.scale.setScalar(0.6);
  }

  update(dt: number, inVehicle: boolean): void {
    if (this.cooldown > 0) this.cooldown = Math.max(0, this.cooldown - dt);
    if (this.recoilT > 0) this.recoilT = Math.max(0, this.recoilT - dt);
    if (this.emptyCd > 0) this.emptyCd = Math.max(0, this.emptyCd - dt);

    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) {
        this.reloadT = 0;
        const d = this.def();
        if (d.id !== 'fists') {
          const need = d.magSize - this.mags[d.id];
          const take = Math.min(need, this.reserves[d.id]);
          this.mags[d.id] += take;
          this.reserves[d.id] -= take;
          this.audio.sfx('reload');
        }
      }
    }

    for (const id of GUN_IDS) this.guns[id].root.visible = id === this.current && !inVehicle;

    for (const tr of this.tracers) {
      if (tr.t <= 0) continue;
      tr.t -= dt;
      if (tr.t <= 0) {
        tr.t = 0;
        tr.mesh.visible = false;
      } else {
        tr.mat.opacity = (tr.t / tr.life) * 0.95;
      }
    }

    for (const sp of this.sparks) {
      if (sp.t <= 0) continue;
      sp.t -= dt;
      if (sp.t <= 0) {
        sp.t = 0;
        sp.mesh.visible = false;
      } else {
        const p = 1 - sp.t / sp.life;
        sp.mesh.scale.setScalar(0.6 + p * sp.scaleTo);
        sp.mat.opacity = 1 - p;
      }
    }

    if (this.flashT > 0) {
      this.flashT -= dt;
      if (this.flashT <= 0) this.flash.visible = false;
      else this.flashMat.opacity = Math.min(1, this.flashT / 0.03);
    }
    if (this.lightT > 0) {
      this.lightT -= dt;
      this.light.intensity = Math.max(0, this.lightT / 0.07) * 30;
    }
  }
}
