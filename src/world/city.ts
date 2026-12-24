import * as THREE from 'three';
import { Collider, damp } from '../engine/collide';
import {
  makeGroundTexture,
  makeSkyTexture,
  makeGlowTexture,
  makeFacadeTexture,
  makeBillboardTexture,
  makeShopSignTexture,
  WALL_COLORS,
  rng,
  BillboardKind,
  GROUND_WORLD,
} from '../engine/textures';
import {
  toon,
  glow,
  buildPart,
  sphere,
  box,
  cyl,
  cone,
  MeshSpec,
  Rig,
  makePapaJack,
  makeOggy,
  makePedestrian,
  updateRig,
  buildBulldozerMesh,
} from './characters';
import { POI, HOARDINGS, WORLD } from './layout';
import { buildOuter } from './districts';
import { VEHICLE_DEFS, addRider, buildVehicleMesh, vehicleEngineKind, VehicleId, TrafficMesh } from './vehicles';
import type { EngineKind, TrafficAudio } from '../engine/audio';

interface AutoTraffic {
  mesh: TrafficMesh;
  axis: 'x' | 'z';
  lane: number;
  dir: number;
  pos: number;
  speed: number;
  baseSpeed: number;
  yaw: number;
  min: number;
  max: number;
  wheelR: number;
  audio: TrafficAudio;
}

export type PedState = 'walk' | 'ko';

export interface Ped {
  rig: Rig;
  ax: number;
  az: number;
  bx: number;
  bz: number;
  t: number;
  dir: number;
  speed: number;
  len: number;
  x: number;
  z: number;
  state: PedState;
  koT: number;
  kbx: number;
  kbz: number;
}

const PED_RESPAWN_DELAY = 9;

export interface City {
  colliders: Collider[];
  peds: Ped[];
  /** Live positions of the ambient street traffic, for the audio mixer. */
  traffic: TrafficAudio[];
  bulldozer: { root: THREE.Group; collider: Collider; led: THREE.Mesh };
  staticRigs: Rig[];
  /** Knocks a walking pedestrian down (returns false if they are already down). */
  hitPed(p: Ped, dirX: number, dirZ: number): boolean;
  update(dt: number, time: number, px: number, pz: number): void;
}

const SHOPS: [string, string, string][] = [
  ['SHARMA TEA STALL', '#b3261e', '#fff3d6'],
  ['GHOP GENERAL STORE', '#1f5fa8', '#ffffff'],
  ['MISAL CENTRE', '#f2b544', '#2a1402'],
  ['PAAN HOUSE', '#2f7d46', '#fff7e0'],
  ['MOBILE REPAIR', '#6a3fb5', '#ffffff'],
  ['VADA PAV CORNER', '#e07b1f', '#fff7e0'],
  ['LUCKY TAILORS', '#0f8f8f', '#ffffff'],
  ['SAGAR SWEETS', '#c2185b', '#fff3d6'],
];

const AWNING_COLORS = [0xd93b3b, 0x2f9e5b, 0x2b6cb0, 0xe07b1f, 0x7c3aed];

