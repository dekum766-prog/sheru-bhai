import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeGradientMap, rng } from '../engine/textures';
import { damp } from '../engine/collide';

/* ================= MATERIALS ================= */
let GRAD: THREE.DataTexture | null = null;
const toonCache = new Map<number, THREE.MeshToonMaterial>();

export function toon(color: number): THREE.MeshToonMaterial {
  let m = toonCache.get(color);
  if (!m) {
    if (!GRAD) GRAD = makeGradientMap();
    m = new THREE.MeshToonMaterial({ color, gradientMap: GRAD });
    toonCache.set(color, m);
  }
  return m;
}

const basicCache = new Map<number, THREE.MeshBasicMaterial>();
export function glow(color: number): THREE.MeshBasicMaterial {
  let m = basicCache.get(color);
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color });
    basicCache.set(color, m);
  }
  return m;
}

/* ================= GEOMETRY SHORTHANDS ================= */
export const sphere = (r: number, w = 10, h = 8) => new THREE.SphereGeometry(r, w, h);
export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
export const cap = (r: number, len: number, seg = 8) => new THREE.CapsuleGeometry(r, len, 3, seg);
export const cone = (r: number, h: number, seg = 6) => new THREE.ConeGeometry(r, h, seg);
export const cyl = (rt: number, rb: number, h: number, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
export const torus = (r: number, tube: number, rs = 6, ts = 12) => new THREE.TorusGeometry(r, tube, rs, ts);

export interface MeshSpec {
  g: THREE.BufferGeometry;
  m: THREE.Material;
  p?: [number, number, number];
  r?: [number, number, number];
  s?: number | [number, number, number];
  q?: THREE.Quaternion;
}

/** Merges specs by material into as few meshes as possible (keeps draw calls low). */
export function buildPart(specs: MeshSpec[]): THREE.Group {
  const byMat = new Map<THREE.Material, THREE.BufferGeometry[]>();
  for (const sp of specs) {
    const g = sp.g.clone();
    const pos = sp.p ?? [0, 0, 0];
    const sc = sp.s ?? 1;
    const scale = typeof sc === 'number' ? new THREE.Vector3(sc, sc, sc) : new THREE.Vector3(sc[0], sc[1], sc[2]);
    const quat = sp.q ?? new THREE.Quaternion().setFromEuler(new THREE.Euler(...(sp.r ?? [0, 0, 0])));
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(pos[0], pos[1], pos[2]), quat, scale));
    const arr = byMat.get(sp.m);
    if (arr) arr.push(g);
    else byMat.set(sp.m, [g]);
  }
  const group = new THREE.Group();
  for (const [mat, geos] of byMat) {
    if (geos.length === 1) {
      const mesh = new THREE.Mesh(geos[0], mat);
      mesh.castShadow = true;
      group.add(mesh);
      continue;
    }
    const merged = mergeGeometries(geos, false);
    if (merged) {
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true;
      group.add(mesh);
    } else {
      for (const g of geos) {
        const mesh = new THREE.Mesh(g, mat);
        mesh.castShadow = true;
        group.add(mesh);
      }
    }
  }
  return group;
}

/* ================= RIGS ================= */
export type RigKind = 'sheru' | 'papa' | 'oggy' | 'ped' | 'goon';

export interface Rig {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  tail?: THREE.Group;
  kind: RigKind;
  phase: number;
  pose: 'idle' | 'sit';
  hipHands?: boolean;
  nervous?: boolean;
  height: number;
}

function makeRigShell(kind: RigKind, height: number): {
  rig: Rig;
  mkLeg: (x: number, y: number, specs: MeshSpec[]) => THREE.Group;
  mkArm: (x: number, y: number, specs: MeshSpec[]) => THREE.Group;
  mkHead: (y: number, specs: MeshSpec[]) => THREE.Group;
  mkTail: (x: number, y: number, z: number, specs: MeshSpec[]) => THREE.Group;
} {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const rig: Rig = {
    root,
    body,
    head: new THREE.Group(),
    legL: new THREE.Group(),
    legR: new THREE.Group(),
    armL: new THREE.Group(),
    armR: new THREE.Group(),
    kind,
    phase: 0,
    pose: 'idle',
    height,
  };
  const pivot = (parent: THREE.Group, x: number, y: number, specs: MeshSpec[]): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(x, y, 0);
    g.add(buildPart(specs));
    parent.add(g);
    return g;
  };
  return {
    rig,
    mkLeg: (x, y, specs) => pivot(body, x, y, specs),
    mkArm: (x, y, specs) => pivot(body, x, y, specs),
    mkHead: (y, specs) => pivot(body, 0, y, specs),
    mkTail: (x, y, z, specs) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.add(buildPart(specs));
      body.add(g);
      rig.tail = g;
      return g;
    },
  };
}

