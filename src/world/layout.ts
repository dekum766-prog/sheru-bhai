export const WORLD = {
  bound: 218,
  /** Half-extent of the procedural outskirts (the authored city stays inside `bound`). */
  far: 5200,
  chunk: 108, // outskirts chunk size; city box (±216) is exactly 4×4 chunks
  mainHalf: 7, // main road along X spans z in [-7, 7]
  plazaR: 16,
  ringAt: 112, // Ghop Ring Road centre line (spans 105..119)
  ringHalf: 7,
  ringIn: 101.5, // inner city block edge = ring sidewalk start
  ringOut: 122.5, // outer district lots start = outer ring sidewalk end
  lotEnd: 216,
  waterX: 192, // Ghotam sea starts here (east)
};

export interface DistrictDef {
  id: string;
  name: string;
  sub: string;
  emoji: string;
  color: string; // lot tint on the maps
  ring: string; // badge ring colour on the maps
  anchor: [number, number]; // badge position on the full map
  label: [number, number]; // name label position on the full map
  rect: [number, number, number, number]; // [x0, z0, x1, z1]
}

/** Chai Chowk (inner city) + the 12 outer districts of Ghop Ghop City. */
export const DISTRICTS: DistrictDef[] = [
  { id: 'chowk', name: 'CHAI CHOWK', sub: 'Sheru Bhai ka adda', emoji: '🦁', color: '#2e373e', ring: '#ffd76b', anchor: [0, 0], label: [0, 15.1], rect: [-101.5, -101.5, 101.5, 101.5] },
  { id: 'duck', name: 'DUCK CITY', sub: "Doanld Duck · You're fired!", emoji: '🦆', color: '#3a4664', ring: '#ff9a3c', anchor: [-170, -170], label: [-160, -129.5], rect: [-216, -216, -122.5, -122.5] },
  { id: 'nividiya', name: 'NIVIDIYA NAGAR', sub: 'Jensen Bhau · AI ka asli dad', emoji: '🧠', color: '#2c5343', ring: '#76b900', anchor: [-56, -188], label: [-56, -131.5], rect: [-101.5, -216, -10.5, -122.5] },
  { id: 'rocket', name: 'TUSKX ROCKET NAGAR', sub: 'Elon Rusk · Mars pe ghop ghop!', emoji: '🚀', color: '#5a4441', ring: '#ff5a3c', anchor: [76, -186], label: [56, -131.5], rect: [10.5, -216, 101.5, -122.5] },
  { id: 'giga', name: 'TUSKX GIGAFACTORY', sub: 'Elon Rusk · Robo-taxi assembly', emoji: '🏭', color: '#555c66', ring: '#cfd6df', anchor: [170, -189], label: [162, -131.5], rect: [122.5, -216, 192, -122.5] },
  { id: 'mota', name: 'MOTA MAHAL', sub: 'Mota Bhai · Ghop Ghop 6G', emoji: '📡', color: '#6a6046', ring: '#3cc8c0', anchor: [-171, -60], label: [-168, -95.5], rect: [-216, -101.5, -122.5, -10.5] },
  { id: 'bhot', name: 'BHOT MOTA MAHAL', sub: 'Bhot Mota Bhai · Vantara Vatika', emoji: '💍', color: '#4f6647', ring: '#f2a7b8', anchor: [-176, 30], label: [-166, 15.8], rect: [-216, 10.5, -122.5, 101.5] },
  { id: 'sucker', name: 'SUCKERCUCK COLONY', sub: 'Mark Suckercuck · Meta Mohalla', emoji: '👍', color: '#3f4f73', ring: '#5aa9ff', anchor: [-180, 182], label: [-166, 130], rect: [-216, 122.5, -122.5, 216] },
  { id: 'sarkar', name: 'SARKAR CHOWK', sub: 'Modi Zi & Yogi Zi · Vikas karo', emoji: '🏛️', color: '#6b5d42', ring: '#ffb347', anchor: [-56, 193], label: [-56, 127.2], rect: [-101.5, 122.5, -10.5, 216] },
  { id: 'stadium', name: 'GHOP CRICKET STADIUM', sub: '60,000 ghop fans', emoji: '🏏', color: '#3d6644', ring: '#7fe06a', anchor: [56, 171], label: [56, 127.2], rect: [10.5, 122.5, 101.5, 216] },
  { id: 'portN', name: 'GHOTAM PORT', sub: 'CARGO DOCKS · Ghotam Adani', emoji: '⚓', color: '#48545f', ring: '#9fd8f5', anchor: [170, -46], label: [158, -15], rect: [122.5, -101.5, 192, -10.5] },
  { id: 'portS', name: 'GHOTAM PORT', sub: 'WAREHOUSE DOCKS', emoji: '🚢', color: '#48545f', ring: '#9fd8f5', anchor: [170, 50], label: [156, 15], rect: [122.5, 10.5, 192, 101.5] },
  { id: 'portSE', name: 'GHOTAM PORT', sub: 'CONTAINER TERMINAL', emoji: '🏗️', color: '#48545f', ring: '#9fd8f5', anchor: [170, 160], label: [148, 127.2], rect: [122.5, 122.5, 192, 216] },
];

