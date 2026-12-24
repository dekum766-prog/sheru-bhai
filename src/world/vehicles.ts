import * as THREE from 'three';
import { buildBikeMesh, buildPart, box, cyl, glow, makeRiderMesh, sphere, toon, torus } from './characters';
import { POI } from './layout';
import { Collider } from '../engine/collide';
import type { EngineKind } from '../engine/audio';

export type VehicleId =
  | 'bike'
  | 'scooter'
  | 'cycle'
  | 'auto'
  | 'hatchback'
  | 'taxi'
  | 'suv'
  | 'muscle'
  | 'sports'
  | 'supercar'
  | 'lowrider'
  | 'pickup'
  | 'van'
  | 'bus'
  | 'truck'
  | 'tractor'
  | 'golfcart'
  | 'monster'
  | 'buggy'
  | 'police'
  | 'ambulance'
  | 'limo'
  | 'heli';

export type VehicleKind = 'bike' | 'car' | 'heli';

export interface VehicleDef {
  id: VehicleId;
  name: string;
  tag: string;
  kind: VehicleKind;
  /** top speed in m/s */
  top: number;
  accel: number;
  /** top reverse speed in m/s */
  rev: number;
  /** yaw rate (rad/s) at full grip */
  turn: number;
  /** roll into corners (rad) */
  lean: number;
  /** collision footprint: width (across) and length (along), metres */
  w: number;
  l: number;
  camDist: number;
  wheelR?: number;
  rider: 'sit' | 'hidden';
  /** rig root position on the vehicle (for visible riders) */
  seat?: [number, number, number];
  /** rig scale while seated (defaults to 0.85); smaller for low-roof cabins */
  seatScale?: number;
  silent?: boolean;
  hoverY?: number;
  /** shadow ellipse half-axes (width, length) */
  blob: [number, number];
}

export interface Siren {
  a: THREE.MeshBasicMaterial;
  b: THREE.MeshBasicMaterial;
  litA: number;
  dimA: number;
  litB: number;
  dimB: number;
}

export interface VehicleMesh {
  root: THREE.Group;
  wheels: THREE.Group[];
  steer: THREE.Group[];
  rotor?: THREE.Object3D;
  rotor2?: THREE.Object3D;
  siren?: Siren;
  lowrider?: boolean;
}

/** Minimal mesh handle for ambient traffic (no steering, rotors or sirens needed). */
export type TrafficMesh = Pick<VehicleMesh, 'root' | 'wheels'>;

export interface Vehicle {
  def: VehicleDef;
  mesh: VehicleMesh;
  x: number;
  z: number;
  y: number;
  /** Vertical speed (heli only). */
  vy: number;
  yaw: number;
  speed: number;
  lean: number;
  pitch: number;
  steerVis: number;
  blob: THREE.Mesh;
  col: Collider;
  phase: number;
}

/* ================= BUILD HELPERS ================= */

const TYRE = 0x17181b;
const GLASS = 0x1e2a33;
const DARK = 0x24272c;
const CHROME = 0xc4cad2;
const HEAD = 0xfff1c2;
const TAIL = 0xff3b2f;

function newMesh(root: THREE.Group, extra: Partial<VehicleMesh> = {}): VehicleMesh {
  root.rotation.order = 'YXZ';
  return { root, wheels: [], steer: [], ...extra };
}

function mkCarWheel(r: number, w: number, rim: number): THREE.Group {
  const g = new THREE.Group();
  const tyre = new THREE.Mesh(cyl(r, r, w, 14), toon(TYRE));
  tyre.rotation.z = Math.PI / 2;
  tyre.castShadow = true;
  g.add(tyre);
  const hub = new THREE.Mesh(cyl(r * 0.55, r * 0.55, w + 0.03, 10), toon(rim));
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  return g;
}

interface WheelSpec {
  x: number;
  z: number;
  r: number;
  w: number;
  front?: boolean;
  y?: number;
  rim?: number;
}

function addWheels(root: THREE.Group, mesh: VehicleMesh, list: WheelSpec[]): void {
  for (const s of list) {
    const wheel = mkCarWheel(s.r, s.w, s.rim ?? CHROME);
    if (s.front) {
      const pivot = new THREE.Group();
      pivot.position.set(s.x, s.y ?? s.r, s.z);
      pivot.add(wheel);
      root.add(pivot);
      mesh.steer.push(pivot);
    } else {
      wheel.position.set(s.x, s.y ?? s.r, s.z);
      root.add(wheel);
    }
    mesh.wheels.push(wheel);
  }
}

/* ================= BUILDERS (all face +Z) ================= */

function buildScooter(): VehicleMesh {
  const pink = toon(0xe2557f);
  const cream = toon(0xf3ead6);
  const dark = toon(DARK);
  const seat = toon(0x3a2a1e);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(0.46, 0.14, 1.1), m: cream, p: [0, 0.36, 0.05] },
      { g: box(0.4, 0.5, 0.5), m: pink, p: [0, 0.62, 0.55] },
      { g: box(0.42, 0.16, 0.66), m: pink, p: [0, 0.58, -0.55] },
      { g: box(0.42, 0.34, 0.64), m: pink, p: [0, 0.76, -0.62] },
      { g: box(0.4, 0.12, 0.72), m: seat, p: [0, 0.94, -0.45] },
      { g: box(0.44, 0.1, 0.34), m: pink, p: [0, 0.86, -0.99] },
      { g: cyl(0.04, 0.05, 0.62, 6), m: dark, p: [0, 0.86, 0.62], r: [0.3, 0, 0] },
      { g: box(0.62, 0.06, 0.07), m: dark, p: [0, 1.14, 0.52] },
      { g: cyl(0.045, 0.045, 0.14, 6), m: toon(0x111114), p: [-0.3, 1.14, 0.52], r: [0, 0, Math.PI / 2] },
      { g: cyl(0.045, 0.045, 0.14, 6), m: toon(0x111114), p: [0.3, 1.14, 0.52], r: [0, 0, Math.PI / 2] },
      { g: sphere(0.1), m: glow(HEAD), p: [0, 0.98, 0.66] },
      { g: sphere(0.05), m: glow(TAIL), p: [0, 0.86, -1.17] },
      { g: box(0.2, 0.08, 0.5), m: pink, p: [0, 0.5, 0.86] },
    ])
  );
  const mesh = newMesh(root);
  const wf = mkCarWheel(0.24, 0.16, 0xf3ead6);
  wf.position.set(0, 0.24, 0.86);
  root.add(wf);
  mesh.wheels.push(wf);
  const wr = mkCarWheel(0.24, 0.18, 0xf3ead6);
  wr.position.set(0, 0.24, -0.68);
  root.add(wr);
  mesh.wheels.push(wr);
  return mesh;
}

function buildCycle(): VehicleMesh {
  const red = toon(0xc9302c);
  const dark = toon(DARK);
  const chrome = toon(CHROME);
  const seat = toon(0x2a1c12);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(0.06, 0.06, 1.1), m: red, p: [0, 0.82, 0.05] },
      { g: cyl(0.035, 0.035, 0.86, 6), m: red, p: [0, 0.62, -0.12], r: [0.5, 0, 0] },
      { g: cyl(0.03, 0.03, 0.72, 6), m: red, p: [0, 0.58, -0.42], r: [-0.35, 0, 0] },
      { g: cyl(0.035, 0.035, 0.78, 6), m: dark, p: [0, 0.7, 0.64], r: [0.42, 0, 0] },
      { g: cyl(0.03, 0.03, 0.6, 6), m: chrome, p: [-0.2, 0.52, -0.6], r: [0, 0, 0.5] },
      { g: cyl(0.03, 0.03, 0.6, 6), m: chrome, p: [0.2, 0.52, -0.6], r: [0, 0, -0.5] },
      { g: cyl(0.03, 0.03, 0.62, 6), m: dark, p: [0, 1.02, 0.5], r: [0, 0, Math.PI / 2] },
      { g: cyl(0.045, 0.045, 0.12, 6), m: seat, p: [-0.3, 1.02, 0.5], r: [0, 0, Math.PI / 2] },
      { g: cyl(0.045, 0.045, 0.12, 6), m: seat, p: [0.3, 1.02, 0.5], r: [0, 0, Math.PI / 2] },
      { g: box(0.16, 0.08, 0.34), m: seat, p: [0, 0.98, -0.32] },
      { g: box(0.3, 0.04, 0.5), m: chrome, p: [0, 0.78, -0.8] },
      { g: sphere(0.05), m: glow(0xf2c21a), p: [-0.2, 1.07, 0.5] },
      { g: cyl(0.035, 0.035, 0.5, 6), m: dark, p: [0, 0.42, -0.08], r: [0, 0, Math.PI / 2] },
    ])
  );
  const mesh = newMesh(root);
  const makeWheel = (z: number): void => {
    const w = new THREE.Group();
    const t = new THREE.Mesh(torus(0.32, 0.045, 6, 16), toon(TYRE));
    t.rotation.y = Math.PI / 2;
    t.castShadow = true;
    w.add(t);
    const spokeMat = toon(CHROME);
    for (let i = 0; i < 3; i++) {
      const spoke = new THREE.Mesh(box(0.02, 0.62, 0.03), spokeMat);
      spoke.rotation.x = (i * Math.PI) / 3;
      w.add(spoke);
    }
    const hub = new THREE.Mesh(cyl(0.05, 0.05, 0.1, 8), spokeMat);
    hub.rotation.z = Math.PI / 2;
    w.add(hub);
    w.position.set(0, 0.365, z);
    root.add(w);
    mesh.wheels.push(w);
  };
  makeWheel(0.86);
  makeWheel(-0.82);
  return mesh;
}