/** Sheru Bhai — bulky mafia-boss white lion: white suit, gold-rimmed aviators, gold chain, layered 3-tone mane. */
export function makeSheru(): Rig {
  const white = toon(0xf7f4ec);
  const whiteShade = toon(0xe4decd);
  const lapel = toon(0xd8cfba);
  const shirtWhite = toon(0xffffff);
  const fur = toon(0xfbf8f1);
  const muzzle = toon(0xfffdf8);
  const browTone = toon(0xd3c4a2);
  const mane = toon(0xf3ead2);
  const maneShade = toon(0xdccba6);
  const maneDeep = toon(0xc0aa80);
  const earInner = toon(0xe9d8c6);
  const dark = toon(0x33241f);
  const black = toon(0x1b1b20);
  const lens = toon(0x0e1015);
  const gold = toon(0xe8b33a);
  const goldDark = toon(0x9a6a16);

  const { rig, mkLeg, mkArm, mkHead, mkTail } = makeRigShell('sheru', 2.05);
  rig.root.scale.setScalar(0.85);

  // thick trouser legs + big shoes
  const legSpecs = (): MeshSpec[] => [
    { g: cap(0.155, 0.44), m: white, p: [0, -0.42, 0] },
    { g: cyl(0.165, 0.175, 0.09, 10), m: whiteShade, p: [0, -0.77, 0] },
    { g: box(0.26, 0.15, 0.42), m: black, p: [0, -0.875, 0.07] },
    { g: box(0.275, 0.045, 0.44), m: toon(0x2c2c33), p: [0, -0.925, 0.07] },
  ];
  rig.legL = mkLeg(-0.2, 0.96, legSpecs());
  rig.legR = mkLeg(0.2, 0.96, legSpecs());

  // bull shoulders + thick sleeves; fist sits where the gun mount expects it
  const armSpecs = (): MeshSpec[] => [
    { g: sphere(0.2, 12, 10), m: white, p: [0, 0.02, 0], s: [1, 0.94, 1] },
    { g: cap(0.16, 0.3), m: white, p: [0, -0.26, 0] },
    { g: box(0.31, 0.085, 0.32), m: whiteShade, p: [0, -0.52, 0] },
    { g: cap(0.148, 0.1), m: white, p: [0, -0.6, 0] },
    { g: sphere(0.155, 12, 10), m: whiteShade, p: [0, -0.74, 0.02], s: [1, 0.94, 1.05] },
  ];
  rig.armL = mkArm(-0.52, 1.66, armSpecs());
  rig.armR = mkArm(0.52, 1.66, armSpecs());

  // barrel-chested suit
  const torso = buildPart([
    { g: box(0.78, 0.3, 0.46), m: white, p: [0, 1.0, 0] },
    { g: box(0.86, 0.34, 0.48), m: white, p: [0, 1.24, 0] },
    { g: sphere(0.36, 14, 10), m: white, p: [0, 1.28, 0.04], s: [1.18, 0.8, 0.72] },
    { g: box(0.96, 0.56, 0.52), m: white, p: [0, 1.5, 0] },
    { g: sphere(0.17, 10, 8), m: white, p: [-0.3, 1.77, -0.02], s: [1.25, 0.62, 0.95] },
    { g: sphere(0.17, 10, 8), m: white, p: [0.3, 1.77, -0.02], s: [1.25, 0.62, 0.95] },
    // shirt V + jacket lapels
    { g: box(0.26, 0.36, 0.05), m: shirtWhite, p: [0, 1.6, 0.262] },
    { g: box(0.2, 0.46, 0.05), m: lapel, p: [-0.175, 1.59, 0.275], r: [0, 0, 0.34] },
    { g: box(0.2, 0.46, 0.05), m: lapel, p: [0.175, 1.59, 0.275], r: [0, 0, -0.34] },
    // gold chain + medallion
    { g: box(0.34, 0.036, 0.05), m: gold, p: [0, 1.74, 0.29] },
    { g: box(0.1, 0.036, 0.05), m: gold, p: [-0.15, 1.722, 0.288], r: [0, 0, -0.42] },
    { g: box(0.1, 0.036, 0.05), m: gold, p: [0.15, 1.722, 0.288], r: [0, 0, 0.42] },
    { g: sphere(0.032, 8, 6), m: gold, p: [-0.11, 1.688, 0.31] },
    { g: sphere(0.032, 8, 6), m: gold, p: [0.11, 1.688, 0.31] },
    { g: box(0.13, 0.13, 0.055), m: gold, p: [0, 1.61, 0.31], r: [0, 0, Math.PI / 4] },
    { g: box(0.064, 0.064, 0.03), m: goldDark, p: [0, 1.61, 0.342], r: [0, 0, Math.PI / 4] },
  ]);
  rig.body.add(torso);

  // ---- head: sculpted lion face + aviators + layered mane ----
  const up = new THREE.Vector3(0, 1, 0);
  const headSpecs: MeshSpec[] = [
    // skull
    { g: sphere(0.32, 14, 12), m: fur, p: [0, 0.08, 0.01], s: [1.03, 0.96, 1.0] },
    // cheek mass
    { g: sphere(0.17, 12, 10), m: fur, p: [-0.155, -0.03, 0.13], s: [0.95, 0.9, 1.0] },
    { g: sphere(0.17, 12, 10), m: fur, p: [0.155, -0.03, 0.13], s: [0.95, 0.9, 1.0] },
    // muzzle: nose bridge, whisker pads, chin
    { g: sphere(0.1, 10, 8), m: fur, p: [0, 0.075, 0.29], s: [0.9, 0.9, 0.85] },
    { g: sphere(0.125, 12, 10), m: muzzle, p: [-0.105, -0.05, 0.3], s: [1.15, 0.92, 0.82] },
    { g: sphere(0.125, 12, 10), m: muzzle, p: [0.105, -0.05, 0.3], s: [1.15, 0.92, 0.82] },
    { g: sphere(0.105, 12, 10), m: muzzle, p: [0, -0.18, 0.26], s: [1.2, 0.7, 0.85] },
    // nose, philtrum, smirk
    { g: sphere(0.075, 12, 10), m: dark, p: [0, 0.02, 0.405], s: [1.3, 0.82, 0.8] },
    { g: box(0.015, 0.06, 0.028), m: dark, p: [0, -0.036, 0.392], r: [0.15, 0, 0] },
    { g: box(0.09, 0.022, 0.028), m: dark, p: [0, -0.104, 0.378], r: [0.2, 0, 0] },
    { g: box(0.085, 0.022, 0.028), m: dark, p: [-0.076, -0.092, 0.364], r: [0.2, 0, -0.36] },
    { g: box(0.085, 0.022, 0.028), m: dark, p: [0.076, -0.085, 0.364], r: [0.2, 0, 0.36] },
    // ears (tucked wide, peeking out from the mane)
    { g: sphere(0.088, 10, 8), m: fur, p: [-0.255, 0.295, -0.015], s: [1, 1.05, 0.6], r: [0, 0, 0.36] },
    { g: sphere(0.088, 10, 8), m: fur, p: [0.255, 0.295, -0.015], s: [1, 1.05, 0.6], r: [0, 0, -0.36] },
    { g: sphere(0.048, 8, 6), m: earInner, p: [-0.26, 0.3, 0.025], s: [1, 1.05, 0.5], r: [0, 0, 0.36] },
    { g: sphere(0.048, 8, 6), m: earInner, p: [0.26, 0.3, 0.025], s: [1, 1.05, 0.5], r: [0, 0, -0.36] },
    // stern brows sitting just above the aviator top bar
    { g: sphere(0.1, 10, 8), m: browTone, p: [-0.145, 0.275, 0.235], s: [1.18, 0.36, 0.7], r: [0, 0, -0.34] },
    { g: sphere(0.1, 10, 8), m: browTone, p: [0.145, 0.275, 0.235], s: [1.18, 0.36, 0.7], r: [0, 0, 0.34] },
    // aviators: gold rim, dark lens, bridge, top bar, temples
    { g: sphere(0.122, 14, 10), m: gold, p: [-0.145, 0.15, 0.268], s: [1.22, 0.94, 0.2], r: [0, -0.17, 0] },
    { g: sphere(0.122, 14, 10), m: gold, p: [0.145, 0.15, 0.268], s: [1.22, 0.94, 0.2], r: [0, 0.17, 0] },
    { g: sphere(0.108, 14, 10), m: lens, p: [-0.145, 0.15, 0.278], s: [1.22, 0.94, 0.22], r: [0, -0.17, 0] },
    { g: sphere(0.108, 14, 10), m: lens, p: [0.145, 0.15, 0.278], s: [1.22, 0.94, 0.22], r: [0, 0.17, 0] },
    { g: box(0.07, 0.034, 0.05), m: gold, p: [0, 0.165, 0.315] },
    { g: box(0.25, 0.024, 0.035), m: gold, p: [0, 0.228, 0.275] },
    { g: box(0.028, 0.042, 0.38), m: gold, p: [-0.283, 0.16, 0.07] },
    { g: box(0.028, 0.042, 0.38), m: gold, p: [0.283, 0.16, 0.07] },
    // mane core (behind skull)
    { g: sphere(0.36, 14, 12), m: mane, p: [0, 0.05, -0.13], s: [1.16, 1.1, 0.92] },
  ];
  const addLock = (
    c: [number, number, number],
    dir: THREE.Vector3,
    rBase: number,
    len: number,
    rad: number,
    m: THREE.Material
  ): void => {
    const d = dir.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(up, d);
    const k = rBase + len / 2;
    headSpecs.push({ g: cone(rad, len, 6), m, p: [c[0] + d.x * k, c[1] + d.y * k, c[2] + d.z * k], q });
  };
  // fluffy collar lobes around the neck (open at the front so the face stays clear)
  for (let i = 0; i < 12; i++) {
    const a = 1.25 + (i / 11) * (Math.PI * 2 - 2.5);
    const big = i % 2 === 0;
    headSpecs.push({
      g: sphere(big ? 0.16 : 0.14, 10, 8),
      m: big ? maneShade : mane,
      p: [Math.sin(a) * 0.37, -0.15 - (big ? 0 : 0.035), -0.05 + Math.cos(a) * 0.37],
    });
  }
  // ring 1: big side/back locks fanning out and slightly down (alternating rake for depth)
  for (let i = 0; i < 16; i++) {
    const a = 0.95 + (i / 15) * (Math.PI * 2 - 1.9);
    const lift = -0.18 + (i % 2 ? -0.1 : 0.08);
    addLock([0, 0.04, -0.08], new THREE.Vector3(Math.sin(a) * 0.95, lift, Math.cos(a) * 0.95), 0.24, 0.52, 0.165, i % 2 ? maneShade : mane);
  }
  // ring 2: crown locks swept up and back
  for (let i = 0; i < 12; i++) {
    const a = 1.2 + (i / 11) * (Math.PI * 2 - 2.4);
    const lift = 0.42 + (i % 2 ? -0.12 : 0.1);
    addLock([0, 0.08, -0.12], new THREE.Vector3(Math.sin(a) * 0.8, lift, Math.cos(a) * 0.8), 0.22, 0.46, 0.14, i % 2 ? mane : maneShade);
  }
  // ring 3: low locks draping onto the shoulders
  for (let i = 0; i < 10; i++) {
    const a = 1.5 + (i / 9) * (Math.PI * 2 - 3.0);
    addLock([0, -0.1, -0.03], new THREE.Vector3(Math.sin(a) * 0.62, -0.78, Math.cos(a) * 0.62), 0.2, 0.42, 0.125, i % 2 ? maneDeep : maneShade);
  }
  // tall top quiff + back crown row
  for (const [i, dx] of [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].entries()) {
    addLock([0, 0.24, -0.06], new THREE.Vector3(dx, 0.85, -0.3), 0.15, 0.46, 0.13, i % 2 ? maneShade : mane);
  }
  for (const [i, dx] of [-0.6, -0.3, 0, 0.3, 0.6].entries()) {
    addLock([0, 0.2, -0.2], new THREE.Vector3(dx * 0.7, 0.55, -0.75), 0.16, 0.46, 0.135, i % 2 ? maneDeep : maneShade);
  }
  rig.head = mkHead(1.92, headSpecs);
  rig.head.scale.setScalar(1.06);

  // tail (thicker + fuller tuft)
  mkTail(0, 1.04, -0.25, [
    { g: cyl(0.06, 0.07, 0.64, 6), m: white, p: [0, 0.2, -0.22], r: [-0.95, 0, 0] },
    { g: sphere(0.115, 10, 8), m: mane, p: [0, 0.44, -0.45] },
  ]);

  return rig;
}

