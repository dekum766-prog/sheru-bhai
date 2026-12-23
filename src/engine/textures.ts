import * as THREE from 'three';

export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas2d(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function toTex(c: HTMLCanvasElement, repeat = false): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  return t;
}

export function makeGradientMap(): THREE.DataTexture {
  const data = new Uint8Array([72, 132, 198, 255]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

export function makeSkyTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas2d(64, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#27489e');
  g.addColorStop(0.3, '#6b7fd2');
  g.addColorStop(0.48, '#f09c5e');
  g.addColorStop(0.6, '#ffd08a');
  g.addColorStop(0.78, '#ffb877');
  g.addColorStop(1, '#e08a52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 512);
  const t = toTex(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

export function makeGlowTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas2d(128, 128);
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,240,1)');
  g.addColorStop(0.25, 'rgba(255,235,180,0.75)');
  g.addColorStop(0.6, 'rgba(255,190,110,0.25)');
  g.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return toTex(c);
}

/* ============================ GROUND MAP ============================ */
export const GROUND_WORLD = 480; // world spans -240..240 (sea east of x = 192)
const GS = 2048;
const S = GS / GROUND_WORLD; // px per metre
const P = (v: number) => (v + GROUND_WORLD / 2) * S;
const SEA_X = 192;

export function makeGroundTexture(): THREE.CanvasTexture {
  const [c, ctx] = canvas2d(GS, GS);
  const R = rng(77);
  const rectW = (x0: number, z0: number, x1: number, z1: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.fillRect(P(x0), P(z0), (x1 - x0) * S, (z1 - z0) * S);
  };
  const discW = (x: number, z: number, r: number, fill: string, rz = r) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(P(x), P(z), r * S, rz * S, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  // dusty base
  rectW(-240, -240, 240, 240, '#c9a97f');
  for (let i = 0; i < 20000; i++) {
    ctx.fillStyle = R() < 0.5 ? 'rgba(90,60,30,0.06)' : 'rgba(255,240,210,0.06)';
    const s = 1 + R() * 3;
    ctx.fillRect(R() * GS, R() * GS, s, s);
  }

  /* ---- outer district ground pads ---- */
  // Duck City (NW)
  rectW(-216, -216, -122.5, -122.5, '#39415c');
  rectW(-190, -190, -150, -150, '#4a5578');
  discW(-140, -198, 7, '#2a6f97');
  ctx.strokeStyle = '#7fb8d8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(P(-140), P(-198), 7 * S, 0, Math.PI * 2);
  ctx.stroke();

  // Nividiya Nagar (N-mid-west)
  rectW(-101.5, -216, -10.5, -122.5, '#4f7d4a');
  rectW(-66, -150, -46, -122.5, '#8d8a80');
  rectW(-80, -176, -32, -150, '#8d8a80');
  rectW(-79, -186, -33, -176, '#123326');

  // TuskX Rocket Nagar (N-mid-east)
  rectW(10.5, -216, 101.5, -122.5, '#6f757d');
  discW(76, -186, 15, '#8a9098');
  ctx.strokeStyle = '#ffd93d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(P(76), P(-186), 14 * S, 0, Math.PI * 2);
  ctx.stroke();
  rectW(13, -204, 53, -176, '#7c828a');
  rectW(12, -169, 42, -137, '#62686f');

  // TuskX Gigafactory (NE)
  rectW(122.5, -216, SEA_X, -122.5, '#848a91');
  rectW(129, -208, 191, -170, '#747a82');
  rectW(123.5, -164, 131.5, -132, '#9aa0a8');
  discW(158, -145, 20.5, '#343941', 18.5);
  discW(158, -145, 15, '#5a8f52', 13.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([2.2 * S, 2.2 * S]);
  ctx.beginPath();
  ctx.ellipse(P(158), P(-145), 17.75 * S, 16 * S, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Mota Mahal (W-mid-north)
  rectW(-216, -101.5, -122.5, -10.5, '#cbb88f');
  rectW(-192, -78, -150, -42, '#b9a67e');
  rectW(-151, -80, -125, -40, '#ddcaa2');
  discW(-143, -48, 3.4, '#8fd0e6');
  discW(-143, -72, 3.4, '#8fd0e6');

  // Bhot Mota Mahal / Vantara Vatika (W-mid-south)
  rectW(-216, 10.5, -122.5, 101.5, '#5f8a50');
  rectW(-200, 14, -140, 52, '#e3cfa8');
  rectW(-174, 52, -166, 60, '#e3cfa8');
  discW(-170, 78, 20, '#4a7a44');
  discW(-186, 88, 4.5, '#2a6f97');

  // Suckercuck Colony / Meta Mohalla (SW)
  rectW(-216, 122.5, -122.5, 216, '#8b95a1');
  discW(-160, 160, 20, '#2f6fd6');
  discW(-160, 160, 9, '#4a86ea');
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(P(-160), P(160), 15 * S, 0, Math.PI * 2);
  ctx.stroke();

  // Sarkar Chowk (S-mid-west)
  rectW(-101.5, 122.5, -10.5, 216, '#b9a37a');
  rectW(-80, 130, -32, 172, '#cdb78a');
  rectW(-25, 138, -12, 168, '#d9c56a');
  ctx.fillStyle = '#1b1b1b';
  for (let z = 140; z < 168; z += 4) {
    ctx.save();
    ctx.translate(P(-25), P(z));
    ctx.rotate(-0.5);
    ctx.fillRect(0, 0, 0.7 * S, 5 * S);
    ctx.restore();
  }
  rectW(-86, 180, -26, 208, '#d3c096');

  // Ghop Cricket Stadium (S-mid-east)
  rectW(10.5, 122.5, 101.5, 216, '#4f8a4f');
  discW(56, 171, 36, '#62a85c', 29.5);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(P(56), P(171), 35 * S, 28.5 * S, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let x = 22; x < 92; x += 8) {
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fillRect(P(x), P(138), 4 * S, 66 * S);
  }
  ctx.restore();
  rectW(54.4, 163.5, 57.6, 178.5, '#d9b877');
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(P(54.4), P(166.5));
  ctx.lineTo(P(57.6), P(166.5));
  ctx.moveTo(P(54.4), P(175.5));
  ctx.lineTo(P(57.6), P(175.5));
  ctx.stroke();

  // Ghotam Port lots (E)
  rectW(122.5, -101.5, SEA_X, -10.5, '#b8b5aa');
  rectW(122.5, 10.5, SEA_X, 101.5, '#b8b5aa');
  rectW(122.5, 122.5, SEA_X, 216, '#b8b5aa');
  rectW(148, -96, 151, -16, '#a5a298');
  rectW(148, 16, 151, 96, '#a5a298');
  rectW(146, 126, 149, 212, '#a5a298');

  // sidewalk bands
  const sidewalk = (x0: number, z0: number, x1: number, z1: number) => {
    ctx.fillStyle = '#ddc9a2';
    ctx.fillRect(P(x0), P(z0), (x1 - x0) * S, (z1 - z0) * S);
    ctx.strokeStyle = 'rgba(120,90,60,0.28)';
    ctx.lineWidth = 1.5;
    const horiz = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    if (horiz) {
      for (let x = Math.ceil(x0 / 2) * 2; x < x1; x += 2) {
        ctx.beginPath();
        ctx.moveTo(P(x), P(z0));
        ctx.lineTo(P(x), P(z1));
        ctx.stroke();
      }
    } else {
      for (let z = Math.ceil(z0 / 2) * 2; z < z1; z += 2) {
        ctx.beginPath();
        ctx.moveTo(P(x0), P(z));
        ctx.lineTo(P(x1), P(z));
        ctx.stroke();
      }
    }
  };
  // main road sidewalks
  sidewalk(-240, 7, SEA_X, 10.5);
  sidewalk(-240, -10.5, SEA_X, -7);
  sidewalk(6, -240, 9.5, 240);
  sidewalk(-9.5, -240, -6, 240);
  // ring road sidewalks
  sidewalk(-240, 101.5, SEA_X, 105);
  sidewalk(-240, 119, SEA_X, 122.5);
  sidewalk(-240, -105, SEA_X, -101.5);
  sidewalk(-240, -122.5, SEA_X, -119);
  sidewalk(101.5, -240, 105, 240);
  sidewalk(119, -240, 122.5, 240);
  sidewalk(-105, -240, -101.5, 240);
  sidewalk(-122.5, -240, -119, 240);

  // sea (east, x 192..240)
  const wg = ctx.createLinearGradient(P(SEA_X), 0, P(240), 0);
  wg.addColorStop(0, '#2f82ad');
  wg.addColorStop(0.45, '#227099');
  wg.addColorStop(1, '#174f78');
  ctx.fillStyle = wg;
  ctx.fillRect(P(SEA_X), 0, GS - P(SEA_X), GS);
  for (let i = 0; i < 320; i++) {
    const wz = -240 + R() * 480;
    const wx = SEA_X + 1.4 + R() * 45;
    const len = 2 + R() * 7;
    ctx.strokeStyle = R() < 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(8,36,64,0.25)';
    ctx.lineWidth = 1.5 + R() * 1.5;
    ctx.beginPath();
    ctx.moveTo(P(wx), P(wz));
    ctx.quadraticCurveTo(P(wx + len / 2), P(wz - 0.8), P(wx + len), P(wz));
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(232,247,255,0.6)';
  ctx.fillRect(P(SEA_X), 0, 1.3 * S, GS);
  // quay strip along the sea edge
  rectW(190, -240, SEA_X, 240, '#d9d6cc');
  rectW(190, -240, 190.5, 240, '#b0aca0');

  // roads
  const road = (x0: number, z0: number, x1: number, z1: number) => {
    ctx.fillStyle = '#3f434c';
    ctx.fillRect(P(x0), P(z0), (x1 - x0) * S, (z1 - z0) * S);
    const area = (x1 - x0) * (z1 - z0);
    const n = Math.round(area * 0.62);
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = R() < 0.5 ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.045)';
      const s = 1 + R() * 2.5;
      ctx.fillRect(P(x0) + R() * (x1 - x0) * S, P(z0) + R() * (z1 - z0) * S, s, s);
    }
  };
  // Ghop Ring Road
  road(-240, 105, SEA_X, 119);
  road(-240, -119, SEA_X, -105);
  road(105, -240, 119, 240);
  road(-119, -240, -105, 240);
  // main roads
  road(-240, -7, SEA_X, 7);
  road(-6, -240, 6, 240);

  // curbs
  ctx.fillStyle = '#efdfc0';
  ctx.fillRect(P(-240), P(7) - 3, (SEA_X + 240) * S, 4);
  ctx.fillRect(P(-240), P(-7) - 1, (SEA_X + 240) * S, 4);
  ctx.fillRect(P(-240), P(105) - 3, (SEA_X + 240) * S, 4);
  ctx.fillRect(P(-240), P(119) - 1, (SEA_X + 240) * S, 4);
  ctx.fillRect(P(-240), P(-119) - 3, (SEA_X + 240) * S, 4);
  ctx.fillRect(P(-240), P(-105) - 1, (SEA_X + 240) * S, 4);
  for (const x of [-119, -105, 105, 119]) ctx.fillRect(P(x) - 2, -3, 4, GS + 6);
  ctx.fillRect(P(6) - 3, -3, 4, GS + 6);
  ctx.fillRect(P(-6) - 1, -3, 4, GS + 6);

  // lane dashes
  ctx.fillStyle = 'rgba(255,215,107,0.9)';
  for (let x = -236; x < 190; x += 6) {
    if (Math.abs(x) < 17 || Math.abs(Math.abs(x) - 112) < 8) continue;
    ctx.fillRect(P(x), P(-0.18), 3 * S, 0.36 * S);
  }
  for (let z = -236; z < 236; z += 6) {
    if (Math.abs(z) < 17 || Math.abs(Math.abs(z) - 112) < 8) continue;
    ctx.fillRect(P(-0.18), P(z), 0.36 * S, 3 * S);
  }
  for (const rz of [-112, 112]) {
    for (let x = -236; x < 190; x += 6) {
      if (Math.abs(x) < 9 || Math.abs(Math.abs(x) - 112) < 9) continue;
      ctx.fillRect(P(x), P(rz - 0.18), 3 * S, 0.36 * S);
    }
  }
  for (const rx of [-112, 112]) {
    for (let z = -236; z < 236; z += 6) {
      if (Math.abs(z) < 9 || Math.abs(Math.abs(z) - 112) < 9) continue;
      ctx.fillRect(P(rx - 0.18), P(z), 0.36 * S, 3 * S);
    }
  }

  // zebra crossings
  const zebraMain = (x0: number) => {
    ctx.fillStyle = 'rgba(245,240,225,0.9)';
    for (let z = -6.1; z < 6; z += 1.45) ctx.fillRect(P(x0), P(z), 3.6 * S, 0.75 * S);
  };
  const zebraCross = (z0: number) => {
    ctx.fillStyle = 'rgba(245,240,225,0.9)';
    for (let x = -5.1; x < 5; x += 1.45) ctx.fillRect(P(x), P(z0), 0.75 * S, 3.6 * S);
  };
  zebraMain(11.2);
  zebraMain(-14.8);
  zebraCross(11.2);
  zebraCross(-14.8);

  // plaza
  const cx = P(0);
  const cy = P(0);
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 16 * S);
  g.addColorStop(0, '#e6bb82');
  g.addColorStop(1, '#cc9359');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 16 * S, 0, Math.PI * 2);
  ctx.fill();
  // petals
  ctx.strokeStyle = 'rgba(240,205,150,0.85)';
  ctx.lineWidth = 0.42 * S;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 5.6 * S, cy + Math.sin(a) * 5.6 * S);
    ctx.lineTo(cx + Math.cos(a) * 11.4 * S, cy + Math.sin(a) * 11.4 * S);
    ctx.stroke();
  }
  // rings
  ctx.strokeStyle = 'rgba(165,110,60,0.55)';
  ctx.lineWidth = 0.5 * S;
  for (const r of [5.2, 11.6, 15.5]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r * S, 0, Math.PI * 2);
    ctx.stroke();
  }
  // center medallion
  ctx.fillStyle = '#efcb92';
  ctx.beginPath();
  ctx.arc(cx, cy, 5 * S, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b07a41';
  ctx.lineWidth = 0.45 * S;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,201,60,0.9)';
  ctx.beginPath();
  ctx.arc(cx, cy, 2.1 * S, 0, Math.PI * 2);
  ctx.fill();
  // marigold dots
  ctx.fillStyle = '#ff922e';
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 13.9 * S, cy + Math.sin(a) * 13.9 * S, 0.45 * S, 0, Math.PI * 2);
    ctx.fill();
  }

  const t = toTex(c);
  t.anisotropy = 8;
  return t;
}

