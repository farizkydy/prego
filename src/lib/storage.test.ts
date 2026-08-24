import { beforeEach, describe, expect, it } from 'vitest';
import { defaultState, deleteAllData, exportJSON, loadState, saveState, STORAGE_KEY, type PregoState } from './storage';

function seed(partial: Partial<PregoState>): PregoState {
  return { ...defaultState(), ...partial };
}

describe('storage', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('mengembalikan state default saat kosong', () => {
    const state = loadState(window.localStorage);
    expect(state.onboarded).toBe(false);
    expect(state.checklist).toEqual({});
    expect(state.appointments).toEqual([]);
  });

  it('menyimpan dan memuat kembali state', () => {
    const state = seed({
      onboarded: true,
      disclaimerAck: true,
      dateMode: 'hpht',
      dateValue: '2026-08-01',
      dietPreference: 'vegetarian',
      checklist: { 4: { 'w4-a1': '2026-08-22T08:00:00Z' } }
    });
    saveState(window.localStorage, state);
    const loaded = loadState(window.localStorage);
    expect(loaded.onboarded).toBe(true);
    expect(loaded.dateValue).toBe('2026-08-01');
    expect(loaded.dietPreference).toBe('vegetarian');
    expect(loaded.checklist[4]['w4-a1']).toBeTruthy();
  });

  it('kembali ke default saat JSON rusak', () => {
    window.localStorage.setItem(STORAGE_KEY, '{bukan json');
    expect(loadState(window.localStorage).onboarded).toBe(false);
  });

  it('kembali ke default saat struktur tidak dikenal', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 9, evil: true }));
    expect(loadState(window.localStorage).onboarded).toBe(false);
  });

  it('deleteAllData menghapus seluruh kunci penyimpanan', () => {
    saveState(window.localStorage, seed({ onboarded: true }));
    deleteAllData(window.localStorage);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(loadState(window.localStorage).onboarded).toBe(false);
  });

  it('exportJSON menghasilkan JSON lengkap dengan stempel waktu', () => {
    const json = exportJSON(seed({ onboarded: true }));
    const parsed = JSON.parse(json);
    expect(parsed.onboarded).toBe(true);
    expect(typeof parsed.exportedAt).toBe('string');
  });
});
