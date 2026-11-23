import type { AppData } from '../domain/types';

const KEY = 'dana-transfer-recovery:prototype:v1';

/** Memuat data prototipe dari localStorage. Mengembalikan null bila tidak ada/rusak. */
export function loadData(): AppData | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AppData>;
    if (typeof parsed.balance !== 'number' || !Array.isArray(parsed.transactions)) return null;
    return parsed as AppData;
  } catch {
    return null; // storage tidak tersedia atau data rusak → gunakan data awal
  }
}

export function saveData(data: AppData): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* penyimpanan hanya kenyamanan; aplikasi tetap berjalan tanpa persistensi */
  }
}

export function clearData(): void {
  try { window.localStorage.removeItem(KEY); } catch { /* abaikan */ }
}