/* ============================ FACADES ============================ */
export const WALL_COLORS = [
  '#e07a5f', '#e9b44c', '#3ea391', '#d9779f', '#7fb3d5', '#efe0c2',
  '#9bc48d', '#b48ecb', '#c96f4a', '#a8c256', '#f2a65a', '#6fb3a0',
];

export function makeFacadeTexture(wall: string, seed: number): THREE.CanvasTexture {
  const R = rng(seed);
  const [c, ctx] = canvas2d(160, 160);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 160, 160);

  // subtle vertical shade
  const g = ctx.createLinearGradient(0, 0, 0, 160);
  g.addColorStop(0, 'rgba(255,255,255,0.14)');
  g.addColorStop(0.6, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 160, 160);

  // floor band
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(0, 154, 160, 6);
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.fillRect(0, 0, 160, 2);

  const drawWindow = (x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = '#3a2d24';
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    const lit = R() < 0.45;
    if (lit) {
      const wg = ctx.createLinearGradient(0, y, 0, y + h);
      wg.addColorStop(0, '#ffe2a0');
      wg.addColorStop(1, '#f0a94e');
      ctx.fillStyle = wg;
    } else {
      ctx.fillStyle = '#25313d';
    }
    ctx.fillRect(x, y, w, h);
    if (!lit) {
      ctx.fillStyle = 'rgba(160,200,230,0.16)';
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.65);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + h * 0.3);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#3a2d24';
    ctx.fillRect(x + w / 2 - 1, y, 2, h);
    ctx.fillRect(x, y + h / 2 - 1, w, 2);
    // sill
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(x - 5, y + h + 3, w + 10, 3);
  };

  drawWindow(26, 26, 36, 64);
  drawWindow(98, 26, 36, 64);

  if (R() < 0.5) {
    // balcony rail
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(14, 104, 132, 22);
    ctx.strokeStyle = 'rgba(40,28,20,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, 104);
    ctx.lineTo(146, 104);
    ctx.stroke();
    for (let x = 18; x <= 142; x += 9) {
      ctx.beginPath();
      ctx.moveTo(x, 104);
      ctx.lineTo(x, 126);
      ctx.stroke();
    }
  }
  if (R() < 0.45) {
    // AC unit
    const ax = R() < 0.5 ? 66 : 10;
    ctx.fillStyle = '#cfd4d8';
    ctx.fillRect(ax, 112, 22, 16);
    ctx.fillStyle = '#8f979c';
    for (let i = 0; i < 4; i++) ctx.fillRect(ax + 2, 114 + i * 3.5, 18, 1.5);
  }
  return toTex(c, true);
}

