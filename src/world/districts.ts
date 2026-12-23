import * as THREE from 'three';
import { Collider } from '../engine/collide';
import { makeBillboardTexture, BillboardKind, rng } from '../engine/textures';
import {
  toon,
  glow,
  buildPart,
  sphere,
  box,
  cyl,
  cone,
  torus,
  MeshSpec,
  buildBulldozerMesh,
} from './characters';
import { CRANES, SHIPS } from './layout';

export interface OuterWorld {
  update(dt: number, time: number): void;
}

const CCOL = [0xb5452f, 0x2f6fb5, 0x3f8f4f, 0xd9a514, 0xe07b1f, 0x8a5a9e, 0x2b8f8f].map((c) => toon(c));
const CONT_X = [162, 169.4, 176.8, 184.2];

/** Builds everything outside Chai Chowk: 12 districts, Ghotam Port's cranes & ships, quay bollards, trees. */
export function buildOuter(scene: THREE.Scene, colliders: Collider[]): OuterWorld {
  const R = rng(9091);
  const pool: MeshSpec[] = [];
  const blinkers: THREE.Mesh[] = [];
  const dozerLeds: THREE.Mesh[] = [];

  const col = (x0: number, z0: number, x1: number, z1: number) => colliders.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
  const colC = (x: number, z: number, hx: number, hz: number) => col(x - hx, z - hz, x + hx, z + hz);

  // local → world offset for a point rotated by rot around Y
  const L = (x: number, z: number, rot: number, lx: number, lz: number): [number, number] => {
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    return [x + lx * c + lz * s, z - lx * s + lz * c];
  };
  const faceCity = (x: number, z: number) => Math.atan2(-x, -z);

  /* ---------------- shared helpers ---------------- */
  const signMats = new Map<BillboardKind, THREE.MeshBasicMaterial>();
  const addSign = (kind: BillboardKind, x: number, z: number, rot: number, w: number) => {
    let mat = signMats.get(kind);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture(kind) });
      signMats.set(kind, mat);
    }
    const hh = w * 0.5;
    const cy = 9.4;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), mat);
    face.position.set(x + 0.18 * Math.sin(rot), cy, z + 0.18 * Math.cos(rot));
    face.rotation.y = rot;
    scene.add(face);
    const frameM = toon(0x23262b);
    const poleM = toon(0x3a3f47);
    pool.push({ g: box(w * 1.04, hh + 0.5, 0.25), m: frameM, p: [x, cy, z], r: [0, rot, 0] });
    pool.push({ g: box(w * 1.07, 0.3, 0.5), m: frameM, p: [x + 0.1 * Math.sin(rot), cy - hh * 0.5 - 0.3, z + 0.1 * Math.cos(rot)], r: [0, rot, 0] });
    for (const sgn of [-1, 1]) {
      const [px, pz] = L(x, z, rot, sgn * w * 0.37, -0.3);
      pool.push({ g: cyl(0.16, 0.2, 6.8, 6), m: poleM, p: [px, 3.4, pz] });
    }
  };

  const blinkerGeo = sphere(0.34, 8, 6);
  const blinkerMat = glow(0xff3b30);
  const addBlinker = (x: number, y: number, z: number) => {
    const m = new THREE.Mesh(blinkerGeo, blinkerMat);
    m.position.set(x, y, z);
    scene.add(m);
    blinkers.push(m);
  };

  const trunkM = toon(0x6b4a2f);
  const leafA = toon(0x3f8f4f);
  const leafB = toon(0x57a85a);
  const addTree = (tx: number, tz: number, scale = 1) => {
    pool.push(
      { g: cyl(0.16, 0.24, 2.8, 6), m: trunkM, p: [tx, 1.4 * scale, tz], s: scale },
      { g: sphere(1.45, 8, 6), m: leafA, p: [tx, 4.1 * scale, tz], s: [scale, 0.85 * scale, scale] },
      { g: sphere(1.0, 8, 6), m: leafB, p: [tx + 0.8 * scale, 4.9 * scale, tz - 0.3 * scale] },
      { g: sphere(0.9, 8, 6), m: leafB, p: [tx - 0.9 * scale, 4.6 * scale, tz + 0.5 * scale] }
    );
    colC(tx, tz, 0.34, 0.34);
  };

  const containerRow = (z: number, maxH = 3) => {
    for (const cx of CONT_X) {
      const h = 1 + Math.floor(R() * maxH);
      for (let k = 0; k < h; k++) {
        const m = CCOL[Math.floor(R() * CCOL.length)];
        pool.push({ g: box(6.6, 2.7, 2.9), m, p: [cx, 1.36 + k * 2.72, z] });
      }
    }
  };
  const containerCluster = (zRows: number[]) => {
    const z0 = Math.min(...zRows) - 1.6;
    const z1 = Math.max(...zRows) + 1.6;
    for (const z of zRows) containerRow(z);
    col(158.6, z0, 187.6, z1);
  };

  const craneOrange = toon(0xe07b1f);
  const craneDark = toon(0xc96a15);
  const craneSteel = toon(0x3a3f47);
  const addCrane = (cx: number, cz: number) => {
    // portal legs + beams
    for (const sx of [-2.2, 2.2]) {
      for (const sz of [-4.2, 4.2]) pool.push({ g: box(0.9, 24, 0.9), m: craneOrange, p: [cx + sx, 12, cz + sz] });
      pool.push({ g: box(1.4, 1.4, 10.2), m: craneOrange, p: [cx + sx, 24, cz] });
    }
    for (const sz of [-4.2, 4.2]) pool.push({ g: box(5.4, 1.2, 1.2), m: craneOrange, p: [cx, 24, cz + sz] });
    // boom (reaches out over the sea, +x)
    for (const sz of [-1.2, 1.2]) pool.push({ g: box(34, 0.7, 0.7), m: craneOrange, p: [cx + 7, 26.2, cz + sz] });
    for (let bx = -8; bx <= 22; bx += 5) pool.push({ g: box(0.6, 0.6, 3.0), m: craneDark, p: [cx + bx, 26.2, cz] });
    // A-frame + apex
    for (const sz of [-1.0, 1.0]) pool.push({ g: box(0.6, 8.4, 0.6), m: craneOrange, p: [cx - 1, 30.4, cz + sz] });
    pool.push({ g: box(0.7, 0.7, 2.6), m: craneOrange, p: [cx - 1, 34.6, cz] });
    // cab
    pool.push({ g: box(3.2, 2.6, 3.0), m: craneDark, p: [cx - 2.2, 25.4, cz] });
    // trolley + spreader + hanging container
    pool.push({ g: box(2.2, 0.8, 2.8), m: craneSteel, p: [cx + 12, 25.6, cz] });
    for (const sx of [-0.9, 0.9]) for (const sz of [-1.1, 1.1]) pool.push({ g: cyl(0.05, 0.05, 7.6, 4), m: craneSteel, p: [cx + 12 + sx, 21.6, cz + sz] });
    pool.push({ g: box(6.4, 0.3, 3.0), m: craneSteel, p: [cx + 12, 17.6, cz] });
    pool.push({ g: box(6.2, 2.6, 2.8), m: CCOL[(Math.abs(Math.round(cz)) + 2) % CCOL.length], p: [cx + 12, 16.1, cz] });
    addBlinker(cx - 1, 35.3, cz);
    col(cx - 2.9, cz - 4.9, cx + 2.9, cz + 4.9);
  };

  const hullM = toon(0x1f3f66);
  const deckM = toon(0x8f9aa5);
  const whiteM = toon(0xf0f2f5);
  const redM = toon(0xd9452f);
  const darkM = toon(0x2a2f36);
  const addShip = (sx: number, sz: number, len: number) => {
    const half = len / 2;
    const zf = sz + half;
    pool.push({ g: box(11, 5, len), m: hullM, p: [sx, 1.0, sz] });
    // wedge bow
    pool.push({ g: box(6.2, 4.9, 15), m: hullM, p: [sx - 2.75, 1.0, zf + 3.2], r: [0, 0.38, 0] });
    pool.push({ g: box(6.2, 4.9, 15), m: hullM, p: [sx + 2.75, 1.0, zf + 3.2], r: [0, -0.38, 0] });
    pool.push({ g: box(11.3, 0.4, len + 1), m: deckM, p: [sx, 3.6, sz] });
    // bridge + funnel + mast
    pool.push({ g: box(9, 8, 9), m: whiteM, p: [sx, 7.8, sz - half + 9] });
    pool.push({ g: box(9.2, 0.9, 9.2), m: glow(0x9fd8f5), p: [sx, 10.2, sz - half + 9] });
    pool.push({ g: cyl(1.3, 1.6, 5, 10), m: redM, p: [sx, 14.2, sz - half + 6] });
    pool.push({ g: cyl(1.32, 1.32, 0.8, 10), m: darkM, p: [sx, 17.0, sz - half + 6] });
    pool.push({ g: cyl(0.14, 0.14, 6, 6), m: darkM, p: [sx, 15.4, sz - half + 12.4] });
    addBlinker(sx, 18.6, sz - half + 12.4);
    // deck cargo
    const rows = [-11, -4.4, 2.2, 8.8, 15.4, 21.4];
    for (const rz of rows) {
      for (const cx of [-2.75, 2.75]) {
        const h = R() < 0.55 ? 2 : 1;
        for (let k = 0; k < h; k++) {
          const m = CCOL[Math.floor(R() * CCOL.length)];
          pool.push({ g: box(4.8, 2.6, 6.2), m, p: [sx + cx, 5.1 + k * 2.62, sz + rz] });
        }
      }
    }
  };

  /* ============================================================
   * 1. DUCK CITY (NW corner) — Doanld Duck's gold-plated tower
   * ============================================================ */
  {
    const navy = toon(0x263462);
    const navyL = toon(0x2f3f72);
    const gold = toon(0xe8b53a);
    // podium
    pool.push(
      { g: box(34, 9, 34), m: navy, p: [-170, 4.5, -170] },
      { g: box(35, 1.2, 35), m: gold, p: [-170, 9.2, -170] }
    );
    col(-187, -187, -153, -153);
    // tower
    pool.push({ g: box(18, 46, 18), m: navy, p: [-170, 32, -170] });
    for (const sx of [-8.4, 8.4]) for (const sz of [-8.4, 8.4]) pool.push({ g: box(1.3, 46, 1.3), m: gold, p: [-170 + sx, 32, -170 + sz] });
    pool.push(
      { g: box(20, 2.4, 20), m: gold, p: [-170, 55.6, -170] },
      { g: box(12, 6, 12), m: navyL, p: [-170, 59.5, -170] },
      { g: box(7, 4.6, 7), m: navy, p: [-170, 62.4, -170] }
    );
    // giant duck head (faces the city, +z)
    pool.push(
      { g: sphere(6.6, 16, 12), m: toon(0xffb02e), p: [-170, 69.5, -168] },
      { g: sphere(4.0, 12, 8), m: toon(0xf5d76e), p: [-168.4, 75.4, -169.2], s: [2.3, 0.8, 1.3], r: [0, 0, -0.2] },
      { g: sphere(0.95, 8, 6), m: toon(0x14161a), p: [-173.1, 71.2, -162.1] },
      { g: sphere(0.95, 8, 6), m: toon(0x14161a), p: [-166.9, 71.2, -162.1] },
      { g: cone(2.0, 4.4, 10), m: toon(0xff8a1f), p: [-170, 68.4, -160.4], r: [Math.PI / 2, 0, 0] },
      { g: box(3.4, 0.8, 2.6), m: toon(0xe87a14), p: [-170, 67.2, -161.6] }
    );
    // wing towers
    pool.push(
      { g: box(15, 38, 24), m: navyL, p: [-200.5, 19, -171] },
      { g: box(16, 1.4, 25), m: gold, p: [-200.5, 38.6, -171] },
      { g: box(15, 30, 24), m: navyL, p: [-137.5, 15, -171] },
      { g: box(16, 1.4, 25), m: gold, p: [-137.5, 30.6, -171] }
    );
    col(-208.2, -183.2, -192.8, -158.8);
    col(-145.2, -183.2, -129.8, -158.8);
    // pond fountain
    pool.push(
      { g: cyl(0.9, 1.3, 1.2, 10), m: toon(0xd8dde2), p: [-140, 0.6, -198] },
      { g: sphere(1.5, 10, 8), m: glow(0x9fd8f2), p: [-140, 2.3, -198] },
      { g: cyl(0.12, 0.12, 1.6, 6), m: glow(0xd8f0ff), p: [-140, 3.4, -198] }
    );
    colC(-140, -198, 1.4, 1.4);
    addSign('duck', -134, -134, faceCity(-134, -134), 15);
    addTree(-148, -144);
    addTree(-192, -140);
    addTree(-126, -190);
    addTree(-152, -206);
    addTree(-190, -206);
    addTree(-208, -152);
    addTree(-130, -208);
  }

  /* ============================================================
   * 2. NIVIDIYA NAGAR (N, west of Chai Marg) — Jensen Bhau's compute ashram
   * ============================================================ */
  {
    const dgreen = toon(0x123326);
    const dgreenL = toon(0x1c4a38);
    const lime = glow(0x76b900);
    pool.push(
      { g: box(42, 22, 22), m: dgreen, p: [-56, 11, -190] },
      { g: box(43, 1.2, 23), m: dgreenL, p: [-56, 22.4, -190] },
      { g: box(40, 0.5, 0.3), m: lime, p: [-56, 16, -178.85] },
      { g: box(40, 0.5, 0.3), m: lime, p: [-56, 9, -178.85] },
      { g: box(0.4, 12, 0.3), m: lime, p: [-56, 12.5, -178.85] }
    );
    col(-77.2, -201.2, -34.8, -178.8);
    // monolith behind the slab
    pool.push(
      { g: box(11, 56, 11), m: toon(0x0c2218), p: [-56, 28, -209] },
      { g: box(1.2, 50, 0.3), m: lime, p: [-56, 30, -203.3] }
    );
    col(-61.6, -214.6, -50.4, -203.4);
    // GPU racks
    for (const rx of [-95, -88, -81]) {
      for (const rz of [-164, -170]) {
        pool.push(
          { g: box(5, 3.4, 3), m: toon(0x1c3f33), p: [rx, 1.7, rz] },
          { g: box(4.4, 0.22, 2.4), m: lime, p: [rx, 3.52, rz] }
        );
      }
    }
    col(-97.6, -171.6, -78.4, -162.4);
    addSign('nividiya', -56, -131, faceCity(-56, -131), 18);
    addTree(-96, -134);
    addTree(-16, -134);
    addTree(-96, -184);
    addTree(-16, -184);
    addTree(-86, -196);
    addTree(-28, -198);
    addTree(-30, -144);
    addTree(-70, -140);
  }

  /* ============================================================
   * 3. TUSKX ROCKET NAGAR (N, east of Chai Marg) — Elon Rusk's launch pad
   * ============================================================ */
  {
    const white = toon(0xf2f1ec);
    const red = toon(0xd9452f);
    const steel = toon(0x4a4f57);
    // rocket on its pad
    pool.push(
      { g: cyl(4.6, 5.4, 1.6, 12), m: steel, p: [76, 0.8, -186] },
      { g: cyl(3.4, 3.8, 36, 14), m: white, p: [76, 19.6, -186] },
      { g: cyl(3.5, 3.6, 3, 14), m: red, p: [76, 8, -186] },
      { g: cyl(3.48, 3.56, 3, 14), m: red, p: [76, 30, -186] },
      { g: cone(3.4, 9.5, 14), m: red, p: [76, 42.35, -186] },
      { g: sphere(0.9, 8, 6), m: glow(0x7fd4ff), p: [76, 26, -182.5] },
      { g: box(3.4, 7, 0.5), m: red, p: [80.7, 5.2, -186] },
      { g: box(3.4, 7, 0.5), m: red, p: [71.3, 5.2, -186] },
      { g: box(0.5, 7, 3.4), m: red, p: [76, 5.2, -181.3] },
      { g: box(0.5, 7, 3.4), m: red, p: [76, 5.2, -190.7] }
    );
    col(72.3, -189.7, 79.7, -182.3);
    // launch tower
    pool.push(
      { g: box(2.6, 46, 2.6), m: steel, p: [67.5, 23, -186] },
      { g: box(4.6, 0.5, 0.5), m: steel, p: [71, 38, -186] },
      { g: box(4.6, 0.5, 0.5), m: steel, p: [71, 30, -186] },
      { g: box(4.6, 0.5, 0.5), m: steel, p: [71, 22, -186] }
    );
    col(66, -187.5, 69, -184.5);
    addBlinker(67.5, 46.7, -186);
    // hangar
    pool.push(
      { g: box(40, 17, 28), m: toon(0xd8dbe0), p: [33, 8.5, -190] },
      { g: box(40.6, 1.4, 28.4), m: red, p: [33, 11.6, -190] },
      { g: box(42, 0.8, 30), m: toon(0x9aa0a8), p: [33, 17.4, -190] },
      { g: box(14, 10, 0.3), m: toon(0x2a2f36), p: [33, 5, -175.8] }
    );
    col(13, -204, 53, -176);
    {
      const mat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture('tuskx') });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(26, 13), mat);
      face.position.set(33, 10.2, -175.55);
      scene.add(face);
    }
    // solar farm
    for (const z of [-166, -157, -148, -139]) {
      pool.push(
        { g: box(28, 0.25, 3.4), m: toon(0x24407a), p: [27, 2.2, z], r: [-0.45, 0, 0] },
        { g: cyl(0.1, 0.1, 1.8, 6), m: toon(0x9aa1ab), p: [15, 0.9, z] },
        { g: cyl(0.1, 0.1, 1.8, 6), m: toon(0x9aa1ab), p: [39, 0.9, z] }
      );
      col(13, z - 1.9, 41, z + 1.9);
    }
    addSign('tuskx', 56, -131, faceCity(56, -131), 20);
    addTree(58, -150);
    addTree(96, -160);
    addTree(96, -204);
    addTree(16, -128);
    addTree(60, -170);
    addTree(92, -132);
  }

  /* ============================================================
   * 4. TUSKX GIGAFACTORY (NE corner) — gigahall, test track, superchargers
   * ============================================================ */
  {
    const shell = toon(0xb9bec6);
    const red = toon(0xd9452f);
    pool.push(
      { g: box(60, 16, 38), m: shell, p: [160, 8, -189] },
      { g: box(60.5, 1.6, 38.5), m: red, p: [160, 11, -189] },
      { g: box(62, 0.8, 40), m: toon(0x8f959d), p: [160, 16.4, -189] }
    );
    for (const dz of [142, 160, 178]) pool.push({ g: box(9, 9, 0.3), m: toon(0x2a2f36), p: [dz, 4.5, -169.7] });
    col(130, -208, 190, -170);
    {
      const mat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture('tuskx') });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(30, 15), mat);
      face.position.set(160, 8.6, -169.45);
      scene.add(face);
    }
    // test-track car
    const tx = 158;
    const tz = -126.6;
    pool.push(
      { g: box(2.2, 0.9, 4.4), m: red, p: [tx, 0.75, tz] },
      { g: box(1.8, 0.7, 2.0), m: toon(0x1f2329), p: [tx, 1.5, tz - 0.1] },
      { g: cyl(0.42, 0.42, 0.3, 8), m: toon(0x1f2329), p: [tx - 1.1, 0.42, tz + 1.4], r: [0, 0, Math.PI / 2] },
      { g: cyl(0.42, 0.42, 0.3, 8), m: toon(0x1f2329), p: [tx + 1.1, 0.42, tz + 1.4], r: [0, 0, Math.PI / 2] },
      { g: cyl(0.42, 0.42, 0.3, 8), m: toon(0x1f2329), p: [tx - 1.1, 0.42, tz - 1.4], r: [0, 0, Math.PI / 2] },
      { g: cyl(0.42, 0.42, 0.3, 8), m: toon(0x1f2329), p: [tx + 1.1, 0.42, tz - 1.4], r: [0, 0, Math.PI / 2] }
    );
    colC(tx, tz, 1.3, 2.4);
    // superchargers
    for (const z of [-160, -154, -148, -142, -136]) {
      pool.push(
        { g: box(1.2, 2.6, 1.6), m: toon(0xe8ebee), p: [127, 1.3, z] },
        { g: box(1.3, 0.5, 1.7), m: glow(0x35d6ff), p: [127, 2.35, z] }
      );
      col(126.3, z - 0.9, 127.7, z + 0.9);
    }
    addSign('tuskx', 130, -126, faceCity(130, -126), 16);
    addTree(184, -165);
    addTree(126, -172);
    addTree(126, -206);
    addTree(188, -128);
    addTree(138, -136);
  }

  /* ============================================================
   * 5. MOTA MAHAL (W, north of Ghop Ghop Marg) — Mota Bhai's palace + 6G tower
   * ============================================================ */
  {
    const cream = toon(0xf0e2c4);
    const creamD = toon(0xd8c7a4);
    const teal = toon(0x1f9c9c);
    const gold = toon(0xe8b53a);
    pool.push(
      { g: box(40, 1.4, 34), m: creamD, p: [-171, 0.7, -60] },
      { g: box(38, 15, 32), m: cream, p: [-171, 7.5, -60] },
      { g: box(39, 1.2, 33), m: teal, p: [-171, 14.2, -60] },
      { g: box(40, 0.8, 34), m: cream, p: [-171, 15.3, -60] },
      // dome
      { g: cyl(7.5, 8.5, 3.2, 16), m: cream, p: [-171, 17.2, -60] },
      { g: sphere(8.4, 16, 10), m: gold, p: [-171, 20.6, -60], s: [1, 1.05, 1] },
      { g: cyl(0.14, 0.14, 3.4, 6), m: gold, p: [-171, 30.6, -60] },
      { g: sphere(0.55, 8, 6), m: gold, p: [-171, 32.5, -60] }
    );
    for (const [mx, mz] of [[-188.2, -43.8], [-153.8, -43.8], [-188.2, -76.2], [-153.8, -76.2]]) {
      pool.push(
        { g: cyl(0.9, 1.1, 19, 8), m: cream, p: [mx, 9.5, mz] },
        { g: cyl(1.2, 1.2, 0.6, 8), m: teal, p: [mx, 17, mz] },
        { g: sphere(1.3, 10, 6), m: gold, p: [mx, 19.7, mz] }
      );
    }
    col(-191.8, -77.8, -150.2, -42.2);
    // telecom tower
    pool.push(
      { g: box(4, 2.4, 4), m: creamD, p: [-203, 1.2, -90] },
      { g: cyl(0.9, 1.5, 50, 8), m: toon(0xcfd4da), p: [-203, 27, -90] },
      { g: cyl(2.4, 2.4, 0.4, 10), m: toon(0x9aa1ab), p: [-203, 18, -90] },
      { g: cyl(2.4, 2.4, 0.4, 10), m: toon(0x9aa1ab), p: [-203, 32, -90] },
      { g: cyl(2.4, 2.4, 0.4, 10), m: toon(0x9aa1ab), p: [-203, 44, -90] },
      { g: cyl(0.18, 0.18, 5, 6), m: toon(0xcfd4da), p: [-203, 54.5, -90] }
    );
    colC(-203, -90, 2.3, 2.3);
    addBlinker(-203, 57.4, -90);
    // Mota Telecom store
    pool.push(
      { g: box(12, 8, 18), m: toon(0x12b3a6), p: [-136, 4, -32] },
      { g: box(13, 0.6, 19), m: toon(0x0e8f9c), p: [-136, 8.3, -32] }
    );
    col(-142, -41, -130, -23);
    {
      const mat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture('mota') });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), mat);
      face.position.set(-136, 5.2, -22.8);
      scene.add(face);
    }
    // fountains
    for (const fz of [-48, -72]) {
      pool.push(
        { g: cyl(2.6, 2.9, 0.9, 14), m: toon(0xd8cfc0), p: [-143, 0.45, fz] },
        { g: cyl(2.3, 2.3, 0.16, 14), m: glow(0x8fd0e6), p: [-143, 0.95, fz] },
        { g: cyl(0.16, 0.22, 1.6, 6), m: glow(0xc9ecf7), p: [-143, 1.7, fz] },
        { g: sphere(0.34, 8, 6), m: glow(0xe3f6ff), p: [-143, 2.7, fz] }
      );
      colC(-143, fz, 2.9, 2.9);
    }
    addSign('mota', -128, -60, faceCity(-128, -60), 16);
    addTree(-196, -14);
    addTree(-146, -14);
    addTree(-146, -90);
    addTree(-188, -94);
    addTree(-200, -32);
    addTree(-134, -88);
    addTree(-210, -14);
  }

  /* ============================================================
   * 6. BHOT MOTA MAHAL / VANTARA VATIKA (W, south of Ghop Ghop Marg)
   * ============================================================ */
  {
    const blush = toon(0xf2a7b8);
    const gold = toon(0xffd76b);
    const cream = toon(0xf7e3c0);
    pool.push(
      { g: box(46, 1.4, 28), m: cream, p: [-176, 0.7, 30] },
      { g: box(44, 18, 26), m: blush, p: [-176, 9, 30] },
      { g: box(45, 1.2, 27), m: gold, p: [-176, 17.2, 30] },
      // domes
      { g: cyl(5.4, 6, 2.6, 14), m: cream, p: [-176, 19.1, 30] },
      { g: sphere(6.2, 16, 10), m: gold, p: [-176, 22.4, 30], s: [1, 1.08, 1] },
      { g: cyl(0.14, 0.14, 3, 6), m: gold, p: [-176, 29.6, 30] },
      { g: sphere(0.45, 8, 6), m: gold, p: [-176, 31.2, 30] },
      // door (gold frame + maroon door)
      { g: box(6.2, 8.6, 0.25), m: gold, p: [-176, 4.3, 43.05] },
      { g: box(4.8, 7.6, 0.3), m: toon(0x7a2f4a), p: [-176, 3.8, 43.12] }
    );
    for (const dx of [-12.5, 12.5]) {
      pool.push(
        { g: cyl(3, 3.4, 1.4, 12), m: cream, p: [-176 + dx, 18.7, 30] },
        { g: sphere(3.5, 12, 8), m: gold, p: [-176 + dx, 20.8, 30] }
      );
    }
    // marigold garland along the south face
    let gi = 0;
    for (let x = -197; x <= -155; x += 1.05) {
      pool.push({ g: sphere(0.34, 6, 5), m: glow(gi % 3 === 0 ? 0xffd24a : 0xff9a2e), p: [x, 16.55, 43.35] });
      gi++;
    }
    col(-198.8, 16.2, -153.2, 43.8);
    addSign('bhotmota', -128, 30, faceCity(-128, 30), 17);
    // --- Vantara Vatika zoo ---
    // elephant (faces +x)
    const eg = toon(0x9aa0a8);
    const egD = toon(0x7f8790);
    pool.push(
      { g: sphere(3.4, 14, 10), m: eg, p: [-167, 3.7, 80], s: [1.5, 1.05, 1.0] },
      { g: sphere(1.9, 12, 8), m: eg, p: [-162.2, 5.0, 80] },
      { g: cyl(0.34, 0.62, 3.2, 8), m: eg, p: [-159.95, 3.2, 80], r: [0, 0, 0.45] },
      { g: sphere(0.32, 8, 6), m: egD, p: [-159.25, 1.85, 80] },
      { g: sphere(1.4, 10, 8), m: egD, p: [-162.5, 5.6, 81.7], s: [0.6, 1, 0.25] },
      { g: sphere(1.4, 10, 8), m: egD, p: [-162.5, 5.6, 78.3], s: [0.6, 1, 0.25] },
      { g: cone(0.16, 1.3, 6), m: toon(0xfff6e0), p: [-160.6, 3.9, 80.8], r: [0, 0, -1.35] },
      { g: cone(0.16, 1.3, 6), m: toon(0xfff6e0), p: [-160.6, 3.9, 79.2], r: [0, 0, -1.35] },
      { g: cyl(0.72, 0.82, 2.6, 8), m: eg, p: [-170.2, 1.3, 81.7] },
      { g: cyl(0.72, 0.82, 2.6, 8), m: eg, p: [-170.2, 1.3, 78.3] },
      { g: cyl(0.72, 0.82, 2.6, 8), m: eg, p: [-164, 1.3, 81.7] },
      { g: cyl(0.72, 0.82, 2.6, 8), m: eg, p: [-164, 1.3, 78.3] },
      { g: sphere(0.22, 6, 5), m: toon(0x14161a), p: [-160.6, 5.4, 80.75] },
      { g: sphere(0.22, 6, 5), m: toon(0x14161a), p: [-160.6, 5.4, 79.25] }
    );
    col(-172.8, 76.4, -159.2, 83.6);
    // lion (faces +x)
    const lg = toon(0xe8b53a);
    const lgB = toon(0xa9682a);
    pool.push(
      { g: sphere(1.5, 12, 8), m: lg, p: [-182, 1.6, 74], s: [1.4, 1, 0.9] },
      { g: sphere(1.35, 12, 8), m: lgB, p: [-180.3, 2.5, 74] },
      { g: sphere(0.86, 10, 8), m: toon(0xf0c24a), p: [-179.8, 2.55, 74] },
      { g: sphere(0.34, 8, 6), m: toon(0xffe2b0), p: [-179.05, 2.35, 74] },
      { g: sphere(0.28, 6, 5), m: toon(0xf0c24a), p: [-180.1, 3.45, 74.55] },
      { g: sphere(0.28, 6, 5), m: toon(0xf0c24a), p: [-180.1, 3.45, 73.45] },
      { g: cyl(0.3, 0.36, 1.5, 6), m: lg, p: [-183, 0.75, 74.62] },
      { g: cyl(0.3, 0.36, 1.5, 6), m: lg, p: [-183, 0.75, 73.38] },
      { g: cyl(0.3, 0.36, 1.5, 6), m: lg, p: [-180.7, 0.75, 74.62] },
      { g: cyl(0.3, 0.36, 1.5, 6), m: lg, p: [-180.7, 0.75, 73.38] },
      { g: cyl(0.1, 0.1, 1.6, 6), m: lg, p: [-184, 2.3, 74], r: [0, 0, 0.7] },
      { g: sphere(0.26, 6, 5), m: lgB, p: [-184.8, 3.0, 74] }
    );
    col(-185, 72.4, -178.2, 75.6);
    addTree(-210, 16);
    addTree(-210, 48);
    addTree(-136, 14);
    addTree(-148, 92);
    addTree(-190, 60);
    addTree(-136, 96);
  }

  /* ============================================================
   * 7. SUCKERCUCK COLONY / META MOHALLA (SW corner) — Ghop Book HQ
   * ============================================================ */
  {
    const blue = toon(0x1877f2);
    const white = toon(0xf2f5fa);
    pool.push({ g: box(28, 60, 28), m: blue, p: [-180, 30, 182] });
    for (const y of [10, 22, 34, 46]) pool.push({ g: box(28.6, 1.2, 28.6), m: white, p: [-180, y, 182] });
    pool.push(
      { g: box(29, 1.6, 29), m: white, p: [-180, 60.6, 182] },
      { g: cyl(0.25, 0.25, 8, 6), m: toon(0x9aa1ab), p: [-180, 64.8, 182] }
    );
    col(-194.2, 167.8, -165.8, 196.2);
    addBlinker(-180, 69.2, 182);
    {
      const mat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture('suckercuck') });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(26, 13), mat);
      face.position.set(-180, 38, 167.7);
      face.rotation.y = Math.PI;
      scene.add(face);
    }
    // giant golden thumb
    const gold = toon(0xffc93c);
    const stone = toon(0xcfd4da);
    pool.push(
      { g: box(4.4, 2.2, 4.4), m: stone, p: [-160, 1.1, 152] },
      { g: box(3.6, 4.4, 3.2), m: gold, p: [-160, 4.4, 152] },
      { g: box(1.1, 3.6, 1.1), m: gold, p: [-160, 8.2, 152.6], r: [-0.15, 0, 0] },
      { g: sphere(0.55, 8, 6), m: gold, p: [-160, 10.0, 152.85] }
    );
    for (const kx of [-161.25, -160, -158.75]) pool.push({ g: sphere(0.6, 8, 6), m: gold, p: [kx, 4.7, 153.6] });
    colC(-160, 152, 2.7, 2.7);
    // white dome pods (Meta)
    for (const pz of [140, 156, 172]) {
      pool.push(
        { g: box(7, 0.5, 7), m: stone, p: [-206, 0.25, pz] },
        { g: sphere(3.1, 14, 8), m: toon(0xf4f6f8), p: [-206, 1.1, pz], s: [1, 0.62, 1] },
        { g: box(1.8, 1.6, 0.3), m: toon(0x1f3f8a), p: [-202.35, 1.0, pz] }
      );
      col(-209.4, pz - 3.2, -202.6, pz + 3.2);
    }
    addSign('suckercuck', -136, 134, faceCity(-136, 134), 17);
    addTree(-208, 128);
    addTree(-208, 186);
    addTree(-150, 200);
    addTree(-130, 208);
    addTree(-168, 132);
    addTree(-196, 208);
  }

  /* ============================================================
   * 8. SARKAR CHOWK (S, west of Chai Marg) — secretariat + dozer yard
   * ============================================================ */
  {
    const cream = toon(0xe6d6b0);
    const creamL = toon(0xf0e2c4);
    const creamD = toon(0xcfbc92);
    pool.push(
      { g: box(62, 1.2, 24), m: creamD, p: [-56, 0.6, 193] },
      { g: box(60, 17, 22), m: cream, p: [-56, 8.5, 193] },
      { g: box(62, 1.0, 24), m: creamD, p: [-56, 17.4, 193] },
      { g: box(58, 1.4, 3.2), m: creamL, p: [-56, 13.4, 180.4] },
      // central tower + dome
      { g: box(12, 34, 12), m: creamL, p: [-56, 17, 194] },
      { g: box(12.6, 1.0, 12.6), m: creamD, p: [-56, 26, 194] },
      { g: cyl(4.6, 5.2, 2, 14), m: creamL, p: [-56, 34.4, 194] },
      { g: sphere(5.4, 14, 10), m: toon(0xfff6e0), p: [-56, 37, 194] },
      { g: cyl(0.16, 0.16, 3, 6), m: toon(0xe8b53a), p: [-56, 43.4, 194] },
      // tricolour band across the parapet
      { g: box(58, 0.75, 0.3), m: glow(0xff9933), p: [-56, 16.9, 180.8] },
      { g: box(58, 0.75, 0.3), m: toon(0xfafafa), p: [-56, 16.15, 180.8] },
      { g: box(58, 0.75, 0.3), m: glow(0x138808), p: [-56, 15.4, 180.8] }
    );
    for (let i = 0; i < 9; i++) {
      const x = -82 + i * 6.5;
      pool.push({ g: cyl(0.62, 0.72, 12, 10), m: creamL, p: [x, 6.2, 181.0] });
      if (i < 8) pool.push({ g: box(2.6, 5, 0.2), m: toon(0x3a4a5c), p: [x + 3.25, 6.4, 181.95] });
    }
    col(-86.3, 180.3, -25.7, 204.3);
    // flagpole with tricolour
    pool.push(
      { g: cyl(1.2, 1.5, 0.8, 10), m: toon(0xb9b0a0), p: [-56, 0.4, 168] },
      { g: cyl(0.12, 0.18, 21.4, 8), m: toon(0xcfd4da), p: [-56, 11.5, 168] },
      { g: sphere(0.3, 8, 6), m: toon(0xe8b53a), p: [-56, 22.3, 168] },
      { g: box(5, 1.0, 0.12), m: glow(0xff9933), p: [-53.4, 19.8, 168] },
      { g: box(5, 1.0, 0.12), m: toon(0xfafafa), p: [-53.4, 18.8, 168] },
      { g: box(5, 1.0, 0.12), m: glow(0x138808), p: [-53.4, 17.8, 168] }
    );
    colC(-56, 168, 1.3, 1.3);
    // dozer yard — two parked bulldozers
    const dozerMat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture('bulldozer') });
    for (const [dx, dz, yaw] of [[-19, 146, 0.5], [-19, 158, -0.4]] as [number, number, number][]) {
      const mesh = buildBulldozerMesh(dozerMat);
      mesh.root.position.set(dx, 0, dz);
      mesh.root.rotation.y = yaw;
      scene.add(mesh.root);
      dozerLeds.push(mesh.led);
      colC(dx, dz, 2.3, 2.3);
    }
    addSign('sarkar', -56, 127.5, faceCity(-56, 127.5), 19);
    addTree(-94, 130);
    addTree(-94, 160);
    addTree(-94, 196);
    addTree(-18, 132);
    addTree(-16, 206);
    addTree(-32, 128);
    addTree(-98, 142);
  }

  /* ============================================================
   * 9. GHOP CRICKET STADIUM (S, east of Chai Marg)
   * ============================================================ */
  {
    const white = toon(0xf2f2ea);
    const concrete = toon(0xd8d2c4);
    const steel = toon(0x9aa1ab);
    // boundary rope
    pool.push({ g: torus(33.6, 0.2, 6, 56), m: white, p: [56, 0.16, 171], r: [Math.PI / 2, 0, 0], s: [1, 0.82, 1] });
    // sight screens
    for (const sz of [154, 188]) {
      pool.push({ g: box(7, 3.6, 0.4), m: white, p: [56, 1.9, sz] });
      col(52.4, sz - 0.45, 59.6, sz + 0.45);
    }
    // pavilion tiers
    pool.push(
      { g: box(60, 3.4, 5), m: concrete, p: [56, 1.7, 199.5] },
      { g: box(60, 6.8, 5), m: concrete, p: [56, 3.4, 204.5] },
      { g: box(60, 10.2, 5), m: concrete, p: [56, 5.1, 209.5] },
      { g: box(60, 0.22, 4.4), m: glow(0x3f7fd6), p: [56, 3.5, 199.5] },
      { g: box(60, 0.22, 4.4), m: glow(0xff8a3c), p: [56, 6.9, 204.5] },
      { g: box(60, 0.22, 4.4), m: glow(0x57c86a), p: [56, 10.3, 209.5] },
      { g: box(60, 10.4, 0.6), m: concrete, p: [56, 5.2, 212.3] },
      { g: box(62, 0.5, 17), m: toon(0xe8ebee), p: [56, 11.6, 205] },
      { g: box(63, 0.32, 17.6), m: toon(0xd9452f), p: [56, 11.95, 205] }
    );
    for (const cxp of [28, 46, 66, 84]) pool.push({ g: cyl(0.24, 0.24, 11.5, 6), m: steel, p: [cxp, 5.75, 197.2] });
    col(26, 196.8, 86, 212.6);
    // floodlight towers
    for (const [fx, fz] of [[28, 148], [84, 148], [28, 190], [84, 190]]) {
      const yaw = Math.atan2(56 - fx, 171 - fz);
      const dx = (56 - fx) / Math.hypot(56 - fx, 171 - fz);
      const dz = (171 - fz) / Math.hypot(56 - fx, 171 - fz);
      pool.push(
        { g: cyl(0.35, 0.52, 24, 8), m: steel, p: [fx, 12, fz] },
        { g: box(4.2, 2.4, 0.9), m: toon(0x3a3f47), p: [fx + dx * 0.7, 24.6, fz + dz * 0.7], r: [0, yaw, 0] },
        { g: box(3.8, 2.0, 0.2), m: glow(0xfff3c4), p: [fx + dx * 1.1, 24.6, fz + dz * 1.1], r: [0, yaw, 0] }
      );
      colC(fx, fz, 0.75, 0.75);
    }
    addSign('stadium', 56, 127.5, faceCity(56, 127.5), 18);
    addTree(16, 130);
    addTree(16, 172);
    addTree(16, 210);
    addTree(96, 132);
    addTree(96, 160);
    addTree(96, 208);
    addTree(44, 126);
  }

  /* ============================================================
   * 10. GHOTAM PORT · CARGO DOCKS (E, north of Ghop Ghop Marg)
   * ============================================================ */
  {
    const concrete = toon(0xd8d4c8);
    const steel = toon(0x9aa1ab);
    // customs house
    pool.push(
      { g: box(22, 10, 24), m: toon(0x3d6f9e), p: [137, 5, -38] },
      { g: box(23, 0.7, 25), m: toon(0x2f587e), p: [137, 10.4, -38] },
      { g: box(1.6, 0.3, 7), m: toon(0xe8ebee), p: [148.6, 3.6, -38] }
    );
    col(125.8, -50.2, 148.2, -25.8);
    {
      const mat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture('port') });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(14, 7), mat);
      face.position.set(148.35, 5.8, -38);
      face.rotation.y = Math.PI / 2;
      scene.add(face);
    }
    // fuel tanks
    for (const tz of [-86, -72]) {
      pool.push(
        { g: cyl(5.4, 5.4, 0.4, 18), m: steel, p: [140, 0.2, tz] },
        { g: cyl(5, 5, 8, 18), m: toon(0xeef0f2), p: [140, 4, tz] },
        { g: sphere(5, 16, 8), m: toon(0xeef0f2), p: [140, 8, tz], s: [1, 0.4, 1] },
        { g: cyl(5.08, 5.08, 1.2, 18), m: toon(0xd9452f), p: [140, 5.4, tz] },
        { g: cyl(0.5, 0.5, 1.2, 8), m: steel, p: [140, 10.6, tz] }
      );
      colC(140, tz, 5.5, 5.5);
    }
    // lighthouse
    pool.push(
      { g: cyl(4.4, 5.0, 2.2, 14), m: concrete, p: [184, 1.1, -97] },
      { g: cyl(2.3, 3.5, 22, 12), m: toon(0xf4f4ee), p: [184, 13.2, -97] },
      { g: cyl(3.0, 3.15, 2.6, 12), m: toon(0xd9452f), p: [184, 9, -97] },
      { g: cyl(2.55, 2.68, 2.6, 12), m: toon(0xd9452f), p: [184, 19, -97] },
      { g: cyl(3.2, 3.2, 0.5, 12), m: toon(0x3a3f47), p: [184, 24.4, -97] },
      { g: cyl(1.9, 1.9, 2.6, 10), m: toon(0x2a2f36), p: [184, 26.0, -97] },
      { g: cyl(1.65, 1.65, 2.2, 10), m: glow(0xffe89a), p: [184, 26.0, -97] },
      { g: cone(2.4, 2.2, 12), m: toon(0xd9452f), p: [184, 28.4, -97] },
      { g: sphere(0.35, 8, 6), m: toon(0x3a3f47), p: [184, 29.7, -97] }
    );
    col(179.4, -101.5, 188.6, -92.4);
    addBlinker(184, 30.9, -97);
    // containers + cranes
    containerCluster([-82, -79, -76]);
    containerCluster([-66, -63, -60]);
    addCrane(186, -48);
    addCrane(186, -24);
    addSign('port', 128, -62, faceCity(128, -62), 17);
    addTree(126, -96);
    addTree(152, -14);
    addTree(124, -14);
  }

  /* ============================================================
   * 11. GHOTAM PORT · WAREHOUSE DOCKS (E, south of Ghop Ghop Marg)
   * ============================================================ */
  {
    // warehouse 1
    pool.push(
      { g: box(28, 12, 26), m: toon(0x7d9ab5), p: [140, 6, 31] },
      { g: box(29, 0.6, 27), m: toon(0x5a7a96), p: [140, 12.3, 31] }
    );
    for (const dz of [23, 31, 39]) pool.push({ g: box(0.3, 6.4, 5), m: toon(0x2a3340), p: [154.15, 3.2, dz] });
    for (const sx of [132, 137, 142, 147]) pool.push({ g: box(2.2, 0.2, 22), m: glow(0xbfe6ff), p: [sx, 12.7, 31] });
    col(125.8, 17.8, 154.2, 44.2);
    // warehouse 2
    pool.push(
      { g: box(26, 11, 28), m: toon(0x9a8f7a), p: [141, 5.5, 78] },
      { g: box(27, 0.6, 29), m: toon(0x7a7160), p: [141, 11.3, 78] },
      { g: box(0.3, 6.4, 6), m: toon(0x2a3340), p: [154.15, 3.2, 78] }
    );
    col(127.8, 63.8, 154.2, 92.2);
    {
      const mat = new THREE.MeshBasicMaterial({ map: makeBillboardTexture('port') });
      const face = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), mat);
      face.position.set(154.35, 6.2, 78);
      face.rotation.y = Math.PI / 2;
      scene.add(face);
    }
    containerCluster([20, 23, 26]);
    containerCluster([54, 57, 60]);
    containerCluster([84, 87, 90]);
    addCrane(186, 42);
    addCrane(186, 72);
    addSign('port', 128, 54, faceCity(128, 54), 17);
    addTree(124, 14);
    addTree(160, 96);
    addTree(124, 100);
    addTree(156, 14);
  }

  /* ============================================================
   * 12. GHOTAM PORT · CONTAINER TERMINAL (SE corner)
   * ============================================================ */
  {
    const steel = toon(0xcfd4da);
    // control tower
    pool.push(
      { g: box(12, 16, 12), m: toon(0x4a6f8f), p: [135, 8, 160] },
      { g: box(15, 4.6, 15), m: toon(0xdfe6ec), p: [135, 18.4, 160] },
      { g: box(15.3, 1.1, 15.3), m: glow(0x7fc4ee), p: [135, 18.6, 160] },
      { g: box(16, 0.6, 16), m: toon(0x35506b), p: [135, 21.0, 160] },
      { g: cyl(0.14, 0.14, 6, 6), m: steel, p: [135, 24, 160] }
    );
    col(128.8, 153.8, 141.2, 166.2);
    addBlinker(135, 27.3, 160);
    // repair shed
    pool.push(
      { g: box(18, 11, 32), m: toon(0x8f9a8a), p: [137, 5.5, 192] },
      { g: box(19, 0.6, 33), m: toon(0x6f7a6a), p: [137, 11.3, 192] },
      { g: box(5, 6.4, 0.3), m: toon(0x2a3340), p: [137, 3.2, 175.85] }
    );
    col(127.8, 175.8, 146.2, 208.2);
    containerCluster([132, 135, 138]);
    containerCluster([162, 165, 168]);
    containerCluster([190, 193, 196]);
    addCrane(186, 150);
    addCrane(186, 178);
    addSign('port', 132, 132, faceCity(132, 132), 16);
    addTree(152, 130);
    addTree(150, 213);
    addTree(124, 172);
    addTree(188, 212);
  }

  /* ---------------- SHIPS (moored in the sea, x = 202) ---------------- */
  for (const s of SHIPS) addShip(s.x, s.z, s.len);

  /* ---------------- QUAY BOLLARDS (x = 191) ---------------- */
  {
    const bm = toon(0x3a3f47);
    for (let z = -98; z <= 212; z += 6) {
      if (Math.abs(z) < 13) continue;
      pool.push({ g: cyl(0.32, 0.4, 0.95, 8), m: bm, p: [191, 0.48, z] });
    }
  }

  /* ---------------- merge & add ---------------- */
  scene.add(buildPart(pool));

  const update = (_dt: number, time: number): void => {
    const s = 0.75 + 0.45 * (Math.sin(time * 5) + 1) * 0.5;
    for (const b of blinkers) b.scale.setScalar(s);
    const ds = 1 + Math.sin(time * 6) * 0.35;
    for (const l of dozerLeds) l.scale.setScalar(ds);
  };

  return { update };
}
