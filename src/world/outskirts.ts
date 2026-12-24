import * as THREE from 'three';
import { Collider } from '../engine/collide';
import { rng } from '../engine/textures';
import { toon, glow, buildPart, sphere, box, cyl, cone, MeshSpec } from './characters';
import { WORLD } from './layout';
import { VEHICLE_DEFS, addRider, buildVehicleMesh, vehicleEngineKind, VehicleId, TrafficMesh } from './vehicles';
import type { EngineKind, FootSurface, TrafficAudio } from '../engine/audio';

export interface MapCard {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  canvas: HTMLCanvasElement;
}

export interface BlockerHost {
  addBlockers(cols: Collider[]): void;
  removeBlockers(cols: Collider[]): void;
}

export interface OutskirtsOpts {
  low?: boolean;
  radius?: number;
  seed?: number;
}

const CHUNK = WORLD.chunk; // 108 m
const SEA_X = WORLD.waterX; // 192 — land is west of this, Ghotam Sea is east
const ROAD_HALF = 7;
const WALK_W = 2.2;
const EDGE = ROAD_HALF + WALK_W; // 9.2 m road + sidewalk frame inside every chunk edge
const PPM = 2; // map card pixels per metre
const CITY = 216; // authored city box half-extent
const BASE_SEED = 20261224;

const REGION = CHUNK * 3;
const REGION_NAMES = [
  'GHOPPUR', 'SARSO SARAI', 'PICHHLAGADDI', 'DHOOPGARH', 'NAYA NAGLA', 'KACCHA KHERA',
  'TURBANPUR', 'MALAI MAIDAN', 'PIPAL PATTI', 'BHOOT BANGLA', 'RASTA RAMPUR', 'CHUNA BHATTI',
  'GAON GANG', 'JUGAD JUNCTION', 'THULLA THANA', 'LAAT SAHIB', 'TIN-TIN NAGAR', 'DHABA DHAMAKA',
  'SAMOSA SIDING', 'CHAI CHAURAHA',
];

/* ---------------- deterministic noise ---------------- */
function hash2i(x: number, y: number, seed: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function vnoise(x: number, y: number, seed: number): number {
  const xf = Math.floor(x);
  const yf = Math.floor(y);
  const tx = x - xf;
  const ty = y - yf;
  const sx = tx * tx * (3 - 2 * tx);
  const sy = ty * ty * (3 - 2 * ty);
  const a = hash2i(xf, yf, seed);
  const b = hash2i(xf + 1, yf, seed);
  const c = hash2i(xf, yf + 1, seed);
  const d = hash2i(xf + 1, yf + 1, seed);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

function fbm(x: number, y: number, seed: number): number {
  return (
    vnoise(x, y, seed) * 0.55 +
    vnoise(x * 2.03, y * 2.03, seed + 7) * 0.3 +
    vnoise(x * 4.1, y * 4.1, seed + 13) * 0.15
  );
}

/* ---------------- region names ---------------- */
const REGION_SEED = BASE_SEED + 91;
export function regionName(x: number, z: number): string {
  if (x > 150) return 'GHOTAM COAST';
  const rx = Math.floor(x / REGION);
  const rz = Math.floor(z / REGION);
  return REGION_NAMES[Math.floor(hash2i(rx, rz, REGION_SEED) * REGION_NAMES.length)];
}

/* ---------------- biomes ---------------- */
type Biome = 'fields' | 'village' | 'grove' | 'rocky' | 'godown' | 'bustee' | 'maidan' | 'coast';

function biomeAt(wx: number, wz: number, seed: number): Biome {
  const b = fbm(wx / 460, wz / 460, seed + 31);
  if (b < 0.34) return 'fields';
  if (b < 0.44) return 'village';
  if (b < 0.52) return 'grove';
  if (b < 0.585) return 'rocky';
  if (b < 0.645) return 'godown';
  if (b < 0.71) return 'bustee';
  return 'maidan';
}

const GROUND_TINT: Record<Biome, number> = {
  fields: 0x9db56a, village: 0xc4a97e, grove: 0x8fae63, rocky: 0xc9a676,
  godown: 0xa89f8d, bustee: 0xb89d80, maidan: 0x9fae72, coast: 0xb2b97a,
};
const CARD_GROUND: Record<Biome, string> = {
  fields: '#6f8f52', village: '#a08a66', grove: '#5f8a54', rocky: '#a58a62',
  godown: '#8a8578', bustee: '#9a8168', maidan: '#7e9360', coast: '#8c9a66',
};
const SURFACE_BY_BIOME: Record<Biome, FootSurface> = {
  fields: 'grass', village: 'dirt', grove: 'grass', rocky: 'gravel',
  godown: 'concrete', bustee: 'dirt', maidan: 'grass', coast: 'grass',
};

/** Ground material under a world position (drives surface-aware footsteps). */
export function surfaceAt(x: number, z: number): FootSurface {
  if (Math.abs(x) <= CITY && Math.abs(z) <= CITY) return 'concrete';
  if (x >= SEA_X) return 'sand';
  const cx = Math.floor(x / CHUNK);
  const cz = Math.floor(z / CHUNK);
  const lx = x - cx * CHUNK;
  const lz = z - cz * CHUNK;
  const coast = cx === 1;
  // road + sidewalk frame along the chunk edges
  if (lx <= EDGE || lz <= EDGE || lz >= CHUNK - EDGE || (!coast && lx >= CHUNK - EDGE)) return 'concrete';
  if (coast) return x >= SEA_X - 20 ? 'sand' : 'grass';
  return SURFACE_BY_BIOME[biomeAt((cx + 0.5) * CHUNK, (cz + 0.5) * CHUNK, BASE_SEED)];
}

/* ---------------- shared palette (toon()/glow() are cached globally) ---------------- */
const roadM = toon(0x4a4e58);
const walkM = toon(0xd9c8a6);
const concreteM = toon(0xcfc4ad);
const dashM = glow(0xffd76b);
const trunkM = toon(0x6b4a2f);
const woodM = toon(0x9a6a3c);
const woodD = toon(0x6a4526);
const leafMats = [toon(0x3f8f4f), toon(0x2f7a4a)];
const leafB = toon(0x57a85a);
const dryM = toon(0xb0a75a);
const rockM = toon(0x9a8f80);
const rockD = toon(0x7d7365);
const doorM = toon(0x4a2f1c);
const glowWin = glow(0xffe6a8);
const bulbM = glow(0xffd27a);
const steelM = toon(0x9aa1ab);
const drumM = toon(0x2b6cb0);
const ropeM = toon(0xc9a86a);
const hayM = toon(0xd9b552);
const soilM = toon(0x9a744a);
const sandM = toon(0xe3cfa0);
const wetSandM = toon(0xc9b384);
const foamM = toon(0xeaf4f8);
const pitchM = toon(0xdcc48f);
const stumpM = toon(0xf2efe6);
const saffronM = toon(0xf08a2a);
const goldM = toon(0xe8b53a);
const flagM = toon(0xff8a1f);
const barnRedM = toon(0xa8452f);
const siloM = toon(0xd9d2c0);

const WALL_HEX = ['#e07a5f', '#e9b44c', '#3ea391', '#d9779f', '#7fb3d5', '#efe0c2', '#9bc48d', '#f2a65a', '#b48ecb'];
const wallMats = WALL_HEX.map((h) => toon(parseInt(h.slice(1), 16)));
const ROOF_HEX = ['#c8553d', '#b5482f', '#9a5a3a', '#d99a2b', '#3f6f8f', '#6b7280'];
const roofMats = ROOF_HEX.map((h) => toon(parseInt(h.slice(1), 16)));
const TIN_HEX = ['#5b8fc9', '#c8553d', '#4f9a6a', '#d9a514', '#8d99a6'];
const tinMats = TIN_HEX.map((h) => toon(parseInt(h.slice(1), 16)));
const CROP_HEX = ['#d9b23a', '#7fae4a', '#c9873a', '#a8b84a'];
const CROP_CARD = ['#b8962e', '#6a9440', '#a87432', '#8c9c3e'];
const cropMats = CROP_HEX.map((h) => toon(parseInt(h.slice(1), 16)));
const CONT_HEX = ['#c8553d', '#3f6f8f', '#4f9a6a', '#d99a2b', '#7d5ba6', '#d9d2c0'];
const contMats = CONT_HEX.map((h) => toon(parseInt(h.slice(1), 16)));

/* ---------------- ground texture + materials ---------------- */
let speckle: THREE.CanvasTexture | null = null;
function speckleTex(): THREE.CanvasTexture {
  if (speckle) return speckle;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 256, 256);
  const R = rng(991);
  for (let i = 0; i < 2200; i++) {
    const s = 1 + R() * 3;
    const x = R() * 256;
    const y = R() * 256;
    g.fillStyle = R() < 0.5 ? `rgba(0,0,0,${(0.03 + R() * 0.05).toFixed(3)})` : `rgba(255,255,255,${(0.04 + R() * 0.06).toFixed(3)})`;
    // draw wrapped copies so the tile repeats without seams
    for (const ox of [-256, 0, 256]) {
      for (const oy of [-256, 0, 256]) g.fillRect(x + ox, y + oy, s, s);
    }
  }
  speckle = new THREE.CanvasTexture(c);
  speckle.wrapS = speckle.wrapT = THREE.RepeatWrapping;
  speckle.repeat.set(7, 7);
  speckle.colorSpace = THREE.SRGBColorSpace;
  return speckle;
}

const groundMats = new Map<Biome, THREE.MeshLambertMaterial>();
function groundMat(b: Biome): THREE.MeshLambertMaterial {
  let m = groundMats.get(b);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color: GROUND_TINT[b], map: speckleTex() });
    groundMats.set(b, m);
  }
  return m;
}

