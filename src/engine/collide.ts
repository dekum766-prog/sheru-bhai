export interface Collider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export function clamp(v: number, a: number, b: number): number {
  return v < a ? a : v > b ? b : v;
}

/** Frame-rate independent exponential smoothing. */
export function damp(cur: number, target: number, lambda: number, dt: number): number {
  return cur + (target - cur) * (1 - Math.exp(-lambda * dt));
}

export function lerpAngle(a: number, b: number, t: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export function dampAngle(cur: number, target: number, lambda: number, dt: number): number {
  let d = (target - cur) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return cur + d * (1 - Math.exp(-lambda * dt));
}

export function dist2D(ax: number, az: number, bx: number, bz: number): number {
  const dx = ax - bx;
  const dz = az - bz;
  return Math.sqrt(dx * dx + dz * dz);
}

/**
 * Pushes a circle out of every collider it overlaps.
 * Returns true if any collision happened.
 */
export function resolveCircle(pos: { x: number; z: number }, r: number, cols: Collider[]): boolean {
  let hit = false;
  for (let i = 0; i < cols.length; i++) {
    const c = cols[i];
    const nx = clamp(pos.x, c.minX, c.maxX);
    const nz = clamp(pos.z, c.minZ, c.maxZ);
    const dx = pos.x - nx;
    const dz = pos.z - nz;
    const d2 = dx * dx + dz * dz;
    if (d2 >= r * r) continue;
    hit = true;
    if (d2 > 1e-6) {
      const d = Math.sqrt(d2);
      const push = r - d;
      pos.x += (dx / d) * push;
      pos.z += (dz / d) * push;
    } else {
      // circle center is inside the rectangle: exit via nearest edge
      const pl = pos.x - c.minX;
      const pr = c.maxX - pos.x;
      const pt = pos.z - c.minZ;
      const pb = c.maxZ - pos.z;
      const m = Math.min(pl, pr, pt, pb);
      if (m === pl) pos.x = c.minX - r;
      else if (m === pr) pos.x = c.maxX + r;
      else if (m === pt) pos.z = c.minZ - r;
      else pos.z = c.maxZ + r;
    }
  }
  return hit;
}

/** 2D ray (origin + t*dir, t in [0, maxT]) vs AABB. Returns entry t or Infinity. */
export function rayAABB(ox: number, oz: number, dx: number, dz: number, c: Collider, maxT: number): number {
  let t0 = 0;
  let t1 = maxT;
  if (Math.abs(dx) < 1e-8) {
    if (ox < c.minX || ox > c.maxX) return Infinity;
  } else {
    let a = (c.minX - ox) / dx;
    let b = (c.maxX - ox) / dx;
    if (a > b) {
      const s = a;
      a = b;
      b = s;
    }
    if (a > t0) t0 = a;
    if (b < t1) t1 = b;
    if (t0 > t1) return Infinity;
  }
  if (Math.abs(dz) < 1e-8) {
    if (oz < c.minZ || oz > c.maxZ) return Infinity;
  } else {
    let a = (c.minZ - oz) / dz;
    let b = (c.maxZ - oz) / dz;
    if (a > b) {
      const s = a;
      a = b;
      b = s;
    }
    if (a > t0) t0 = a;
    if (b < t1) t1 = b;
    if (t0 > t1) return Infinity;
  }
  return t0;
}

/** 3D ray (unit dir) vs sphere. Returns nearest t >= 0 or Infinity. */
export function raySphere(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  cx: number,
  cy: number,
  cz: number,
  r: number
): number {
  const mx = ox - cx;
  const my = oy - cy;
  const mz = oz - cz;
  const b = mx * dx + my * dy + mz * dz;
  const c = mx * mx + my * my + mz * mz - r * r;
  if (c > 0 && b > 0) return Infinity;
  const disc = b * b - c;
  if (disc < 0) return Infinity;
  const t = -b - Math.sqrt(disc);
  return t < 0 ? 0 : t;
}

/** 2D ray vs circle (nearest t >= 0 up to maxT), Infinity on miss. */
export function rayCircle(
  ox: number,
  oz: number,
  dx: number,
  dz: number,
  cx: number,
  cz: number,
  r: number,
  maxT: number
): number {
  const mx = ox - cx;
  const mz = oz - cz;
  const b = mx * dx + mz * dz;
  const c = mx * mx + mz * mz - r * r;
  if (c > 0 && b > 0) return Infinity;
  const disc = b * b - c;
  if (disc < 0) return Infinity;
  const t = -b - Math.sqrt(disc);
  if (t < 0) return 0;
  return t <= maxT ? t : Infinity;
}