/** Papa Jack — green cat, dark sunglasses, red nose. */
export function makePapaJack(): Rig {
  const green = toon(0x4fae44);
  const belly = toon(0xf3efe2);
  const red = toon(0xe53935);
  const black = toon(0x1b1b20);
  const lens = toon(0x111318);

  const { rig, mkLeg, mkArm, mkHead, mkTail } = makeRigShell('papa', 1.7);
  rig.root.scale.setScalar(0.85);
  rig.hipHands = true;

  const legSpecs = (): MeshSpec[] => [
    { g: cap(0.1, 0.22), m: green, p: [0, -0.18, 0] },
    { g: sphere(0.1), m: belly, p: [0, -0.42, 0.05], s: [1.1, 0.6, 1.4] },
  ];
  rig.legL = mkLeg(-0.16, 0.52, legSpecs());
  rig.legR = mkLeg(0.16, 0.52, legSpecs());

  const armSpecs = (): MeshSpec[] => [
    { g: cap(0.085, 0.3), m: green, p: [0, -0.2, 0] },
    { g: sphere(0.1), m: belly, p: [0, -0.42, 0] },
  ];
  rig.armL = mkArm(-0.37, 1.2, armSpecs());
  rig.armR = mkArm(0.37, 1.2, armSpecs());

  rig.body.add(
    buildPart([
      { g: cap(0.3, 0.34), m: green, p: [0, 0.95, 0], s: [1, 1, 0.92] },
      { g: sphere(0.25), m: belly, p: [0, 0.93, 0.2], s: [0.95, 1.2, 0.45] },
    ])
  );

  rig.head = mkHead(1.44, [
    { g: sphere(0.28, 12, 10), m: green, p: [0, 0.02, 0], s: [1.06, 0.92, 0.96] },
    { g: sphere(0.14), m: belly, p: [0, -0.05, 0.22], s: [1.25, 0.85, 0.9] },
    { g: sphere(0.07), m: red, p: [0, 0.0, 0.345] },
    { g: box(0.15, 0.095, 0.04), m: lens, p: [-0.105, 0.08, 0.255], r: [0, 0.12, 0] },
    { g: box(0.15, 0.095, 0.04), m: lens, p: [0.105, 0.08, 0.255], r: [0, -0.12, 0] },
    { g: box(0.05, 0.02, 0.03), m: black, p: [0, 0.09, 0.275] },
    { g: box(0.02, 0.025, 0.25), m: black, p: [-0.225, 0.09, 0.1] },
    { g: box(0.02, 0.025, 0.25), m: black, p: [0.225, 0.09, 0.1] },
    // big pointy ears
    { g: cone(0.15, 0.4, 4), m: green, p: [-0.25, 0.36, -0.02], r: [-0.1, 0, 0.5] },
    { g: cone(0.15, 0.4, 4), m: green, p: [0.25, 0.36, -0.02], r: [-0.1, 0, -0.5] },
    { g: cone(0.085, 0.26, 4), m: toon(0xf2a4b4), p: [-0.24, 0.34, 0.02], r: [-0.1, 0, 0.5] },
    { g: cone(0.085, 0.26, 4), m: toon(0xf2a4b4), p: [0.24, 0.34, 0.02], r: [-0.1, 0, -0.5] },
  ]);

  mkTail(0, 0.62, -0.26, [
    { g: cyl(0.05, 0.045, 0.52, 6), m: green, p: [0, 0.16, -0.22], r: [-1.0, 0, 0] },
    { g: sphere(0.08), m: belly, p: [0, 0.32, -0.45] },
  ]);

  return rig;
}