/* ---------------- chunk ids ---------------- */
function chunkKey(cx: number, cz: number): string {
  return cx + ',' + cz;
}

function isOutskirtsChunk(cx: number, cz: number): boolean {
  if (cx > 1) return false; // open sea east of the coastal column
  if (cx >= -2 && cx <= 1 && cz >= -2 && cz <= 1) return false; // authored city core
  return true;
}

interface Chunk {
  key: string;
  cx: number;
  cz: number;
  group: THREE.Group;
  colliders: Collider[];
  card: MapCard;
}

/* ================= CHUNK GENERATOR ================= */
function buildChunk(cx: number, cz: number, baseSeed: number): Chunk {
  const x0 = cx * CHUNK;
  const z0 = cz * CHUNK;
  const fullX1 = x0 + CHUNK;
  const x1 = Math.min(fullX1, SEA_X);
  const z1 = z0 + CHUNK;
  const midX = (x0 + x1) / 2;
  const midZ = (z0 + z1) / 2;
  const coast = fullX1 > SEA_X;
  const biome: Biome = coast ? 'coast' : biomeAt(midX, midZ, baseSeed);
  const R = rng(Math.floor(hash2i(cx, cz, baseSeed + 5) * 4294967296));
  const rnd = (a: number, b: number) => a + R() * (b - a);
  const pick = (n: number) => Math.floor(R() * n);

  /* ---------- map card ---------- */
  const cardCanvas = document.createElement('canvas');
  cardCanvas.width = cardCanvas.height = CHUNK * PPM;
  const cg = cardCanvas.getContext('2d')!;
  const MX = (wx: number) => (wx - x0) * PPM;
  const MY = (wz: number) => (wz - z0) * PPM;
  const cRect = (ax: number, az: number, bx: number, bz: number, col: string) => {
    cg.fillStyle = col;
    cg.fillRect(MX(ax), MY(az), (bx - ax) * PPM, (bz - az) * PPM);
  };
  const cDot = (wx: number, wz: number, r: number, col: string) => {
    cg.fillStyle = col;
    cg.beginPath();
    cg.arc(MX(wx), MY(wz), r * PPM, 0, Math.PI * 2);
    cg.fill();
  };
  cRect(x0, z0, x1, z1, CARD_GROUND[biome]);
  if (coast) cRect(x1, z0, fullX1, z1, '#2c7ea8');

  /* ---------- spec + collider collectors ---------- */
  const specs: MeshSpec[] = [];
  const cols: Collider[] = [];
  const S = (
    g: THREE.BufferGeometry,
    m: THREE.Material,
    x: number,
    y: number,
    z: number,
    r?: [number, number, number],
    s?: number | [number, number, number]
  ) => {
    specs.push({ g, m, p: [x, y, z], r, s });
  };
  const col = (ax: number, az: number, bx: number, bz: number): Collider => {
    const c: Collider = { minX: Math.min(ax, bx), maxX: Math.max(ax, bx), minZ: Math.min(az, bz), maxZ: Math.max(az, bz) };
    cols.push(c);
    return c;
  };
  const colC = (x: number, z: number, hx: number, hz: number) => col(x - hx, z - hz, x + hx, z + hz);

  /* ---------- chunk-local placement bookkeeping ---------- */
  const placed: { x0: number; z0: number; x1: number; z1: number }[] = [];
  const mark = (ax: number, az: number, bx: number, bz: number, gap: number) => {
    placed.push({ x0: ax - gap, z0: az - gap, x1: bx + gap, z1: bz + gap });
  };
  const isFree = (ax: number, az: number, bx: number, bz: number, xMax = ix1): boolean => {
    if (ax < ix0 || bx > xMax || az < iz0 || bz > iz1) return false;
    for (const p of placed) {
      if (ax < p.x1 && bx > p.x0 && az < p.z1 && bz > p.z0) return false;
    }
    return true;
  };
  const spot = (w: number, d: number, tries = 26): [number, number] | null => {
    const rx = Math.max(0, ix1 - ix0 - w);
    const rz = Math.max(0, iz1 - iz0 - d);
    for (let i = 0; i < tries; i++) {
      const cx2 = ix0 + w / 2 + R() * rx;
      const cz2 = iz0 + d / 2 + R() * rz;
      if (isFree(cx2 - w / 2, cz2 - d / 2, cx2 + w / 2, cz2 + d / 2)) return [cx2, cz2];
    }
    return null;
  };

  /* ---------- playable interior bounds ---------- */
  const ix0 = x0 + EDGE + 2.2;
  const ix1 = (coast ? SEA_X - 20 : x1) - EDGE - 2.2;
  const iz0 = z0 + EDGE + 2.2;
  const iz1 = z1 - EDGE - 2.2;

  /* ================= ROADS / SIDEWALKS / DASHES ================= */
  const road = (ax: number, az: number, bx: number, bz: number) => {
    S(box(bx - ax, 0.09, bz - az), roadM, (ax + bx) / 2, 0.035, (az + bz) / 2);
    cRect(ax, az, bx, bz, '#6d7782');
  };
  const walk = (ax: number, az: number, bx: number, bz: number) => {
    S(box(bx - ax, 0.13, bz - az), walkM, (ax + bx) / 2, 0.05, (az + bz) / 2);
    cRect(ax, az, bx, bz, '#47515a');
  };
  // top (north) + bottom (south) frames span the full chunk width
  road(x0, z0, x1, z0 + ROAD_HALF);
  walk(x0, z0 + ROAD_HALF, x1, z0 + EDGE);
  road(x0, z1 - ROAD_HALF, x1, z1);
  walk(x0, z1 - EDGE, x1, z1 - ROAD_HALF);
  // left (west) frame sits between the top/bottom frames
  road(x0, z0 + EDGE, x0 + ROAD_HALF, z1 - EDGE);
  walk(x0 + ROAD_HALF, z0 + EDGE, x0 + EDGE, z1 - EDGE);
  // right (east) frame only on land chunks — the coast column opens to the sea
  if (!coast) {
    road(x1 - ROAD_HALF, z0 + EDGE, x1, z1 - EDGE);
    walk(x1 - EDGE, z0 + EDGE, x1 - ROAD_HALF, z1 - EDGE);
  }
  // dashed centre lines on our half of every shared road (pairs read as a double line)
  for (let t = 11; t <= 95; t += 6.5) {
    const off = 0.42;
    S(box(2.7, 0.02, 0.26), dashM, x0 + t + 1.35, 0.09, z0 + off);
    S(box(2.7, 0.02, 0.26), dashM, x0 + t + 1.35, 0.09, z1 - off);
    S(box(0.26, 0.02, 2.7), dashM, x0 + off, 0.09, z0 + t + 1.35);
    if (!coast) S(box(0.26, 0.02, 2.7), dashM, x1 - off, 0.09, z0 + t + 1.35);
  }

  /* ================= SHARED PROP BUILDERS ================= */
  const tree = (tx: number, tz: number, s = 1) => {
    const la = leafMats[pick(2)];
    S(cyl(0.16, 0.24, 2.8, 6), trunkM, tx, 1.4 * s, tz, undefined, s);
    S(sphere(1.45, 8, 6), la, tx, 4.1 * s, tz, undefined, [s, 0.85 * s, s]);
    S(sphere(1.0, 8, 6), leafB, tx + 0.8 * s, 4.9 * s, tz - 0.3 * s, undefined, s);
    S(sphere(0.9, 8, 6), leafB, tx - 0.9 * s, 4.6 * s, tz + 0.5 * s, undefined, s);
    colC(tx, tz, 0.34, 0.34);
    cDot(tx, tz, 1.5 * s, la === leafMats[0] ? '#3f7f4a' : '#356f43');
  };
  const scatterTrees = (n: number, sMin: number, sMax: number, gap: number) => {
    for (let i = 0; i < n; i++) {
      const s = rnd(sMin, sMax);
      const p = spot(1.3 * s, 1.3 * s);
      if (!p) continue;
      mark(p[0] - 0.65 * s, p[1] - 0.65 * s, p[0] + 0.65 * s, p[1] + 0.65 * s, gap);
      tree(p[0], p[1], s);
    }
  };
  const bush = (bx: number, bz: number) => {
    S(sphere(0.85, 7, 5), leafB, bx, 0.55, bz, undefined, [1.25, 0.75, 1.15]);
  };
  const rock = (rx: number, rz: number, r: number) => {
    S(new THREE.DodecahedronGeometry(r, 0), R() < 0.5 ? rockM : rockD, rx, r * 0.42, rz, [R() * 0.5, R() * Math.PI, R() * 0.5], [1, 0.78, 1]);
    colC(rx, rz, r * 0.72, r * 0.72);
    cDot(rx, rz, Math.max(1.2, r * 0.7), '#8d8a83');
  };
  const tuft = (tx: number, tz: number) => {
    for (let i = 0; i < 3; i++) {
      S(cone(0.15, 0.5 + R() * 0.35, 4), dryM, tx + (R() - 0.5) * 0.55, 0.28, tz + (R() - 0.5) * 0.55, [(R() - 0.5) * 0.5, 0, (R() - 0.5) * 0.5]);
    }
  };
  const scatterSmall = (n: number, fn: (x: number, z: number) => void) => {
    for (let i = 0; i < n; i++) {
      const p = spot(0.9, 0.9, 8);
      if (!p) continue;
      mark(p[0] - 0.45, p[1] - 0.45, p[0] + 0.45, p[1] + 0.45, 0.3);
      fn(p[0], p[1]);
    }
  };
  const palm = (px: number, pz: number) => {
    const h = rnd(5.2, 7.8);
    const lean = rnd(-0.9, 0.9);
    const lean2 = rnd(-0.6, 0.6);
    for (let i = 0; i < 3; i++) {
      const t = (i + 0.5) / 3;
      S(cyl(0.15, 0.21, h / 3 + 0.18, 6), trunkM, px + lean * t * t, t * h, pz + lean2 * t * t, [lean2 * 0.07, 0, -lean * 0.07]);
    }
    const tx = px + lean;
    const tz = pz + lean2;
    const ty = h + 0.15;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + R() * 0.4;
      S(sphere(1.0, 7, 5), leafMats[i % 2], tx + Math.cos(a) * 1.7, ty - 0.35, tz + Math.sin(a) * 1.7, [0, -a, -0.3], [2.0, 0.2, 0.55]);
    }
    S(sphere(0.5, 6, 5), leafB, tx, ty - 0.1, tz);
    colC(px, pz, 0.3, 0.3);
    cDot(px, pz, 1.7, '#3a8248');
  };
  const cot = (cx2: number, cz2: number) => {
    for (const ox of [-0.9, 0.9]) for (const oz of [-0.45, 0.45]) S(cyl(0.05, 0.05, 0.5, 4), woodD, cx2 + ox, 0.25, cz2 + oz);
    S(box(2.1, 0.08, 1.15), ropeM, cx2, 0.52, cz2);
    colC(cx2, cz2, 1.05, 0.58);
  };
  const stall = (sx: number, sz: number) => {
    S(box(3.4, 0.95, 0.9), woodM, sx, 0.5, sz + 0.95);
    S(box(0.5, 0.7, 0.5), steelM, sx - 1.1, 1.45, sz + 0.95);
    S(box(0.36, 0.32, 0.36), drumM, sx + 0.9, 1.3, sz + 0.95);
    for (const ox of [-1.9, 1.9]) for (const oz of [-1.5, 1.6]) S(cyl(0.06, 0.06, 2.7, 6), woodD, sx + ox, 1.35, sz + oz);
    S(box(4.4, 0.12, 3.8), tinMats[0], sx, 2.78, sz, [-0.05, 0, 0]);
    for (let i = -1; i <= 1; i++) S(sphere(0.075, 6, 5), bulbM, sx + i * 1.3, 2.45, sz + 1.85);
    S(box(0.7, 0.7, 0.7), woodD, sx - 2.65, 0.35, sz + 0.1);
    col(sx - 2.2, sz - 1.8, sx + 2.2, sz + 1.95);
    cRect(sx - 2.2, sz - 1.8, sx + 2.2, sz + 1.95, '#e08a3a');
    cRect(sx - 2.0, sz - 1.6, sx + 2.0, sz + 1.75, '#c9732c');
  };
  const temple = (tx: number, tz: number) => {
    S(box(3.4, 0.5, 3.4), concreteM, tx, 0.25, tz);
    S(box(2.6, 2.4, 2.6), saffronM, tx, 1.7, tz);
    S(cyl(1.0, 1.25, 1.0, 10), saffronM, tx, 3.4, tz);
    S(sphere(1.05, 12, 8), goldM, tx, 4.35, tz, undefined, [1, 1.1, 1]);
    S(cyl(0.05, 0.05, 1.6, 5), steelM, tx, 5.8, tz);
    S(box(0.9, 0.55, 0.06), flagM, tx + 0.48, 6.35, tz);
    S(box(0.9, 1.5, 0.12), doorM, tx, 1.25, tz + 1.33);
    colC(tx, tz, 1.9, 1.9);
    cRect(tx - 1.9, tz - 1.9, tx + 1.9, tz + 1.9, '#f08a2a');
  };
  const hipGeo = (): THREE.BufferGeometry => {
    const g = new THREE.ConeGeometry(1, 1, 4, 1);
    g.rotateY(Math.PI / 4);
    return g;
  };
  const house = (
    hx: number,
    hz: number,
    w: number,
    d: number,
    h: number,
    wi: number,
    ri: number,
    front: number
  ) => {
    const hw = w / 2;
    const hd = d / 2;
    const rh = Math.min(w, d) * 0.32 + 0.5;
    S(box(w + 0.7, 0.45, d + 0.7), concreteM, hx, 0.225, hz);
    S(box(w, h, d), wallMats[wi], hx, 0.45 + h / 2, hz);
    S(box(w + 0.3, 0.2, d + 0.3), concreteM, hx, 0.45 + h + 0.05, hz);
    S(hipGeo(), roofMats[ri], hx, 0.45 + h + rh / 2 + 0.12, hz, undefined, [w * 0.8, rh, d * 0.8]);
    const wy = 0.45 + h * 0.62;
    if (front === 0 || front === 1) {
      const fz = front === 0 ? hz + hd : hz - hd;
      const out = front === 0 ? 0.06 : -0.06;
      S(box(1.05, 2.1, 0.12), doorM, hx, 0.45 + 1.05, fz + out);
      S(box(0.95, 0.95, 0.1), glowWin, hx - hw * 0.55, wy, fz + out);
      if (w >= 5.6) S(box(0.95, 0.95, 0.1), glowWin, hx + hw * 0.55, wy, fz + out);
    } else {
      const fx = front === 2 ? hx + hw : hx - hw;
      const out = front === 2 ? 0.06 : -0.06;
      S(box(0.12, 2.1, 1.05), doorM, fx + out, 0.45 + 1.05, hz);
      S(box(0.1, 0.95, 0.95), glowWin, fx + out, wy, hz - hd * 0.55);
      if (d >= 5.6) S(box(0.1, 0.95, 0.95), glowWin, fx + out, wy, hz + hd * 0.55);
    }
    col(hx - hw - 0.35, hz - hd - 0.35, hx + hw + 0.35, hz + hd + 0.35);
    cRect(hx - hw - 0.35, hz - hd - 0.35, hx + hw + 0.35, hz + hd + 0.35, '#d8cdb8');
    cRect(hx - hw, hz - hd, hx + hw, hz + hd, WALL_HEX[wi]);
    cRect(hx - hw + 0.5, hz - hd + 0.5, hx + hw - 0.5, hz + hd - 0.5, ROOF_HEX[ri]);
  };
  const shack = (sx: number, sz: number, w: number, d: number, h: number) => {
    const ti = pick(TIN_HEX.length);
    const wall = R() < 0.5 ? toon(0xc49a6c) : wallMats[pick(wallMats.length)];
    S(box(w, h, d), wall, sx, h / 2, sz);
    S(box(w + 0.8, 0.14, d + 0.8), tinMats[ti], sx, h + 0.14, sz, [0.05 * rnd(-1, 1), 0, 0.07 * (R() < 0.5 ? 1 : -1)]);
    S(box(0.95, 1.85, 0.1), doorM, sx, 0.93, sz + d / 2 + 0.05);
    if (R() < 0.5) S(cyl(0.26, 0.3, 0.3, 6), steelM, sx + w * 0.25, h + 0.4, sz - d * 0.2);
    col(sx - w / 2 - 0.1, sz - d / 2 - 0.1, sx + w / 2 + 0.1, sz + d / 2 + 0.1);
    cRect(sx - w / 2, sz - d / 2, sx + w / 2, sz + d / 2, TIN_HEX[ti]);
  };
  const shed = (sx: number, sz: number, w: number, d: number, h: number) => {
    const ti = pick(TIN_HEX.length);
    S(box(w + 0.9, 0.3, d + 0.9), concreteM, sx, 0.15, sz);
    S(box(w, h, d), tinMats[ti], sx, 0.3 + h / 2, sz);
    S(box(w + 1.2, 0.22, d + 1.2), tinMats[(ti + 1) % TIN_HEX.length], sx, 0.3 + h + 0.1, sz);
    S(box(Math.min(4.6, w * 0.5), h * 0.72, 0.14), doorM, sx, 0.3 + h * 0.36, sz + d / 2 + 0.07);
    col(sx - w / 2 - 0.45, sz - d / 2 - 0.45, sx + w / 2 + 0.45, sz + d / 2 + 0.45);
    cRect(sx - w / 2 - 0.45, sz - d / 2 - 0.45, sx + w / 2 + 0.45, sz + d / 2 + 0.45, '#5a6470');
    cRect(sx - w / 2, sz - d / 2, sx + w / 2, sz + d / 2, TIN_HEX[ti]);
  };
  const cropPlot = (px: number, pz: number, w: number, d: number) => {
    const ci = pick(CROP_HEX.length);
    S(box(w, 0.1, d), soilM, px, 0.07, pz);
    cRect(px - w / 2, pz - d / 2, px + w / 2, pz + d / 2, CROP_CARD[ci]);
    const hgt = rnd(0.42, 0.75);
    if (w >= d) {
      const rows = Math.max(2, Math.floor((d - 1.6) / 1.55));
      for (let r = 0; r < rows; r++) {
        const z = pz - d / 2 + 0.9 + (r * (d - 1.8)) / Math.max(1, rows - 1);
        S(box(w - 1.6, hgt, 0.85), cropMats[ci], px, 0.12 + hgt / 2, z);
      }
    } else {
      const colsN = Math.max(2, Math.floor((w - 1.6) / 1.55));
      for (let c = 0; c < colsN; c++) {
        const x = px - w / 2 + 0.9 + (c * (w - 1.8)) / Math.max(1, colsN - 1);
        S(box(0.85, hgt, d - 1.6), cropMats[ci], x, 0.12 + hgt / 2, pz);
      }
    }
  };
  const barn = (bx: number, bz: number) => {
    const w = 8.4;
    const d = 6.6;
    const h = 3.8;
    const rh = 3.0;
    S(box(w + 0.6, 0.3, d + 0.6), concreteM, bx, 0.15, bz);
    S(box(w, h, d), barnRedM, bx, 0.3 + h / 2, bz);
    S(hipGeo(), tinMats[4], bx, 0.3 + h + rh / 2, bz, undefined, [w * 0.8, rh, d * 0.8]);
    S(box(3.2, 2.8, 0.14), doorM, bx, 0.3 + 1.4, bz + d / 2 + 0.07);
    S(box(0.16, 2.8, 0.1), stumpM, bx, 0.3 + 1.4, bz + d / 2 + 0.1);
    col(bx - w / 2 - 0.3, bz - d / 2 - 0.3, bx + w / 2 + 0.3, bz + d / 2 + 0.3);
    cRect(bx - w / 2 - 0.3, bz - d / 2 - 0.3, bx + w / 2 + 0.3, bz + d / 2 + 0.3, '#c9bfae');
    cRect(bx - w / 2, bz - d / 2, bx + w / 2, bz + d / 2, '#b5482f');
  };
  const silo = (sx: number, sz: number) => {
    S(cyl(1.6, 1.7, 6.4, 12), siloM, sx, 3.2, sz);
    S(sphere(1.62, 12, 6), steelM, sx, 6.4, sz, undefined, [1, 0.55, 1]);
    colC(sx, sz, 1.75, 1.75);
    cDot(sx, sz, 1.8, '#cfc8b6');
  };
  const scarecrow = (sx: number, sz: number) => {
    S(cyl(0.05, 0.07, 2.3, 5), woodD, sx, 1.15, sz);
    S(box(1.7, 0.1, 0.1), woodD, sx, 1.75, sz);
    S(box(0.75, 0.85, 0.28), toon(0xc8553d), sx, 1.35, sz);
    S(sphere(0.24, 8, 6), hayM, sx, 2.25, sz);
    S(cone(0.36, 0.36, 8), woodD, sx, 2.56, sz);
    colC(sx, sz, 0.25, 0.25);
  };
  const handpump = (px: number, pz: number) => {
    S(box(0.5, 0.22, 0.5), concreteM, px, 0.11, pz);
    S(cyl(0.13, 0.15, 0.95, 6), steelM, px, 0.7, pz);
    S(box(0.55, 0.08, 0.12), steelM, px + 0.2, 1.2, pz);
    colC(px, pz, 0.28, 0.28);
  };
  const clothesline = (lx: number, lz: number) => {
    S(cyl(0.05, 0.05, 2.1, 5), woodD, lx - 1.7, 1.05, lz);
    S(cyl(0.05, 0.05, 2.1, 5), woodD, lx + 1.7, 1.05, lz);
    S(box(3.4, 0.03, 0.03), steelM, lx, 1.95, lz);
    const cols2 = [0xd9779f, 0x7fb3d5, 0xe9b44c, 0xefe0c2];
    for (let i = 0; i < 4; i++) S(box(0.5, 0.62, 0.04), toon(cols2[i]), lx - 1.15 + i * 0.78, 1.6, lz);
    col(lx - 1.75, lz - 0.14, lx + 1.75, lz + 0.14);
  };
  const boat = (bx: number, bz: number) => {
    const rot = rnd(-0.25, 0.25);
    S(box(1.5, 0.55, 4.4), toon(0x3f8f9f), bx, 0.34, bz, [0, rot, 0.12]);
    S(box(1.2, 0.2, 3.6), woodM, bx, 0.56, bz, [0, rot, 0.12]);
    colC(bx, bz, 1.1, 2.3);
    cRect(bx - 0.9, bz - 2.2, bx + 0.9, bz + 2.2, '#3f8f9f');
  };

  /* ================= BIOME CONTENT ================= */
  if (biome === 'village') {
    const wp = [pick(wallMats.length), pick(wallMats.length), pick(wallMats.length)];
    const rp = [pick(roofMats.length), pick(roofMats.length)];
    if (R() < 0.75) {
      const p = spot(5.0, 4.2);
      if (p) {
        mark(p[0] - 2.5, p[1] - 2.1, p[0] + 2.5, p[1] + 2.1, 1.2);
        stall(p[0], p[1]);
      }
    }
    if (R() < 0.6) {
      const p = spot(4.2, 4.2);
      if (p) {
        mark(p[0] - 2.1, p[1] - 2.1, p[0] + 2.1, p[1] + 2.1, 1.4);
        temple(p[0], p[1]);
      }
    }
    const n = 7 + pick(4);
    for (let i = 0; i < n; i++) {
      const w = rnd(5.6, 8.8);
      const d = rnd(5.4, 8.4);
      const h = rnd(3.3, 5.1);
      const p = spot(w + 0.8, d + 0.8);
      if (!p) continue;
      mark(p[0] - w / 2 - 0.4, p[1] - d / 2 - 0.4, p[0] + w / 2 + 0.4, p[1] + d / 2 + 0.4, 1.1);
      house(p[0], p[1], w, d, h, wp[pick(3)], rp[pick(2)], pick(4));
    }
    scatterTrees(6 + pick(5), 0.85, 1.3, 0.8);
    for (let i = 0; i < 4; i++) {
      const p = spot(1.0, 1.0, 12);
      if (p) {
        mark(p[0] - 0.5, p[1] - 0.5, p[0] + 0.5, p[1] + 0.5, 0.8);
        handpump(p[0], p[1]);
      }
    }
    scatterSmall(10, (x, z) => (R() < 0.6 ? bush(x, z) : tuft(x, z)));
  } else if (biome === 'fields') {
    const harvest = R() < 0.6;
    const plots = 3 + pick(3);
    for (let i = 0; i < plots; i++) {
      const w = rnd(14, 23);
      const d = rnd(10, 19);
      const p = spot(w, d, 30);
      if (!p) continue;
      mark(p[0] - w / 2, p[1] - d / 2, p[0] + w / 2, p[1] + d / 2, 0.9);
      cropPlot(p[0], p[1], w, d);
    }
    if (R() < 0.75) {
      const p = spot(7.6, 7.0);
      if (p) {
        mark(p[0] - 3.8, p[1] - 3.5, p[0] + 3.8, p[1] + 3.5, 1.4);
        house(p[0], p[1], 6.4, 5.8, 3.6, pick(wallMats.length), pick(roofMats.length), 0);
      }
    }
    if (R() < 0.7) {
      const p = spot(9.6, 7.6);
      if (p) {
        mark(p[0] - 4.8, p[1] - 3.8, p[0] + 4.8, p[1] + 3.8, 1.4);
        barn(p[0], p[1]);
      }
    }
    if (R() < 0.6) {
      const p = spot(4.4, 4.4);
      if (p) {
        mark(p[0] - 2.2, p[1] - 2.2, p[0] + 2.2, p[1] + 2.2, 1.2);
        silo(p[0], p[1]);
      }
    }
    for (let i = 0; i < 3 + pick(4); i++) {
      const p = spot(1.5, 1.5, 10);
      if (!p) continue;
      mark(p[0] - 0.75, p[1] - 0.75, p[0] + 0.75, p[1] + 0.75, 0.6);
      S(cyl(0.66, 0.66, 1.05, 10), hayM, p[0], 0.52, p[1]);
      colC(p[0], p[1], 0.62, 0.62);
      cDot(p[0], p[1], 0.9, '#e0c060');
    }
    {
      const p = spot(1.4, 1.4, 10);
      if (p) {
        mark(p[0] - 0.7, p[1] - 0.7, p[0] + 0.7, p[1] + 0.7, 0.5);
        scarecrow(p[0], p[1]);
      }
    }
    scatterTrees(2 + pick(3), 0.9, 1.35, 0.9);
    scatterSmall(harvest ? 4 : 14, tuft);
  } else if (biome === 'grove') {
    if (R() < 0.6) {
      const p = spot(6.2, 5.6, 30);
      if (p) {
        mark(p[0] - 3.1, p[1] - 2.8, p[0] + 3.1, p[1] + 2.8, 1.4);
        stall(p[0], p[1] - 1.0);
        cot(p[0] - 1.7, p[1] + 2.1);
        cot(p[0] + 1.1, p[1] + 2.1);
      }
    }
    scatterTrees(14 + pick(9), 0.9, 1.55, 0.7);
    for (let i = 0; i < 8; i++) {
      const p = spot(1.3, 1.3, 8);
      if (!p) continue;
      mark(p[0] - 0.65, p[1] - 0.65, p[0] + 0.65, p[1] + 0.65, 0.4);
      if (R() < 0.6) bush(p[0], p[1]);
      else rock(p[0], p[1], rnd(0.6, 1.2));
    }
    scatterSmall(8, tuft);
  } else if (biome === 'rocky') {
    for (let i = 0; i < 7 + pick(7); i++) {
      const r = 0.9 + R() * R() * 3.2;
      const p = spot(r * 2, r * 2, 18);
      if (!p) continue;
      mark(p[0] - r, p[1] - r, p[0] + r, p[1] + r, 0.6);
      rock(p[0], p[1], r);
      if (R() < 0.4) rock(p[0] + r * 0.95, p[1] + r * 0.5, r * 0.5);
    }
    if (R() < 0.35) {
      const p = spot(5.0, 4.2);
      if (p) {
        mark(p[0] - 2.5, p[1] - 2.1, p[0] + 2.5, p[1] + 2.1, 1.2);
        stall(p[0], p[1]);
      }
    }
    scatterTrees(2 + pick(4), 0.8, 1.2, 0.8);
    scatterSmall(14, tuft);
    scatterSmall(4, bush);
  } else if (biome === 'godown') {
    const sheds = 2 + pick(3);
    for (let i = 0; i < sheds; i++) {
      const w = rnd(8, 12.5);
      const d = rnd(6, 9.6);
      const h = rnd(4, 5.6);
      const p = spot(w + 0.9, d + 0.9, 30);
      if (!p) continue;
      mark(p[0] - w / 2 - 0.45, p[1] - d / 2 - 0.45, p[0] + w / 2 + 0.45, p[1] + d / 2 + 0.45, 1.6);
      shed(p[0], p[1], w, d, h);
    }
    for (let i = 0; i < 4 + pick(4); i++) {
      const p = spot(4.3, 2.8, 18);
      if (!p) continue;
      mark(p[0] - 2.15, p[1] - 1.4, p[0] + 2.15, p[1] + 1.4, 0.6);
      const ci = pick(CONT_HEX.length);
      S(box(4.0, 2.5, 2.5), contMats[ci], p[0], 1.3, p[1]);
      if (R() < 0.45) S(box(4.0, 2.5, 2.5), contMats[(ci + 2) % CONT_HEX.length], p[0] + rnd(-0.15, 0.15), 3.84, p[1]);
      colC(p[0], p[1], 2.05, 1.3);
      cRect(p[0] - 2.0, p[1] - 1.25, p[0] + 2.0, p[1] + 1.25, CONT_HEX[ci]);
    }
    scatterTrees(1 + pick(3), 0.9, 1.3, 0.9);
    scatterSmall(6, tuft);
  } else if (biome === 'bustee') {
    const n = 16 + pick(8);
    for (let i = 0; i < n; i++) {
      const w = rnd(4.2, 6.4);
      const d = rnd(4.0, 6.0);
      const h = rnd(2.5, 3.4);
      const p = spot(w + 0.2, d + 0.2, 30);
      if (!p) continue;
      mark(p[0] - w / 2 - 0.1, p[1] - d / 2 - 0.1, p[0] + w / 2 + 0.1, p[1] + d / 2 + 0.1, 1.05);
      shack(p[0], p[1], w, d, h);
    }
    for (let i = 0; i < 6; i++) {
      const p = spot(0.9, 0.9, 10);
      if (!p) continue;
      mark(p[0] - 0.45, p[1] - 0.45, p[0] + 0.45, p[1] + 0.45, 0.4);
      S(cyl(0.32, 0.36, 0.95, 8), drumM, p[0], 0.475, p[1]);
      colC(p[0], p[1], 0.34, 0.34);
      cDot(p[0], p[1], 0.6, '#2b6cb0');
    }
    for (let i = 0; i < 3; i++) {
      const p = spot(3.8, 0.8, 12);
      if (!p) continue;
      mark(p[0] - 1.9, p[1] - 0.4, p[0] + 1.9, p[1] + 0.4, 0.4);
      clothesline(p[0], p[1]);
    }
    scatterTrees(2 + pick(3), 0.8, 1.15, 0.7);
  } else if (biome === 'maidan') {
    {
      const px = Math.max(ix0 + 9, Math.min(ix1 - 9, midX + rnd(-12, 12)));
      const pz = Math.max(iz0 + 9, Math.min(iz1 - 9, midZ + rnd(-8, 8)));
      S(box(3.4, 0.09, 13), pitchM, px, 0.08, pz);
      for (const sz of [-6.5, 6.5]) for (const ox of [-0.28, 0, 0.28]) S(cyl(0.035, 0.035, 0.78, 5), stumpM, px + ox, 0.46, pz + sz);
      mark(px - 1.7, pz - 6.5, px + 1.7, pz + 6.5, 2.0);
      cRect(px - 1.7, pz - 6.5, px + 1.7, pz + 6.5, '#d9c08a');
    }
    for (let i = 0; i < 1 + pick(2); i++) {
      const p = spot(5.0, 4.2);
      if (!p) continue;
      mark(p[0] - 2.5, p[1] - 2.1, p[0] + 2.5, p[1] + 2.1, 1.2);
      stall(p[0], p[1]);
    }
    for (let i = 0; i < 2 + pick(2); i++) {
      const p = spot(2.4, 1.4, 10);
      if (!p) continue;
      mark(p[0] - 1.2, p[1] - 0.7, p[0] + 1.2, p[1] + 0.7, 0.6);
      cot(p[0], p[1]);
    }
    scatterTrees(4 + pick(5), 0.9, 1.35, 0.9);
    scatterSmall(10, tuft);
    scatterSmall(3, bush);
  } else {
    /* coast: beach, sea foam, palms, fishing shacks & boats */
    const beachX0 = SEA_X - 20;
    S(box(SEA_X - beachX0 + 0.2, 0.1, CHUNK), sandM, (beachX0 + SEA_X) / 2, 0.06, midZ);
    S(box(8.6, 0.12, CHUNK), wetSandM, SEA_X - 5.2, 0.075, midZ);
    S(box(1.0, 0.16, CHUNK), foamM, SEA_X - 0.6, 0.08, midZ);
    cRect(beachX0, z0, SEA_X, z1, '#dcc595');
    cRect(beachX0 + 2, z0, SEA_X, z1, '#c9b384');
    const n = 3 + pick(3);
    for (let i = 0; i < n; i++) {
      const w = rnd(4.4, 6.2);
      const d = rnd(4.2, 5.6);
      const h = rnd(2.7, 3.4);
      const p = spot(w + 0.4, d + 0.4);
      if (!p) continue;
      mark(p[0] - w / 2 - 0.2, p[1] - d / 2 - 0.2, p[0] + w / 2 + 0.2, p[1] + d / 2 + 0.2, 1.2);
      shack(p[0], p[1], w, d, h);
    }
    if (R() < 0.75) {
      const p = spot(5.0, 4.2);
      if (p) {
        mark(p[0] - 2.5, p[1] - 2.1, p[0] + 2.5, p[1] + 2.1, 1.2);
        stall(p[0], p[1]);
      }
    }
    if (R() < 0.6) {
      const p = spot(2.6, 2.6, 14);
      if (p) {
        mark(p[0] - 1.3, p[1] - 1.3, p[0] + 1.3, p[1] + 1.3, 0.8);
        handpump(p[0], p[1]);
      }
    }
    const beachMax = SEA_X - 1.6;
    for (let i = 0; i < 8 + pick(5); i++) {
      const px = rnd(beachX0 + 1.5, SEA_X - 3);
      const pz = rnd(z0 + 6, z1 - 6);
      if (!isFree(px - 1.2, pz - 1.4, px + 1.2, pz + 1.4, beachMax)) continue;
      mark(px - 1.2, pz - 1.4, px + 1.2, pz + 1.4, 0.9);
      palm(px, pz);
    }
    for (let i = 0; i < 2 + pick(3); i++) {
      const bx = rnd(beachX0 + 1.5, SEA_X - 3.2);
      const bz = rnd(z0 + 8, z1 - 8);
      if (!isFree(bx - 1.2, bz - 2.5, bx + 1.2, bz + 2.5, beachMax)) continue;
      mark(bx - 1.2, bz - 2.5, bx + 1.2, bz + 2.5, 0.8);
      boat(bx, bz);
    }
    scatterTrees(5 + pick(4), 0.9, 1.45, 0.9);
    scatterSmall(14, tuft);
    scatterSmall(4, bush);
  }

  /* ================= ASSEMBLE ================= */
  const group = new THREE.Group();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, CHUNK), groundMat(biome));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(midX, 0.02, midZ);
  ground.receiveShadow = true;
  group.add(ground);
  group.add(buildPart(specs));
  for (const sp of specs) sp.g.dispose();

  const key = chunkKey(cx, cz);
  return {
    key,
    cx,
    cz,
    group,
    colliders: cols,
    card: { x0, z0, x1: fullX1, z1, canvas: cardCanvas },
  };
}

