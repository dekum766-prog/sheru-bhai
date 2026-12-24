import type { DialogueLine } from './hud';
import { rng } from '../engine/textures';
import { POI } from '../world/layout';

export interface QuestPt {
  x: number;
  z: number;
}

/**
 * One step of a side quest / generated gig.
 * - reach: go to (x, z). Optional pickup toast, timer, vehicle requirement.
 * - kill: goons are spawned around (x, z) when the step starts; all must be KO'd.
 * - race: pts[0] is the start gate (timer arms on crossing), then pts[1..] are checkpoints.
 */
export type QuestStep =
  | {
      kind: 'reach';
      x: number;
      z: number;
      r: number;
      label: string;
      prompt?: string;
      pickup?: string;
      timer?: number;
      needVehicle?: boolean;
      needFoot?: boolean;
    }
  | { kind: 'kill'; x: number; z: number; count: number; label: string; spread?: number }
  | { kind: 'race'; pts: QuestPt[]; r: number; time: number; label: string };

export interface QuestDef {
  id: string;
  gig: boolean;
  emoji: string;
  title: string;
  giver: string;
  blurb: string;
  reward: number;
  intro: DialogueLine[];
  steps: QuestStep[];
}

export interface GigPlace {
  id: string;
  name: string;
  x: number;
  z: number;
}

/** Named spots used by side missions and the random gig generator. */
export const GIG_PLACES: GigPlace[] = [
  { id: 'chowk', name: 'Chai Chowk', x: POI.tapriFront.x, z: POI.tapriFront.z },
  { id: 'duck', name: 'Duck City', x: -170, z: -170 },
  { id: 'nividiya', name: 'Nividiya Nagar', x: -56, z: -188 },
  { id: 'rocket', name: 'TuskX Rocket Nagar', x: 76, z: -186 },
  { id: 'giga', name: 'TuskX Gigafactory', x: 170, z: -189 },
  { id: 'mota', name: 'Mota Mahal', x: -171, z: -60 },
  { id: 'bhot', name: 'Bhot Mota Mahal', x: -176, z: 30 },
  { id: 'sucker', name: 'Suckercuck Colony', x: -180, z: 182 },
  { id: 'sarkar', name: 'Sarkar Chowk', x: -56, z: 193 },
  { id: 'stadium', name: 'Ghop Cricket Stadium', x: 56, z: 171 },
  { id: 'portN', name: 'Ghotam Port Docks', x: 170, z: -46 },
  { id: 'portS', name: 'Ghotam Port Warehouses', x: 170, z: 50 },
  { id: 'portSE', name: 'Ghotam Port Terminal', x: 170, z: 160 },
  { id: 'coast', name: 'Ghotam Coast', x: 183, z: -288 },
];

function GP(id: string): GigPlace {
  return GIG_PLACES.find((g) => g.id === id) ?? GIG_PLACES[0];
}