function buildAuto(): VehicleMesh {
  const yellow = toon(0xf2c14e);
  const green = toon(0x2f9e5b);
  const dark = toon(0x1c1e22);
  const seat = toon(0x2a1c12);
  const glass = toon(0x7fa8b5);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.3, 0.36, 2.1), m: green, p: [0, 0.5, -0.05] },
      { g: box(1.24, 0.3, 0.5), m: yellow, p: [0, 0.7, 0.84] },
      { g: box(0.5, 0.3, 0.5), m: yellow, p: [0, 0.72, 0.55] },
      { g: box(1.14, 0.14, 0.62), m: seat, p: [0, 0.78, -0.2] },
      { g: box(1.14, 0.46, 0.12), m: seat, p: [0, 1.04, -0.56] },
      { g: box(1.34, 0.1, 1.0), m: yellow, p: [0, 1.76, 0.51] },
      { g: box(1.38, 0.08, 0.16), m: dark, p: [0, 1.7, 0.94] },
      { g: cyl(0.04, 0.04, 0.86, 6), m: dark, p: [-0.6, 1.28, 0.86] },
      { g: cyl(0.04, 0.04, 0.86, 6), m: dark, p: [0.6, 1.28, 0.86] },
      { g: cyl(0.04, 0.04, 0.86, 6), m: dark, p: [-0.6, 1.28, 0.08] },
      { g: cyl(0.04, 0.04, 0.86, 6), m: dark, p: [0.6, 1.28, 0.08] },
      { g: box(1.16, 0.6, 0.04), m: glass, p: [0, 1.3, 0.9], r: [-0.14, 0, 0] },
      { g: box(0.06, 0.3, 1.3), m: green, p: [-0.63, 0.84, -0.25] },
      { g: box(0.06, 0.3, 1.3), m: green, p: [0.63, 0.84, -0.25] },
      { g: sphere(0.1), m: glow(HEAD), p: [0, 0.72, 1.09] },
      { g: cyl(0.03, 0.03, 0.46, 6), m: dark, p: [0, 0.98, 0.74], r: [0.5, 0, 0] },
      { g: box(0.46, 0.05, 0.05), m: dark, p: [0, 1.08, 0.64] },
      { g: sphere(0.05), m: glow(TAIL), p: [-0.42, 0.62, -1.1] },
      { g: sphere(0.05), m: glow(TAIL), p: [0.42, 0.62, -1.1] },
      { g: box(1.0, 0.08, 0.08), m: dark, p: [0, 0.44, -1.12] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: 0, z: 0.95, r: 0.26, w: 0.14, front: true, rim: 0x9aa1ab },
    { x: -0.66, z: -0.66, r: 0.26, w: 0.16, rim: 0x9aa1ab },
    { x: 0.66, z: -0.66, r: 0.26, w: 0.16, rim: 0x9aa1ab },
  ]);
  return mesh;
}

function buildHatchback(): VehicleMesh {
  const body = toon(0xf1efe6);
  const glass = toon(GLASS);
  const dark = toon(0x2a2d33);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.55, 0.5, 3.3), m: body, p: [0, 0.62, 0] },
      { g: box(1.45, 0.56, 1.95), m: body, p: [0, 1.07, -0.18] },
      { g: box(1.47, 0.32, 1.62), m: glass, p: [0, 1.1, -0.16] },
      { g: box(1.36, 0.36, 0.06), m: glass, p: [0, 1.08, 0.81], r: [-0.42, 0, 0] },
      { g: box(1.6, 0.16, 0.16), m: dark, p: [0, 0.4, 1.62] },
      { g: box(1.6, 0.16, 0.16), m: dark, p: [0, 0.4, -1.62] },
      { g: box(1.3, 0.14, 0.06), m: dark, p: [0, 0.6, 1.66] },
      { g: sphere(0.1), m: glow(HEAD), p: [-0.52, 0.72, 1.63] },
      { g: sphere(0.1), m: glow(HEAD), p: [0.52, 0.72, 1.63] },
      { g: box(0.24, 0.16, 0.05), m: glow(TAIL), p: [-0.56, 0.74, -1.66] },
      { g: box(0.24, 0.16, 0.05), m: glow(TAIL), p: [0.56, 0.74, -1.66] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.7, z: 1.05, r: 0.3, w: 0.22, front: true },
    { x: 0.7, z: 1.05, r: 0.3, w: 0.22, front: true },
    { x: -0.7, z: -1.05, r: 0.3, w: 0.22 },
    { x: 0.7, z: -1.05, r: 0.3, w: 0.22 },
  ]);
  return mesh;
}

function buildTaxi(): VehicleMesh {
  const black = toon(0x23262b);
  const yellow = toon(0xf2c21a);
  const glass = toon(GLASS);
  const chrome = toon(CHROME);
  const dark = toon(DARK);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.72, 0.52, 4.4), m: black, p: [0, 0.66, 0] },
      { g: box(1.74, 0.18, 4.42), m: yellow, p: [0, 0.8, 0] },
      { g: box(1.62, 0.52, 2.2), m: yellow, p: [0, 1.17, -0.2] },
      { g: box(1.64, 0.32, 1.72), m: glass, p: [0, 1.19, -0.2] },
      { g: box(1.48, 0.36, 0.06), m: glass, p: [0, 1.16, 0.86], r: [-0.45, 0, 0] },
      { g: box(1.48, 0.34, 0.06), m: glass, p: [0, 1.16, -1.26], r: [0.45, 0, 0] },
      { g: box(0.62, 0.2, 0.26), m: yellow, p: [0, 1.53, -0.15] },
      { g: box(0.64, 0.06, 0.28), m: dark, p: [0, 1.56, -0.15] },
      { g: box(1.8, 0.14, 0.2), m: chrome, p: [0, 0.42, 2.2] },
      { g: box(1.8, 0.14, 0.2), m: chrome, p: [0, 0.42, -2.2] },
      { g: box(0.86, 0.22, 0.06), m: dark, p: [0, 0.7, 2.21] },
      { g: sphere(0.11), m: glow(HEAD), p: [-0.6, 0.74, 2.19] },
      { g: sphere(0.11), m: glow(HEAD), p: [0.6, 0.74, 2.19] },
      { g: box(0.3, 0.14, 0.05), m: glow(TAIL), p: [-0.62, 0.76, -2.21] },
      { g: box(0.3, 0.14, 0.05), m: glow(TAIL), p: [0.62, 0.76, -2.21] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.78, z: 1.4, r: 0.33, w: 0.24, front: true },
    { x: 0.78, z: 1.4, r: 0.33, w: 0.24, front: true },
    { x: -0.78, z: -1.4, r: 0.33, w: 0.24 },
    { x: 0.78, z: -1.4, r: 0.33, w: 0.24 },
  ]);
  return mesh;
}

function buildSuv(): VehicleMesh {
  const body = toon(0xecedef);
  const glass = toon(GLASS);
  const dark = toon(0x262a30);
  const chrome = toon(CHROME);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.85, 0.74, 4.3), m: body, p: [0, 0.8, 0] },
      { g: box(1.76, 0.72, 2.95), m: body, p: [0, 1.52, -0.35] },
      { g: box(1.78, 0.44, 2.62), m: glass, p: [0, 1.56, -0.32] },
      { g: box(1.56, 0.44, 0.06), m: glass, p: [0, 1.5, 1.1], r: [-0.3, 0, 0] },
      { g: box(1.5, 0.06, 0.08), m: dark, p: [0, 1.94, 0.5] },
      { g: box(1.5, 0.06, 0.08), m: dark, p: [0, 1.94, -1.2] },
      { g: box(0.07, 0.1, 1.9), m: dark, p: [-0.62, 1.92, -0.35] },
      { g: box(0.07, 0.1, 1.9), m: dark, p: [0.62, 1.92, -0.35] },
      { g: box(1.7, 0.36, 0.1), m: chrome, p: [0, 0.72, 2.22] },
      { g: box(1.3, 0.08, 0.12), m: chrome, p: [0, 0.98, 2.22] },
      { g: box(1.9, 0.18, 0.2), m: dark, p: [0, 0.44, 2.18] },
      { g: box(1.9, 0.18, 0.2), m: dark, p: [0, 0.44, -2.18] },
      { g: cyl(0.36, 0.36, 0.2, 12), m: toon(TYRE), p: [0, 1.05, -2.24], r: [Math.PI / 2, 0, 0] },
      { g: cyl(0.2, 0.2, 0.22, 10), m: chrome, p: [0, 1.05, -2.24], r: [Math.PI / 2, 0, 0] },
      { g: box(0.12, 0.08, 2.2), m: dark, p: [-0.95, 0.4, 0] },
      { g: box(0.12, 0.08, 2.2), m: dark, p: [0.95, 0.4, 0] },
      { g: sphere(0.12), m: glow(HEAD), p: [-0.62, 0.92, 2.15] },
      { g: sphere(0.12), m: glow(HEAD), p: [0.62, 0.92, 2.15] },
      { g: box(0.24, 0.3, 0.05), m: glow(TAIL), p: [-0.74, 0.98, -2.16] },
      { g: box(0.24, 0.3, 0.05), m: glow(TAIL), p: [0.74, 0.98, -2.16] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.84, z: 1.4, r: 0.4, w: 0.28, front: true, rim: 0x8a9099 },
    { x: 0.84, z: 1.4, r: 0.4, w: 0.28, front: true, rim: 0x8a9099 },
    { x: -0.84, z: -1.4, r: 0.4, w: 0.28, rim: 0x8a9099 },
    { x: 0.84, z: -1.4, r: 0.4, w: 0.28, rim: 0x8a9099 },
  ]);
  return mesh;
}