/** Hakla Oggy — chubby blue cat, dark sunglasses, red nose, nervous raised paw. */
export function makeOggy(): Rig {
  const blue = toon(0x3f9be0);
  const belly = toon(0xf3efe2);
  const red = toon(0xe53935);
  const black = toon(0x1b1b20);
  const lens = toon(0x111318);

  const { rig, mkLeg, mkArm, mkHead, mkTail } = makeRigShell('oggy', 1.6);
  rig.root.scale.setScalar(0.82);
  rig.nervous = true;

  const legSpecs = (): MeshSpec[] => [
    { g: cap(0.1, 0.16), m: blue, p: [0, -0.14, 0] },
    { g: sphere(0.105), m: belly, p: [0, -0.36, 0.05], s: [1.1, 0.6, 1.4] },
  ];
  rig.legL = mkLeg(-0.18, 0.46, legSpecs());
  rig.legR = mkLeg(0.18, 0.46, legSpecs());

  const armSpecs = (): MeshSpec[] => [
    { g: cap(0.09, 0.26), m: blue, p: [0, -0.16, 0] },
    { g: sphere(0.105), m: belly, p: [0, -0.36, 0] },
  ];
  rig.armL = mkArm(-0.42, 1.1, armSpecs());
  rig.armR = mkArm(0.42, 1.1, armSpecs());

  rig.body.add(
    buildPart([
      { g: cap(0.34, 0.26), m: blue, p: [0, 0.86, 0], s: [1.06, 1, 0.95] },
      { g: sphere(0.285), m: belly, p: [0, 0.84, 0.2], s: [0.98, 1.15, 0.42] },
      { g: torus(0.06, 0.018, 6, 12), m: toon(0xb9c6d6), p: [0, 0.8, 0.345] },
    ])
  );

  rig.head = mkHead(1.36, [
    { g: sphere(0.3, 12, 10), m: blue, p: [0, 0.02, 0], s: [1.08, 0.92, 0.96] },
    { g: sphere(0.15), m: belly, p: [0, -0.06, 0.23], s: [1.25, 0.85, 0.9] },
    { g: sphere(0.075), m: red, p: [0, 0.0, 0.36] },
    { g: box(0.16, 0.1, 0.04), m: lens, p: [-0.11, 0.07, 0.27], r: [0, 0.12, 0] },
    { g: box(0.16, 0.1, 0.04), m: lens, p: [0.11, 0.07, 0.27], r: [0, -0.12, 0] },
    { g: box(0.05, 0.02, 0.03), m: black, p: [0, 0.08, 0.29] },
    { g: box(0.02, 0.025, 0.26), m: black, p: [-0.24, 0.09, 0.1] },
    { g: box(0.02, 0.025, 0.26), m: black, p: [0.24, 0.09, 0.1] },
    { g: cone(0.17, 0.44, 4), m: blue, p: [-0.26, 0.42, 0], r: [-0.08, 0, 0.55] },
    { g: cone(0.17, 0.44, 4), m: blue, p: [0.26, 0.42, 0], r: [-0.08, 0, -0.55] },
    { g: cone(0.1, 0.3, 4), m: toon(0xf2a4b4), p: [-0.25, 0.4, 0.03], r: [-0.08, 0, 0.55] },
    { g: cone(0.1, 0.3, 4), m: toon(0xf2a4b4), p: [0.25, 0.4, 0.03], r: [-0.08, 0, -0.55] },
  ]);

  mkTail(0, 0.5, -0.3, [
    { g: cyl(0.055, 0.05, 0.44, 6), m: blue, p: [0, 0.12, -0.18], r: [-1.05, 0, 0] },
    { g: sphere(0.085), m: belly, p: [0, 0.24, -0.38] },
  ]);

  return rig;
}

const SKINS = [0xd9a066, 0xc68642, 0x8d5524, 0xe0ac69, 0xf1c27d];
const SHIRTS = [0xe85d4a, 0x3b82c4, 0xf2b544, 0x4caf7d, 0xb56fd6, 0xf08a5d, 0x2f9e9a, 0xd9557e];
const PANTS = [0x2c3e50, 0x4a3b2f, 0x5d6d7e, 0x33415c];
const HAIRS = [0x1c1c1c, 0x3b2a1a, 0x555555];
const TURBANS = [0xff8c1a, 0xf5f0e0, 0xd93b3b, 0xffc93c];

