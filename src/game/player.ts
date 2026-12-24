import * as THREE from 'three';
import { Collider, clamp, damp, dampAngle, resolveCircle } from '../engine/collide';
import { Input } from '../engine/input';
import { GameAudio } from '../engine/audio';
import { makeSheru, updateRig, Rig } from '../world/characters';
import { WORLD, POI } from '../world/layout';
import { Vehicle, VEHICLE_DEFS, VEHICLE_SPAWNS, buildVehicleMesh, vehicleEngineKind } from '../world/vehicles';
import { surfaceAt } from '../world/outskirts';

const ATTACK_TIME = 0.34;
/** Over-the-shoulder aim camera: boom length, right-shoulder offset, pivot height. */
const AIM_DIST = 3.85;
const AIM_SHOULDER = 1.25;
const AIM_PIVOT_Y = 1.5;
/** Heli flight: resting hover height, floor, ceiling and climb rate (m, m/s). */
const HELI_HOVER_Y = 2.8;
const HELI_MIN_Y = 0.9;
const HELI_MAX_Y = 46;
const HELI_CLIMB = 9;

/** Rough rooftop height from footprint size (props 2.6 m, stalls 6.5 m, houses 13 m, landmarks block forever). */
function colliderTop(c: Collider): number {
  const size = Math.max(c.maxX - c.minX, c.maxZ - c.minZ);
  return size >= 16 ? 999 : size >= 8 ? 13 : size >= 3 ? 6.5 : 2.6;
}

export class PlayerController {
  rig: Rig;
  x = POI.spawn.x;
  z = POI.spawn.z;
  y = 0;
  private vy = 0;
  private grounded = true;
  yaw = POI.spawn.yaw;
  mode: 'foot' | 'drive' = 'foot';
  hp = 100;
  readonly maxHp = 100;
  vehicles: Vehicle[] = [];
  riding: Vehicle | null = null;
  attackT = 0;
  /** 0..1 motion level for the wind bed: sprinting on foot, speed while driving. */
  envSpeed = 0;
  private stepPhase = 0.3;

  // gun pose inputs, fed by the weapon system every frame
  aiming = false;
  recoilT = 0;
  reloadT = 0;
  reloadDur = 1;
  // auto lock-on camera steering, fed by the game's aim assist
  lockYaw = 0;
  lockPitch = 0;
  lockRate = 0;

  camYaw = POI.spawn.yaw + Math.PI;
  camPitch = 0.42;
  camDist = 6.8;
  private camPos = new THREE.Vector3();
  private camTarget = new THREE.Vector3();
  private camWant = new THREE.Vector3();
  private camInit = false;

  private footBlob: THREE.Mesh;
  private moveAmt = 0;
  private sprintAmt = 0;
  private aimAmt = 0;
  private wasAiming = false;
  private aimEnterT = 1;
  private lookIdleT = 1;
  private recoverPitch = 0;
  private camBlockers: Collider[];