function buildMuscle(): VehicleMesh {
  const body = toon(0xe2701e);
  const stripe = toon(0x1b1c20);
  const glass = toon(GLASS);
  const dark = toon(0x23262b);
  const chrome = toon(CHROME);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.9, 0.5, 4.7), m: body, p: [0, 0.62, 0] },
      { g: box(1.7, 0.46, 1.95), m: body, p: [0, 1.08, -0.5] },
      { g: box(1.72, 0.3, 1.55), m: glass, p: [0, 1.1, -0.5] },
      { g: box(1.5, 0.34, 0.06), m: glass, p: [0, 1.07, 0.5], r: [-0.5, 0, 0] },
      { g: box(1.5, 0.32, 0.06), m: glass, p: [0, 1.07, -1.5], r: [0.5, 0, 0] },
      { g: box(0.2, 0.012, 2.2), m: stripe, p: [-0.2, 0.876, 1.28] },
      { g: box(0.2, 0.012, 2.2), m: stripe, p: [0.2, 0.876, 1.28] },
      { g: box(0.2, 0.012, 1.9), m: stripe, p: [-0.2, 1.316, -0.5] },
      { g: box(0.2, 0.012, 1.9), m: stripe, p: [0.2, 1.316, -0.5] },
      { g: box(0.2, 0.012, 1.1), m: stripe, p: [-0.2, 0.876, -1.85] },
      { g: box(0.2, 0.012, 1.1), m: stripe, p: [0.2, 0.876, -1.85] },
      { g: box(0.56, 0.16, 0.8), m: dark, p: [0, 0.93, 1.45] },
      { g: box(0.4, 0.1, 0.2), m: dark, p: [0, 0.98, 1.86] },
      { g: box(1.46, 0.28, 0.08), m: dark, p: [0, 0.66, 2.35] },
      { g: box(1.94, 0.16, 0.16), m: chrome, p: [0, 0.44, 2.33] },
      { g: box(1.94, 0.16, 0.16), m: chrome, p: [0, 0.44, -2.33] },
      { g: sphere(0.1), m: glow(HEAD), p: [-0.68, 0.7, 2.33] },
      { g: sphere(0.1), m: glow(HEAD), p: [0.68, 0.7, 2.33] },
      { g: box(1.5, 0.14, 0.05), m: glow(TAIL), p: [0, 0.72, -2.36] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.86, z: 1.5, r: 0.36, w: 0.28, front: true, rim: 0x2f333a },
    { x: 0.86, z: 1.5, r: 0.36, w: 0.28, front: true, rim: 0x2f333a },
    { x: -0.86, z: -1.5, r: 0.36, w: 0.28, rim: 0x2f333a },
    { x: 0.86, z: -1.5, r: 0.36, w: 0.28, rim: 0x2f333a },
  ]);
  return mesh;
}

function buildSports(): VehicleMesh {
  const red = toon(0xd42a2a);
  const white = toon(0xf3f1ea);
  const dark = toon(0x1e2126);
  const glass = toon(GLASS);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.95, 0.42, 4.5), m: red, p: [0, 0.52, 0] },
      { g: box(1.55, 0.4, 1.85), m: red, p: [0, 0.92, -0.35] },
      { g: box(1.58, 0.28, 1.5), m: glass, p: [0, 0.95, -0.35] },
      { g: box(1.36, 0.3, 0.06), m: glass, p: [0, 0.92, 0.58], r: [-0.55, 0, 0] },
      { g: box(1.36, 0.3, 0.06), m: glass, p: [0, 0.92, -1.28], r: [0.55, 0, 0] },
      { g: box(0.34, 0.012, 1.7), m: white, p: [0, 0.736, 1.4] },
      { g: box(0.34, 0.012, 1.7), m: white, p: [0, 1.126, -0.35] },
      { g: box(1.95, 0.08, 0.5), m: dark, p: [0, 0.28, 2.2] },
      { g: box(0.08, 0.14, 3.0), m: dark, p: [-0.98, 0.32, 0] },
      { g: box(0.08, 0.14, 3.0), m: dark, p: [0.98, 0.32, 0] },
      { g: box(0.08, 0.22, 0.12), m: dark, p: [-0.6, 0.92, -2.05] },
      { g: box(0.08, 0.22, 0.12), m: dark, p: [0.6, 0.92, -2.05] },
      { g: box(1.7, 0.07, 0.42), m: dark, p: [0, 1.07, -2.1] },
      { g: box(0.5, 0.1, 0.05), m: glow(HEAD), p: [-0.55, 0.6, 2.24] },
      { g: box(0.5, 0.1, 0.05), m: glow(HEAD), p: [0.55, 0.6, 2.24] },
      { g: box(1.6, 0.1, 0.05), m: glow(TAIL), p: [0, 0.64, -2.26] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.88, z: 1.45, r: 0.35, w: 0.3, front: true, rim: 0xe8b33a },
    { x: 0.88, z: 1.45, r: 0.35, w: 0.3, front: true, rim: 0xe8b33a },
    { x: -0.88, z: -1.45, r: 0.35, w: 0.3, rim: 0xe8b33a },
    { x: 0.88, z: -1.45, r: 0.35, w: 0.3, rim: 0xe8b33a },
  ]);
  return mesh;
}

function buildSupercar(): VehicleMesh {
  const lime = toon(0x9be03a);
  const dark = toon(0x1a1c20);
  const glass = toon(GLASS);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(2.0, 0.36, 4.6), m: lime, p: [0, 0.46, 0] },
      { g: box(1.86, 0.16, 1.4), m: lime, p: [0, 0.6, 1.5] },
      { g: box(1.35, 0.34, 1.55), m: glass, p: [0, 0.82, -0.3] },
      { g: box(0.1, 0.2, 3.2), m: dark, p: [-1.0, 0.32, 0] },
      { g: box(0.1, 0.2, 3.2), m: dark, p: [1.0, 0.32, 0] },
      { g: box(1.9, 0.1, 0.4), m: dark, p: [0, 0.3, 2.15] },
      { g: box(1.84, 0.18, 0.2), m: dark, p: [0, 0.34, -2.25] },
      { g: box(0.08, 0.34, 0.14), m: dark, p: [-0.62, 0.98, -2.02] },
      { g: box(0.08, 0.34, 0.14), m: dark, p: [0.62, 0.98, -2.02] },
      { g: box(1.9, 0.06, 0.46), m: dark, p: [0, 1.17, -2.1] },
      { g: box(0.42, 0.07, 0.05), m: glow(HEAD), p: [-0.6, 0.56, 2.3] },
      { g: box(0.42, 0.07, 0.05), m: glow(HEAD), p: [0.6, 0.56, 2.3] },
      { g: box(1.7, 0.08, 0.05), m: glow(TAIL), p: [0, 0.62, -2.31] },
      { g: box(0.06, 0.3, 0.5), m: dark, p: [-1.0, 0.62, -0.9] },
      { g: box(0.06, 0.3, 0.5), m: dark, p: [1.0, 0.62, -0.9] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.9, z: 1.5, r: 0.34, w: 0.32, front: true, rim: 0x22252b },
    { x: 0.9, z: 1.5, r: 0.34, w: 0.32, front: true, rim: 0x22252b },
    { x: -0.9, z: -1.5, r: 0.34, w: 0.32, rim: 0x22252b },
    { x: 0.9, z: -1.5, r: 0.34, w: 0.32, rim: 0x22252b },
  ]);
  return mesh;
}

function buildLowrider(): VehicleMesh {
  const purple = toon(0x6a2fa0);
  const cream = toon(0xf1e5c8);
  const chrome = toon(CHROME);
  const glass = toon(GLASS);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.95, 0.52, 5.2), m: purple, p: [0, 0.62, 0] },
      { g: box(1.7, 0.46, 2.05), m: purple, p: [0, 1.09, -0.55] },
      { g: box(1.72, 0.3, 1.68), m: glass, p: [0, 1.11, -0.55] },
      { g: box(1.72, 0.06, 1.95), m: cream, p: [0, 1.34, -0.55] },
      { g: box(1.5, 0.34, 0.06), m: glass, p: [0, 1.08, 0.48], r: [-0.42, 0, 0] },
      { g: box(1.5, 0.32, 0.06), m: glass, p: [0, 1.08, -1.59], r: [0.42, 0, 0] },
      { g: box(0.05, 0.07, 4.7), m: chrome, p: [-0.985, 0.74, 0] },
      { g: box(0.05, 0.07, 4.7), m: chrome, p: [0.985, 0.74, 0] },
      { g: box(2.04, 0.18, 0.22), m: chrome, p: [0, 0.42, 2.58] },
      { g: box(2.04, 0.18, 0.22), m: chrome, p: [0, 0.42, -2.58] },
      { g: box(1.2, 0.24, 0.06), m: chrome, p: [0, 0.68, 2.6] },
      { g: sphere(0.12), m: glow(HEAD), p: [-0.66, 0.74, 2.58] },
      { g: sphere(0.12), m: glow(HEAD), p: [0.66, 0.74, 2.58] },
      { g: box(0.34, 0.12, 0.05), m: glow(TAIL), p: [-0.7, 0.76, -2.6] },
      { g: box(0.34, 0.12, 0.05), m: glow(TAIL), p: [0.7, 0.76, -2.6] },
    ])
  );
  const mesh = newMesh(root, { lowrider: true });
  addWheels(root, mesh, [
    { x: -0.86, z: 1.65, r: 0.36, w: 0.24, front: true, rim: 0xf2f0e6 },
    { x: 0.86, z: 1.65, r: 0.36, w: 0.24, front: true, rim: 0xf2f0e6 },
    { x: -0.86, z: -1.65, r: 0.36, w: 0.24, rim: 0xf2f0e6 },
    { x: 0.86, z: -1.65, r: 0.36, w: 0.24, rim: 0xf2f0e6 },
  ]);
  return mesh;
}