/* ================= HIGHWAY TRAFFIC ================= */
interface Runner {
  mesh: TrafficMesh;
  top: number;
  wheelR: number;
  audio: TrafficAudio;
  axis: 'x' | 'z';
  line: number;
  dir: number;
  pos: number;
  speed: number;
  alive: boolean;
}

/** Mixed countryside stream: autos, bikes, buses, lorries, a tractor and the odd sporty run. */
const RUNNER_IDS: VehicleId[] = [
  'auto', 'hatchback', 'scooter', 'pickup', 'truck', 'bike', 'bus',
  'van', 'taxi', 'tractor', 'suv', 'sports', 'auto', 'police',
];

function laneOffset(axis: 'x' | 'z', dir: number): number {
  // left-hand traffic like the authored city autos
  return (axis === 'x' ? dir : -dir) * 3.1;
}

/* ================= STREAMING MANAGER ================= */
export class Outskirts {
  readonly cards: MapCard[] = [];
  /** Live positions of the highway runners, for the audio mixer. */
  readonly traffic: TrafficAudio[] = [];
  private chunks = new Map<string, Chunk>();
  private queue: { cx: number; cz: number }[] = [];
  private lastPcx = 1e9;
  private lastPcz = 1e9;
  private radius: number;
  private baseSeed: number;
  private runners: Runner[] = [];

