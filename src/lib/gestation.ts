export type DateMode = 'hpht' | 'hpl';

export const GESTATION_DAYS = 280;
export const POST_TERM_DAYS = 294; // 42 minggu

export interface GestationInfo {
  week: number;
  day: number; // hari ke dalam minggu (1-7)
  totalDays: number;
  dueDate: string; // ISO yyyy-mm-dd
  trimester: 1 | 2 | 3;
  postTerm: boolean;
}

export type ValidationCode =
  | 'invalid-format'
  | 'future-date'
  | 'too-far-past'
  | 'due-date-too-far';

export interface ValidationResult {
  ok: boolean;
  code?: ValidationCode;
  message?: string;
}

const MS_PER_DAY = 86_400_000;

export function parseISODate(value: string): string | null {
  if (typeof value !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  const [, y, mo, d] = m;
  const year = Number(y);
  const month = Number(mo);
  const day = Number(d);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    return null;
  }
  return `${y}-${mo}-${d}`;
}

export function todayISO(today: Date = new Date()): string {
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, '0');
  const d = String(today.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function daysBetween(fromISO: string, toISO: string): number {
  const a = new Date(`${fromISO}T00:00:00Z`).getTime();
  const b = new Date(`${toISO}T00:00:00Z`).getTime();
  return Math.round((b - a) / MS_PER_DAY);
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function validateDate(mode: DateMode, value: string, today: Date = new Date()): ValidationResult {
  const iso = parseISODate(value);
  if (!iso) {
    return { ok: false, code: 'invalid-format', message: 'Format tanggal tidak valid. Gunakan format yang disediakan.' };
  }
  const todayStr = todayISO(today);
  if (mode === 'hpht') {
    if (daysBetween(iso, todayStr) < 0) {
      return { ok: false, code: 'future-date', message: 'HPHT tidak boleh tanggal di masa depan.' };
    }
    if (daysBetween(iso, todayStr) > POST_TERM_DAYS) {
      return { ok: false, code: 'too-far-past', message: 'HPHT terlalu jauh di masa lalu (lebih dari 42 minggu). Periksa kembali tanggal Anda.' };
    }
  } else {
    const daysUntil = daysBetween(todayStr, iso);
    if (daysUntil > POST_TERM_DAYS + 14) {
      return { ok: false, code: 'due-date-too-far', message: 'HPL terlalu jauh di masa depan. Periksa kembali tanggal Anda.' };
    }
  }
  return { ok: true };
}

export function computeGestation(mode: DateMode, value: string, today: Date = new Date()): GestationInfo | null {
  const iso = parseISODate(value);
  if (!iso) return null;
  const todayStr = todayISO(today);
  const dueDate = mode === 'hpht' ? addDays(iso, GESTATION_DAYS) : iso;
  const totalDays = mode === 'hpht'
    ? daysBetween(iso, todayStr)
    : GESTATION_DAYS - daysBetween(todayStr, dueDate);

  const week = Math.floor(totalDays / 7) + 1;
  const day = (totalDays % 7) + 1;
  const trimester: 1 | 2 | 3 = week <= 13 ? 1 : week <= 27 ? 2 : 3;
  return {
    week: Math.max(1, week),
    day,
    totalDays,
    dueDate,
    trimester,
    postTerm: totalDays > POST_TERM_DAYS
  };
}

export function contentWeek(info: GestationInfo): number {
  return Math.min(Math.max(info.week, 1), 40);
}

export function demoDate(today: Date = new Date()): { mode: DateMode; value: string } {
  return { mode: 'hpht', value: addDays(todayISO(today), -(11 * 7 + 2)) };
}