function dist(a: QuestPt, b: QuestPt): number {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function round5(n: number): number {
  return Math.round(n / 5) * 5;
}

/* ================= AUTHORED SIDE MISSIONS ================= */
/** Done in order: SIDE_QUESTS[n] unlocks once n side missions are complete. */
export const SIDE_QUESTS: QuestDef[] = [
  {
    id: 'side-chai-express',
    gig: false,
    emoji: '☕',
    title: 'Chai Express',
    giver: 'Papa Jack',
    blurb: 'Stadium ke coach ko garam chai · ⏱ 45s',
    reward: 120,
    intro: [
      { speaker: 'Papa Jack', text: 'Beta, ek special order aaya hai — Ghop Cricket Stadium ke coach ko kadak chai chahiye, abhi ke abhi!' },
      { speaker: 'Sheru Bhai', text: 'Chai Express chalu! 45 second mein stadium. Coach ko garam chai, Sheru Bhai ka promise.' },
    ],
    steps: [
      { kind: 'reach', x: POI.tapriFront.x, z: POI.tapriFront.z, r: 3.4, needFoot: true, label: 'Tapri se chai uthao', prompt: 'Chai uthao', pickup: 'Chai haath mein! Stadium bhaago — ⏱ 45s!' },
      { kind: 'reach', x: GP('stadium').x, z: GP('stadium').z, r: 9, timer: 45, label: 'Chai Stadium pahunchao', prompt: 'Chai coach ko do' },
    ],
  },
  {
    id: 'side-kaali-peeli',
    gig: false,
    emoji: '🛺',
    title: 'Kaali-Peeli Duty',
    giver: 'Auto Chacha',
    blurb: 'Sarkar Chowk se Mota Mahal ki sawaari · ⏱ 46s',
    reward: 160,
    intro: [
      { speaker: 'Auto Chacha', text: 'Beta, meri kaali-peeli thodi der ke liye sambhal le. Sawaari Sarkar Chowk pe khadi hai.' },
      { speaker: 'Auto Chacha', text: 'Mota Mahal chhod aana — 46 second mein! Meter chalu hai, bhagwan bharose mat chhodna.' },
    ],
    steps: [
      { kind: 'reach', x: GP('sarkar').x, z: GP('sarkar').z, r: 9, needVehicle: true, label: 'Sarkar Chowk se sawaari uthao', prompt: 'Sawaari baithao', pickup: 'Sawaari baith gayi! Mota Mahal bhaago — ⏱ 46s!' },
      { kind: 'reach', x: GP('mota').x, z: GP('mota').z, r: 9, needVehicle: true, timer: 46, label: 'Sawaari Mota Mahal pahunchao', prompt: 'Sawaari utaaro' },
    ],
  },
  {
    id: 'side-robo-taxi',
    gig: false,
    emoji: '🚀',
    title: 'Robo-Taxi Test Drive',
    giver: 'Elon Rusk',
    blurb: 'Rocket Nagar → Gigafactory → Ghotam Port · ⏱ 45s',
    reward: 200,
    intro: [
      { speaker: 'Elon Rusk', text: 'Sheru! TuskX Robo-taxi ka test drive karo — Rocket Nagar se Gigafactory ho ke Ghotam Port!' },
      { speaker: 'Elon Rusk', text: 'Start gate cross karte hi 45 second ka timer. Mars pe bhi itni tight deadline nahi hoti.' },
    ],
    steps: [
      {
        kind: 'race',
        pts: [GP('rocket'), GP('giga'), GP('portN')],
        r: 11,
        time: 45,
        label: 'Robo-taxi test drive',
      },
    ],
  },
  {
    id: 'side-duck-audit',
    gig: false,
    emoji: '🦆',
    title: 'Duck City Collection',
    giver: 'Doanld Duck',
    blurb: 'Duck City ke 3 goons ko giro',
    reward: 240,
    intro: [
      { speaker: 'Doanld Duck', text: "Sheru! Mera Duck City tower goons ne gher liya hai. You're hired! ...matlab, tum hi kaam karoge." },
      { speaker: 'Doanld Duck', text: 'Teen goons — bas teen. Fired karo sabko!' },
    ],
    steps: [
      { kind: 'reach', x: GP('duck').x, z: GP('duck').z, r: 10, label: 'Duck City pahuncho', prompt: 'Duck City pahuncho' },
      { kind: 'kill', x: GP('duck').x, z: GP('duck').z, count: 3, spread: 7, label: 'Duck City ke goons ko giro' },
    ],
  },
  {
    id: 'side-port-heist',
    gig: false,
    emoji: '⚓',
    title: 'Ghotam Port Heist',
    giver: 'Ghotam Adani',
    blurb: 'Warehouse ka crate → Suckercuck Colony · ⏱ 60s',
    reward: 280,
    intro: [
      { speaker: 'Ghotam Adani', text: 'Sheru Bhai! Ek crate Ghotam Port ke warehouse se Suckercuck Colony jaana hai.' },
      { speaker: 'Ghotam Adani', text: 'Crate uthate hi 60 second. Late hue toh demurrage charge lagega!' },
    ],
    steps: [
      { kind: 'reach', x: GP('portS').x, z: GP('portS').z, r: 9, label: 'Ghotam Port warehouse pahuncho', prompt: 'Warehouse pahuncho' },
      { kind: 'reach', x: GP('portS').x, z: GP('portS').z, r: 6, label: 'Warehouse se crate uthao', prompt: 'Crate uthao', pickup: 'Crate utha liya! Suckercuck Colony — ⏱ 60s!' },
      { kind: 'reach', x: GP('sucker').x, z: GP('sucker').z, r: 9, needVehicle: true, timer: 60, label: 'Crate Suckercuck Colony pahunchao', prompt: 'Crate drop karo' },
    ],
  },
  {
    id: 'side-zoo-escape',
    gig: false,
    emoji: '🦁',
    title: 'Vantara Zoo Escape',
    giver: 'Bhot Mota Bhai',
    blurb: 'Vantara Vatika ke 4 goons ko bhagao',
    reward: 300,
    intro: [
      { speaker: 'Bhot Mota Bhai', text: 'Sheru beta! Vantara Vatika ke gate se chaar goons andar ghus gaye — sher, hathi, sab dare hue hain!' },
      { speaker: 'Sheru Bhai', text: 'Sheru Bhai hi asli sher hai. Main dekhta hoon.' },
    ],
    steps: [
      { kind: 'reach', x: GP('bhot').x, z: GP('bhot').z, r: 10, label: 'Bhot Mota Mahal pahuncho', prompt: 'Vantara Vatika pahuncho' },
      { kind: 'kill', x: GP('bhot').x, z: GP('bhot').z, count: 4, spread: 8, label: 'Vantara ke goons ko giro' },
    ],
  },
  {
    id: 'side-ring-road-rush',
    gig: false,
    emoji: '📻',
    title: 'Ring Road Rush',
    giver: 'Ghop FM 91.1',
    blurb: 'Ring Road ka 4-gate sprint · ⏱ 60s',
    reward: 320,
    intro: [
      { speaker: 'Ghop FM 91.1', text: '91.1 FM pe aap sun rahe hain Ghop FM! Aaj ka challenge: Ring Road Rush!' },
      { speaker: 'Ghop FM 91.1', text: 'West Ring start gate se North Ring tak 4 gates, 60 second mein. Listeners wait kar rahe hain!' },
    ],
    steps: [
      {
        kind: 'race',
        pts: [
          { x: -80, z: 112 },
          { x: 60, z: 112 },
          { x: 112, z: 40 },
          { x: 112, z: -90 },
          { x: 0, z: -112 },
        ],
        r: 11,
        time: 60,
        label: 'Ring Road Rush',
      },
    ],
  },
  {
    id: 'side-nividiya-drop',
    gig: false,
    emoji: '🧠',
    title: 'Nividiya Data Drop',
    giver: 'Jensen Bhau',
    blurb: 'GPU crate Nividiya → Gigafactory · ⏱ 55s',
    reward: 360,
    intro: [
      { speaker: 'Jensen Bhau', text: 'Sheru. Jensen Bhau bol raha hoon. Ek GPU crate TuskX Gigafactory bhejna hai — AI ko train karna hai.' },
      { speaker: 'Jensen Bhau', text: '55 second. Intelligence ka koi shortcut nahi hota. Par deadline hoti hai.' },
    ],
    steps: [
      { kind: 'reach', x: GP('nividiya').x, z: GP('nividiya').z, r: 9, label: 'Nividiya Nagar se GPU crate uthao', prompt: 'GPU crate uthao', pickup: 'GPU crate utha liya! Gigafactory — ⏱ 55s!' },
      { kind: 'reach', x: GP('giga').x, z: GP('giga').z, r: 9, needVehicle: true, timer: 55, label: 'GPU crate Gigafactory pahunchao', prompt: 'GPU crate do' },
    ],
  },
  {
    id: 'side-cable-gully',
    gig: false,
    emoji: '👍',
    title: 'Cable Gully Showdown',
    giver: 'Mark Suckercuck',
    blurb: 'Suckercuck Colony ke 4 goons — timeline saaf karo',
    reward: 400,
    intro: [
      { speaker: 'Mark Suckercuck', text: "Sheru! Suckercuck Colony ke cable gully mein goons ne mera 'Meta Mohalla' project rok diya hai." },
      { speaker: 'Mark Suckercuck', text: 'Chaar goons. Unfriend karo sabko!' },
    ],
    steps: [
      { kind: 'reach', x: GP('sucker').x, z: GP('sucker').z, r: 10, label: 'Suckercuck Colony pahuncho', prompt: 'Suckercuck Colony pahuncho' },
      { kind: 'kill', x: GP('sucker').x, z: GP('sucker').z, count: 4, spread: 8, label: 'Cable gully ke goons ko giro' },
    ],
  },
  {
    id: 'side-sarkar-rally',
    gig: false,
    emoji: '🏛️',
    title: 'Sarkar Rally',
    giver: 'Yogi Zi',
    blurb: 'Sarkar Chowk → West Ring → South Ring → Chowk · ⏱ 80s',
    reward: 450,
    intro: [
      { speaker: 'Yogi Zi', text: 'Sheru Bhai! Vikas ki rally nikal rahi hai — Sarkar Chowk se poore shehar ka chakkar!' },
      { speaker: 'Yogi Zi', text: 'Start gate se 80 second mein Chowk wapas. Vikas rukna nahi chahiye!' },
    ],
    steps: [
      {
        kind: 'race',
        pts: [
          GP('sarkar'),
          { x: -112, z: 112 },
          { x: -112, z: -112 },
          { x: 0, z: -112 },
          { x: 0, z: -30 },
        ],
        r: 11,
        time: 80,
        label: 'Sarkar Rally',
      },
    ],
  },
  {
    id: 'side-beach-courier',
    gig: false,
    emoji: '🏖️',
    title: 'Ghotam Coast Courier',
    giver: 'Papa Jack',
    blurb: 'Beach shack tak lamba parcel run · ⏱ 70s',
    reward: 500,
    intro: [
      { speaker: 'Papa Jack', text: 'Beta, Ghotam Coast ke beach shack pe parcel jaana hai. Wahan ka nariyal paani mashhoor hai!' },
      { speaker: 'Papa Jack', text: 'Gaadi pakdo — 70 second mein pahunch jao. Lamba rasta hai, dhyan se.' },
    ],
    steps: [
      { kind: 'reach', x: POI.tapriFront.x, z: POI.tapriFront.z, r: 3.4, needFoot: true, label: 'Tapri se parcel uthao', prompt: 'Parcel uthao', pickup: 'Parcel utha liya! Ghotam Coast — ⏱ 70s!' },
      { kind: 'reach', x: GP('coast').x, z: GP('coast').z, r: 10, needVehicle: true, timer: 70, label: 'Parcel Ghotam Coast pahunchao', prompt: 'Parcel beach shack pe do' },
    ],
  },
  {
    id: 'side-sixer-sprint',
    gig: false,
    emoji: '🏏',
    title: 'Sixer Sprint',
    giver: 'Ghop Cricket Stadium',
    blurb: 'Stadium → Ring Road → Chai Chowk · ⏱ 42s',
    reward: 340,
    intro: [
      { speaker: 'Radio', text: '...Stadium ka match khatam! Ab Sheru Bhai ka Sixer Sprint — Stadium se Chai Chowk tak 3 gates!' },
      { speaker: 'Radio', text: 'Start gate cross karte hi 42 second. Ghop Ghop City dekhega kaun sabse tez!' },
    ],
    steps: [
      {
        kind: 'race',
        pts: [GP('stadium'), { x: 0, z: 112 }, { x: 0, z: 40 }, { x: POI.tapriFront.x, z: POI.tapriFront.z }],
        r: 11,
        time: 42,
        label: 'Sixer Sprint',
      },
    ],
  },
];

/* ================= PROCEDURAL GIG GENERATOR ================= */
/**
 * Endless "Ghop Gigs": a seeded generator that mixes delivery, multi-drop, bounty,
 * street race and photo-freelance templates across all districts. The same
 * (seed, level) always yields the same gig; level raises goon counts, deadlines
 * and payouts.
 */
export function generateGig(seed: number, level: number): QuestDef {
  const lvl = Math.max(0, Math.floor(level));
  const R = rng(((seed ^ Math.imul(lvl + 1, 0x9e3779b1)) >>> 0) || 1);
  const pick = (): GigPlace => GIG_PLACES[Math.floor(R() * GIG_PLACES.length) % GIG_PLACES.length];
  const farFrom = (from: QuestPt, minD: number, used?: GigPlace[]): GigPlace => {
    let p = pick();
    for (let i = 0; i < 14; i++) {
      const clash = p.id === (from as GigPlace).id || dist(p, from) < minD || !!used?.some((u) => u.id === p.id);
      if (!clash) break;
      p = pick();
    }
    return p;
  };
  const roll = R();
  const id = `gig-${seed}-${lvl}`;

  // Multi-drop run — unlocks from level 2
  if (lvl >= 2 && roll < 0.13) {
    const a = pick();
    const b = farFrom(a, 90, [a]);
    const c = farFrom(b, 90, [a, b]);
    const d1 = dist(a, b);
    const d2 = dist(b, c);
    const t1 = Math.max(26, Math.min(60, Math.round(15 + d1 / 8)));
    const t2 = Math.max(26, Math.min(60, Math.round(15 + d2 / 8)));
    return {
      id,
      gig: true,
      emoji: '🚚',
      title: 'Ghop Multi-Drop',
      giver: 'Ghop Courier Co.',
      blurb: `${a.name} → ${b.name} → ${c.name}`,
      reward: round5(90 + (d1 + d2) * 0.7 + lvl * 18),
      intro: [
        { speaker: 'Ghop Courier Co.', text: `Teen-stop route: ${a.name} se parcel uthao, ${b.name} pe drop 1, phir ${c.name} pe final delivery.` },
        { speaker: 'Ghop Courier Co.', text: `Dono legs pe timer — ${t1}s aur ${t2}s. Gaadi pakdo, der mat karo!` },
      ],
      steps: [
        { kind: 'reach', x: a.x, z: a.z, r: 8, needFoot: true, label: `${a.name} se parcel uthao`, prompt: 'Parcel uthao', pickup: `Parcel utha liya! ${b.name} — ⏱ ${t1}s!` },
        { kind: 'reach', x: b.x, z: b.z, r: 9, needVehicle: true, timer: t1, label: `Drop 1/2 — ${b.name} pahunchao`, prompt: 'Parcel drop karo', pickup: `Drop 1 done! Ab ${c.name} — ⏱ ${t2}s!` },
        { kind: 'reach', x: c.x, z: c.z, r: 9, needVehicle: true, timer: t2, label: `Drop 2/2 — ${c.name} pahunchao`, prompt: 'Final delivery do' },
      ],
    };
  }

  // Express delivery — pickup at A, timed drop at B
  if (roll < 0.36) {
    const a = pick();
    const b = farFrom(a, 100);
    const d = dist(a, b);
    const time = Math.max(28, Math.min(75, Math.round(18 + d / 8.5)));
    return {
      id,
      gig: true,
      emoji: '📦',
      title: 'Ghop Express Delivery',
      giver: 'Ghop Courier Co.',
      blurb: `${a.name} → ${b.name} · ⏱ ${time}s`,
      reward: round5(70 + d * 0.75 + lvl * 18),
      intro: [
        { speaker: 'Ghop Courier Co.', text: `Parcel ready hai — ${a.name}. ${b.name} pahunchao ${time} second mein!` },
        { speaker: 'Sheru Bhai', text: 'Ghop Ghop Express! Agle stop pe hi rukega.' },
      ],
      steps: [
        { kind: 'reach', x: a.x, z: a.z, r: 8, label: `${a.name} se parcel uthao`, prompt: 'Parcel uthao', pickup: `Parcel utha liya! ${b.name} — ⏱ ${time}s!` },
        { kind: 'reach', x: b.x, z: b.z, r: 9, needVehicle: true, timer: time, label: `${b.name} pe parcel do`, prompt: 'Parcel do' },
      ],
    };
  }

  // Bounty — clear out goons at a spot
  if (roll < 0.6) {
    const a = pick();
    const count = Math.min(4, 2 + Math.floor(lvl / 2) + (R() < 0.35 ? 1 : 0));
    return {
      id,
      gig: true,
      emoji: '🎯',
      title: 'Ghop Bounty',
      giver: 'Ghop Gig Board',
      blurb: `${a.name} ke ${count} goons ka khatma`,
      reward: round5(90 + count * 45 + lvl * 16),
      intro: [
        { speaker: 'Ghop Gig Board', text: `${a.name} pe ${count} goons ne dhandha bigaad diya hai. Ghop Ghop Dollars inke sar pe hain!` },
        { speaker: 'Ghop Gig Board', text: 'Turban Slap (F) ya goli — jaise chaho giro, bas sabko giro.' },
      ],
      steps: [
        { kind: 'reach', x: a.x, z: a.z, r: 10, label: `${a.name} pahuncho — goons ka pata lagao`, prompt: 'Goons ko dhoondo' },
        { kind: 'kill', x: a.x, z: a.z, count, spread: 8, label: `${a.name} ke goons ko giro` },
      ],
    };
  }

  // Street race — 4 gates across districts
  if (roll < 0.85) {
    const pts: GigPlace[] = [pick()];
    while (pts.length < 4) {
      pts.push(farFrom(pts[pts.length - 1], 70, pts));
    }
    let L = 0;
    for (let i = 1; i < pts.length; i++) L += dist(pts[i - 1], pts[i]);
    const time = Math.max(28, Math.min(95, Math.round(L / 8.5 + 8)));
    return {
      id,
      gig: true,
      emoji: '🏁',
      title: 'Ghop Street Race',
      giver: 'Ghop Race Club',
      blurb: `${pts[0].name} → ${pts[3].name} · ${pts.length} gates · ⏱ ${time}s`,
      reward: round5(120 + L * 0.3 + lvl * 20),
      intro: [
        { speaker: 'Ghop Race Club', text: `Street race! Start gate: ${pts[0].name}. Phir ${pts.slice(1).map((q) => q.name).join(' → ')}.` },
        { speaker: 'Ghop Race Club', text: `Start gate cross karte hi ${time} second ka timer. Turbo lagao!` },
      ],
      steps: [{ kind: 'race', pts: pts.map((q) => ({ x: q.x, z: q.z })), r: 11, time, label: 'Ghop Street Race' }],
    };
  }

  // Photo freelance — two on-foot check-ins
  const a = pick();
  const b = farFrom(a, 80, [a]);
  const d = dist(a, b);
  const time = Math.max(40, Math.min(95, Math.round(24 + d / 6)));
  return {
    id,
    gig: true,
    emoji: '📸',
    title: 'Ghop Photo Freelance',
    giver: 'Ghop Times',
    blurb: `${a.name} aur ${b.name} ki photo · ⏱ ${time}s`,
    reward: round5(60 + d * 0.6 + lvl * 14),
    intro: [
      { speaker: 'Ghop Times', text: `Freelance photographer chahiye! ${a.name} aur ${b.name} pe check-in karo — gaadi se utar ke photo lo.` },
      { speaker: 'Ghop Times', text: `Pehla check-in karte hi ${time} second ka timer. Jaldi karo, front page deadline hai!` },
    ],
    steps: [
      { kind: 'reach', x: a.x, z: a.z, r: 7, needFoot: true, label: `${a.name} pe photo lo`, prompt: '📸 Photo lo', pickup: `📸 Photo 1 done! Ab ${b.name} — ⏱ ${time}s!` },
      { kind: 'reach', x: b.x, z: b.z, r: 7, needFoot: true, timer: time, label: `${b.name} pe photo lo`, prompt: '📸 Photo lo' },
    ],
  };
}