/** Generic city pedestrian. */
export function makePedestrian(seed: number): Rig {
  const R = rng(seed * 137 + 11);
  const shirt = toon(SHIRTS[Math.floor(R() * SHIRTS.length)]);
  const pants = toon(PANTS[Math.floor(R() * PANTS.length)]);
  const skin = toon(SKINS[Math.floor(R() * SKINS.length)]);
  const hairM = toon(HAIRS[Math.floor(R() * HAIRS.length)]);
  const dark = toon(0x23262b);
  const hasTurban = R() < 0.32;
  const turbanM = toon(TURBANS[Math.floor(R() * TURBANS.length)]);

  const { rig, mkLeg, mkArm, mkHead } = makeRigShell('ped', 1.72);
  rig.root.scale.setScalar(0.92 + R() * 0.08);

  const legSpecs = (): MeshSpec[] => [
    { g: cap(0.1, 0.48), m: pants, p: [0, -0.36, 0] },
    { g: box(0.17, 0.1, 0.3), m: dark, p: [0, -0.79, 0.05] },
  ];
  rig.legL = mkLeg(-0.15, 0.84, legSpecs());
  rig.legR = mkLeg(0.15, 0.84, legSpecs());

  const armSpecs = (): MeshSpec[] => [
    { g: cap(0.075, 0.36), m: shirt, p: [0, -0.26, 0] },
    { g: sphere(0.085), m: skin, p: [0, -0.5, 0] },
  ];
  rig.armL = mkArm(-0.32, 1.44, armSpecs());
  rig.armR = mkArm(0.32, 1.44, armSpecs());

  rig.body.add(buildPart([{ g: cap(0.24, 0.42), m: shirt, p: [0, 1.2, 0], s: [1, 1, 0.85] }]));

  const headSpecs: MeshSpec[] = [
    { g: sphere(0.2, 10, 8), m: skin, p: [0, 0.02, 0] },
    { g: sphere(0.028), m: dark, p: [-0.075, 0.04, 0.185] },
    { g: sphere(0.028), m: dark, p: [0.075, 0.04, 0.185] },
  ];
  if (hasTurban) {
    headSpecs.push(
      { g: sphere(0.22, 10, 8), m: turbanM, p: [0, 0.13, 0], s: [1.05, 0.72, 1.05] },
      { g: cone(0.08, 0.14, 5), m: turbanM, p: [0, 0.29, 0.03] }
    );
  } else {
    headSpecs.push({ g: sphere(0.21, 10, 8), m: hairM, p: [0, 0.1, -0.03], s: [1.02, 0.72, 1.02] });
  }
  rig.head = mkHead(1.7, headSpecs);
  return rig;
}

/** Yogi Zi's bulldozer goon in a saffron vest. */
export function makeGoon(): Rig {
  const saffron = toon(0xff8c1a);
  const dark = toon(0x23262b);
  const skin = toon(0xc68642);
  const capM = toon(0x1b1b20);

  const { rig, mkLeg, mkArm, mkHead } = makeRigShell('goon', 1.8);
  rig.root.scale.setScalar(1.0);

  const legSpecs = (): MeshSpec[] => [
    { g: cap(0.11, 0.5), m: dark, p: [0, -0.38, 0] },
    { g: box(0.18, 0.11, 0.32), m: toon(0x111114), p: [0, -0.82, 0.05] },
  ];
  rig.legL = mkLeg(-0.17, 0.88, legSpecs());
  rig.legR = mkLeg(0.17, 0.88, legSpecs());

  const armSpecs = (): MeshSpec[] => [
    { g: cap(0.09, 0.38), m: saffron, p: [0, -0.26, 0] },
    { g: sphere(0.105), m: skin, p: [0, -0.52, 0] },
  ];
  rig.armL = mkArm(-0.37, 1.48, armSpecs());
  rig.armR = mkArm(0.37, 1.48, armSpecs());

  rig.body.add(
    buildPart([
      { g: cap(0.28, 0.42), m: dark, p: [0, 1.24, 0], s: [1, 1, 0.85] },
      { g: box(0.44, 0.6, 0.3), m: saffron, p: [0, 1.26, 0.12] },
    ])
  );

  rig.head = mkHead(1.74, [
    { g: sphere(0.21, 10, 8), m: skin, p: [0, 0.02, 0] },
    { g: sphere(0.215, 10, 8), m: capM, p: [0, 0.13, -0.01], s: [1.04, 0.62, 1.04] },
    { g: box(0.22, 0.04, 0.16), m: capM, p: [0, 0.06, 0.16] },
    // angry brows + eyes
    { g: box(0.08, 0.025, 0.03), m: capM, p: [-0.08, 0.08, 0.195], r: [0, 0, -0.45] },
    { g: box(0.08, 0.025, 0.03), m: capM, p: [0.08, 0.08, 0.195], r: [0, 0, 0.45] },
    { g: sphere(0.028), m: capM, p: [-0.08, 0.02, 0.2] },
    { g: sphere(0.028), m: capM, p: [0.08, 0.02, 0.2] },
  ]);
  return rig;
}

/* ---- seated traffic riders (one vertex-coloured mesh per driver) ---- */
interface PaintSpec {
  g: THREE.BufferGeometry;
  c: number;
  p?: [number, number, number];
  r?: [number, number, number];
  s?: number | [number, number, number];
}

let riderMat: THREE.MeshToonMaterial | null = null;

function paintedMesh(specs: PaintSpec[]): THREE.Mesh {
  const geos: THREE.BufferGeometry[] = [];
  const tmp = new THREE.Color();
  for (const sp of specs) {
    const g = sp.g.clone();
    const pos = sp.p ?? [0, 0, 0];
    const sc = sp.s ?? 1;
    const scale = typeof sc === 'number' ? new THREE.Vector3(sc, sc, sc) : new THREE.Vector3(sc[0], sc[1], sc[2]);
    const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(sp.r ?? [0, 0, 0])));
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(pos[0], pos[1], pos[2]), quat, scale));
    tmp.set(sp.c);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = tmp.r;
      arr[i * 3 + 1] = tmp.g;
      arr[i * 3 + 2] = tmp.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    geos.push(g);
  }
  if (!riderMat) {
    if (!GRAD) GRAD = makeGradientMap();
    riderMat = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: GRAD });
  }
  const merged = mergeGeometries(geos, false);
  const mesh = new THREE.Mesh(merged ?? geos[0], riderMat);
  mesh.castShadow = true;
  return mesh;
}

