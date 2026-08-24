import { describe, expect, it } from 'vitest';
import { hashForRoute, routeFromHash } from './router';

describe('router', () => {
  it('memetakan hash ke rute yang benar', () => {
    expect(routeFromHash('#/')).toBe('beranda');
    expect(routeFromHash('')).toBe('beranda');
    expect(routeFromHash('#/checklist')).toBe('checklist');
    expect(routeFromHash('#/bahaya')).toBe('bahaya');
    expect(routeFromHash('#/profil')).toBe('profil');
    expect(routeFromHash('#/contoh')).toBe('contoh');
    expect(routeFromHash('#/tidak-ada')).toBe('beranda');
  });

  it('membalik hash untuk rute', () => {
    expect(hashForRoute('beranda')).toBe('#/');
    expect(hashForRoute('checklist')).toBe('#/checklist');
    expect(hashForRoute('bahaya')).toBe('#/bahaya');
  });
});
