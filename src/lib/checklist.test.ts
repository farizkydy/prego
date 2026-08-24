import { describe, expect, it } from 'vitest';
import { historyWeeks, toggleAction, weekProgress, type ActionItem } from './checklist';

const actions: ActionItem[] = [
  { id: 'a1', category: 'nutrition', title: 'A', detail: '' },
  { id: 'a2', category: 'supplement', title: 'B', detail: '' },
  { id: 'a3', category: 'prenatal', title: 'C', detail: '' }
];

describe('toggleAction', () => {
  it('menandai aksi selesai', () => {
    const next = toggleAction(4, {}, 'a1');
    expect(next[4]['a1']).toBeTruthy();
  });

  it('membatalkan aksi yang sudah selesai (undo)', () => {
    const marked = toggleAction(4, { 4: { a1: '2026-08-22T00:00:00Z' } }, 'a1');
    expect(marked[4]).toBeUndefined();
  });

  it('tidak menyentuh minggu lain', () => {
    const next = toggleAction(5, { 4: { a1: 'x' } }, 'a2');
    expect(next[4]).toEqual({ a1: 'x' });
    expect(next[5]['a2']).toBeTruthy();
  });
});

describe('weekProgress', () => {
  it('menghitung rasio benar', () => {
    const p = weekProgress({ a1: 'x' }, actions);
    expect(p.done).toBe(1);
    expect(p.total).toBe(3);
    expect(p.ratio).toBeCloseTo(1 / 3);
  });

  it('aman saat tidak ada data', () => {
    const p = weekProgress(undefined, actions);
    expect(p.done).toBe(0);
    expect(p.ratio).toBe(0);
  });

  it('mengabaikan aksi dari minggu lain', () => {
    const p = weekProgress({ a9: 'x' }, actions);
    expect(p.done).toBe(0);
  });
});

describe('historyWeeks — transisi minggu otomatis', () => {
  it('minggu lama masuk riwayat, minggu berjalan tidak', () => {
    const state = {
      3: { a1: 'x' },
      4: { a1: 'x', a2: 'y' },
      5: { a1: 'x' }
    };
    expect(historyWeeks(state, 5)).toEqual([4, 3]);
  });

  it('checklist minggu baru otomatis mulai kosong', () => {
    const next = toggleAction(6, { 5: { a1: 'x' } }, 'a1');
    expect(next[6]).toBeDefined();
    expect(Object.keys(next[6])).toEqual(['a1']);
  });
});
