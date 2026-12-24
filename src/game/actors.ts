import * as THREE from 'three';
import { Collider, clamp, damp, dampAngle, resolveCircle } from '../engine/collide';
import { makeGoon, updateRig, Rig } from '../world/characters';
import { WORLD } from '../world/layout';

/* ================= MISSION MARKERS ================= */
export interface MarkerSpec {
  x: number;
  z: number;
  color: number;
}

interface MarkerSlot {
  root: THREE.Group;
  ring: THREE.Mesh;
  disc: THREE.Mesh;
  beam: THREE.Mesh;
  gem: THREE.Mesh;
  mRing: THREE.MeshBasicMaterial;
  mDisc: THREE.MeshBasicMaterial;
  mBeam: THREE.MeshBasicMaterial;
  mGem: THREE.MeshBasicMaterial;
  phase: number;
}

export class MarkerSystem {
  list: MarkerSpec[] = [];
  private slots: MarkerSlot[] = [];

  constructor(scene: THREE.Scene, slots = 4) {
    for (let i = 0; i < slots; i++) {
      const root = new THREE.Group();
      const mRing = new THREE.MeshBasicMaterial({ color: 0xffc93c, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
      const mDisc = new THREE.MeshBasicMaterial({ color: 0xffc93c, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false });
      const mBeam = new THREE.MeshBasicMaterial({ color: 0xffc93c, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mGem = new THREE.MeshBasicMaterial({ color: 0xffc93c });

      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.075, 8, 30), mRing);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.12;
      const disc = new THREE.Mesh(new THREE.CircleGeometry(1.28, 26), mDisc);
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.08;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.2, 6, 18, 1, true), mBeam);
      beam.position.y = 3.0;
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), mGem);
      gem.position.y = 3.1;

      root.add(ring, disc, beam, gem);
      root.visible = false;
      scene.add(root);
      this.slots.push({ root, ring, disc, beam, gem, mRing, mDisc, mBeam, mGem, phase: i * 1.3 });
    }
  }

  set(list: MarkerSpec[]): void {
    this.list = list;
    for (let i = 0; i < this.slots.length; i++) {
      const slot = this.slots[i];
      const spec = list[i];
      if (!spec) {
        slot.root.visible = false;
        continue;
      }
      slot.root.visible = true;
      slot.root.position.set(spec.x, 0, spec.z);
      slot.mRing.color.setHex(spec.color);
      slot.mDisc.color.setHex(spec.color);
      slot.mBeam.color.setHex(spec.color);
      slot.mGem.color.setHex(spec.color);
    }
  }

  update(dt: number, time: number): void {
    for (const s of this.slots) {
      if (!s.root.visible) continue;
      const t = time + s.phase;
      const pulse = 1 + Math.sin(t * 3.2) * 0.08;
      s.ring.scale.setScalar(pulse);
      s.disc.scale.setScalar(pulse);
      s.mDisc.opacity = 0.16 + Math.sin(t * 3.2) * 0.07;
      s.mBeam.opacity = 0.16 + Math.sin(t * 2.4) * 0.06;
      s.gem.rotation.y = t * 2.6;
      s.gem.position.y = 3.1 + Math.sin(t * 2.2) * 0.22;
      void dt;
    }
  }
}

/* ================= GOONS ================= */
export type GoonState = 'idle' | 'chase' | 'ko';

export class Goon {
  rig: Rig;
  x: number;
  z: number;
  yaw: number;
  hp = 2;
  state: GoonState = 'idle';
  private attackCd = 0;
  private attackT = 0;
  private hitFlash = 0;
  private kbx = 0;
  private kbz = 0;
  private koT = 0;
  private flashGem: THREE.Mesh;
  private moveAmt = 0;