function buildPickup(): VehicleMesh {
  const blue = toon(0x24548f);
  const dark = toon(0x22262c);
  const glass = toon(GLASS);
  const chrome = toon(CHROME);
  const wood = toon(0x8a5a2e);
  const woodD = toon(0x6d4522);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.9, 0.5, 5.0), m: blue, p: [0, 0.68, 0] },
      { g: box(1.8, 0.64, 1.75), m: blue, p: [0, 1.24, 0.55] },
      { g: box(1.83, 0.36, 1.42), m: glass, p: [0, 1.28, 0.55] },
      { g: box(1.58, 0.4, 0.06), m: glass, p: [0, 1.24, 1.32], r: [-0.32, 0, 0] },
      { g: box(0.1, 0.36, 2.5), m: blue, p: [-0.9, 1.1, -1.25] },
      { g: box(0.1, 0.36, 2.5), m: blue, p: [0.9, 1.1, -1.25] },
      { g: box(1.9, 0.36, 0.1), m: blue, p: [0, 1.1, -2.45] },
      { g: box(1.7, 0.06, 2.4), m: dark, p: [0, 0.95, -1.25] },
      { g: box(0.62, 0.6, 0.62), m: wood, p: [-0.35, 1.28, -1.3] },
      { g: box(0.55, 0.5, 0.55), m: woodD, p: [0.38, 1.23, -1.75], r: [0, 0.3, 0] },
      { g: box(1.96, 0.16, 0.18), m: chrome, p: [0, 0.46, 2.48] },
      { g: box(1.96, 0.16, 0.18), m: chrome, p: [0, 0.46, -2.48] },
      { g: box(1.2, 0.26, 0.06), m: dark, p: [0, 0.72, 2.48] },
      { g: sphere(0.11), m: glow(HEAD), p: [-0.66, 0.8, 2.46] },
      { g: sphere(0.11), m: glow(HEAD), p: [0.66, 0.8, 2.46] },
      { g: box(0.26, 0.18, 0.05), m: glow(TAIL), p: [-0.72, 0.8, -2.48] },
      { g: box(0.26, 0.18, 0.05), m: glow(TAIL), p: [0.72, 0.8, -2.48] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.86, z: 1.6, r: 0.38, w: 0.28, front: true, rim: 0x9aa1ab },
    { x: 0.86, z: 1.6, r: 0.38, w: 0.28, front: true, rim: 0x9aa1ab },
    { x: -0.86, z: -1.6, r: 0.38, w: 0.28, rim: 0x9aa1ab },
    { x: 0.86, z: -1.6, r: 0.38, w: 0.28, rim: 0x9aa1ab },
  ]);
  return mesh;
}

function buildVan(): VehicleMesh {
  const white = toon(0xf0f1f2);
  const red = toon(0xd93b3b);
  const dark = toon(0x262a30);
  const glass = toon(GLASS);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.85, 1.34, 4.5), m: white, p: [0, 1.07, 0] },
      { g: box(1.87, 0.18, 4.3), m: red, p: [0, 0.74, 0] },
      { g: box(1.87, 0.42, 3.0), m: glass, p: [0, 1.44, -0.35] },
      { g: box(1.6, 0.5, 0.06), m: glass, p: [0, 1.38, 2.26], r: [-0.14, 0, 0] },
      { g: box(1.6, 0.36, 0.06), m: glass, p: [0, 1.44, -2.26] },
      { g: box(1.3, 0.3, 0.06), m: dark, p: [0, 0.86, 2.26] },
      { g: box(1.9, 0.16, 0.18), m: dark, p: [0, 0.44, 2.24] },
      { g: box(1.9, 0.16, 0.18), m: dark, p: [0, 0.44, -2.24] },
      { g: box(1.5, 0.06, 0.08), m: dark, p: [0, 1.8, 1.2] },
      { g: box(1.5, 0.06, 0.08), m: dark, p: [0, 1.8, -1.2] },
      { g: box(0.07, 0.1, 2.5), m: dark, p: [-0.62, 1.78, 0] },
      { g: box(0.07, 0.1, 2.5), m: dark, p: [0.62, 1.78, 0] },
      { g: box(0.5, 0.3, 0.7), m: toon(0x8a5a2e), p: [0.2, 1.98, -0.6] },
      { g: sphere(0.1), m: glow(HEAD), p: [-0.62, 0.86, 2.25] },
      { g: sphere(0.1), m: glow(HEAD), p: [0.62, 0.86, 2.25] },
      { g: box(0.22, 0.24, 0.05), m: glow(TAIL), p: [-0.72, 0.92, -2.28] },
      { g: box(0.22, 0.24, 0.05), m: glow(TAIL), p: [0.72, 0.92, -2.28] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.8, z: 1.45, r: 0.34, w: 0.24, front: true, rim: 0x9aa1ab },
    { x: 0.8, z: 1.45, r: 0.34, w: 0.24, front: true, rim: 0x9aa1ab },
    { x: -0.8, z: -1.45, r: 0.34, w: 0.24, rim: 0x9aa1ab },
    { x: 0.8, z: -1.45, r: 0.34, w: 0.24, rim: 0x9aa1ab },
  ]);
  return mesh;
}

function buildBus(): VehicleMesh {
  const yellow = toon(0xf2c21a);
  const red = toon(0xc9302c);
  const glass = toon(GLASS);
  const dark = toon(DARK);
  const white = toon(0xf3f3ee);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(2.4, 2.3, 8.6), m: yellow, p: [0, 1.6, 0] },
      { g: box(2.42, 0.5, 8.62), m: red, p: [0, 0.72, 0] },
      { g: box(2.43, 0.72, 7.7), m: glass, p: [0, 2.02, -0.2] },
      { g: box(2.1, 0.9, 0.06), m: glass, p: [0, 2.0, 4.31] },
      { g: box(2.1, 0.7, 0.06), m: glass, p: [0, 2.05, -4.31] },
      { g: box(1.5, 0.34, 0.06), m: dark, p: [0, 2.52, 4.32] },
      { g: box(1.2, 0.14, 0.04), m: glow(0xffc84a), p: [0, 2.52, 4.34] },
      { g: box(0.05, 1.7, 0.95), m: dark, p: [1.21, 1.45, 3.0] },
      { g: box(0.05, 1.7, 0.95), m: dark, p: [-1.21, 1.45, 3.0] },
      { g: box(0.05, 1.7, 0.95), m: dark, p: [1.21, 1.45, 0.6] },
      { g: box(1.6, 0.08, 0.9), m: white, p: [0, 2.78, 1.8] },
      { g: box(1.6, 0.08, 0.9), m: white, p: [0, 2.78, -1.8] },
      { g: box(2.46, 0.24, 0.2), m: dark, p: [0, 0.5, 4.3] },
      { g: box(2.46, 0.24, 0.2), m: dark, p: [0, 0.5, -4.3] },
      { g: sphere(0.16), m: glow(HEAD), p: [-0.86, 0.98, 4.3] },
      { g: sphere(0.16), m: glow(HEAD), p: [0.86, 0.98, 4.3] },
      { g: box(0.2, 0.34, 0.05), m: glow(TAIL), p: [-0.96, 1.0, -4.33] },
      { g: box(0.2, 0.34, 0.05), m: glow(TAIL), p: [0.96, 1.0, -4.33] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -1.08, z: 2.7, r: 0.5, w: 0.34, front: true, rim: 0x8a8f98 },
    { x: 1.08, z: 2.7, r: 0.5, w: 0.34, front: true, rim: 0x8a8f98 },
    { x: -1.08, z: -2.6, r: 0.5, w: 0.34, rim: 0x8a8f98 },
    { x: 1.08, z: -2.6, r: 0.5, w: 0.34, rim: 0x8a8f98 },
  ]);
  return mesh;
}

function buildTruck(): VehicleMesh {
  const cabRed = toon(0xd93b3b);
  const cargo = toon(0xf1e5c8);
  const teal = toon(0x1f8f8f);
  const yellow = toon(0xf2c21a);
  const dark = toon(DARK);
  const glass = toon(GLASS);
  const chrome = toon(CHROME);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.7, 0.28, 7.3), m: dark, p: [0, 0.72, 0] },
      { g: box(2.2, 1.9, 1.85), m: cabRed, p: [0, 1.78, 2.6] },
      { g: box(1.9, 0.62, 0.06), m: glass, p: [0, 2.2, 3.54], r: [-0.1, 0, 0] },
      { g: box(0.06, 0.5, 0.9), m: glass, p: [-1.11, 2.2, 2.75] },
      { g: box(0.06, 0.5, 0.9), m: glass, p: [1.11, 2.2, 2.75] },
      { g: box(1.4, 0.34, 0.06), m: dark, p: [0, 1.3, 3.54] },
      { g: box(2.3, 0.34, 0.2), m: chrome, p: [0, 0.66, 3.58] },
      { g: box(2.4, 2.25, 4.9), m: cargo, p: [0, 2.05, -1.05] },
      { g: box(2.42, 0.5, 4.92), m: teal, p: [0, 1.32, -1.05] },
      { g: box(2.42, 0.3, 4.92), m: yellow, p: [0, 2.86, -1.05] },
      { g: box(2.43, 0.22, 2.4), m: cabRed, p: [0, 2.2, -1.05] },
      { g: box(1.9, 0.3, 0.12), m: dark, p: [0, 0.7, -3.55] },
      { g: sphere(0.13), m: glow(HEAD), p: [-0.8, 1.1, 3.55] },
      { g: sphere(0.13), m: glow(HEAD), p: [0.8, 1.1, 3.55] },
      { g: box(0.24, 0.16, 0.05), m: glow(TAIL), p: [-0.95, 1.0, -3.53] },
      { g: box(0.24, 0.16, 0.05), m: glow(TAIL), p: [0.95, 1.0, -3.53] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.92, z: 2.75, r: 0.45, w: 0.3, front: true, rim: 0x9aa1ab },
    { x: 0.92, z: 2.75, r: 0.45, w: 0.3, front: true, rim: 0x9aa1ab },
    { x: -1.0, z: -1.5, r: 0.45, w: 0.56, rim: 0x9aa1ab },
    { x: 1.0, z: -1.5, r: 0.45, w: 0.56, rim: 0x9aa1ab },
    { x: -1.0, z: -2.6, r: 0.45, w: 0.56, rim: 0x9aa1ab },
    { x: 1.0, z: -2.6, r: 0.45, w: 0.56, rim: 0x9aa1ab },
  ]);
  return mesh;
}