/* ============================ TEXT HELPERS ============================ */
function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  size: number,
  fill: string,
  opts: { stroke?: string; lw?: number; weight?: number; font?: string; align?: CanvasTextAlign } = {}
): void {
  const weight = opts.weight ?? 900;
  const font = opts.font ?? "Impact, 'Arial Black', 'Segoe UI', sans-serif";
  ctx.textAlign = opts.align ?? 'center';
  ctx.textBaseline = 'middle';
  let s = size;
  do {
    ctx.font = `${weight} ${s}px ${font}`;
    s -= 4;
  } while (ctx.measureText(text).width > maxWidth && s > 18);
  if (opts.stroke) {
    ctx.lineJoin = 'round';
    ctx.lineWidth = opts.lw ?? 10;
    ctx.strokeStyle = opts.stroke;
    ctx.strokeText(text, x, y);
  }
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
}

/* ============================ BILLBOARDS ============================ */
export type BillboardKind =
  | 'mota'
  | 'nividiya'
  | 'tuskx'
  | 'duck'
  | 'bank'
  | 'tapri'
  | 'port'
  | 'bulldozer'
  | 'sarkar'
  | 'suckercuck'
  | 'bhotmota'
  | 'stadium';

export function makeBillboardTexture(kind: BillboardKind): THREE.CanvasTexture {
  const [c, ctx] = canvas2d(1024, 512);
  const R = rng(kind.length * 991 + 5);

  switch (kind) {
    case 'mota': {
      const g = ctx.createLinearGradient(0, 0, 1024, 512);
      g.addColorStop(0, '#0e8f9c');
      g.addColorStop(1, '#12b3a6');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      // yellow rays
      ctx.save();
      ctx.translate(760, 260);
      ctx.fillStyle = 'rgba(255,214,64,0.85)';
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(360, -34);
        ctx.lineTo(360, 34);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      // cartoon face
      ctx.fillStyle = '#17323a';
      ctx.beginPath();
      ctx.arc(790, 232, 128, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f2c9a0';
      ctx.beginPath();
      ctx.arc(790, 232, 112, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1d1d1d';
      ctx.beginPath();
      ctx.ellipse(790, 292, 74, 30, 0, 0, Math.PI * 2);
      ctx.fill(); // mustache
      ctx.fillStyle = '#f2c9a0';
      ctx.beginPath();
      ctx.arc(790, 274, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1d1d1d';
      ctx.fillRect(700, 196, 180, 30);
      ctx.fillStyle = '#f2c9a0';
      ctx.fillRect(714, 206, 62, 22);
      ctx.fillRect(804, 206, 62, 22);
      ctx.fillStyle = '#17323a';
      ctx.fillRect(718, 210, 24, 14);
      ctx.fillRect(838, 210, 24, 14);
      fitText(ctx, 'MOTA TELECOM', 380, 180, 680, 128, '#ffd93d', { stroke: '#0a3a40', lw: 18 });
      fitText(ctx, 'GHOP GHOP 6G — SABSE TEZ, SABSE GHOP!', 430, 300, 660, 46, '#ffffff', { stroke: '#0a3a40', lw: 8 });
      fitText(ctx, 'MOTA BHAI KE LIYE SAB KUCH GHOP', 430, 388, 640, 36, '#d8fff9', { weight: 800, font: "'Segoe UI', sans-serif" });
      // signal tower
      ctx.strokeStyle = '#ffd93d';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.moveTo(120, 460);
      ctx.lineTo(190, 330);
      ctx.lineTo(260, 460);
      ctx.moveTo(140, 420);
      ctx.lineTo(240, 420);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(190, 316, 30, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(190, 316, 54, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      break;
    }
    case 'nividiya': {
      ctx.fillStyle = '#0c1a0f';
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 60; i++) {
        ctx.fillStyle = `rgba(118,185,0,${0.05 + R() * 0.1})`;
        ctx.fillRect(R() * 1024, R() * 512, 2 + R() * 5, 2 + R() * 5);
      }
      ctx.fillStyle = '#76b900';
      ctx.fillRect(50, 60, 150, 150);
      fitText(ctx, 'N', 125, 138, 130, 130, '#0c1a0f', { font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'NIVIDIYA', 620, 140, 700, 150, '#76b900', { stroke: '#04120a', lw: 14 });
      fitText(ctx, 'AI KA ASLI DAD', 620, 286, 700, 86, '#ffffff', { stroke: '#04120a', lw: 10 });
      fitText(ctx, 'vada-pav shaped chips • 100% ghop', 620, 378, 720, 36, '#b9e37f', { weight: 800, font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'The more you buy, the more you save, beta.', 512, 458, 900, 34, '#e9ffd0', { weight: 700, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'tuskx': {
      ctx.fillStyle = '#0e1018';
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 120; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.25 + R() * 0.6})`;
        ctx.fillRect(R() * 1024, R() * 512, 2.2, 2.2);
      }
      // rocket
      ctx.save();
      ctx.translate(160, 250);
      ctx.rotate(-0.5);
      ctx.fillStyle = '#f4f4f4';
      ctx.beginPath();
      ctx.ellipse(0, 0, 42, 130, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e33b2e';
      ctx.beginPath();
      ctx.moveTo(-42, -80);
      ctx.quadraticCurveTo(0, -190, 42, -80);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e33b2e';
      ctx.beginPath();
      ctx.moveTo(-40, 70);
      ctx.lineTo(-86, 150);
      ctx.lineTo(-36, 120);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(40, 70);
      ctx.lineTo(86, 150);
      ctx.lineTo(36, 120);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#7fd4ff';
      ctx.beginPath();
      ctx.arc(0, -20, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffb02e';
      ctx.beginPath();
      ctx.moveTo(-26, 128);
      ctx.quadraticCurveTo(0, 250, 26, 128);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      fitText(ctx, 'TUSKX', 650, 150, 620, 170, '#ffffff', { stroke: '#3d4a5c', lw: 14 });
      fitText(ctx, 'MARS PE GHOP GHOP!', 650, 300, 660, 78, '#ff8a2a', { stroke: '#2a1200', lw: 10 });
      fitText(ctx, 'Book your seat: sirf 1 Ĝ$ · 3AM launch', 650, 392, 640, 34, '#9fd8ff', { weight: 800, font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'ELON RUSK APPROVED (he posted it himself)', 512, 462, 880, 28, '#c9c9d6', { weight: 700, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'duck': {
      ctx.fillStyle = '#12234a';
      ctx.fillRect(0, 0, 1024, 512);
      ctx.strokeStyle = '#e8b53a';
      ctx.lineWidth = 14;
      ctx.strokeRect(18, 18, 988, 476);
      // duck head
      ctx.fillStyle = '#ffb02e';
      ctx.beginPath();
      ctx.arc(160, 250, 96, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f5d76e';
      ctx.beginPath();
      ctx.ellipse(180, 170, 100, 46, -0.25, 0, Math.PI * 2);
      ctx.fill(); // swoop
      ctx.fillStyle = '#ff8a1f';
      ctx.beginPath();
      ctx.ellipse(252, 270, 54, 26, 0.1, 0, Math.PI * 2);
      ctx.fill(); // beak
      ctx.fillStyle = '#14161a';
      ctx.fillRect(136, 212, 30, 26);
      ctx.fillRect(190, 206, 30, 26);
      fitText(ctx, 'DUCK TOWER', 650, 150, 660, 130, '#f2c14e', { stroke: '#0a1226', lw: 16 });
      fitText(ctx, "YOU'RE FIRED!", 650, 286, 600, 82, '#ffffff', { stroke: '#0a1226', lw: 10 });
      fitText(ctx, 'Make the Pond Great Again', 650, 384, 640, 40, '#ffd98a', { weight: 800, font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'Penthouse · wall included · pond not included', 512, 460, 860, 28, '#9fb6e6', { weight: 700, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'bank': {
      ctx.fillStyle = '#4c1d6e';
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = 'rgba(255,201,60,0.14)';
      for (let i = -2; i < 8; i++) {
        ctx.save();
        ctx.translate(i * 170, 0);
        ctx.rotate(0.35);
        ctx.fillRect(0, -100, 52, 800);
        ctx.restore();
      }
      ctx.fillStyle = '#ffc93c';
      ctx.beginPath();
      ctx.arc(130, 250, 86, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#8a5a08';
      ctx.lineWidth = 8;
      ctx.stroke();
      fitText(ctx, 'Ĝ$', 130, 258, 120, 92, '#5b3200', { font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'GHOP GHOP BANK', 600, 160, 760, 118, '#ffd93d', { stroke: '#2e1047', lw: 16 });
      fitText(ctx, '100% BIG BOSS TRUSTED', 600, 296, 720, 64, '#ffffff', { stroke: '#2e1047', lw: 10 });
      fitText(ctx, 'Aapka ghop, hamara ghop.', 600, 392, 620, 40, '#ffe9a8', { weight: 800, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'tapri': {
      const g = ctx.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, '#43290f');
      g.addColorStop(1, '#2a1708');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.strokeStyle = '#ffc93c';
      ctx.lineWidth = 16;
      ctx.strokeRect(14, 14, 996, 484);
      fitText(ctx, 'PAPA JACK CHAI', 512, 180, 900, 150, '#ffcf4a', { stroke: '#190c02', lw: 18 });
      fitText(ctx, '9 LIVES · 1 TASTE', 512, 344, 820, 84, '#ffffff', { stroke: '#190c02', lw: 12 });
      fitText(ctx, '☕ kadak · ghop ghop special ☕', 512, 448, 760, 38, '#ffb877', { weight: 800, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'port': {
      ctx.fillStyle = '#0b3f66';
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      for (let i = 0; i < 9; i++) ctx.fillRect(0, 60 + i * 52, 1024, 20);
      fitText(ctx, 'GHOTAM PORT', 512, 190, 920, 150, '#ffffff', { stroke: '#041e33', lw: 16 });
      fitText(ctx, 'EVERYTHING FROM LIGHTHOUSE TO LOO', 512, 340, 900, 56, '#ffd93d', { stroke: '#041e33', lw: 10 });
      fitText(ctx, 'GHOP GHOP CITY KA GATEWAY', 512, 438, 700, 40, '#a8dcff', { weight: 800, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'bulldozer': {
      ctx.fillStyle = '#ffd93d';
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = '#1b1b1b';
      for (let i = 0; i < 14; i++) {
        ctx.save();
        ctx.translate(i * 84 - 40, -60);
        ctx.rotate(-0.5);
        ctx.fillRect(0, 0, 34, 700);
        ctx.restore();
      }
      ctx.fillStyle = '#ffd93d';
      ctx.fillRect(70, 120, 884, 272);
      ctx.strokeStyle = '#1b1b1b';
      ctx.lineWidth = 12;
      ctx.strokeRect(70, 120, 884, 272);
      fitText(ctx, 'BULLDOZER CHOWK', 512, 214, 820, 112, '#1b1b1b');
      fitText(ctx, 'YOGI ZI KE ASHIRWAD SE', 512, 330, 760, 58, '#c81e1e');
      break;
    }
    case 'sarkar': {
      ctx.fillStyle = '#efe3c8';
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = '#ff9933';
      ctx.fillRect(0, 0, 1024, 62);
      ctx.fillStyle = '#138808';
      ctx.fillRect(0, 450, 1024, 62);
      // chakra
      ctx.strokeStyle = '#1b3a6b';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(112, 256, 56, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(112, 256);
        ctx.lineTo(112 + Math.cos(a) * 56, 256 + Math.sin(a) * 56);
        ctx.lineWidth = 4;
        ctx.stroke();
      }
      fitText(ctx, 'SARKAR CHOWK', 590, 150, 760, 140, '#1b3a6b', { stroke: '#ffffff', lw: 14 });
      fitText(ctx, 'MODI ZI & YOGI ZI', 590, 286, 740, 74, '#c81e1e', { stroke: '#ffffff', lw: 10 });
      fitText(ctx, 'VIKAS KARO, GHOP KARO!', 590, 386, 760, 50, '#0d5c2f', { weight: 900, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'suckercuck': {
      const g = ctx.createLinearGradient(0, 0, 1024, 512);
      g.addColorStop(0, '#1877f2');
      g.addColorStop(1, '#0d55c4');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      for (let i = 0; i < 8; i++) ctx.beginPath(), ctx.arc(60 + i * 150, i % 2 ? 440 : 70, 90 + (i % 3) * 24, 0, Math.PI * 2), ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(112, 250, 78, 0, Math.PI * 2);
      ctx.fill();
      fitText(ctx, 'f', 112, 256, 140, 150, '#1877f2', { font: "Georgia, 'Times New Roman', serif" });
      fitText(ctx, 'GHOP BOOK', 610, 150, 720, 140, '#ffffff', { stroke: '#0b3d8a', lw: 14 });
      fitText(ctx, 'SUCKERCUCK META MOHALLA', 620, 290, 720, 58, '#ffffff', { stroke: '#0b3d8a', lw: 10 });
      fitText(ctx, 'CONNECT THE GHOP', 620, 384, 640, 48, '#cfe4ff', { weight: 900, font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'move fast and break your feed', 512, 462, 760, 30, '#dbe9ff', { weight: 700, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'bhotmota': {
      const g = ctx.createLinearGradient(0, 0, 1024, 512);
      g.addColorStop(0, '#8e2358');
      g.addColorStop(1, '#d1477f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.strokeStyle = '#ffd76b';
      ctx.lineWidth = 14;
      ctx.strokeRect(14, 14, 996, 484);
      // ring icon
      ctx.strokeStyle = '#ffd76b';
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.arc(112, 250, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fff4c4';
      ctx.beginPath();
      ctx.moveTo(112, 176);
      ctx.lineTo(140, 210);
      ctx.lineTo(112, 244);
      ctx.lineTo(84, 210);
      ctx.closePath();
      ctx.fill();
      fitText(ctx, 'BHOT MOTA MAHAL', 610, 140, 740, 124, '#ffd76b', { stroke: '#4a0f2a', lw: 14 });
      fitText(ctx, 'VANTARA VATIKA', 610, 276, 700, 86, '#ffffff', { stroke: '#4a0f2a', lw: 12 });
      fitText(ctx, 'BHOT MOTA BHAI KI SHAADI SPECIAL', 512, 372, 900, 44, '#ffe9a8', { stroke: '#4a0f2a', lw: 8, weight: 900, font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'Zoo · Gifts · 24-karat everything', 512, 448, 760, 34, '#ffd0e0', { weight: 800, font: "'Segoe UI', sans-serif" });
      break;
    }
    case 'stadium': {
      const g = ctx.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, '#0e5c2f');
      g.addColorStop(1, '#127a3d');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 10;
      for (const r of [120, 170, 220]) {
        ctx.beginPath();
        ctx.ellipse(512, 256, r * 2.1, r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // cricket ball
      ctx.fillStyle = '#c81e1e';
      ctx.beginPath();
      ctx.arc(112, 256, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(112, 256, 44, -0.9, 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(112, 256, 44, Math.PI - 0.9, Math.PI + 0.9);
      ctx.stroke();
      fitText(ctx, 'GHOP CRICKET STADIUM', 600, 140, 760, 118, '#ffffff', { stroke: '#063a1c', lw: 16 });
      fitText(ctx, 'SHERU BHAI XI vs GHOP GOONS XI', 600, 282, 760, 56, '#ffd93d', { stroke: '#063a1c', lw: 10 });
      fitText(ctx, '60,000 GHOP FANS · 1 TURBAN', 600, 376, 720, 48, '#e6ffe9', { weight: 900, font: "'Segoe UI', sans-serif" });
      fitText(ctx, 'Ticket: 2 Ĝ$ · Chai extra', 512, 458, 620, 32, '#bfe9c8', { weight: 800, font: "'Segoe UI', sans-serif" });
      break;
    }
  }
  return toTex(c);
}

export function makeShopSignTexture(name: string, bg: string, fg: string): THREE.CanvasTexture {
  const [c, ctx] = canvas2d(512, 96);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 5;
  ctx.strokeRect(6, 6, 500, 84);
  fitText(ctx, name, 256, 52, 470, 52, fg, { font: "'Segoe UI', sans-serif" });
  return toTex(c);
}