  constructor(
    scene: THREE.Scene,
    private hx: number,
    private hz: number,
    private startYaw: number,
    private colliders: Collider[]
  ) {
    this.x = hx;
    this.z = hz;
    this.yaw = startYaw;
    this.rig = makeGoon();
    this.rig.root.position.set(hx, 0, hz);
    this.rig.root.rotation.y = startYaw;
    this.rig.root.visible = false;
    scene.add(this.rig.root);

    this.flashGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.34, 0),
      new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0.9, depthTest: false })
    );
    this.flashGem.visible = false;
    this.flashGem.renderOrder = 5;
    scene.add(this.flashGem);
  }

  activate(): void {
    this.state = 'chase';
    this.hp = 2;
    this.x = this.hx;
    this.z = this.hz;
    this.yaw = this.startYaw;
    this.attackCd = 0.7;
    this.attackT = 0;
    this.hitFlash = 0;
    this.kbx = 0;
    this.kbz = 0;
    this.koT = 0;
    this.rig.root.visible = true;
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.root.rotation.set(0, this.startYaw, 0);
    this.flashGem.visible = false;
  }

  /** Places the goon (hidden until now, or already downed) at an arbitrary spot and starts the chase. */
  activateAt(x: number, z: number): void {
    this.hx = x;
    this.hz = z;
    this.startYaw = Math.atan2(-x, -z);
    this.activate();
  }

  /** Stands the goon back up at its home spot, visible and idle (waiting to notice the player). */
  respawn(): void {
    this.state = 'idle';
    this.hp = 2;
    this.x = this.hx;
    this.z = this.hz;
    this.yaw = this.startYaw;
    this.attackCd = 0.7;
    this.attackT = 0;
    this.hitFlash = 0;
    this.kbx = 0;
    this.kbz = 0;
    this.koT = 0;
    const root = this.rig.root;
    root.visible = true;
    root.position.set(this.x, 0, this.z);
    root.rotation.set(0, this.startYaw, 0);
    this.flashGem.visible = false;
  }

  deactivate(): void {
    this.state = 'idle';
    this.rig.root.visible = false;
    this.flashGem.visible = false;
  }

  /** Apply a hit (slap = 1 dmg, bullets = def.damage). Returns true if this hit knocked the goon out. */
  takeHit(dirX: number, dirZ: number, dmg = 1, kb = 10): boolean {
    if (this.state !== 'chase') return false;
    this.hp -= dmg;
    this.hitFlash = 0.38;
    this.kbx = dirX * kb;
    this.kbz = dirZ * kb;
    this.attackT = 0;
    if (this.hp <= 0) {
      this.state = 'ko';
      this.koT = 0;
      return true;
    }
    return false;
  }

  /**
   * Returns true if the goon landed a hit on the player this frame.
   * `active` is false while dialogue / celebration overlays are up.
   */
  update(dt: number, time: number, px: number, pz: number, active: boolean): boolean {
    let hitPlayer = false;
    const root = this.rig.root;

    if (this.state === 'ko') {
      this.koT += dt;
      root.rotation.x = damp(root.rotation.x, -1.42, 9, dt);
      root.position.x = this.x;
      root.position.z = this.z;
      if (this.koT > 1.15) {
        root.position.y = damp(root.position.y, -1.25, 4, dt);
      }
      if (this.koT > 2.4) root.visible = false;
      this.flashGem.visible = false;
      return false;
    }

    if (this.state === 'chase' && active) {
      const dx = px - this.x;
      const dz = pz - this.z;
      const d = Math.hypot(dx, dz) || 0.0001;
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 10, dt);
      if (d > 1.75 && d < 30) {
        const sp = 3.1;
        // slow a bit while winding up an attack
        const s = this.attackT > 0 ? 0.35 : 1;
        this.x += (dx / d) * sp * s * dt;
        this.z += (dz / d) * sp * s * dt;
        this.moveAmt = damp(this.moveAmt, 1, 8, dt);
      } else {
        this.moveAmt = damp(this.moveAmt, 0, 8, dt);
      }
      this.attackCd -= dt;
      if (d < 1.95 && this.attackCd <= 0) {
        this.attackCd = 1.3;
        this.attackT = 0.42;
      }
      if (this.attackT > 0) {
        const prev = this.attackT;
        this.attackT -= dt;
        if (prev > 0.2 && this.attackT <= 0.2 && d < 2.35) hitPlayer = true;
      }
    } else {
      this.moveAmt = damp(this.moveAmt, 0, 8, dt);
    }

    // knockback + collide
    this.x += this.kbx * dt;
    this.z += this.kbz * dt;
    this.kbx = damp(this.kbx, 0, 6, dt);
    this.kbz = damp(this.kbz, 0, 6, dt);
    const bound = WORLD.far - 6;
    this.x = clamp(this.x, -bound, bound);
    this.z = clamp(this.z, -bound, bound);
    resolveCircle(this, 0.5, this.colliders);

    root.position.x = this.x;
    root.position.z = this.z;
    root.position.y = 0;
    root.rotation.y = this.yaw;
    root.rotation.z = Math.sin(time * 3) * 0.02;

    updateRig(this.rig, dt, this.moveAmt, time);

    // attack arm override
    if (this.attackT > 0) {
      const p = 1 - this.attackT / 0.42;
      this.rig.armR.rotation.x = -0.4 - Math.sin(p * Math.PI) * 2.0;
      this.rig.armR.rotation.z = 0.1;
    }

    // hit flash gem
    if (this.hitFlash > 0) {
      this.hitFlash -= dt;
      this.flashGem.visible = true;
      this.flashGem.position.set(this.x, 2.15, this.z);
      this.flashGem.rotation.y = time * 14;
      const s = 0.8 + (this.hitFlash / 0.38) * 1.2;
      this.flashGem.scale.setScalar(s);
      (this.flashGem.material as THREE.MeshBasicMaterial).opacity = Math.max(0, this.hitFlash / 0.3);
    } else {
      this.flashGem.visible = false;
    }

    return hitPlayer;
  }
}