function buildTractor(): VehicleMesh {
  const red = toon(0xc9302c);
  const dark = toon(DARK);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(0.9, 0.62, 1.6), m: red, p: [0, 1.02, 0.42] },
      { g: box(0.8, 0.42, 0.08), m: dark, p: [0, 1.02, 1.24] },
      { g: box(1.06, 0.2, 1.3), m: red, p: [0, 0.72, 0.48] },
      { g: box(0.62, 0.14, 0.6), m: dark, p: [0, 1.32, -0.5] },
      { g: box(0.62, 0.5, 0.12), m: dark, p: [0, 1.56, -0.78] },
      { g: cyl(0.05, 0.06, 1.1, 6), m: dark, p: [0.32, 1.85, 0.95] },
      { g: box(0.12, 0.1, 0.12), m: dark, p: [0.32, 2.44, 0.95] },
      { g: cyl(0.04, 0.04, 0.5, 6), m: dark, p: [0, 1.44, 0.12], r: [0.5, 0, 0] },
      { g: torus(0.17, 0.035, 6, 12), m: dark, p: [0, 1.62, 0.28], r: [0.9, 0, 0] },
      { g: box(0.42, 0.07, 1.5), m: red, p: [-0.78, 1.3, -0.55] },
      { g: box(0.42, 0.07, 1.5), m: red, p: [0.78, 1.3, -0.55] },
      { g: box(1.3, 0.08, 0.1), m: dark, p: [0, 0.34, 1.05] },
      { g: box(0.08, 0.5, 0.1), m: dark, p: [-0.62, 0.5, 1.05] },
      { g: box(0.08, 0.5, 0.1), m: dark, p: [0.62, 0.5, 1.05] },
      { g: sphere(0.09), m: glow(HEAD), p: [-0.28, 1.12, 1.26] },
      { g: sphere(0.09), m: glow(HEAD), p: [0.28, 1.12, 1.26] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.62, z: 1.05, r: 0.3, w: 0.2, front: true, rim: 0xe8b33a },
    { x: 0.62, z: 1.05, r: 0.3, w: 0.2, front: true, rim: 0xe8b33a },
    { x: -0.78, z: -0.55, r: 0.62, w: 0.36, rim: 0xe8b33a },
    { x: 0.78, z: -0.55, r: 0.62, w: 0.36, rim: 0xe8b33a },
  ]);
  return mesh;
}

function buildGolfcart(): VehicleMesh {
  const white = toon(0xf1f2f0);
  const green = toon(0x1f6b46);
  const dark = toon(DARK);
  const glass = toon(0x8fb7c4);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.2, 0.2, 2.4), m: white, p: [0, 0.36, 0] },
      { g: box(1.2, 0.44, 0.62), m: white, p: [0, 0.66, 0.86] },
      { g: box(1.2, 0.4, 1.05), m: white, p: [0, 0.64, -0.66] },
      { g: box(1.12, 0.1, 0.56), m: dark, p: [0, 0.75, -0.25] },
      { g: box(1.12, 0.5, 0.12), m: dark, p: [0, 1.05, -0.56] },
      { g: box(1.26, 0.08, 2.1), m: green, p: [0, 1.78, -0.1] },
      { g: cyl(0.035, 0.035, 1.1, 6), m: dark, p: [-0.56, 1.24, 0.82] },
      { g: cyl(0.035, 0.035, 1.1, 6), m: dark, p: [0.56, 1.24, 0.82] },
      { g: cyl(0.035, 0.035, 1.1, 6), m: dark, p: [-0.56, 1.24, -0.92] },
      { g: cyl(0.035, 0.035, 1.1, 6), m: dark, p: [0.56, 1.24, -0.92] },
      { g: box(1.05, 0.56, 0.04), m: glass, p: [0, 1.38, 0.86], r: [-0.2, 0, 0] },
      { g: sphere(0.08), m: glow(HEAD), p: [-0.4, 0.72, 1.18] },
      { g: sphere(0.08), m: glow(HEAD), p: [0.4, 0.72, 1.18] },
      { g: box(1.1, 0.08, 0.1), m: dark, p: [0, 0.4, 1.2] },
      { g: box(1.1, 0.08, 0.1), m: dark, p: [0, 0.4, -1.2] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.58, z: 0.82, r: 0.24, w: 0.18, front: true, rim: 0xf1f2f0 },
    { x: 0.58, z: 0.82, r: 0.24, w: 0.18, front: true, rim: 0xf1f2f0 },
    { x: -0.58, z: -0.82, r: 0.24, w: 0.18, rim: 0xf1f2f0 },
    { x: 0.58, z: -0.82, r: 0.24, w: 0.18, rim: 0xf1f2f0 },
  ]);
  return mesh;
}

function buildMonster(): VehicleMesh {
  const bodyRed = toon(0xd93b3b);
  const dark = toon(0x1f2226);
  const yellow = toon(0xf2c21a);
  const glass = toon(GLASS);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.5, 0.3, 3.9), m: dark, p: [0, 1.62, 0] },
      { g: box(0.2, 0.7, 0.22), m: dark, p: [-0.8, 1.25, 1.45] },
      { g: box(0.2, 0.7, 0.22), m: dark, p: [0.8, 1.25, 1.45] },
      { g: box(0.2, 0.7, 0.22), m: dark, p: [-0.8, 1.25, -1.45] },
      { g: box(0.2, 0.7, 0.22), m: dark, p: [0.8, 1.25, -1.45] },
      { g: box(1.9, 0.6, 4.4), m: bodyRed, p: [0, 2.05, 0] },
      { g: box(1.8, 0.68, 1.75), m: bodyRed, p: [0, 2.68, 0.6] },
      { g: box(1.83, 0.36, 1.4), m: glass, p: [0, 2.72, 0.6] },
      { g: box(1.56, 0.4, 0.06), m: glass, p: [0, 2.68, 1.4], r: [-0.3, 0, 0] },
      { g: box(0.1, 0.42, 2.45), m: bodyRed, p: [-0.9, 2.5, -1.0] },
      { g: box(0.1, 0.42, 2.45), m: bodyRed, p: [0.9, 2.5, -1.0] },
      { g: box(1.9, 0.42, 0.1), m: bodyRed, p: [0, 2.5, -2.15] },
      { g: box(0.24, 0.012, 0.8), m: yellow, p: [-0.25, 2.356, 1.85] },
      { g: box(0.24, 0.012, 0.8), m: yellow, p: [0.25, 2.356, 1.85] },
      { g: box(0.24, 0.012, 1.6), m: yellow, p: [-0.25, 3.026, 0.6] },
      { g: box(0.24, 0.012, 1.6), m: yellow, p: [0.25, 3.026, 0.6] },
      { g: box(2.0, 0.2, 0.24), m: dark, p: [0, 1.9, 2.22] },
      { g: box(2.0, 0.2, 0.24), m: dark, p: [0, 1.9, -2.22] },
      { g: box(1.3, 0.3, 0.06), m: dark, p: [0, 2.1, 2.2] },
      { g: sphere(0.13), m: glow(HEAD), p: [-0.66, 2.18, 2.2] },
      { g: sphere(0.13), m: glow(HEAD), p: [0.66, 2.18, 2.2] },
      { g: box(0.26, 0.2, 0.05), m: glow(TAIL), p: [-0.7, 2.2, -2.24] },
      { g: box(0.26, 0.2, 0.05), m: glow(TAIL), p: [0.7, 2.2, -2.24] },
      { g: box(1.1, 0.08, 0.16), m: dark, p: [0, 3.04, 0.9] },
      { g: sphere(0.08), m: glow(0xffe27a), p: [-0.4, 3.12, 0.9] },
      { g: sphere(0.08), m: glow(0xffe27a), p: [-0.14, 3.12, 0.9] },
      { g: sphere(0.08), m: glow(0xffe27a), p: [0.14, 3.12, 0.9] },
      { g: sphere(0.08), m: glow(0xffe27a), p: [0.4, 3.12, 0.9] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -1.02, z: 1.45, r: 0.82, w: 0.5, front: true, rim: 0xd0d4da },
    { x: 1.02, z: 1.45, r: 0.82, w: 0.5, front: true, rim: 0xd0d4da },
    { x: -1.02, z: -1.45, r: 0.82, w: 0.5, rim: 0xd0d4da },
    { x: 1.02, z: -1.45, r: 0.82, w: 0.5, rim: 0xd0d4da },
  ]);
  return mesh;
}

function buildBuggy(): VehicleMesh {
  const orange = toon(0xe07b1f);
  const dark = toon(DARK);
  const chrome = toon(CHROME);
  const seat = toon(0x2a2d33);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.5, 0.16, 2.9), m: orange, p: [0, 0.62, 0.05] },
      { g: box(1.3, 0.34, 0.7), m: orange, p: [0, 0.78, 0.95] },
      { g: box(0.95, 0.5, 0.75), m: dark, p: [0, 0.98, -1.05] },
      { g: cyl(0.05, 0.05, 0.8, 6), m: chrome, p: [-0.3, 1.35, -1.35], r: [0.5, 0, 0] },
      { g: cyl(0.05, 0.05, 0.8, 6), m: chrome, p: [0.3, 1.35, -1.35], r: [0.5, 0, 0] },
      { g: box(0.86, 0.12, 0.6), m: seat, p: [0, 0.82, -0.1] },
      { g: box(0.86, 0.5, 0.1), m: seat, p: [0, 1.1, -0.44] },
      { g: box(0.07, 1.05, 0.07), m: dark, p: [-0.6, 1.2, -0.25] },
      { g: box(0.07, 1.05, 0.07), m: dark, p: [0.6, 1.2, -0.25] },
      { g: box(1.27, 0.07, 0.07), m: dark, p: [0, 1.72, -0.25] },
      { g: box(0.07, 0.85, 0.07), m: dark, p: [-0.5, 1.1, 0.72] },
      { g: box(0.07, 0.85, 0.07), m: dark, p: [0.5, 1.1, 0.72] },
      { g: box(1.07, 0.07, 0.07), m: dark, p: [0, 1.52, 0.72] },
      { g: box(0.07, 0.07, 1.15), m: dark, p: [-0.55, 1.72, -0.78], r: [0.35, 0, 0] },
      { g: box(0.07, 0.07, 1.15), m: dark, p: [0.55, 1.72, -0.78], r: [0.35, 0, 0] },
      { g: sphere(0.09), m: glow(HEAD), p: [-0.42, 0.86, 1.32] },
      { g: sphere(0.09), m: glow(HEAD), p: [0.42, 0.86, 1.32] },
      { g: box(1.4, 0.1, 0.14), m: dark, p: [0, 0.56, 1.4] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.72, z: 1.05, r: 0.34, w: 0.24, front: true, rim: 0xe8b33a },
    { x: 0.72, z: 1.05, r: 0.34, w: 0.24, front: true, rim: 0xe8b33a },
    { x: -0.84, z: -1.0, r: 0.52, w: 0.44, rim: 0xe8b33a },
    { x: 0.84, z: -1.0, r: 0.52, w: 0.44, rim: 0xe8b33a },
  ]);
  return mesh;
}

