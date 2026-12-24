/** How many story missions it takes to finish the story (Act 1–3). */
export const MAIN_MISSION_COUNT = 12;

export interface SaveData {
  money: number;
  mission: number; // completed story missions 0..MAIN_MISSION_COUNT
  side?: number; // completed authored side missions
  gigLevel?: number; // completed generated gigs (also drives difficulty)
  gigSeed?: number; // seed for the next generated gig
}

const KEY = 'sheru-bhai-save-v1';

export function loadSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    // older saves also carried a `coins` array — extra keys are ignored
    const d = JSON.parse(raw) as { money?: unknown; mission?: unknown; side?: unknown; gigLevel?: unknown; gigSeed?: unknown };
    if (typeof d.money !== 'number' || typeof d.mission !== 'number') return null;
    const num = (v: unknown, def: number, min: number, max: number): number =>
      typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, Math.floor(v))) : def;
    return {
      money: Math.max(0, Math.floor(d.money)),
      mission: Math.max(0, Math.min(MAIN_MISSION_COUNT, Math.floor(d.mission))),
      side: num(d.side, 0, 0, 99),
      gigLevel: num(d.gigLevel, 0, 0, 9999),
      gigSeed: num(d.gigSeed, 0, 0, 0xffffffff),
    };
  } catch {
    return null;
  }
}

export function writeSave(d: SaveData): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* storage unavailable (private mode etc.) */
  }
}