  constructor(
    private scene: THREE.Scene,
    private colliders: Collider[],
    private host: BlockerHost,
    opts: OutskirtsOpts = {}
  ) {
    this.radius = opts.radius ?? (opts.low ? 2 : 3);
    this.baseSeed = opts.seed ?? BASE_SEED;

    // endless Ghotam Sea east of the quay
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(14000, 26000),
      new THREE.MeshLambertMaterial({ color: 0x1e6a95 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(SEA_X + 7000, -0.12, 0);
    scene.add(sea);

    for (let i = 0; i < RUNNER_IDS.length; i++) {
      const id = RUNNER_IDS[i];
      const def = VEHICLE_DEFS[id];
      const mesh = buildVehicleMesh(id);
      addRider(mesh, id, i + 31);
      mesh.root.visible = false;
      scene.add(mesh.root);
      const audio: TrafficAudio = {
        key: `r${i}`,
        kind: vehicleEngineKind(id) as EngineKind,
        x: 1e9,
        z: 1e9,
        speed: 0,
        top: def.top,
      };
      this.traffic.push(audio);
      this.runners.push({ mesh, top: def.top, wheelR: def.wheelR ?? 0.3, audio, axis: 'x', line: 0, dir: 1, pos: 0, speed: 8, alive: false });
    }
  }

  loadedCount(): number {
    return this.chunks.size;
  }

  update(dt: number, _time: number, px: number, pz: number): void {
    const pcx = Math.floor(px / CHUNK);
    const pcz = Math.floor(pz / CHUNK);
    if (pcx !== this.lastPcx || pcz !== this.lastPcz) {
      const jump = Math.max(Math.abs(pcx - this.lastPcx), Math.abs(pcz - this.lastPcz));
      this.lastPcx = pcx;
      this.lastPcz = pcz;
      this.reconcile(pcx, pcz, jump > 1);
    }
    // build queued chunks (nearest first, a couple per frame)
    let built = 0;
    const t0 = performance.now();
    while (this.queue.length > 0 && built < 2) {
      const q = this.queue.shift()!;
      const key = chunkKey(q.cx, q.cz);
      if (this.chunks.has(key)) continue;
      if (Math.max(Math.abs(q.cx - pcx), Math.abs(q.cz - pcz)) > this.radius) continue;
      this.load(q.cx, q.cz);
      built++;
      if (performance.now() - t0 > 7) break;
    }
    this.updateRunners(dt, px, pz);
  }

  private reconcile(pcx: number, pcz: number, hard: boolean): void {
    const R = this.radius;
    const missing: { cx: number; cz: number; d: number }[] = [];
    for (let dz = -R; dz <= R; dz++) {
      for (let dx = -R; dx <= R; dx++) {
        const cx = pcx + dx;
        const cz = pcz + dz;
        if (!isOutskirtsChunk(cx, cz)) continue;
        if (!this.chunks.has(chunkKey(cx, cz))) missing.push({ cx, cz, d: dx * dx + dz * dz });
      }
    }
    missing.sort((a, b) => a.d - b.d);
    this.queue = missing.map((m) => ({ cx: m.cx, cz: m.cz }));
    // hysteresis: keep one extra ring loaded so pacing along a border doesn't thrash;
    // far jumps (teleports / taxi rides) drop the halo so nothing stale lingers
    const keep = hard ? R : R + 1;
    for (const [key, ch] of Array.from(this.chunks)) {
      if (Math.max(Math.abs(ch.cx - pcx), Math.abs(ch.cz - pcz)) > keep) this.unload(key);
    }
  }

  private load(cx: number, cz: number): void {
    const ch = buildChunk(cx, cz, this.baseSeed);
    this.scene.add(ch.group);
    for (const c of ch.colliders) this.colliders.push(c);
    this.host.addBlockers(ch.colliders);
    this.chunks.set(ch.key, ch);
    this.cards.push(ch.card);
  }

  private unload(key: string): void {
    const ch = this.chunks.get(key);
    if (!ch) return;
    this.chunks.delete(key);
    this.scene.remove(ch.group);
    ch.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) m.geometry.dispose();
    });
    for (const c of ch.colliders) {
      const i = this.colliders.indexOf(c);
      if (i >= 0) this.colliders.splice(i, 1);
    }
    this.host.removeBlockers(ch.colliders);
    const ci = this.cards.indexOf(ch.card);
    if (ci >= 0) this.cards.splice(ci, 1);
  }

  /* ---------- ambient highway traffic ---------- */
  private updateRunners(dt: number, px: number, pz: number): void {
    for (const r of this.runners) {
      if (!r.alive) {
        this.respawnRunner(r, px, pz);
        continue;
      }
      r.pos += r.dir * r.speed * dt;
      const lane = r.line * CHUNK + laneOffset(r.axis, r.dir);
      const wx = r.axis === 'x' ? r.pos : lane;
      const wz = r.axis === 'x' ? lane : r.pos;
      if (wx > SEA_X - 2 || Math.abs(wx - px) > 235 || Math.abs(wz - pz) > 235) {
        this.respawnRunner(r, px, pz);
        continue;
      }
      r.mesh.root.position.set(wx, 0, wz);
      r.mesh.root.rotation.y = r.axis === 'x' ? (r.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : r.dir > 0 ? 0 : Math.PI;
      for (const w of r.mesh.wheels) w.rotation.x += (r.speed * dt) / r.wheelR;
      r.audio.x = wx;
      r.audio.z = wz;
      r.audio.speed = r.speed;
    }
  }

  private respawnRunner(r: Runner, px: number, pz: number): void {
    r.audio.x = 1e9;
    r.audio.z = 1e9;
    r.audio.speed = 0;
    for (let i = 0; i < 14; i++) {
      const axis: 'x' | 'z' = Math.random() < 0.5 ? 'x' : 'z';
      const pAlong = axis === 'x' ? px : pz;
      const pLine = axis === 'x' ? pz : px;
      const line = Math.round(pLine / CHUNK) + Math.floor((Math.random() - 0.5) * 6);
      // grid lines x/z = ±216 and the open sea east of the coast have no road
      if (line === 2 || line === -2 || line > 1) continue;
      const dir = Math.random() < 0.5 ? 1 : -1;
      const pos = pAlong + dir * (165 + Math.random() * 85);
      const lane = line * CHUNK + laneOffset(axis, dir);
      const wx = axis === 'x' ? pos : lane;
      const wz = axis === 'x' ? lane : pos;
      if (wx > SEA_X - 4) continue;
      if (Math.abs(wx) > WORLD.far - 60 || Math.abs(wz) > WORLD.far - 60) continue;
      r.axis = axis;
      r.line = line;
      r.dir = dir;
      r.pos = pos;
      r.speed = Math.max(6, Math.min(r.top * 0.62, 6.5 + Math.random() * 5));
      r.alive = true;
      r.mesh.root.visible = true;
      r.mesh.root.position.set(wx, 0, wz);
      r.mesh.root.rotation.y = axis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : dir > 0 ? 0 : Math.PI;
      r.audio.x = wx;
      r.audio.z = wz;
      r.audio.speed = r.speed;
      return;
    }
  }
}