function buildPolice(): VehicleMesh {
  const white = toon(0xf3f5f8);
  const blue = toon(0x1f5fa8);
  const dark = toon(0x22262c);
  const glass = toon(GLASS);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.8, 0.52, 4.5), m: white, p: [0, 0.66, 0] },
      { g: box(1.82, 0.22, 4.2), m: blue, p: [0, 0.79, 0] },
      { g: box(1.66, 0.52, 2.15), m: white, p: [0, 1.17, -0.2] },
      { g: box(1.68, 0.32, 1.72), m: glass, p: [0, 1.19, -0.2] },
      { g: box(1.5, 0.36, 0.06), m: glass, p: [0, 1.16, 0.86], r: [-0.45, 0, 0] },
      { g: box(1.5, 0.34, 0.06), m: glass, p: [0, 1.16, -1.25], r: [0.45, 0, 0] },
      { g: box(1.0, 0.06, 0.3), m: dark, p: [0, 1.46, -0.2] },
      { g: box(1.3, 0.4, 0.08), m: dark, p: [0, 0.72, 2.29] },
      { g: box(1.8, 0.16, 0.2), m: dark, p: [0, 0.44, 2.24] },
      { g: box(1.8, 0.16, 0.2), m: dark, p: [0, 0.44, -2.24] },
      { g: box(0.8, 0.22, 0.06), m: dark, p: [0, 0.7, 2.26] },
      { g: sphere(0.11), m: glow(HEAD), p: [-0.6, 0.76, 2.24] },
      { g: sphere(0.11), m: glow(HEAD), p: [0.6, 0.76, 2.24] },
      { g: box(0.3, 0.14, 0.05), m: glow(TAIL), p: [-0.62, 0.78, -2.26] },
      { g: box(0.3, 0.14, 0.05), m: glow(TAIL), p: [0.62, 0.78, -2.26] },
    ])
  );
  const redM = new THREE.MeshBasicMaterial({ color: 0xff3b2f });
  const blueM = new THREE.MeshBasicMaterial({ color: 0x3f8cff });
  const a = new THREE.Mesh(box(0.44, 0.15, 0.26), redM);
  a.position.set(-0.27, 1.56, -0.2);
  const b = new THREE.Mesh(box(0.44, 0.15, 0.26), blueM);
  b.position.set(0.27, 1.56, -0.2);
  root.add(a, b);
  const mesh = newMesh(root, {
    siren: { a: redM, b: blueM, litA: 0xff3b2f, dimA: 0x4a1512, litB: 0x3f8cff, dimB: 0x14284a },
  });
  addWheels(root, mesh, [
    { x: -0.8, z: 1.4, r: 0.34, w: 0.26, front: true, rim: 0x2a2d33 },
    { x: 0.8, z: 1.4, r: 0.34, w: 0.26, front: true, rim: 0x2a2d33 },
    { x: -0.8, z: -1.4, r: 0.34, w: 0.26, rim: 0x2a2d33 },
    { x: 0.8, z: -1.4, r: 0.34, w: 0.26, rim: 0x2a2d33 },
  ]);
  return mesh;
}

function buildAmbulance(): VehicleMesh {
  const white = toon(0xf3f5f8);
  const red = toon(0xd93b3b);
  const dark = toon(0x22262c);
  const glass = toon(GLASS);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(2.0, 1.6, 5.0), m: white, p: [0, 1.34, 0] },
      { g: box(2.02, 0.3, 4.9), m: red, p: [0, 0.98, 0] },
      { g: box(1.7, 0.56, 0.06), m: glass, p: [0, 1.62, 2.51], r: [-0.12, 0, 0] },
      { g: box(0.06, 0.5, 1.0), m: glass, p: [-1.01, 1.66, 1.5] },
      { g: box(0.06, 0.5, 1.0), m: glass, p: [1.01, 1.66, 1.5] },
      { g: box(0.04, 0.52, 0.17), m: red, p: [-1.015, 1.62, -0.6] },
      { g: box(0.04, 0.17, 0.52), m: red, p: [-1.015, 1.62, -0.6] },
      { g: box(0.04, 0.52, 0.17), m: red, p: [1.015, 1.62, -0.6] },
      { g: box(0.04, 0.17, 0.52), m: red, p: [1.015, 1.62, -0.6] },
      { g: box(0.17, 0.52, 0.04), m: red, p: [0, 1.5, -2.515] },
      { g: box(0.52, 0.17, 0.04), m: red, p: [0, 1.5, -2.515] },
      { g: box(1.4, 0.3, 0.06), m: dark, p: [0, 0.95, 2.52] },
      { g: box(2.06, 0.2, 0.2), m: dark, p: [0, 0.5, 2.48] },
      { g: box(2.06, 0.2, 0.2), m: dark, p: [0, 0.5, -2.48] },
      { g: box(1.2, 0.06, 0.3), m: dark, p: [0, 2.17, 1.6] },
      { g: sphere(0.12), m: glow(HEAD), p: [-0.7, 1.0, 2.5] },
      { g: sphere(0.12), m: glow(HEAD), p: [0.7, 1.0, 2.5] },
      { g: box(0.24, 0.3, 0.05), m: glow(TAIL), p: [-0.8, 1.05, -2.52] },
      { g: box(0.24, 0.3, 0.05), m: glow(TAIL), p: [0.8, 1.05, -2.52] },
    ])
  );
  const redM = new THREE.MeshBasicMaterial({ color: 0xff3b2f });
  const whiteM = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
  const a = new THREE.Mesh(box(0.42, 0.15, 0.26), redM);
  a.position.set(-0.3, 2.26, 1.6);
  const b = new THREE.Mesh(box(0.42, 0.15, 0.26), whiteM);
  b.position.set(0.3, 2.26, 1.6);
  root.add(a, b);
  const mesh = newMesh(root, {
    siren: { a: redM, b: whiteM, litA: 0xff3b2f, dimA: 0x4a1512, litB: 0xfff4d6, dimB: 0x4a4436 },
  });
  addWheels(root, mesh, [
    { x: -0.9, z: 1.65, r: 0.4, w: 0.28, front: true, rim: 0x9aa1ab },
    { x: 0.9, z: 1.65, r: 0.4, w: 0.28, front: true, rim: 0x9aa1ab },
    { x: -0.9, z: -1.65, r: 0.4, w: 0.28, rim: 0x9aa1ab },
    { x: 0.9, z: -1.65, r: 0.4, w: 0.28, rim: 0x9aa1ab },
  ]);
  return mesh;
}

function buildLimo(): VehicleMesh {
  const white = toon(0xf4f4f0);
  const dark = toon(0x1d2a33);
  const glass = toon(GLASS);
  const gold = toon(0xe8b33a);
  const chrome = toon(CHROME);
  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(2.0, 0.56, 7.6), m: white, p: [0, 0.7, 0] },
      { g: box(1.86, 0.54, 4.4), m: white, p: [0, 1.22, -0.35] },
      { g: box(1.89, 0.34, 4.2), m: glass, p: [0, 1.24, -0.35] },
      { g: box(1.66, 0.36, 0.06), m: glass, p: [0, 1.2, 1.87], r: [-0.4, 0, 0] },
      { g: box(1.66, 0.34, 0.06), m: glass, p: [0, 1.2, -2.57], r: [0.4, 0, 0] },
      { g: box(1.9, 0.36, 0.12), m: white, p: [0, 1.24, 0.45] },
      { g: box(1.9, 0.36, 0.12), m: white, p: [0, 1.24, -1.15] },
      { g: box(2.02, 0.06, 7.4), m: gold, p: [0, 0.94, 0] },
      { g: box(2.04, 0.18, 0.22), m: chrome, p: [0, 0.44, 3.78] },
      { g: box(2.04, 0.18, 0.22), m: chrome, p: [0, 0.44, -3.78] },
      { g: box(1.2, 0.26, 0.06), m: chrome, p: [0, 0.72, 3.8] },
      { g: box(0.9, 0.3, 0.06), m: dark, p: [0, 0.72, -3.8] },
      { g: sphere(0.11), m: glow(HEAD), p: [-0.7, 0.78, 3.78] },
      { g: sphere(0.11), m: glow(HEAD), p: [0.7, 0.78, 3.78] },
      { g: box(0.28, 0.14, 0.05), m: glow(TAIL), p: [-0.76, 0.8, -3.8] },
      { g: box(0.28, 0.14, 0.05), m: glow(TAIL), p: [0.76, 0.8, -3.8] },
    ])
  );
  const mesh = newMesh(root);
  addWheels(root, mesh, [
    { x: -0.88, z: 2.55, r: 0.36, w: 0.28, front: true, rim: 0xe8b33a },
    { x: 0.88, z: 2.55, r: 0.36, w: 0.28, front: true, rim: 0xe8b33a },
    { x: -0.88, z: -2.35, r: 0.36, w: 0.28, rim: 0xe8b33a },
    { x: 0.88, z: -2.35, r: 0.36, w: 0.28, rim: 0xe8b33a },
  ]);
  return mesh;
}