export const RING_ROAD_NAME = 'GHOP RING ROAD';

/** District containing (x, z) — returns null on the ring road. */
export function districtAt(x: number, z: number): DistrictDef | null {
  if (Math.abs(x) <= WORLD.ringOut && Math.abs(z) <= WORLD.ringOut) {
    if (Math.abs(x) <= WORLD.ringIn && Math.abs(z) <= WORLD.ringIn) return DISTRICTS[0];
    return null;
  }
  for (let i = 1; i < DISTRICTS.length; i++) {
    const r = DISTRICTS[i].rect;
    if (x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3]) return DISTRICTS[i];
  }
  return null;
}

export function districtNameAt(x: number, z: number): string {
  return districtAt(x, z)?.name ?? RING_ROAD_NAME;
}

/** Ghotam Port gantry cranes along the quay (x = 186), placed in gaps between container clusters. */
export const CRANES: [number, number][] = [
  [186, -48],
  [186, -24],
  [186, 42],
  [186, 72],
  [186, 150],
  [186, 178],
];

/** Cargo ships moored in the sea (x = 202). */
export const SHIPS: { x: number; z: number; len: number }[] = [
  { x: 202, z: -46, len: 56 },
  { x: 202, z: 50, len: 56 },
  { x: 202, z: 150, len: 56 },
];

/** Points of interest — single source of truth for positions used by city + missions. */
export const POI = {
  spawn: { x: -3.6, z: 3.8, yaw: 2.35 },
  tapri: { x: 7.9, z: -6.0 },
  tapriFront: { x: 5.9, z: -6.0 },
  papaJack: { x: 8.75, z: -6.2 },
  oggy: { x: 3.2, z: -3.0 },
  bike: { x: -1.6, z: 5.6, yaw: Math.PI / 2 - 0.15 },
  sharma: { x: -12.4, z: 8.2, yaw: 1.2 },
  parkedAuto: { x: -14.5, z: 5.2, yaw: 2.1 },
  portGate: { x: 88, z: 0 },
  portDeliver: { x: 84.2, z: 0.5 },
  portCustomer: { x: 83.6, z: 2.6, yaw: -Math.PI / 2 },
  goons: [
    { x: -4.4, z: -9.4 },
    { x: -7.8, z: -7.2 },
    { x: -6.2, z: -11.6 },
  ],
  streetGoons: [
    { x: 28, z: 5.4 },
    { x: 50, z: -5.4 },
    { x: 74, z: 5.2 },
    { x: -30, z: 5.4 },
    { x: -56, z: -5.4 },
    { x: 5.4, z: 34 },
    { x: -5.4, z: -42 },
    // outer districts
    { x: -140, z: -140 }, // Duck City
    { x: -42, z: -140 }, // Nividiya Nagar
    { x: 48, z: -132 }, // TuskX Rocket Nagar
    { x: 142, z: -126 }, // TuskX Gigafactory
    { x: -146, z: -40 }, // Mota Mahal
    { x: -134, z: 82 }, // Bhot Mota Mahal
    { x: -144, z: 140 }, // Suckercuck Colony
    { x: -38, z: 140 }, // Sarkar Chowk
    { x: 64, z: 134 }, // Ghop Cricket Stadium
    { x: 150, z: -30 }, // Ghotam Port · Cargo Docks
    { x: 150, z: 52 }, // Ghotam Port · Warehouse Docks
    { x: 144, z: 170 }, // Ghotam Port · Container Terminal
  ],
  bulldozer: { x: -9.6, z: -10.4, yaw: -0.65 },
};

export const HOARDINGS: { kind: 'mota' | 'nividiya' | 'tuskx' | 'duck' | 'bank'; x: number; z: number; rot: number }[] = [
  { kind: 'mota', x: -17.5, z: -17.5, rot: Math.PI / 4 },
  { kind: 'nividiya', x: 17.5, z: -17.5, rot: -Math.PI / 4 },
  { kind: 'duck', x: 17.5, z: 17.5, rot: (-3 * Math.PI) / 4 },
  { kind: 'bank', x: -17.5, z: 17.5, rot: (3 * Math.PI) / 4 },
  { kind: 'tuskx', x: 46, z: 9.2, rot: Math.PI },
  { kind: 'bank', x: -50, z: -9.2, rot: 0 },
];