const CAP_COLORS = [0xc9302c, 0x2f6fb4, 0x2f9e5b, 0xf2c21a, 0x33363c];

/**
 * Seated driver/rider for ambient autos, bikes, scooters, tractors. Faces +Z with the
 * rig root at the origin, so it slots straight into a vehicle's `seat` position/scale.
 */
export function makeRiderMesh(seed: number): THREE.Mesh {
  const R = rng(seed * 97 + 5);
  const skin = SKINS[Math.floor(R() * SKINS.length)];
  const shirt = SHIRTS[Math.floor(R() * SHIRTS.length)];
  const pants = PANTS[Math.floor(R() * PANTS.length)];
  const dark = 0x23262b;
  const roll = R();
  const kind: 'turban' | 'cap' | 'hair' = roll < 0.34 ? 'turban' : roll < 0.56 ? 'cap' : 'hair';
  const gear = kind === 'turban' ? TURBANS[Math.floor(R() * TURBANS.length)] : kind === 'cap' ? CAP_COLORS[Math.floor(R() * CAP_COLORS.length)] : HAIRS[Math.floor(R() * HAIRS.length)];

  const specs: PaintSpec[] = [
    // pelvis on the seat + torso leaning into the ride
    { g: box(0.36, 0.2, 0.34), c: pants, p: [0, 0.96, 0] },
    { g: cap(0.24, 0.4), c: shirt, p: [0, 1.27, 0.05], s: [1, 1, 0.86], r: [0.11, 0, 0] },
    { g: sphere(0.15, 10, 8), c: shirt, p: [-0.29, 1.52, 0.1] },
    { g: sphere(0.15, 10, 8), c: shirt, p: [0.29, 1.52, 0.1] },
  ];
  for (const sx of [-1, 1]) {
    // thighs forward, shins down into the footwell, shoes on the pegs
    specs.push(
      { g: cap(0.105, 0.28), c: pants, p: [sx * 0.15, 0.95, 0.23], r: [Math.PI / 2, 0, 0] },
      { g: cap(0.09, 0.28), c: pants, p: [sx * 0.15, 0.68, 0.5], r: [-0.3, 0, 0] },
      { g: box(0.17, 0.1, 0.3), c: dark, p: [sx * 0.15, 0.43, 0.62] },
      // arms reaching for the handlebars + fists
      { g: cap(0.078, 0.22), c: shirt, p: [sx * 0.32, 1.39, 0.24], r: [-0.92, 0, -sx * 0.1] },
      { g: cap(0.07, 0.26), c: shirt, p: [sx * 0.25, 1.2, 0.57], r: [-1.32, 0, -sx * 0.16] },
      { g: sphere(0.085, 8, 6), c: skin, p: [sx * 0.2, 1.11, 0.82] }
    );
  }
  // neck + head
  specs.push(
    { g: cyl(0.075, 0.085, 0.14, 8), c: skin, p: [0, 1.68, 0.1] },
    { g: sphere(0.2, 10, 8), c: skin, p: [0, 1.82, 0.14] },
    { g: sphere(0.028, 6, 5), c: dark, p: [-0.075, 1.86, 0.325] },
    { g: sphere(0.028, 6, 5), c: dark, p: [0.075, 1.86, 0.325] }
  );
  if (kind === 'turban') {
    specs.push(
      { g: sphere(0.225, 10, 8), c: gear, p: [0, 1.95, 0.12], s: [1.05, 0.72, 1.05] },
      { g: cone(0.08, 0.14, 5), c: gear, p: [0, 2.11, 0.15] }
    );
  } else if (kind === 'cap') {
    specs.push(
      { g: sphere(0.215, 10, 8), c: gear, p: [0, 1.93, 0.13], s: [1.04, 0.62, 1.04] },
      { g: box(0.25, 0.035, 0.16), c: gear, p: [0, 1.87, 0.33], r: [0.12, 0, 0] }
    );
  } else {
    specs.push({ g: sphere(0.21, 10, 8), c: gear, p: [0, 1.9, 0.1], s: [1.02, 0.72, 1.02] });
  }
  return paintedMesh(specs);
}

/* ================= RIG ANIMATION ================= */
export function updateRig(rig: Rig, dt: number, moveAmt: number, time: number, sprint = 0): void {
  const sp = Math.min(1, Math.max(0, sprint));
  rig.phase += dt * (2.5 + 9 * moveAmt + 5 * sp * moveAmt);
  const b = rig.body;
  const { legL: lL, legR: lR, armL: aL, armR: aR } = rig;

  if (rig.pose === 'sit') {
    lL.rotation.x = -1.22;
    lR.rotation.x = -1.22;
    lL.rotation.z = 0;
    lR.rotation.z = 0;
    aL.rotation.x = -0.95;
    aR.rotation.x = -0.95;
    aL.rotation.z = -0.26;
    aR.rotation.z = 0.26;
    b.position.y = 0;
    b.rotation.x = 0.1;
    if (rig.tail) rig.tail.rotation.y = Math.sin(time * 2) * 0.15;
    return;
  }

  const k = moveAmt > 0.03 ? moveAmt : 0;
  // sprint only counts while actually moving
  const sr = k > 0 ? sp : 0;
  const sw = Math.sin(rig.phase);
  const speed = k > 0 ? 18 : 10;
  const stride = 0.78 + 0.34 * sr;
  lL.rotation.x = damp(lL.rotation.x, sw * stride * k, speed, dt);
  lR.rotation.x = damp(lR.rotation.x, -sw * stride * k, speed, dt);

  if (rig.hipHands) {
    aL.rotation.x = damp(aL.rotation.x, 0.15 + sw * 0.15 * k, 10, dt);
    aR.rotation.x = damp(aR.rotation.x, 0.15 - sw * 0.15 * k, 10, dt);
    aL.rotation.z = damp(aL.rotation.z, 0.85, 10, dt);
    aR.rotation.z = damp(aR.rotation.z, -0.85, 10, dt);
  } else if (rig.nervous && k === 0) {
    aL.rotation.x = damp(aL.rotation.x, 0.12, 10, dt);
    aR.rotation.x = damp(aR.rotation.x, -1.55 + Math.sin(time * 8) * 0.14, 14, dt);
    aL.rotation.z = damp(aL.rotation.z, -0.12, 10, dt);
    aR.rotation.z = damp(aR.rotation.z, 0.3, 10, dt);
  } else {
    const armAmp = 0.62 + 0.5 * sr;
    aL.rotation.x = damp(aL.rotation.x, -sw * armAmp * k, speed, dt);
    aR.rotation.x = damp(aR.rotation.x, sw * armAmp * k, speed, dt);
    aL.rotation.z = damp(aL.rotation.z, -0.07 - 0.1 * sr, 10, dt);
    aR.rotation.z = damp(aR.rotation.z, 0.07 + 0.1 * sr, 10, dt);
  }

  const bob = k > 0 ? Math.abs(Math.sin(rig.phase)) * (0.055 + 0.065 * sr) * k : Math.sin(time * 2 + rig.phase) * 0.012;
  const jitter = rig.nervous && k === 0 ? Math.abs(Math.sin(time * 7)) * 0.03 : 0;
  b.position.y = bob + jitter;
  b.rotation.x = damp(b.rotation.x, k > 0 ? (0.1 + 0.17 * sr) * k : 0, 8, dt);
  // head stays level against the deeper sprint lean, tail streams up behind
  rig.head.rotation.x = damp(rig.head.rotation.x, -0.2 * sr, 10, dt);
  if (rig.tail) {
    rig.tail.rotation.y = Math.sin(time * 3 + rig.phase * 0.5) * 0.3;
    rig.tail.rotation.x = damp(rig.tail.rotation.x, sr * (0.5 + Math.sin(rig.phase * 2) * 0.12), 10, dt);
  }
}