function buildHeli(): VehicleMesh {
  const red = toon(0xd93b3b);
  const dark = toon(0x22262c);
  const glass = toon(GLASS);
  const yellow = toon(0xf2c21a);
  const chrome = toon(CHROME);
  const root = new THREE.Group();
  root.add(
    buildPart([
      // fuselage
      { g: sphere(0.95, 12, 10), m: red, p: [0, 1.55, 0.1], s: [1, 0.95, 1.9] },
      { g: sphere(0.82, 12, 10), m: glass, p: [0, 1.62, 0.82], s: [0.95, 0.78, 1.25] },
      { g: box(1.3, 0.3, 2.6), m: dark, p: [0, 0.92, 0.3] },
      // tail boom + fin
      { g: cyl(0.14, 0.34, 3.3, 8), m: red, p: [0, 1.7, -2.55], r: [Math.PI / 2, 0, 0] },
      { g: cyl(0.2, 0.24, 0.3, 8), m: yellow, p: [0, 1.72, -2.2], r: [Math.PI / 2, 0, 0] },
      { g: box(0.09, 1.0, 0.5), m: red, p: [0, 2.25, -4.05] },
      { g: box(0.09, 0.12, 0.8), m: red, p: [0, 1.7, -4.1] },
      { g: sphere(0.09), m: glow(TAIL), p: [0, 2.82, -4.05] },
      // engine packs
      { g: box(0.55, 0.42, 1.1), m: dark, p: [-0.78, 1.98, -0.35] },
      { g: box(0.55, 0.42, 1.1), m: dark, p: [0.78, 1.98, -0.35] },
      // skids + struts
      { g: box(0.12, 0.1, 3.1), m: dark, p: [-0.92, 0.1, 0.3] },
      { g: box(0.12, 0.1, 3.1), m: dark, p: [0.92, 0.1, 0.3] },
      { g: cyl(0.04, 0.04, 0.7, 6), m: dark, p: [-0.74, 0.45, 0.95], r: [0, 0, -0.45] },
      { g: cyl(0.04, 0.04, 0.7, 6), m: dark, p: [0.74, 0.45, 0.95], r: [0, 0, 0.45] },
      { g: cyl(0.04, 0.04, 0.7, 6), m: dark, p: [-0.74, 0.45, -0.45], r: [0, 0, -0.45] },
      { g: cyl(0.04, 0.04, 0.7, 6), m: dark, p: [0.74, 0.45, -0.45], r: [0, 0, 0.45] },
      // mast + searchlight
      { g: cyl(0.08, 0.14, 0.5, 8), m: dark, p: [0, 2.86, 0.1] },
      { g: sphere(0.12), m: glow(HEAD), p: [0, 1.05, 1.55] },
      { g: box(0.3, 0.16, 0.3), m: dark, p: [0, 2.42, 0.1] },
    ])
  );
  // main rotor (4 blades)
  const rotor = buildPart([
    { g: box(0.26, 0.05, 7.4), m: dark, p: [0, 0, 0] },
    { g: box(7.4, 0.05, 0.26), m: dark, p: [0, 0, 0] },
    { g: box(0.3, 0.06, 0.5), m: yellow, p: [0, 0, 3.45] },
    { g: box(0.3, 0.06, 0.5), m: yellow, p: [0, 0, -3.45] },
    { g: box(0.5, 0.06, 0.3), m: yellow, p: [3.45, 0, 0] },
    { g: box(0.5, 0.06, 0.3), m: yellow, p: [-3.45, 0, 0] },
    { g: cyl(0.16, 0.16, 0.18, 8), m: chrome, p: [0, 0.04, 0] },
  ]);
  rotor.position.set(0, 3.16, 0.1);
  root.add(rotor);
  // tail rotor
  const rotor2 = buildPart([
    { g: box(0.05, 1.05, 0.14), m: dark },
    { g: box(0.05, 0.14, 1.05), m: dark },
    { g: cyl(0.08, 0.08, 0.16, 8), m: chrome, r: [0, 0, Math.PI / 2] },
  ]);
  rotor2.position.set(0.28, 2.05, -4.2);
  root.add(rotor2);
  return newMesh(root, { rotor, rotor2 });
}

function buildBikeVehicle(): VehicleMesh {
  const b = buildBikeMesh();
  return newMesh(b.root, { wheels: [b.wheelF, b.wheelR] });
}

export function buildVehicleMesh(id: VehicleId): VehicleMesh {
  switch (id) {
    case 'bike':
      return buildBikeVehicle();
    case 'scooter':
      return buildScooter();
    case 'cycle':
      return buildCycle();
    case 'auto':
      return buildAuto();
    case 'hatchback':
      return buildHatchback();
    case 'taxi':
      return buildTaxi();
    case 'suv':
      return buildSuv();
    case 'muscle':
      return buildMuscle();
    case 'sports':
      return buildSports();
    case 'supercar':
      return buildSupercar();
    case 'lowrider':
      return buildLowrider();
    case 'pickup':
      return buildPickup();
    case 'van':
      return buildVan();
    case 'bus':
      return buildBus();
    case 'truck':
      return buildTruck();
    case 'tractor':
      return buildTractor();
    case 'golfcart':
      return buildGolfcart();
    case 'monster':
      return buildMonster();
    case 'buggy':
      return buildBuggy();
    case 'police':
      return buildPolice();
    case 'ambulance':
      return buildAmbulance();
    case 'limo':
      return buildLimo();
    case 'heli':
      return buildHeli();
  }
}

/* ================= ROSTER ================= */

/** Seats a visible driver on open vehicles (auto, bike, scooter, tractor…) for ambient traffic. */
export function addRider(mesh: VehicleMesh, id: VehicleId, seed = 1): void {
  const def = VEHICLE_DEFS[id];
  if (def.rider !== 'sit') return;
  const rider = makeRiderMesh(seed);
  const s = def.seat ?? [0, 0.16, -0.32];
  rider.position.set(s[0], s[1], s[2]);
  rider.scale.setScalar(def.seatScale ?? 0.85);
  mesh.root.add(rider);
}

const def = (d: VehicleDef): VehicleDef => d;