  constructor(
    private scene: THREE.Scene,
    private camera: THREE.PerspectiveCamera,
    private input: Input,
    private audio: GameAudio,
    private colliders: Collider[]
  ) {
    this.rig = makeSheru();
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.root.rotation.y = this.yaw;
    scene.add(this.rig.root);
    // only bulky obstacles (buildings, tapri, gate pillars) should pull the camera in
    this.camBlockers = colliders.filter((c) => c.maxX - c.minX >= 2.5 && c.maxZ - c.minZ >= 2.5);

    const blobMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.26, depthWrite: false });
    this.footBlob = new THREE.Mesh(new THREE.CircleGeometry(0.52, 18), blobMat);
    this.footBlob.rotation.x = -Math.PI / 2;
    this.footBlob.position.y = 0.04;
    scene.add(this.footBlob);

    for (const sp of VEHICLE_SPAWNS) {
      const def = VEHICLE_DEFS[sp.id];
      const mesh = buildVehicleMesh(sp.id);
      mesh.root.position.set(sp.x, 0, sp.z);
      mesh.root.rotation.y = sp.yaw;
      scene.add(mesh.root);

      const blob = new THREE.Mesh(new THREE.CircleGeometry(1, 18), blobMat);
      blob.rotation.x = -Math.PI / 2;
      blob.scale.set(def.blob[0], def.blob[1], 1);
      blob.position.set(sp.x, 0.045, sp.z);
      blob.rotation.z = -sp.yaw;
      scene.add(blob);

      const col: Collider = { minX: 0, maxX: 0, minZ: 0, maxZ: 0 };
      colliders.push(col);
      const v: Vehicle = {
        def,
        mesh,
        x: sp.x,
        z: sp.z,
        y: 0,
        vy: 0,
        yaw: sp.yaw,
        speed: 0,
        lean: 0,
        pitch: 0,
        steerVis: 0,
        blob,
        col,
        phase: this.vehicles.length * 1.37,
      };
      this.vehicles.push(v);
      this.syncVehicle(v, 0, 0);
    }
  }

  get inVehicle(): boolean {
    return this.mode === 'drive';
  }

  private reachFor(d: { w: number; l: number }): number {
    return Math.min(2.2 + Math.max(d.w, d.l) * 0.5, 5.2);
  }

  nearestVehicle(): Vehicle | null {
    if (this.mode !== 'foot') return null;
    let best: Vehicle | null = null;
    let bestD = Infinity;
    for (const v of this.vehicles) {
      if (v.def.kind === 'heli' && v.y > 1) continue;
      const d = Math.hypot(this.x - v.x, this.z - v.z);
      if (d <= this.reachFor(v.def) && d < bestD) {
        best = v;
        bestD = d;
      }
    }
    return best;
  }

  startPunch(): boolean {
    if (this.mode !== 'foot' || this.attackT > 0) return false;
    this.attackT = ATTACK_TIME;
    this.audio.sfx('punch');
    return true;
  }

  /** Returns true if the swing connected this frame (game checks hit targets). */
  update(dt: number, time: number, active: boolean): boolean {
    const look = this.input.takeLook();
    if (look.dx !== 0 || look.dy !== 0) this.lookIdleT = 0;
    else this.lookIdleT += dt;
    if (active) {
      if (this.mode === 'drive') {
        this.camYaw -= look.dx * 0.004;
        this.camPitch = clamp(this.camPitch + look.dy * 0.003, 0.18, 0.95);
      } else if (this.aiming) {
        this.camYaw -= look.dx * 0.0034;
        this.camPitch = clamp(this.camPitch + look.dy * 0.0028, -0.22, 0.95);
      } else {
        this.camYaw -= look.dx * 0.005;
        this.camPitch = clamp(this.camPitch + look.dy * 0.004, 0.12, 1.08);
      }
    }
    // ease the pitch back down after recoil climb
    if (this.recoverPitch > 0.0002) {
      const before = this.recoverPitch;
      this.recoverPitch = damp(this.recoverPitch, 0, 3.5, dt);
      this.camPitch = clamp(this.camPitch - (before - this.recoverPitch), -0.22, 0.95);
    }
    if (this.mode === 'foot' && active) {
      if (this.aiming && !this.wasAiming) this.aimEnterT = 0;
      if (this.aiming) {
        if (look.dy !== 0) this.aimEnterT = 1;
        else if (this.lockRate > 0 && this.lookIdleT > 0.09) {
          // GTA-style lock-on: while the mouse rests, the camera eases onto the target
          this.camYaw = dampAngle(this.camYaw, this.lockYaw, this.lockRate, dt);
          this.camPitch = damp(this.camPitch, this.lockPitch, this.lockRate, dt);
        } else if (this.aimEnterT < 0.25) {
          this.aimEnterT += dt;
          this.camPitch = damp(this.camPitch, 0.2, 10, dt);
        }
      } else if (this.camPitch < 0.12) {
        this.camPitch = damp(this.camPitch, 0.12, 12, dt);
      }
    }
    this.wasAiming = this.mode === 'foot' && this.aiming;

    if (this.mode === 'foot') {
      if (active) this.updateFoot(dt, time);
      else {
        this.moveAmt = damp(this.moveAmt, 0, 10, dt);
        this.sprintAmt = damp(this.sprintAmt, 0, 6, dt);
        this.envSpeed = damp(this.envSpeed, 0, 6, dt);
        updateRig(this.rig, dt, this.moveAmt, time, this.sprintAmt);
      }
      this.updateBlobs();
      this.rig.root.position.set(this.x, this.y, this.z);
      this.rig.root.rotation.y = this.yaw;
    } else {
      if (active) this.updateDrive(dt);
      else this.audio.engineSet(0, 0);
    }

    for (const v of this.vehicles) this.syncVehicle(v, dt, time);

    // punch arm override (after rig anim)
    if (this.attackT > 0) {
      this.attackT -= dt;
      const p = 1 - Math.max(0, this.attackT) / ATTACK_TIME;
      const swing = Math.sin(p * Math.PI);
      this.rig.armR.rotation.x = -0.25 - swing * 2.15;
      this.rig.armR.rotation.z = 0.12;
      this.rig.body.rotation.y = -swing * 0.35;
      if (this.attackT <= 0) {
        this.attackT = 0;
        this.rig.body.rotation.y = 0;
      }
    }

    // gun aim pose (after rig anim + punch override)
    if (this.aiming && this.attackT <= 0) {
      const kick = this.recoilT > 0 ? Math.min(1, this.recoilT / 0.14) : 0;
      if (this.reloadT > 0) {
        const p = 1 - this.reloadT / Math.max(0.01, this.reloadDur);
        const dip = Math.sin(Math.min(1, p) * Math.PI);
        this.rig.armL.rotation.x = -0.55 - dip * 0.3;
        this.rig.armL.rotation.z = 0.16;
        this.rig.armR.rotation.x = -0.5 - dip * 0.35;
        this.rig.armR.rotation.z = -0.28;
      } else {
        this.rig.armL.rotation.x = -1.3 - kick * 0.34;
        this.rig.armL.rotation.z = -0.34;
        this.rig.armR.rotation.x = -0.85 - kick * 0.1;
        this.rig.armR.rotation.z = -0.3;
      }
      // keep the sprint lean under the aim override (aim otherwise flattens the torso)
      this.rig.body.rotation.x = -kick * 0.05 + 0.17 * this.sprintAmt * this.moveAmt;
    }

    // camera follow
    if (this.mode === 'drive' && this.riding) {
      const def = this.riding.def;
      const heli = def.kind === 'heli';
      this.camYaw = dampAngle(this.camYaw, this.riding.yaw + Math.PI, heli ? 2.4 : 3.6, dt);
      this.camPitch = damp(this.camPitch, heli ? 0.5 : 0.4, 2.6, dt);
      this.camDist = damp(this.camDist, def.camDist, 4, dt);
    } else {
      this.camDist = damp(this.camDist, this.aiming ? AIM_DIST : 6.8, this.aiming ? 12 : 4, dt);
      if (active && !this.aiming && this.moveAmt > 0.4) {
        this.camYaw = dampAngle(this.camYaw, this.yaw + Math.PI, 1.1, dt);
      }
    }
    this.updateCamera(dt);

    if (this.attackT > 0) {
      const p = 1 - this.attackT / ATTACK_TIME;
      return p > 0.28 && p < 0.62;
    }
    return false;
  }

  private updateFoot(dt: number, time: number): void {
    const f = this.input.forward;
    const s = this.input.strafe;
    const speedIn = Math.hypot(f, s);
    const run = !this.aiming && this.input.wantsRun && speedIn > 0.5;
    if (speedIn > 0.06) {
      const fx = -Math.sin(this.camYaw);
      const fz = -Math.cos(this.camYaw);
      const rx = Math.cos(this.camYaw);
      const rz = -Math.sin(this.camYaw);
      let dx = fx * f + rx * s;
      let dz = fz * f + rz * s;
      const len = Math.hypot(dx, dz) || 1;
      dx /= len;
      dz /= len;
      const sp = (this.aiming ? 3.3 : run ? 8.6 : 5.4) * Math.min(1, speedIn);
      this.x += dx * sp * dt;
      this.z += dz * sp * dt;
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 14, dt);
      this.moveAmt = damp(this.moveAmt, this.aiming ? 0.5 : run ? 1 : 0.72, 10, dt);
    } else {
      this.moveAmt = damp(this.moveAmt, 0, 10, dt);
    }
    this.sprintAmt = damp(this.sprintAmt, run ? 1 : 0, 7, dt);
    this.envSpeed = damp(this.envSpeed, speedIn > 0.06 ? (run ? 1 : this.aiming ? 0.3 : 0.6) : 0, 5, dt);

    // with a gun equipped the body faces the camera direction (strafe-style aiming)
    if (this.aiming) this.yaw = dampAngle(this.yaw, this.camYaw + Math.PI, 22, dt);

    // jump
    if (this.grounded && this.input.consume('jump')) {
      this.vy = 7.2;
      this.grounded = false;
      this.audio.sfx('jump');
    }
    this.y += this.vy * dt;
    this.vy -= 22 * dt;
    if (this.y <= 0) {
      if (!this.grounded && this.vy < -3.5) this.audio.footstep(surfaceAt(this.x, this.z), 1.3, true);
      this.y = 0;
      this.vy = 0;
      this.grounded = true;
    }

    // footsteps: cadence follows aim-walk / walk / sprint, sound follows the surface
    if (this.grounded && speedIn > 0.06) {
      this.stepPhase += dt * (run ? 3.4 : this.aiming ? 2.0 : 2.7);
      if (this.stepPhase >= 1) {
        this.stepPhase -= 1;
        this.audio.footstep(surfaceAt(this.x, this.z), run ? 1 : this.aiming ? 0.6 : 0.8);
      }
    } else {
      this.stepPhase = Math.min(this.stepPhase, 0.35);
    }

    // collide (outskirts run `WORLD.far` metres; the Ghotam Sea always stops you on the east)
    const b = WORLD.far - 1.2;
    const bmax = Math.min(b, WORLD.waterX - 0.6);
    this.x = clamp(this.x, -b, bmax);
    this.z = clamp(this.z, -b, b);
    resolveCircle(this, 0.45, this.colliders);
    this.x = clamp(this.x, -b, bmax);
    this.z = clamp(this.z, -b, b);

    updateRig(this.rig, dt, this.moveAmt, time, this.sprintAmt);
  }

  private updateDrive(dt: number): void {
    const v = this.riding;
    if (!v) return;
    const d = v.def;
    const heli = d.kind === 'heli';
    const bike = d.kind === 'bike';
    const throttle = this.input.forward;
    const steer = this.input.strafe;

    // throttle / brake / reverse
    if (throttle > 0.02) {
      v.speed = Math.min(d.top, v.speed + d.accel * throttle * dt);
    } else if (throttle < -0.02) {
      const brake = v.speed > 0.5 ? d.accel * (heli ? 1.7 : 1.9) : d.accel * (heli ? 0.7 : 0.65);
      v.speed = Math.max(-d.rev, v.speed + brake * throttle * dt);
    } else {
      v.speed = damp(v.speed, 0, heli ? 1.3 : 1.15, dt);
    }
    v.speed = clamp(v.speed, -d.rev, d.top);

    const sp = Math.abs(v.speed);
    const speedFactor = heli
      ? 0.35 + 0.65 * Math.min(1, sp / 5)
      : Math.min(1, sp / (bike ? 4 : 3));
    const dirSign = v.speed >= 0 ? 1 : -1;
    v.yaw -= steer * dirSign * speedFactor * d.turn * dt;

    v.x += Math.sin(v.yaw) * v.speed * dt;
    v.z += Math.cos(v.yaw) * v.speed * dt;

    const b = WORLD.far - 1.6;
    const bmax = Math.min(b, WORLD.waterX - 0.6);
    v.x = clamp(v.x, -b, bmax);
    v.z = clamp(v.z, -b, b);
    const px = v.x;
    const pz = v.z;
    this.parkCollider(v.col);
    if (this.resolveVehicle(v)) {
      const moved = Math.hypot(v.x - px, v.z - pz);
      if (moved > 0.015) v.speed *= bike ? 0.45 : 0.4;
    }
    v.x = clamp(v.x, -b, bmax);
    v.z = clamp(v.z, -b, b);

    if (heli) {
      const up = this.input.flyUp;
      const down = this.input.flyDown;
      let wantVy = 0;
      if (up && !down) wantVy = HELI_CLIMB;
      else if (down && !up) wantVy = -HELI_CLIMB;
      else if (v.y < HELI_HOVER_Y - 0.05) wantVy = 2.4; // gentle auto-lift to a low hover
      v.vy = damp(v.vy, wantVy, 4.5, dt);
      v.y += v.vy * dt;
      if (v.y >= HELI_MAX_Y) {
        v.y = HELI_MAX_Y;
        v.vy = Math.min(0, v.vy);
      } else if (v.y <= HELI_MIN_Y) {
        v.y = HELI_MIN_Y;
        v.vy = Math.max(0, v.vy);
      }
    } else {
      v.y = 0;
      v.vy = 0;
    }
    this.x = v.x;
    this.z = v.z;
    this.y = v.y;

    const targetLean = steer * speedFactor * d.lean * dirSign * (sp > 2 ? 1 : 0.4);
    v.lean = damp(v.lean, targetLean, 8, dt);
    v.pitch = damp(v.pitch, heli ? (0.14 * v.speed) / d.top : 0, 5, dt);
    v.steerVis = damp(v.steerVis, bike || heli ? 0 : -steer * 0.42, 10, dt);

    const speedNorm = clamp(sp / d.top, 0, 1);
    this.envSpeed = damp(this.envSpeed, speedNorm, 4, dt);
    if (!d.silent) this.audio.engineSet(speedNorm, throttle);
  }

  /** Circle-vs-world test at front/centre/rear so long vehicles don't clip their nose in. */
  private resolveVehicle(v: Vehicle): boolean {
    const d = v.def;
    const r = d.w * 0.5 + 0.12;
    const off = Math.max(0, d.l * 0.5 - r);
    const fx = Math.sin(v.yaw);
    const fz = Math.cos(v.yaw);
    const probes = off > 0.05 ? [off, 0, -off] : [0];
    // a climbing heli clears short stuff: footprint size stands in for obstacle height
    const heliY = d.kind === 'heli' ? v.y : 0;
    const cols = heliY > 2.4 ? this.colliders.filter((c) => heliY < colliderTop(c)) : this.colliders;
    let hit = false;
    for (const o of probes) {
      const px = v.x + fx * o;
      const pz = v.z + fz * o;
      const p = { x: px, z: pz };
      if (resolveCircle(p, r, cols)) {
        hit = true;
        v.x += p.x - px;
        v.z += p.z - pz;
      }
    }
    return hit;
  }

  private parkCollider(c: Collider): void {
    c.minX = 9999;
    c.maxX = 9999;
    c.minZ = 9999;
    c.maxZ = 9999;
  }

  private updateVehicleCol(v: Vehicle): void {
    const c = v.col;
    if (v.def.kind === 'heli' && v.y > 1.0) {
      this.parkCollider(c);
      return;
    }
    const hw = v.def.w * 0.5 + 0.08;
    const hl = v.def.l * 0.5 + 0.08;
    const s = Math.abs(Math.sin(v.yaw));
    const co = Math.abs(Math.cos(v.yaw));
    const hx = s * hl + co * hw;
    const hz = co * hl + s * hw;
    c.minX = v.x - hx;
    c.maxX = v.x + hx;
    c.minZ = v.z - hz;
    c.maxZ = v.z + hz;
  }

  private syncVehicle(v: Vehicle, dt: number, time: number): void {
    const d = v.def;
    const m = v.mesh;
    const ridden = v === this.riding;
    // an unridden heli slowly settles back onto the ground
    if (d.kind === 'heli' && !ridden && v.y > 0 && dt > 0) {
      v.y = Math.max(0, v.y - 7 * dt);
      v.vy = 0;
    }
    const hop = m.lowrider ? Math.abs(Math.sin(time * 5.2 + v.phase)) * (ridden ? 0.045 : 0.07) : 0;
    const root = m.root;
    root.position.set(v.x, v.y + hop, v.z);
    root.rotation.y = v.yaw;
    root.rotation.z = v.lean;
    root.rotation.x = v.pitch;
    if (dt > 0) {
      const spin = d.wheelR ? (v.speed * dt) / d.wheelR : 0;
      if (spin !== 0) for (const w of m.wheels) w.rotation.x += spin;
      for (const s of m.steer) s.rotation.y = v.steerVis;
      const rotorsOn = ridden || v.y > 0.05;
      if (m.rotor) m.rotor.rotation.y += dt * (rotorsOn ? 32 : 0);
      if (m.rotor2) m.rotor2.rotation.x += dt * (rotorsOn ? 44 : 0);
    }
    if (m.siren) {
      const on = Math.floor(time * 5 + v.phase) % 2 === 0;
      m.siren.a.color.setHex(on ? m.siren.litA : m.siren.dimA);
      m.siren.b.color.setHex(on ? m.siren.dimB : m.siren.litB);
    }
    const hs = d.kind === 'heli' ? Math.max(0.55, 1 - v.y * 0.1) : 1;
    v.blob.position.set(v.x, 0.045, v.z);
    v.blob.rotation.z = -v.yaw;
    v.blob.scale.set(d.blob[0] * hs, d.blob[1] * hs, 1);
    this.updateVehicleCol(v);
    if (ridden && d.rider === 'sit') updateRig(this.rig, dt, 0, time);
  }

  private updateBlobs(): void {
    this.footBlob.position.set(this.x, 0.04, this.z);
    const s = 1 - Math.min(0.55, this.y * 0.18);
    this.footBlob.scale.setScalar(s);
    (this.footBlob.material as THREE.MeshBasicMaterial).opacity = 0.26 * s;
  }

  /** Mounts a vehicle if the player is close enough. */
  tryMount(v: Vehicle): boolean {
    if (this.mode !== 'foot') return false;
    const dist = Math.hypot(this.x - v.x, this.z - v.z);
    if (dist > this.reachFor(v.def) + 0.5) return false;
    this.mode = 'drive';
    this.riding = v;
    this.x = v.x;
    this.z = v.z;
    this.y = v.y;
    this.vy = 0;
    v.vy = 0;
    this.grounded = true;
    this.camPitch = v.def.kind === 'heli' ? 0.5 : 0.42;
    this.footBlob.visible = false;
    if (v.def.rider === 'sit') {
      this.rig.pose = 'sit';
      v.mesh.root.add(this.rig.root);
      const s = v.def.seat ?? [0, 0.16, -0.32];
      this.rig.root.position.set(s[0], s[1], s[2]);
      this.rig.root.rotation.set(0, 0, 0);
      this.rig.root.scale.setScalar(v.def.seatScale ?? 0.85);
      this.rig.root.visible = true;
    } else {
      this.rig.pose = 'idle';
      this.rig.root.visible = false;
    }
    if (v.def.kind === 'heli') this.labelHeliBtns(true);
    const engineKind = vehicleEngineKind(v.def.id);
    if (engineKind) {
      this.audio.engineStart(engineKind);
      this.audio.engineSet(0, 0);
    } else {
      this.audio.engineStop();
      this.audio.sfx('bell'); // cycle: tring-tring instead of an engine
    }
    this.audio.sfx('hit');
    return true;
  }

  /** Relabels the touch JUMP / SWAP buttons as UP / DOWN while flying a heli. */
  private labelHeliBtns(on: boolean): void {
    const j = document.getElementById('btn-jump');
    const s = document.getElementById('btn-swap');
    if (j) j.textContent = on ? 'UP ▲' : 'JUMP';
    if (s) s.textContent = on ? 'DOWN ▼' : 'SWAP';
  }

  dismount(): void {
    const v = this.riding;
    if (this.mode !== 'drive' || !v) return;
    v.speed = 0;
    v.lean = 0;
    v.pitch = 0;
    v.steerVis = 0;
    v.vy = 0;
    // a heli stays airborne when you hop out and settles down on its own
    if (v.def.kind !== 'heli') v.y = 0;
    this.labelHeliBtns(false);
    this.mode = 'foot';
    this.riding = null;
    this.envSpeed = 0;
    this.audio.engineStop();
    this.audio.engineSet(0, 0);

    this.scene.add(this.rig.root);
    this.rig.pose = 'idle';
    this.rig.root.visible = true;
    this.rig.root.scale.setScalar(0.85);
    this.rig.root.rotation.set(0, 0, 0);

    // step off to the vehicle's right side
    const off = v.def.w * 0.5 + 0.85;
    const rx = -Math.cos(v.yaw);
    const rz = Math.sin(v.yaw);
    this.x = v.x + rx * off;
    this.z = v.z + rz * off;
    this.y = 0;
    this.vy = 0;
    this.grounded = true;
    this.footBlob.visible = true;
    // land the vehicle's collider where it now sits, then push the player clear of it
    this.syncVehicle(v, 0, 0);
    const b = WORLD.far - 1.2;
    const bmax = Math.min(b, WORLD.waterX - 0.6);
    this.x = clamp(this.x, -b, bmax);
    this.z = clamp(this.z, -b, b);
    resolveCircle(this, 0.45, this.colliders);
    this.x = clamp(this.x, -b, bmax);
    this.z = clamp(this.z, -b, b);
    this.yaw = v.yaw;
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.root.rotation.y = this.yaw;
  }

  takeDamage(amount: number): void {
    this.hp = Math.max(0, this.hp - amount);
  }

  /** Registers streamed-in obstacles (procedural outskirts) with the camera boom check. */
  addBlockers(cols: Collider[]): void {
    for (const c of cols) {
      if (c.maxX - c.minX >= 2.5 && c.maxZ - c.minZ >= 2.5) this.camBlockers.push(c);
    }
  }

  /** Forgets streamed-out obstacles so unloaded chunks don't leak into `camBlockers`. */
  removeBlockers(cols: Collider[]): void {
    const gone = new Set(cols);
    this.camBlockers = this.camBlockers.filter((c) => !gone.has(c));
  }

  /** Teleports the player on foot and snaps the camera behind them. */
  placeAt(x: number, z: number, yaw: number): void {
    if (this.mode === 'drive') this.dismount();
    this.x = x;
    this.z = z;
    this.y = 0;
    this.vy = 0;
    this.yaw = yaw;
    this.camYaw = yaw + Math.PI;
    this.camInit = false;
    resolveCircle(this, 0.45, this.colliders);
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.root.rotation.y = this.yaw;
  }

  /** Drops a vehicle (and the rider, if seated in it) at a new spot and snaps the camera behind it. */
  placeVehicle(v: Vehicle, x: number, z: number, yaw: number): void {
    v.x = x;
    v.z = z;
    v.y = 0;
    v.vy = 0;
    v.speed = 0;
    v.lean = 0;
    v.pitch = 0;
    v.steerVis = 0;
    v.yaw = yaw;
    if (this.riding === v) {
      this.x = x;
      this.z = z;
      this.y = 0;
      this.yaw = yaw;
      this.camYaw = yaw + Math.PI;
      this.camPitch = 0.42;
      this.camInit = false;
    }
    this.syncVehicle(v, 0, 0);
  }

  /** Analytic over-the-shoulder aim ray: starts at the shoulder pivot, heads through the crosshair. */
  aimRay(origin: THREE.Vector3, dir: THREE.Vector3): void {
    const px = this.x + Math.cos(this.camYaw) * AIM_SHOULDER;
    const pz = this.z - Math.sin(this.camYaw) * AIM_SHOULDER;
    const cp = Math.cos(this.camPitch);
    origin.set(px, AIM_PIVOT_Y, pz);
    dir.set(-Math.sin(this.camYaw) * cp, -Math.sin(this.camPitch), -Math.cos(this.camYaw) * cp).normalize();
  }

  /** Applies upward recoil directly to the aim pitch; it recovers on its own. */
  kickPitch(k: number): void {
    this.camPitch = clamp(this.camPitch + k, -0.22, 0.95);
    this.recoverPitch += k;
  }

  private updateCamera(dt: number): void {
    const driving = this.mode === 'drive';
    const wantAim = !driving && this.aiming ? 1 : 0;
    this.aimAmt = damp(this.aimAmt, wantAim, wantAim ? 16 : 10, dt);
    if (Math.abs(this.aimAmt - wantAim) < 0.003) this.aimAmt = wantAim;
    const a = this.aimAmt;
    // over-the-shoulder pivot while aiming
    const shoulder = AIM_SHOULDER * a;
    const px = this.x + Math.cos(this.camYaw) * shoulder;
    const pz = this.z - Math.sin(this.camYaw) * shoulder;
    const targetY = driving ? this.y + 1.85 : 1.75 + (AIM_PIVOT_Y - 1.75) * a;
    this.camTarget.set(px, targetY, pz);
    const cp = Math.cos(this.camPitch);
    const sp = Math.sin(this.camPitch);
    const ox = Math.sin(this.camYaw) * cp * this.camDist;
    const oz = Math.cos(this.camYaw) * cp * this.camDist;
    const oy = sp * this.camDist;
    const bf = this.boomFraction(px, pz, ox, oz);
    const frac = bf >= 1 ? 1 : clamp(bf - 0.04, 0.02, 1);
    // when the wall is right behind the player, rise above the head instead of clipping into it
    const lift = bf < 0.5 ? (0.5 - bf) * 7 : 0;
    const want = this.camWant.set(px + ox * frac, Math.max(0.7, targetY + oy * frac + lift), pz + oz * frac);
    if (!this.camInit) {
      this.camPos.copy(want);
      this.camInit = true;
    } else {
      const k = 1 - Math.exp(-(a > 0.5 ? 18 : 9) * dt);
      this.camPos.lerp(want, k);
    }
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camTarget);
    // FOV kick while sprinting or gunning a fast ride; tight zoom while aiming
    const spd = this.riding ? Math.min(1, Math.abs(this.riding.speed) / this.riding.def.top) : 0;
    let wantFov = 58 + (driving ? spd * 9 : this.sprintAmt * 6);
    wantFov += (46 - wantFov) * a;
    if (Math.abs(this.camera.fov - wantFov) > 0.02) {
      this.camera.fov = damp(this.camera.fov, wantFov, 9, dt);
      this.camera.updateProjectionMatrix();
    }
  }

  /** Fraction (0..1) of the camera boom that stays clear of bulky colliders. */
  private boomFraction(px: number, pz: number, ox: number, oz: number): number {
    let best = 1;
    const pad = 0.4;
    for (const c of this.camBlockers) {
      // flying above the rooftops: don't let buildings below the heli squeeze the camera boom
      if (this.y > 2 && colliderTop(c) < this.y + 1.5) continue;
      const minX = c.minX - pad;
      const maxX = c.maxX + pad;
      const minZ = c.minZ - pad;
      const maxZ = c.maxZ + pad;
      let t0 = 0;
      let t1 = 1;
      if (Math.abs(ox) < 1e-6) {
        if (px < minX || px > maxX) continue;
      } else {
        let a = (minX - px) / ox;
        let b = (maxX - px) / ox;
        if (a > b) [a, b] = [b, a];
        if (a > t0) t0 = a;
        if (b < t1) t1 = b;
      }
      if (Math.abs(oz) < 1e-6) {
        if (pz < minZ || pz > maxZ) continue;
      } else {
        let a = (minZ - pz) / oz;
        let b = (maxZ - pz) / oz;
        if (a > b) [a, b] = [b, a];
        if (a > t0) t0 = a;
        if (b < t1) t1 = b;
      }
      if (t0 <= t1 && t1 > 0 && t0 < best && this.colliders.includes(c)) best = Math.max(0, t0);
    }
    return best;
  }
}