/* ================= VEHICLES & PROPS ================= */

export interface BikeMesh {
  root: THREE.Group;
  wheelF: THREE.Group;
  wheelR: THREE.Group;
  button: THREE.Mesh;
}

/** Jugaad Bullet — teal & gold motorcycle. Faces +Z. */
export function buildBikeMesh(): BikeMesh {
  const root = new THREE.Group();
  const teal = toon(0x1f7a74);
  const tealDark = toon(0x14544f);
  const gold = toon(0xe8b33a);
  const dark = toon(0x24272c);
  const chrome = toon(0xb9c0c8);
  const brown = toon(0x3a2a1e);
  const tyre = toon(0x17181b);

  const frame = buildPart([
    { g: box(0.1, 0.12, 1.2), m: dark, p: [0, 0.6, 0] },
    { g: box(0.3, 0.32, 0.44), m: toon(0x3c4048), p: [0, 0.52, 0.02] },
    { g: box(0.34, 0.06, 0.5), m: chrome, p: [0, 0.56, 0.02] },
    { g: cyl(0.05, 0.06, 0.72, 6), m: chrome, p: [0.2, 0.4, -0.48], r: [Math.PI / 2, 0, 0] },
    // tank
    { g: box(0.32, 0.24, 0.56), m: teal, p: [0, 0.85, 0.12] },
    { g: box(0.335, 0.07, 0.57), m: gold, p: [0, 0.88, 0.12] },
    { g: box(0.12, 0.05, 0.02), m: gold, p: [-0.17, 0.86, 0.12], r: [0, Math.PI / 2, 0] },
    { g: box(0.12, 0.05, 0.02), m: gold, p: [0.17, 0.86, 0.12], r: [0, Math.PI / 2, 0] },
    // seat & fenders
    { g: box(0.3, 0.1, 0.62), m: brown, p: [0, 0.92, -0.36] },
    { g: box(0.26, 0.06, 0.5), m: tealDark, p: [0, 0.72, -0.74] },
    { g: box(0.24, 0.06, 0.46), m: tealDark, p: [0, 0.68, 0.76] },
    { g: sphere(0.05), m: glow(0xff3b2f), p: [0, 0.7, -0.99] },
    // fork & handlebar
    { g: cyl(0.035, 0.035, 0.56, 6), m: chrome, p: [-0.09, 0.64, 0.68], r: [0.35, 0, 0] },
    { g: cyl(0.035, 0.035, 0.56, 6), m: chrome, p: [0.09, 0.64, 0.68], r: [0.35, 0, 0] },
    { g: cyl(0.03, 0.03, 0.64, 6), m: dark, p: [0, 1.04, 0.52], r: [0, 0, Math.PI / 2] },
    { g: cyl(0.045, 0.045, 0.14, 6), m: toon(0x111114), p: [-0.3, 1.04, 0.52], r: [0, 0, Math.PI / 2] },
    { g: cyl(0.045, 0.045, 0.14, 6), m: toon(0x111114), p: [0.3, 1.04, 0.52], r: [0, 0, Math.PI / 2] },
    { g: sphere(0.115), m: glow(0xfff1c2), p: [0, 0.95, 0.64] },
    { g: torus(0.12, 0.03, 6, 12), m: chrome, p: [0, 0.95, 0.62] },
  ]);
  root.add(frame);

  const mkTyre = () => {
    const wg = new THREE.Group();
    const t = torus(0.27, 0.1, 8, 14);
    const tm = new THREE.Mesh(t, tyre);
    tm.rotation.y = Math.PI / 2;
    tm.castShadow = true;
    wg.add(tm);
    const rim = new THREE.Mesh(cyl(0.17, 0.17, 0.11, 10), chrome);
    rim.rotation.z = Math.PI / 2;
    wg.add(rim);
    return wg;
  };
  const wheelF = mkTyre();
  wheelF.position.set(0, 0.37, 0.72);
  const wheelR = mkTyre();
  wheelR.position.set(0, 0.37, -0.68);
  root.add(wheelF, wheelR);

  return { root, wheelF, wheelR, button: new THREE.Mesh(sphere(0.01), glow(0xffffff)) };
}

export interface BulldozerMesh {
  root: THREE.Group;
  led: THREE.Mesh;
}