export const VEHICLE_DEFS: Record<VehicleId, VehicleDef> = {
  bike: def({
    id: 'bike', name: 'Jugaad Bullet', tag: 'MOTO', kind: 'bike',
    top: 17, accel: 9.5, rev: 4, turn: 2.4, lean: 0.42,
    w: 1.5, l: 1.5, camDist: 9.6, wheelR: 0.34,
    rider: 'sit', seat: [0, 0.16, -0.32], blob: [0.62, 1.35],
  }),
  scooter: def({
    id: 'scooter', name: 'Ghop Scooty', tag: 'SCOOTY', kind: 'bike',
    top: 13.5, accel: 8.5, rev: 3.5, turn: 2.9, lean: 0.34,
    w: 1.0, l: 1.7, camDist: 8.6, wheelR: 0.24,
    rider: 'sit', seat: [0, 0.2, -0.42], blob: [0.5, 1.05],
  }),
  cycle: def({
    id: 'cycle', name: 'Ghop Cycle', tag: 'CYCLE', kind: 'bike',
    top: 9, accel: 5, rev: 2, turn: 3.3, lean: 0.26,
    w: 0.8, l: 1.7, camDist: 8.0, wheelR: 0.365,
    rider: 'sit', seat: [0, 0.22, -0.28], silent: true, blob: [0.42, 1.0],
  }),
  auto: def({
    id: 'auto', name: 'Ghop Auto', tag: 'AUTO', kind: 'car',
    top: 11.5, accel: 6.5, rev: 3.5, turn: 2.7, lean: 0.18,
    w: 1.5, l: 2.4, camDist: 10.2, wheelR: 0.26,
    rider: 'sit', seat: [0, 0.28, -0.16], seatScale: 0.56, blob: [0.72, 1.25],
  }),
  hatchback: def({
    id: 'hatchback', name: 'Chhota Khanjar', tag: 'HATCHBACK', kind: 'car',
    top: 18, accel: 8.5, rev: 4.5, turn: 2.3, lean: 0.1,
    w: 1.75, l: 3.4, camDist: 10.4, wheelR: 0.3,
    rider: 'hidden', blob: [0.82, 1.7],
  }),
  taxi: def({
    id: 'taxi', name: 'Kaali Peeli', tag: 'TAXI', kind: 'car',
    top: 19, accel: 8.8, rev: 4.5, turn: 2.2, lean: 0.1,
    w: 1.9, l: 4.5, camDist: 11, wheelR: 0.33,
    rider: 'hidden', blob: [0.9, 2.3],
  }),
  suv: def({
    id: 'suv', name: 'Dabangg SUV', tag: 'SUV', kind: 'car',
    top: 16.5, accel: 7.4, rev: 4.2, turn: 2.0, lean: 0.11,
    w: 2.0, l: 4.4, camDist: 11.6, wheelR: 0.4,
    rider: 'hidden', blob: [0.98, 2.25],
  }),
  muscle: def({
    id: 'muscle', name: 'Sheru Muscle', tag: 'MUSCLE', kind: 'car',
    top: 23.5, accel: 11.5, rev: 5, turn: 1.95, lean: 0.13,
    w: 2.05, l: 4.8, camDist: 11.4, wheelR: 0.36,
    rider: 'hidden', blob: [1.0, 2.4],
  }),
  sports: def({
    id: 'sports', name: 'Cheetah Classic', tag: 'SPORTS', kind: 'car',
    top: 26, accel: 12.8, rev: 5, turn: 2.1, lean: 0.13,
    w: 2.1, l: 4.6, camDist: 11.2, wheelR: 0.35,
    rider: 'hidden', blob: [1.02, 2.3],
  }),
  supercar: def({
    id: 'supercar', name: 'Inferno V12', tag: 'SUPERCAR', kind: 'car',
    top: 29, accel: 14.5, rev: 5, turn: 2.15, lean: 0.12,
    w: 2.15, l: 4.7, camDist: 11.2, wheelR: 0.34,
    rider: 'hidden', blob: [1.05, 2.35],
  }),
  lowrider: def({
    id: 'lowrider', name: 'Ghoprider', tag: 'LOWRIDER', kind: 'car',
    top: 17, accel: 7.6, rev: 4, turn: 1.95, lean: 0.12,
    w: 2.1, l: 5.3, camDist: 12, wheelR: 0.36,
    rider: 'hidden', blob: [1.05, 2.65],
  }),
  pickup: def({
    id: 'pickup', name: 'Lorry Pickup', tag: 'PICKUP', kind: 'car',
    top: 18, accel: 8, rev: 4.4, turn: 1.95, lean: 0.1,
    w: 2.05, l: 5.1, camDist: 11.8, wheelR: 0.38,
    rider: 'hidden', blob: [1.02, 2.55],
  }),
  van: def({
    id: 'van', name: 'Tempo Van', tag: 'VAN', kind: 'car',
    top: 15, accel: 6.6, rev: 4, turn: 1.9, lean: 0.1,
    w: 2.0, l: 4.6, camDist: 11.8, wheelR: 0.34,
    rider: 'hidden', blob: [0.98, 2.32],
  }),
  bus: def({
    id: 'bus', name: 'Ghop Ghop Bus', tag: 'BUS', kind: 'car',
    top: 13.5, accel: 4.8, rev: 3.4, turn: 1.14, lean: 0.06,
    w: 2.6, l: 8.8, camDist: 15.5, wheelR: 0.5,
    rider: 'hidden', blob: [1.28, 4.4],
  }),
  truck: def({
    id: 'truck', name: 'HORN OK Lorry', tag: 'TRUCK', kind: 'car',
    top: 12.5, accel: 4.4, rev: 3.2, turn: 1.3, lean: 0.06,
    w: 2.55, l: 7.6, camDist: 15, wheelR: 0.45,
    rider: 'hidden', blob: [1.26, 3.8],
  }),
  tractor: def({
    id: 'tractor', name: 'Desi Tractor', tag: 'TRACTOR', kind: 'car',
    top: 9.5, accel: 5.2, rev: 3, turn: 2.05, lean: 0.1,
    w: 2.0, l: 3.6, camDist: 10.6, wheelR: 0.62,
    rider: 'sit', seat: [0, 0.58, -0.46], blob: [0.85, 1.5],
  }),
  golfcart: def({
    id: 'golfcart', name: 'Ghop Cart', tag: 'GOLF CART', kind: 'car',
    top: 10.5, accel: 6, rev: 3.2, turn: 2.7, lean: 0.1,
    w: 1.4, l: 2.5, camDist: 9.2, wheelR: 0.24,
    rider: 'sit', seat: [0, 0, -0.21], seatScale: 0.67, blob: [0.62, 1.18],
  }),
  monster: def({
    id: 'monster', name: 'Monster Bhai', tag: 'MONSTER', kind: 'car',
    top: 14.5, accel: 7.6, rev: 4, turn: 1.75, lean: 0.12,
    w: 2.5, l: 4.8, camDist: 13.6, wheelR: 0.82,
    rider: 'hidden', blob: [1.15, 2.3],
  }),
  buggy: def({
    id: 'buggy', name: 'Daldal Buggy', tag: 'BUGGY', kind: 'car',
    top: 16.5, accel: 9.5, rev: 4, turn: 2.4, lean: 0.16,
    w: 1.9, l: 3.4, camDist: 10.4, wheelR: 0.52,
    rider: 'sit', seat: [0, 0.08, -0.06], blob: [0.8, 1.55],
  }),
  police: def({
    id: 'police', name: 'Police Cruiser', tag: 'POLICE', kind: 'car',
    top: 24, accel: 12, rev: 5, turn: 2.1, lean: 0.12,
    w: 1.95, l: 4.6, camDist: 11.4, wheelR: 0.34,
    rider: 'hidden', blob: [0.94, 2.3],
  }),
  ambulance: def({
    id: 'ambulance', name: 'Ambulance', tag: 'AMBULANCE', kind: 'car',
    top: 18, accel: 8.2, rev: 4.2, turn: 1.85, lean: 0.1,
    w: 2.2, l: 5.2, camDist: 12.8, wheelR: 0.4,
    rider: 'hidden', blob: [1.05, 2.6],
  }),
  limo: def({
    id: 'limo', name: 'Ghop Limo', tag: 'LIMO', kind: 'car',
    top: 19.5, accel: 8.6, rev: 4.4, turn: 1.5, lean: 0.08,
    w: 2.15, l: 7.8, camDist: 15.5, wheelR: 0.36,
    rider: 'hidden', blob: [1.08, 3.9],
  }),
  heli: def({
    id: 'heli', name: 'Ghop Chopper', tag: 'HELI', kind: 'heli',
    top: 26, accel: 13, rev: 6, turn: 1.9, lean: 0.22,
    w: 2.6, l: 6.4, camDist: 14, hoverY: 3.2,
    rider: 'hidden', blob: [1.15, 2.6],
  }),
};

export const VEHICLE_IDS = Object.keys(VEHICLE_DEFS) as VehicleId[];

const ENGINE_KIND: Record<VehicleId, EngineKind | null> = {
  bike: 'bike',
  scooter: 'scooter',
  cycle: null, // pedal power — only the bell rings
  auto: 'auto',
  hatchback: 'car',
  taxi: 'car',
  suv: 'van',
  muscle: 'muscle',
  sports: 'sport',
  supercar: 'super',
  lowrider: 'muscle',
  pickup: 'van',
  van: 'van',
  bus: 'truck',
  truck: 'truck',
  tractor: 'tractor',
  golfcart: 'cart',
  monster: 'muscle',
  buggy: 'sport',
  police: 'muscle',
  ambulance: 'truck',
  limo: 'car',
  heli: 'heli',
};

/** Engine voice family for a vehicle id (null = no engine voice, e.g. the cycle). */
export function vehicleEngineKind(id: VehicleId): EngineKind | null {
  return ENGINE_KIND[id];
}

/** Where each ride is parked in Chai Chowk at game start. */
export const VEHICLE_SPAWNS: { id: VehicleId; x: number; z: number; yaw: number }[] = [
  { id: 'bike', x: POI.bike.x, z: POI.bike.z, yaw: POI.bike.yaw },
  { id: 'scooter', x: 4.6, z: 5.6, yaw: Math.PI / 2 + 0.05 },
  { id: 'cycle', x: -8.6, z: 5.7, yaw: Math.PI / 2 + 0.12 },
  { id: 'auto', x: POI.parkedAuto.x, z: POI.parkedAuto.z, yaw: POI.parkedAuto.yaw },
  { id: 'golfcart', x: -16.4, z: -5.5, yaw: Math.PI / 2 + 0.04 },
  { id: 'heli', x: -11.2, z: 0.3, yaw: -Math.PI / 2 + 0.08 },
  { id: 'lowrider', x: 19.6, z: -5.7, yaw: -Math.PI / 2 },
  { id: 'hatchback', x: 22.6, z: 5.5, yaw: Math.PI / 2 },
  { id: 'van', x: 30, z: -5.8, yaw: -Math.PI / 2 },
  { id: 'taxi', x: 38, z: 5.5, yaw: Math.PI / 2 },
  { id: 'pickup', x: 44, z: -5.7, yaw: -Math.PI / 2 },
  { id: 'sports', x: 54, z: 5.5, yaw: Math.PI / 2 - 0.04 },
  { id: 'supercar', x: 62, z: -5.6, yaw: -Math.PI / 2 + 0.05 },
  { id: 'truck', x: 72, z: -5.9, yaw: -Math.PI / 2 },
  { id: 'suv', x: -22, z: -5.6, yaw: -Math.PI / 2 },
  { id: 'muscle', x: -36, z: 5.6, yaw: Math.PI / 2 },
  { id: 'monster', x: -46, z: -5.9, yaw: -Math.PI / 2 },
  { id: 'tractor', x: -62, z: 5.6, yaw: Math.PI / 2 + 0.08 },
  { id: 'limo', x: -74, z: 5.9, yaw: Math.PI / 2 },
  { id: 'bus', x: -81, z: -5.9, yaw: -Math.PI / 2 },
  { id: 'buggy', x: -88, z: 5.7, yaw: Math.PI / 2 },
  { id: 'police', x: 5.6, z: 46, yaw: 0.03 },
  { id: 'ambulance', x: -5.6, z: 56, yaw: 0.03 },
  // outer districts
  { id: 'scooter', x: -160, z: -133, yaw: 0.5 }, // Duck City
  { id: 'taxi', x: -50, z: -136, yaw: 0.45 }, // Nividiya Nagar
  { id: 'sports', x: 50, z: -142, yaw: 0.7 }, // TuskX Rocket Nagar
  { id: 'supercar', x: 180, z: -134, yaw: 1.2 }, // TuskX Gigafactory
  { id: 'limo', x: -136, z: -86, yaw: 0.15 }, // Mota Mahal
  { id: 'tractor', x: -134, z: 56, yaw: 0.45 }, // Vantara Vatika
  { id: 'scooter', x: -160, z: 142, yaw: 0.6 }, // Suckercuck Colony
  { id: 'police', x: -82, z: 142, yaw: Math.PI / 2 }, // Sarkar Chowk
  { id: 'auto', x: 36, z: 132, yaw: 0.3 }, // Ghop Cricket Stadium
  { id: 'bus', x: 146, z: 5.6, yaw: Math.PI / 2 }, // Ghop Ghop Marg (port approach)
  { id: 'van', x: 132, z: -62, yaw: 0.05 }, // Ghotam Port · Cargo Docks
  { id: 'truck', x: 138, z: 52, yaw: 0.0 }, // Ghotam Port · Warehouse Docks
  { id: 'pickup', x: 140, z: 148, yaw: 1.45 }, // Ghotam Port · Container Terminal
];
