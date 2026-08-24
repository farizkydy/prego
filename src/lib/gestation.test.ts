import { describe, expect, it } from 'vitest';
import {
  addDays,
  computeGestation,
  contentWeek,
  daysBetween,
  parseISODate,
  todayISO,
  validateDate
} from './gestation';

const T = (iso: string) => new Date(`${iso}T12:00:00`);

describe('parseISODate', () => {
  it('menerima tanggal valid', () => {
    expect(parseISODate('2026-08-22')).toBe('2026-08-22');
  });

  it('menolak format salah', () => {
    expect(parseISODate('22-08-2026')).toBeNull();
    expect(parseISODate('2026/08/22')).toBeNull();
    expect(parseISODate('')).toBeNull();
  });

  it('menolak tanggal kalender tidak nyata', () => {
    expect(parseISODate('2026-02-30')).toBeNull();
    expect(parseISODate('2026-13-01')).toBeNull();
    expect(parseISODate('2026-00-10')).toBeNull();
  });

  it('menerima 29 Februari tahun kabisat', () => {
    expect(parseISODate('2028-02-29')).toBe('2028-02-29');
  });

  it('menolak 29 Februari tahun biasa', () => {
    expect(parseISODate('2027-02-29')).toBeNull();
  });
});

describe('validateDate', () => {
  it('menerima HPHT masa lalu yang wajar', () => {
    expect(validateDate('hpht', '2026-06-01', T('2026-08-22')).ok).toBe(true);
  });

  it('menolak HPHT di masa depan', () => {
    const r = validateDate('hpht', '2026-12-01', T('2026-08-22'));
    expect(r.ok).toBe(false);
    expect(r.code).toBe('future-date');
  });

  it('menolak HPHT lebih dari 42 minggu lalu', () => {
    const old = addDays(todayISO(T('2026-08-22')), -300);
    const r = validateDate('hpht', old, T('2026-08-22'));
    expect(r.ok).toBe(false);
    expect(r.code).toBe('too-far-past');
  });

  it('menerima HPL masa depan wajar', () => {
    expect(validateDate('hpl', '2027-03-01', T('2026-08-22')).ok).toBe(true);
  });

  it('menolak HPL terlalu jauh di masa depan', () => {
    const r = validateDate('hpl', '2028-01-01', T('2026-08-22'));
    expect(r.ok).toBe(false);
    expect(r.code).toBe('due-date-too-far');
  });

  it('menolak tanggal kosong/format salah', () => {
    expect(validateDate('hpht', '', T('2026-08-22')).ok).toBe(false);
    expect(validateDate('hpl', 'abc', T('2026-08-22')).ok).toBe(false);
  });
});

describe('computeGestation dari HPHT', () => {
  it('minggu 1 hari 1 pada hari yang sama dengan HPHT', () => {
    const info = computeGestation('hpht', '2026-08-01', T('2026-08-01'))!;
    expect(info.week).toBe(1);
    expect(info.day).toBe(1);
    expect(info.totalDays).toBe(0);
    expect(info.trimester).toBe(1);
    expect(info.postTerm).toBe(false);
  });

  it('hari ke-8 berarti minggu 2 hari 1', () => {
    const info = computeGestation('hpht', '2026-08-01', T('2026-08-08'))!;
    expect(info.week).toBe(2);
    expect(info.day).toBe(1);
  });

  it('perkiraan lahir = HPHT + 280 hari', () => {
    const info = computeGestation('hpht', '2026-08-01', T('2026-08-22'))!;
    expect(info.dueDate).toBe('2027-05-08');
    expect(daysBetween('2026-08-01', info.dueDate)).toBe(280);
  });

  it('menandai postTerm setelah 42 minggu', () => {
    const hpht = addDays(todayISO(T('2026-08-22')), -295);
    const info = computeGestation('hpht', hpht, T('2026-08-22'))!;
    expect(info.postTerm).toBe(true);
    expect(info.week).toBeGreaterThan(42);
  });

  it('transisi trimester tepat: minggu 13, 14, 27, 28', () => {
    const base = '2026-01-01';
    const atWeek = (w: number) => computeGestation('hpht', base, T(addDays(base, (w - 1) * 7)))!;
    expect(atWeek(13).trimester).toBe(1);
    expect(atWeek(14).trimester).toBe(2);
    expect(atWeek(27).trimester).toBe(2);
    expect(atWeek(28).trimester).toBe(3);
  });
});

describe('computeGestation dari HPL', () => {
  it('sama dengan HPHT yang setara', () => {
    const fromHpl = computeGestation('hpl', '2027-05-08', T('2026-08-22'))!;
    const fromHpht = computeGestation('hpht', '2026-08-01', T('2026-08-22'))!;
    expect(fromHpl.week).toBe(fromHpht.week);
    expect(fromHpl.day).toBe(fromHpht.day);
    expect(fromHpl.dueDate).toBe('2027-05-08');
  });

  it('HPL hari ini berarti 40 minggu penuh', () => {
    const info = computeGestation('hpl', '2026-08-22', T('2026-08-22'))!;
    expect(info.totalDays).toBe(280);
    expect(info.week).toBe(41);
    expect(info.trimester).toBe(3);
  });

  it('HPL baru lewat menandai postTerm', () => {
    const info = computeGestation('hpl', '2026-08-01', T('2026-08-22'))!;
    expect(info.postTerm).toBe(true);
  });
});

describe('contentWeek', () => {
  it('membatasi pencarian konten ke minggu 1-40', () => {
    expect(contentWeek({ week: 1, day: 1, totalDays: 0, dueDate: '2027-05-08', trimester: 1, postTerm: false })).toBe(1);
    expect(contentWeek({ week: 43, day: 1, totalDays: 295, dueDate: '2027-05-08', trimester: 3, postTerm: true })).toBe(40);
  });
});
