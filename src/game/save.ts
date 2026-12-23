export interface SaveData {
  money: number;
  mission: number; // completed missions count 0..3
}

const KEY = 'sheru-bhai-save-v1';

export function loadSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    // older saves also carried a `coins` array — extra keys are ignored
    const d = JSON.parse(raw) as { money?: unknown; mission?: unknown };
    if (typeof d.money !== 'number' || typeof d.mission !== 'number') return null;
    return {
      money: Math.max(0, Math.floor(d.money)),
      mission: Math.max(0, Math.min(3, Math.floor(d.mission))),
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