/** Yogi Zi's bulldozer. Faces +Z (blade in front). */
export function buildBulldozerMesh(signMat: THREE.Material): BulldozerMesh {
  const yellow = toon(0xf2c21a);
  const yellowD = toon(0xd9a514);
  const dark = toon(0x26282c);
  const glass = toon(0x1e2a33);
  const red = toon(0xd93b3b);

  const root = new THREE.Group();
  root.add(
    buildPart([
      { g: box(1.9, 1.1, 2.6), m: yellow, p: [0, 1.25, -0.2] },
      { g: box(1.3, 1.3, 1.1), m: yellow, p: [0, 2.3, -0.55] },
      { g: box(1.34, 0.62, 0.92), m: glass, p: [0, 2.38, -0.52] },
      { g: box(2.6, 1.2, 0.26), m: yellowD, p: [0, 0.9, 1.62], r: [0.15, 0, 0] },
      { g: box(0.2, 0.2, 1.3), m: dark, p: [-0.7, 1.05, 0.78] },
      { g: box(0.2, 0.2, 1.3), m: dark, p: [0.7, 1.05, 0.78] },
      { g: box(0.52, 0.78, 2.9), m: dark, p: [-1.0, 0.42, -0.1] },
      { g: box(0.52, 0.78, 2.9), m: dark, p: [1.0, 0.42, -0.1] },
      { g: box(0.56, 0.2, 3.0), m: toon(0x3a3d42), p: [-1.0, 0.45, -0.1] },
      { g: box(0.56, 0.2, 3.0), m: toon(0x3a3d42), p: [1.0, 0.45, -0.1] },
      { g: cyl(0.07, 0.08, 0.8, 6), m: dark, p: [0.6, 2.4, -1.2] },
      // big red button housing
      { g: box(0.42, 0.2, 0.42), m: dark, p: [0.6, 1.88, 0.4] },
    ])
  );
  const buttonMat = new THREE.MeshBasicMaterial({ color: 0xff3b2f });
  const btn = new THREE.Mesh(sphere(0.16), buttonMat);
  btn.position.set(0.6, 2.05, 0.4);
  root.add(btn);

  // blade sign
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.0), signMat);
  sign.position.set(0, 1.0, 1.78);
  sign.rotation.x = 0.15;
  root.add(sign);

  const led = new THREE.Mesh(sphere(0.1), glow(0xff3b2f));
  led.position.set(0.6, 2.2, 0.4);
  root.add(led);

  return { root, led };
}

/* ================= GUNS ================= */
export type GunId = 'pistol' | 'smg' | 'shotgun';

export interface GunMesh {
  root: THREE.Group;
  muzzle: THREE.Object3D;
}

/** Stylised toon gun: barrel points +Z, grip sits at the origin. */
export function buildGunMesh(id: GunId): GunMesh {
  const steel = toon(0x3a4048);
  const steelL = toon(0x5b6470);
  const dark = toon(0x1d1f24);
  const gold = toon(0xe8b33a);
  const wood = toon(0x7a4a24);
  const woodD = toon(0x5a3418);
  const specs: MeshSpec[] = [];
  let muzzleZ = 0.3;

  if (id === 'pistol') {
    specs.push(
      { g: box(0.06, 0.08, 0.32), m: steelL, p: [0, 0.08, 0.12] },
      { g: box(0.05, 0.026, 0.26), m: steel, p: [0, 0.125, 0.11] },
      { g: box(0.05, 0.09, 0.07), m: dark, p: [0, 0.02, 0.02] },
      { g: box(0.046, 0.17, 0.08), m: wood, p: [0, -0.055, -0.035], r: [-0.3, 0, 0] },
      { g: box(0.02, 0.04, 0.055), m: dark, p: [0, 0.0, 0.085] },
      { g: box(0.064, 0.022, 0.14), m: gold, p: [0, 0.05, 0.15] },
      { g: cyl(0.02, 0.02, 0.035, 8), m: gold, p: [0, 0.085, 0.29], r: [Math.PI / 2, 0, 0] },
      { g: box(0.018, 0.03, 0.03), m: dark, p: [0, 0.152, 0.24] }
    );
    muzzleZ = 0.33;
  } else if (id === 'smg') {
    specs.push(
      { g: box(0.07, 0.1, 0.46), m: steel, p: [0, 0.06, 0.14] },
      { g: box(0.05, 0.045, 0.2), m: steelL, p: [0, 0.132, 0.15] },
      { g: cyl(0.024, 0.024, 0.16, 8), m: dark, p: [0, 0.075, 0.44], r: [Math.PI / 2, 0, 0] },
      { g: cyl(0.034, 0.034, 0.06, 8), m: gold, p: [0, 0.075, 0.51], r: [Math.PI / 2, 0, 0] },
      { g: box(0.05, 0.22, 0.085), m: dark, p: [0, -0.08, 0.2], r: [0.2, 0, 0] },
      { g: box(0.05, 0.13, 0.075), m: wood, p: [0, -0.045, -0.03], r: [-0.28, 0, 0] },
      { g: box(0.06, 0.075, 0.2), m: dark, p: [0, 0.08, -0.2] },
      { g: box(0.02, 0.035, 0.045), m: glow(0x4fd1c5), p: [0, 0.172, 0.29] },
      { g: box(0.074, 0.026, 0.1), m: gold, p: [0, 0.098, 0.05] }
    );
    muzzleZ = 0.55;
  } else {
    specs.push(
      { g: cyl(0.03, 0.03, 0.62, 8), m: steel, p: [-0.032, 0.085, 0.4], r: [Math.PI / 2, 0, 0] },
      { g: cyl(0.03, 0.03, 0.62, 8), m: steel, p: [0.032, 0.085, 0.4], r: [Math.PI / 2, 0, 0] },
      { g: box(0.11, 0.05, 0.12), m: steelL, p: [0, 0.07, 0.1] },
      { g: box(0.1, 0.075, 0.14), m: wood, p: [0, 0.075, 0.0] },
      { g: box(0.12, 0.1, 0.3), m: wood, p: [0, 0.02, -0.22], r: [0.24, 0, 0] },
      { g: box(0.105, 0.055, 0.19), m: woodD, p: [0, 0.032, 0.36] },
      { g: cyl(0.036, 0.036, 0.05, 8), m: gold, p: [-0.032, 0.085, 0.69], r: [Math.PI / 2, 0, 0] },
      { g: cyl(0.036, 0.036, 0.05, 8), m: gold, p: [0.032, 0.085, 0.69], r: [Math.PI / 2, 0, 0] }
    );
    muzzleZ = 0.72;
  }

  const root = new THREE.Group();
  root.add(buildPart(specs));
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.085, muzzleZ);
  root.add(muzzle);
  return { root, muzzle };
}