export function buildCity(scene: THREE.Scene): City {
  const colliders: Collider[] = [];
  // Ghotam sea — blocks walking / driving into the water all along the eastern coast (city + outskirts)
  colliders.push({ minX: WORLD.waterX, maxX: WORLD.waterX + 4000, minZ: -WORLD.far - 200, maxZ: WORLD.far + 200 });
  const R = rng(2026);

  /* ---------------- SKY & GROUND ---------------- */
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(640, 24, 16),
    new THREE.MeshBasicMaterial({ map: makeSkyTexture(), side: THREE.BackSide, fog: false, depthWrite: false })
  );
  scene.add(sky);

  const glowTex = makeGlowTexture();
  const sun = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffe2b0,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    })
  );
  sun.position.set(-400, 132, 212);
  sun.scale.set(260, 260, 1);
  scene.add(sun);

  const base = new THREE.Mesh(
    new THREE.PlaneGeometry(16000, 16000),
    new THREE.MeshLambertMaterial({ color: 0xbf9c72 })
  );
  base.rotation.x = -Math.PI / 2;
  base.position.y = -0.15;
  scene.add(base);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(GROUND_WORLD, GROUND_WORLD),
    new THREE.MeshLambertMaterial({ map: makeGroundTexture() })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  /* ---------------- BUILDINGS ---------------- */
  const wallTextures = WALL_COLORS.map((c, i) => makeFacadeTexture(c, i * 17 + 3));
  const roofMats = WALL_COLORS.map((c) => new THREE.MeshLambertMaterial({ color: new THREE.Color(c).multiplyScalar(0.5) }));
  const shopSignMats = SHOPS.map(([name, bg, fg]) => new THREE.MeshBasicMaterial({ map: makeShopSignTexture(name, bg, fg) }));
  const awningMats = AWNING_COLORS.map((c) => toon(c));
  const shopFrontGeo = new Map<number, THREE.BoxGeometry>();

  let shopCount = 0;
  const addBuilding = (x0: number, x1: number, z0: number, z1: number, rowIdx: number) => {
    const w = x1 - x0;
    const d = z1 - z0;
    let h = rowIdx === 0 ? 9 + R() * 6 : rowIdx === 1 ? 13 + R() * 9 : 16 + R() * 14;
    if (R() < 0.12) h *= 1.25;
    h = Math.round(h);

    const wi = Math.floor(R() * WALL_COLORS.length);
    const tex = wallTextures[wi].clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(w / 4)), Math.max(1, Math.round(h / 4)));
    const wallMat = new THREE.MeshLambertMaterial({ map: tex });
    const roofMat = roofMats[wi];
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [wallMat, wallMat, roofMat, roofMat, wallMat, wallMat]);
    mesh.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    colliders.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });

    // shopfronts for the first row along the main road
    const cx = (x0 + x1) / 2;
    if (rowIdx === 0 && Math.abs(cx) < 62 && Math.abs(cx) > 21 && h >= 8) {
      const northRow = z1 <= -9.5 && z1 >= -10.6;
      const southRow = z0 >= 9.5 && z0 <= 10.6;
      if (northRow || southRow) {
        const sign = shopCount % SHOPS.length;
        const aw = awningMats[shopCount % awningMats.length];
        shopCount++;
        const dirZ = northRow ? 1 : -1;
        const frontZ = northRow ? z1 : z0;
        // awning
        const awning = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.1, 1.25), aw);
        awning.position.set(cx, 3.15, frontZ + dirZ * 0.6);
        awning.rotation.x = dirZ * 0.26;
        awning.castShadow = true;
        scene.add(awning);
        // sign
        const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w * 0.62, 7), 0.85), shopSignMats[sign]);
        signMesh.position.set(cx, 4.0, frontZ + dirZ * 0.06);
        signMesh.rotation.y = northRow ? 0 : Math.PI;
        scene.add(signMesh);
      }
    }
  };

  const quads: [number, number, number, number][] = [
    [10.5, 101.5, 10.5, 101.5],
    [-101.5, -10.5, 10.5, 101.5],
    [10.5, 101.5, -101.5, -10.5],
    [-101.5, -10.5, -101.5, -10.5],
  ];
  for (const [qx0, qx1, qz0, qz1] of quads) {
    const sx = Math.sign(qx0 + qx1);
    const sz = Math.sign(qz0 + qz1);
    let rowIdx = 0;
    let z = sz > 0 ? qz0 + 0.6 : qz1 - 0.6;
    for (; rowIdx < 7; rowIdx++) {
      const depth = 11 + R() * 4;
      const zA = sz > 0 ? z : z - depth;
      const zB = sz > 0 ? z + depth : z;
      if (sz > 0 ? zB > qz1 : zA < qz0) break;
      let x = sx > 0 ? qx0 + 0.6 : qx1 - 0.6;
      for (;;) {
        const w = 10 + R() * 6;
        const xA = sx > 0 ? x : x - w;
        const xB = sx > 0 ? x + w : x;
        if (sx > 0 ? xB > qx1 : xA < qx0) break;
        const cx = (xA + xB) / 2;
        const cz = (zA + zB) / 2;
        const nearX = Math.sign(cx) * Math.max(0, Math.abs(cx) - w / 2);
        const nearZ = Math.sign(cz) * Math.max(0, Math.abs(cz) - depth / 2);
        const nd = Math.hypot(nearX, nearZ);
        if (nd > 18.5 && R() > 0.07) addBuilding(xA, xB, zA, zB, rowIdx);
        x = sx > 0 ? x + w + 1.1 + R() * 1.3 : x - w - 1.1 - R() * 1.3;
      }
      z = sz > 0 ? z + depth + 2.2 + R() * 1.4 : z - depth - 2.2 - R() * 1.4;
    }
  }

  /* ---------------- TREES (merged) ---------------- */
  const treeSpecs: MeshSpec[] = [];
  const trunkM = toon(0x6b4a2f);
  const leafM = toon(0x3f8f4f);
  const leafM2 = toon(0x57a85a);
  const treePos: [number, number][] = [
    [-30, -9.1], [30, -9.1], [-58, 9.1], [58, 9.1], [-70, -9.1], [72, 9.1],
    [-8.2, -34], [8.2, 36], [-8.2, 52], [8.2, -56],
    // boulevards towards the ring road
    [-42, -9.1], [42, 9.1], [-84, 9.1], [82, -9.1], [-8.2, -72], [8.2, -80], [-8.2, 68], [8.2, 74],
    [-8.2, 92], [8.2, 90],
    // Ghop Ring Road kerbs
    [-103.2, -56], [-103.2, 40], [103.2, -40], [103.2, 50],
    [-60, -103.2], [60, -103.2], [-48, 103.2], [48, 103.2],
    [-80, -120.75], [80, -120.75], [-80, 120.75], [80, 120.75],
    [120.75, -70], [120.75, 70], [-120.75, -70], [-120.75, 70],
  ];
  for (const [tx, tz] of treePos) {
    treeSpecs.push(
      { g: cyl(0.16, 0.24, 2.8, 6), m: trunkM, p: [tx, 1.4, tz] },
      { g: sphere(1.45, 8, 6), m: leafM, p: [tx, 4.1, tz], s: [1, 0.85, 1] },
      { g: sphere(1.0, 8, 6), m: leafM2, p: [tx + 0.8, 4.9, tz - 0.3] },
      { g: sphere(0.9, 8, 6), m: leafM2, p: [tx - 0.9, 4.6, tz + 0.5] }
    );
    colliders.push({ minX: tx - 0.32, maxX: tx + 0.32, minZ: tz - 0.32, maxZ: tz + 0.32 });
  }
  scene.add(buildPart(treeSpecs));

  /* ---------------- HOARDINGS ---------------- */
  const poleM = toon(0x3a3f47);
  const frameM = toon(0x23262b);
  for (const hd of HOARDINGS) {
    const g = new THREE.Group();
    g.position.set(hd.x, 0, hd.z);
    g.rotation.y = hd.rot;
    g.add(
      buildPart([
        { g: cyl(0.16, 0.2, 7, 6), m: poleM, p: [-4.2, 3.5, 0] },
        { g: cyl(0.16, 0.2, 7, 6), m: poleM, p: [4.2, 3.5, 0] },
        { g: box(11.4, 6.0, 0.25), m: frameM, p: [0, 9.4, 0] },
        { g: box(11.7, 0.3, 0.5), m: frameM, p: [0, 6.4, 0] },
      ])
    );
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 5.5),
      new THREE.MeshBasicMaterial({ map: makeBillboardTexture(hd.kind as BillboardKind) })
    );
    face.position.set(0, 9.4, 0.15);
    g.add(face);
    scene.add(g);
  }

  /* ---------------- TAPRI (Papa Jack's chai stall) ---------------- */
  {
    const g = new THREE.Group();
    g.position.set(POI.tapri.x, 0, POI.tapri.z);
    const wood = toon(0x7a4b26);
    const woodD = toon(0x5a3418);
    const tin = toon(0x8a8f98);
    const chrome = toon(0xc7ccd4);
    const steel = toon(0x9aa1ab);
    const orange = toon(0xe07b1f);
    const bulb = glow(0xffd98a);
    const marigold = glow(0xff9a2e);

    const parts: MeshSpec[] = [
      // counter + front panel + back shelf
      { g: box(0.9, 1.05, 4.2), m: wood, p: [-0.55, 0.525, 0] },
      { g: box(0.06, 0.9, 4.2), m: woodD, p: [-1.01, 0.5, 0] },
      { g: box(0.45, 1.85, 4.2), m: woodD, p: [0.92, 0.925, 0] },
      // posts
      { g: cyl(0.05, 0.05, 2.7, 6), m: woodD, p: [-0.98, 1.35, -2.0] },
      { g: cyl(0.05, 0.05, 2.7, 6), m: woodD, p: [-0.98, 1.35, 2.0] },
      { g: cyl(0.05, 0.05, 2.7, 6), m: woodD, p: [0.98, 1.35, -2.0] },
      { g: cyl(0.05, 0.05, 2.7, 6), m: woodD, p: [0.98, 1.35, 2.0] },
      // tin roof + awning strip
      { g: box(3.1, 0.1, 5.2), m: tin, p: [-0.1, 2.78, 0], r: [0, 0, 0.1] },
      { g: box(0.06, 0.5, 4.4), m: orange, p: [-1.62, 2.42, 0] },
      // kettle, stove, jars, glasses
      { g: cyl(0.14, 0.17, 0.3, 8), m: chrome, p: [-0.5, 1.2, 1.0] },
      { g: sphere(0.05, 6, 5), m: glow(0xfff1c2), p: [-0.5, 1.37, 1.0] },
      { g: box(0.5, 0.14, 0.5), m: frameM, p: [-0.5, 1.12, 0.1] },
      { g: cyl(0.12, 0.12, 0.24, 8), m: steel, p: [-0.5, 1.31, 0.1] },
      { g: cyl(0.1, 0.1, 0.28, 8), m: steel, p: [-0.75, 1.19, -1.1], s: [1, 1, 3.2] },
      { g: cyl(0.1, 0.1, 0.28, 8), m: steel, p: [-0.75, 1.19, 1.6], s: [1, 1, 3.2] },
      { g: cyl(0.05, 0.045, 0.12, 6), m: glow(0x9a6a3a), p: [-0.85, 1.11, -0.3] },
      { g: cyl(0.05, 0.045, 0.12, 6), m: glow(0x9a6a3a), p: [-0.85, 1.11, 0.0] },
      { g: cyl(0.05, 0.045, 0.12, 6), m: glow(0x9a6a3a), p: [-0.85, 1.11, 0.45] },
      // trailing bulbs under roof front edge
      { g: sphere(0.06), m: bulb, p: [-1.45, 2.18, -1.3] },
      { g: sphere(0.06), m: bulb, p: [-1.45, 2.12, 0] },
      { g: sphere(0.06), m: bulb, p: [-1.45, 2.18, 1.3] },
    ];
    // marigold garland along the front edge
    for (let z = -2.05; z <= 2.05; z += 0.26) {
      parts.push({ g: sphere(0.05, 6, 5), m: marigold, p: [-1.02, 2.12 - 0.18 * Math.cos(z * 0.7), z] });
    }
    g.add(buildPart(parts));

    // sign board (faces -X, towards the plaza)
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 1.8),
      new THREE.MeshBasicMaterial({ map: makeBillboardTexture('tapri') })
    );
    sign.position.set(-1.26, 3.72, 0);
    sign.rotation.y = -Math.PI / 2;
    g.add(sign);
    const signBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.9, 3.7), frameM);
    signBack.position.set(-1.2, 3.72, 0);
    g.add(signBack);

    const warm = new THREE.PointLight(0xffb347, 26, 17, 2);
    warm.position.set(-1.2, 2.3, 0);
    g.add(warm);

    // a couple of stools & crates in front
    const props = buildPart([
      { g: cyl(0.22, 0.26, 0.45, 8), m: wood, p: [-1.75, 0.225, 1.6] },
      { g: cyl(0.22, 0.26, 0.45, 8), m: wood, p: [-1.75, 0.225, -1.7] },
      { g: box(0.6, 0.5, 0.6), m: woodD, p: [-1.5, 0.25, -2.5] },
    ]);
    g.add(props);

    scene.add(g);
    colliders.push({ minX: 6.5, maxX: 9.75, minZ: -8.3, maxZ: -3.7 });
  }

  /* ---------------- PLAZA STRING LIGHTS ---------------- */
  {
    const poleSpecs: MeshSpec[] = [];
    const bulbSpecs: MeshSpec[] = [];
    const corners: [number, number][] = [
      [-13.6, -8.4],
      [13.6, -8.4],
      [-13.6, 8.4],
      [13.6, 8.4],
    ];
    for (const [px, pz] of corners) {
      poleSpecs.push({ g: cyl(0.08, 0.12, 6.3, 6), m: poleM, p: [px, 3.15, pz] });
    }
    const strings: [[number, number], [number, number]][] = [
      [[-13.6, -8.4], [13.6, 8.4]],
      [[-13.6, 8.4], [13.6, -8.4]],
    ];
    const bulbM = glow(0xffd27a);
    for (const [[ax, az], [bx, bz]] of strings) {
      for (let i = 1; i < 24; i++) {
        const t = i / 24;
        const x = ax + (bx - ax) * t;
        const z = az + (bz - az) * t;
        const y = 6.1 - 1.15 * 4 * t * (1 - t);
        bulbSpecs.push({ g: sphere(0.075, 6, 5), m: bulbM, p: [x, y, z] });
      }
    }
    scene.add(buildPart(poleSpecs));
    scene.add(buildPart(bulbSpecs));
  }

  /* ---------------- GHOTAM PORT GATE ---------------- */
  {
    const concrete = toon(0xd9c9a8);
    const concreteD = toon(0xb8a788);
    const g = new THREE.Group();
    g.position.set(POI.portGate.x, 0, 0);
    g.add(
      buildPart([
        { g: box(2.2, 11, 2.2), m: concrete, p: [0, 5.5, -8.6] },
        { g: box(2.2, 11, 2.2), m: concrete, p: [0, 5.5, 8.6] },
        { g: box(2.6, 2.0, 19.6), m: concreteD, p: [0, 12.0, 0] },
        { g: box(3.0, 0.5, 20.4), m: concrete, p: [0, 13.2, 0] },
      ])
    );
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(17.5, 4.4),
      new THREE.MeshBasicMaterial({ map: makeBillboardTexture('port') })
    );
    sign.position.set(-1.35, 12.0, 0);
    sign.rotation.y = -Math.PI / 2;
    g.add(sign);
    scene.add(g);
    colliders.push({ minX: 86.9, maxX: 89.1, minZ: -9.7, maxZ: -7.5 });
    colliders.push({ minX: 86.9, maxX: 89.1, minZ: 7.5, maxZ: 9.7 });
  }

  /* ---------------- BULLDOZER (Yogi Zi's) ---------------- */
  const bulldozer = (() => {
    const mesh = buildBulldozerMesh(new THREE.MeshBasicMaterial({ map: makeBillboardTexture('bulldozer') }));
    mesh.root.position.set(POI.bulldozer.x, 0, POI.bulldozer.z);
    mesh.root.rotation.y = POI.bulldozer.yaw;
    scene.add(mesh.root);
    const col: Collider = {
      minX: POI.bulldozer.x - 2.3,
      maxX: POI.bulldozer.x + 2.3,
      minZ: POI.bulldozer.z - 2.3,
      maxZ: POI.bulldozer.z + 2.3,
    };
    colliders.push(col);
    return { root: mesh.root, collider: col, led: mesh.led };
  })();

  /* ---------------- STORY NPCs ---------------- */
  const staticRigs: Rig[] = [];
  const papa = makePapaJack();
  papa.root.position.set(POI.papaJack.x, 0, POI.papaJack.z);
  papa.root.rotation.y = -Math.PI / 2;
  scene.add(papa.root);
  staticRigs.push(papa);

  const oggy = makeOggy();
  oggy.root.position.set(POI.oggy.x, 0, POI.oggy.z);
  oggy.root.rotation.y = Math.atan2(POI.spawn.x - POI.oggy.x, POI.spawn.z - POI.oggy.z);
  scene.add(oggy.root);
  staticRigs.push(oggy);

  const sharma = makePedestrian(101);
  sharma.root.position.set(POI.sharma.x, 0, POI.sharma.z);
  sharma.root.rotation.y = POI.sharma.yaw;
  scene.add(sharma.root);
  staticRigs.push(sharma);

  const customer = makePedestrian(55);
  customer.root.position.set(POI.portCustomer.x, 0, POI.portCustomer.z);
  customer.root.rotation.y = POI.portCustomer.yaw;
  scene.add(customer.root);
  staticRigs.push(customer);

  /* ---------------- AMBIENT TRAFFIC ---------------- */
  const traffic: AutoTraffic[] = [];
  const trafficAudio: TrafficAudio[] = [];
  // a mixed city stream: autos, kaali-peelis, hatchbacks, buses, lorries, bikes, cops and all
  // (all vehicles sharing a lane share its speed so nobody overtakes through anyone)
  const trafficDefs: { axis: 'x' | 'z'; lane: number; dir: number; pos: number; speed: number; id: VehicleId }[] = [
    // main roads
    { axis: 'x', lane: 3.4, dir: 1, pos: -140, speed: 6.8, id: 'scooter' },
    { axis: 'x', lane: 3.4, dir: 1, pos: -70, speed: 6.8, id: 'auto' },
    { axis: 'x', lane: 3.4, dir: 1, pos: 12, speed: 6.8, id: 'hatchback' },
    { axis: 'x', lane: 3.4, dir: 1, pos: 96, speed: 6.8, id: 'bike' },
    { axis: 'x', lane: -3.4, dir: -1, pos: 150, speed: 6.2, id: 'van' },
    { axis: 'x', lane: -3.4, dir: -1, pos: 108, speed: 6.2, id: 'truck' },
    { axis: 'x', lane: -3.4, dir: -1, pos: 60, speed: 6.2, id: 'taxi' },
    { axis: 'x', lane: -3.4, dir: -1, pos: -22, speed: 6.2, id: 'auto' },
    { axis: 'z', lane: -2.9, dir: 1, pos: -170, speed: 5.6, id: 'pickup' },
    { axis: 'z', lane: -2.9, dir: 1, pos: -50, speed: 5.6, id: 'auto' },
    { axis: 'z', lane: -2.9, dir: 1, pos: 88, speed: 5.6, id: 'suv' },
    { axis: 'z', lane: 2.9, dir: -1, pos: 160, speed: 5.6, id: 'auto' },
    { axis: 'z', lane: 2.9, dir: -1, pos: 44, speed: 5.6, id: 'hatchback' },
    { axis: 'z', lane: 2.9, dir: -1, pos: -140, speed: 5.6, id: 'sports' },
    // Ghop Ring Road
    { axis: 'x', lane: 108.6, dir: 1, pos: -120, speed: 7.8, id: 'bus' },
    { axis: 'x', lane: 108.6, dir: 1, pos: 80, speed: 7.8, id: 'sports' },
    { axis: 'x', lane: 115.4, dir: -1, pos: 60, speed: 7.3, id: 'taxi' },
    { axis: 'x', lane: 115.4, dir: -1, pos: -150, speed: 7.3, id: 'van' },
    { axis: 'x', lane: -115.4, dir: 1, pos: -60, speed: 7.1, id: 'auto' },
    { axis: 'x', lane: -115.4, dir: 1, pos: 40, speed: 7.1, id: 'hatchback' },
    { axis: 'x', lane: -108.6, dir: -1, pos: 120, speed: 7.3, id: 'suv' },
    { axis: 'x', lane: -108.6, dir: -1, pos: -150, speed: 7.3, id: 'bike' },
    { axis: 'z', lane: 108.6, dir: 1, pos: -140, speed: 7.4, id: 'auto' },
    { axis: 'z', lane: 108.6, dir: 1, pos: 120, speed: 7.4, id: 'police' },
    { axis: 'z', lane: 115.4, dir: -1, pos: 30, speed: 7.0, id: 'pickup' },
    { axis: 'z', lane: 115.4, dir: -1, pos: -120, speed: 7.0, id: 'ambulance' },
    { axis: 'z', lane: -115.4, dir: 1, pos: 90, speed: 7.1, id: 'muscle' },
    { axis: 'z', lane: -115.4, dir: 1, pos: -160, speed: 7.1, id: 'bus' },
    { axis: 'z', lane: -108.6, dir: -1, pos: -40, speed: 7.35, id: 'hatchback' },
    { axis: 'z', lane: -108.6, dir: -1, pos: 170, speed: 7.35, id: 'scooter' },
  ];
  trafficDefs.forEach((d, i) => {
    const def = VEHICLE_DEFS[d.id];
    const mesh = buildVehicleMesh(d.id);
    addRider(mesh, d.id, i + 7);
    const yaw = d.axis === 'x' ? (d.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : d.dir > 0 ? 0 : Math.PI;
    const onRing = Math.abs(d.lane) > 100;
    const min = d.axis === 'x' ? (onRing ? -236 : -190) : onRing ? -236 : -232;
    const max = d.axis === 'x' ? (onRing ? 188 : 190) : onRing ? 236 : 232;
    const kind = vehicleEngineKind(d.id) as EngineKind;
    const audio: TrafficAudio = { key: `c${i}`, kind, x: 0, z: 0, speed: d.speed, top: def.top };
    scene.add(mesh.root);
    traffic.push({ mesh, axis: d.axis, lane: d.lane, dir: d.dir, pos: d.pos, speed: d.speed, baseSpeed: d.speed, yaw, min, max, wheelR: def.wheelR ?? 0.3, audio });
    trafficAudio.push(audio);
  });

  /* ---------------- AMBIENT PEDESTRIANS ---------------- */
  const peds: Ped[] = [];
  const pedDefs: { a: [number, number]; b: [number, number]; speed: number }[] = [
    { a: [-44, -8.9], b: [44, -8.9], speed: 1.5 },
    { a: [50, 8.9], b: [-24, 8.9], speed: 1.6 },
    { a: [-8.2, -46], b: [-8.2, 32], speed: 1.4 },
    { a: [8.2, 42], b: [8.2, -38], speed: 1.5 },
    { a: [-11, 10.2], b: [10.5, 0.5], speed: 1.25 },
    // outer boulevards
    { a: [-8.2, -128], b: [-8.2, -200], speed: 1.45 },
    { a: [8.2, -200], b: [8.2, -128], speed: 1.4 },
    { a: [-8.2, 128], b: [-8.2, 204], speed: 1.5 },
    { a: [8.2, 204], b: [8.2, 128], speed: 1.4 },
    // Ghop Ring Road sidewalks
    { a: [-200, -103.2], b: [-130, -103.2], speed: 1.5 },
    { a: [130, -103.2], b: [186, -103.2], speed: 1.5 },
    { a: [-186, 103.2], b: [-124, 103.2], speed: 1.5 },
    { a: [126, 103.2], b: [184, 103.2], speed: 1.4 },
    { a: [103.2, 14], b: [103.2, 98], speed: 1.45 },
    { a: [-103.2, -98], b: [-103.2, -14], speed: 1.45 },
    { a: [-120.8, 130], b: [-120.8, 206], speed: 1.4 },
    { a: [120.8, -206], b: [120.8, -130], speed: 1.45 },
    // outer district sidewalks
    { a: [-98, -103.2], b: [-14, -103.2], speed: 1.45 },
    { a: [14, -103.2], b: [98, -103.2], speed: 1.5 },
    { a: [-98, 103.2], b: [-14, 103.2], speed: 1.45 },
    { a: [14, 103.2], b: [98, 103.2], speed: 1.5 },
    { a: [103.2, -98], b: [103.2, -14], speed: 1.4 },
    { a: [-103.2, 14], b: [-103.2, 98], speed: 1.45 },
    { a: [-200, -120.8], b: [-130, -120.8], speed: 1.4 },
    { a: [130, -120.8], b: [186, -120.8], speed: 1.45 },
    { a: [-186, 120.8], b: [-126, 120.8], speed: 1.4 },
    { a: [126, 120.8], b: [186, 120.8], speed: 1.45 },
    { a: [120.8, 130], b: [120.8, 206], speed: 1.4 },
    { a: [-120.8, -206], b: [-120.8, -130], speed: 1.45 },
  ];
  pedDefs.forEach((d, i) => {
    const rig = makePedestrian(i + 3);
    scene.add(rig.root);
    const len = Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1]);
    const t0 = R();
    peds.push({
      rig,
      ax: d.a[0],
      az: d.a[1],
      bx: d.b[0],
      bz: d.b[1],
      t: t0,
      dir: 1,
      speed: d.speed,
      len,
      x: d.a[0] + (d.b[0] - d.a[0]) * t0,
      z: d.a[1] + (d.b[1] - d.a[1]) * t0,
      state: 'walk',
      koT: 0,
      kbx: 0,
      kbz: 0,
    });
  });

  const hitPed = (p: Ped, dirX: number, dirZ: number): boolean => {
    if (p.state !== 'walk') return false;
    p.state = 'ko';
    p.koT = 0;
    p.kbx = dirX * 8;
    p.kbz = dirZ * 8;
    return true;
  };

  /* ---------------- DISTANT SKYLINE BACKDROP ---------------- */
  // only a backdrop for the authored city: hidden once the player roams the outskirts
  let skylineG: THREE.Group;
  {
    const skyCols = [0x8c6a8f, 0x9a6f7a, 0x7a6a9a, 0xa17a66, 0x6f6480, 0x8a748e];
    const byCol = new Map<number, MeshSpec[]>();
    const push = (col: number, sp: MeshSpec) => {
      const arr = byCol.get(col);
      if (arr) arr.push(sp);
      else byCol.set(col, [sp]);
    };
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2 + R() * 0.08;
      const rad = 322 + R() * 32;
      const x = Math.cos(a) * rad;
      const z = Math.sin(a) * rad;
      const w = 16 + R() * 18;
      const h = 18 + R() * 58;
      const col = skyCols[Math.floor(R() * skyCols.length)];
      push(col, { g: box(w, h, 14 + R() * 10), m: glow(col), p: [x, h / 2, z], r: [0, a + R(), 0] });
    }
    // Mota Mahal silhouette (west, beyond Mota Mahal)
    const mM = glow(0xb0728a);
    const mD = glow(0x8e5a76);
    const mX = -318;
    const mZ = -44;
    push(0xb0728a, { g: box(26, 26, 18), m: mM, p: [mX, 13, mZ] });
    push(0xb0728a, { g: box(17, 22, 13), m: mM, p: [mX, 37, mZ] });
    push(0x8e5a76, { g: box(10, 14, 9), m: mD, p: [mX, 55, mZ] });
    push(0xb0728a, { g: sphere(6.4, 10, 8), m: mM, p: [mX, 65, mZ] });
    push(0x8e5a76, { g: cyl(0.3, 0.5, 9, 6), m: mD, p: [mX, 74, mZ] });

    // Duck Tower silhouette (north-west, beyond Duck City)
    const dT = glow(0x4a4f7a);
    const dG = glow(0xd9a83a);
    const dX = -238;
    const dZ = -240;
    push(0x4a4f7a, { g: box(15, 64, 15), m: dT, p: [dX, 32, dZ] });
    push(0xd9a83a, { g: box(17, 3.6, 17), m: dG, p: [dX, 65.6, dZ] });
    push(0x4a4f7a, { g: sphere(7.4, 10, 8), m: dT, p: [dX, 73, dZ] });
    push(0xd9a83a, { g: box(5, 1.6, 3), m: dG, p: [dX, 71.4, dZ + 7.6] });
    push(0x4a4f7a, { g: cyl(0.3, 0.5, 10, 6), m: dT, p: [dX, 84, dZ] });

    // TuskX rocket on the horizon (north, beyond Rocket Nagar)
    const rX = 22;
    const rZ = -338;
    push(0xe8e4dc, { g: cyl(3.0, 3.5, 36, 10), m: glow(0xe8e4dc), p: [rX, 20, rZ] });
    push(0xd9452f, { g: cone(3.0, 10, 10), m: glow(0xd9452f), p: [rX, 43, rZ] });
    push(0xd9452f, { g: box(12, 2.2, 2.4), m: glow(0xd9452f), p: [rX, 6, rZ] });
    push(0x7a6a80, { g: box(22, 5, 14), m: glow(0x7a6a80), p: [rX, 2.5, rZ] });
    push(0xffb02e, { g: cone(2.4, 9, 8), m: glow(0xffb02e), p: [rX, 2.5, rZ - 0.01], r: [Math.PI, 0, 0] });

    // Sarkar dome silhouette (south, beyond Sarkar Chowk)
    const sM = glow(0xb79a86);
    const sD = glow(0x97796f);
    const sX = 34;
    const sZ = 336;
    push(0xb79a86, { g: box(30, 20, 20), m: sM, p: [sX, 10, sZ] });
    push(0xb79a86, { g: box(16, 26, 16), m: sM, p: [sX, 33, sZ] });
    push(0x97796f, { g: sphere(8.4, 10, 8), m: sD, p: [sX, 50, sZ] });
    push(0xb79a86, { g: cyl(0.35, 0.6, 12, 6), m: sM, p: [sX, 62, sZ] });

    skylineG = new THREE.Group();
    byCol.forEach((specs) => skylineG.add(buildPart(specs)));
    scene.add(skylineG);
  }

  /* ---------------- OUTER DISTRICTS ---------------- */
  const outer = buildOuter(scene, colliders);

  /* ---------------- UPDATE ---------------- */
  const update = (dt: number, time: number, px: number, pz: number): void => {
    // sky dome + sun follow the player so the horizon never ends
    sky.position.set(px, 0, pz);
    sun.position.set(px - 400, 132, pz + 212);
    skylineG.visible = Math.abs(px) < 236 && Math.abs(pz) < 236;
    // traffic
    for (const t of traffic) {
      const wx = t.axis === 'x' ? t.pos : t.lane;
      const wz = t.axis === 'x' ? t.lane : t.pos;
      const d = Math.hypot(wx - px, wz - pz);
      const target = d < 8 ? 0 : t.baseSpeed;
      t.speed = damp(t.speed, target, 3, dt);
      t.pos += t.dir * t.speed * dt;
      if (t.pos > t.max) t.pos = t.min;
      else if (t.pos < t.min) t.pos = t.max;
      const nx = t.axis === 'x' ? t.pos : t.lane;
      const nz = t.axis === 'x' ? t.lane : t.pos;
      t.mesh.root.position.set(nx, 0, nz);
      t.mesh.root.rotation.y = t.yaw;
      for (const w of t.mesh.wheels) w.rotation.x += (t.speed * dt) / t.wheelR;
      t.audio.x = nx;
      t.audio.z = nz;
      t.audio.speed = t.speed;
    }
    // pedestrians
    for (const p of peds) {
      const root = p.rig.root;
      if (p.state === 'ko') {
        p.koT += dt;
        p.x += p.kbx * dt;
        p.z += p.kbz * dt;
        p.kbx = damp(p.kbx, 0, 6, dt);
        p.kbz = damp(p.kbz, 0, 6, dt);
        root.position.x = p.x;
        root.position.z = p.z;
        root.rotation.x = damp(root.rotation.x, -1.42, 9, dt);
        if (p.koT > 1.15) root.position.y = damp(root.position.y, -1.25, 4, dt);
        if (p.koT > 2.4) root.visible = false;
        if (p.koT > 2.4 + PED_RESPAWN_DELAY) {
          p.state = 'walk';
          p.koT = 0;
          p.t = 0;
          p.dir = 1;
          p.kbx = 0;
          p.kbz = 0;
          root.visible = true;
          root.rotation.x = 0;
          root.position.y = 0;
        }
        continue;
      }
      p.t += (p.dir * p.speed * dt) / p.len;
      if (p.t > 1) {
        p.t = 1;
        p.dir = -1;
      } else if (p.t < 0) {
        p.t = 0;
        p.dir = 1;
      }
      const x = p.ax + (p.bx - p.ax) * p.t;
      const z = p.az + (p.bz - p.az) * p.t;
      p.x = x;
      p.z = z;
      root.position.set(x, 0, z);
      const fx = (p.bx - p.ax) * p.dir;
      const fz = (p.bz - p.az) * p.dir;
      root.rotation.y = Math.atan2(fx, fz);
      updateRig(p.rig, dt, 1, time);
    }
    // static story NPCs
    for (const rig of staticRigs) updateRig(rig, dt, 0, time);
    // bulldozer LED pulse
    if (bulldozer.root.visible) {
      const s = 1 + Math.sin(time * 6) * 0.35;
      bulldozer.led.scale.setScalar(s);
    }
    outer.update(dt, time);
  };

  return { colliders, peds, traffic: trafficAudio, bulldozer, staticRigs, hitPed, update };
}
