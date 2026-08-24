import { describe, expect, it } from 'vitest';
import { getWeekContent, validateCatalog, WEEKS } from '../content/weeks';
import { DANGER_GROUPS } from '../content/dangerSigns';
import { SOURCES } from '../content/sources';

describe('katalog konten mingguan', () => {
  it('memuat tepat 40 minggu berurutan 1-40', () => {
    expect(WEEKS).toHaveLength(40);
    expect(validateCatalog()).toEqual([]);
  });

  it('setiap minggu memiliki 3-5 aksi dengan kategori sah dan sumber terdaftar', () => {
    const validCategories = new Set(['nutrition', 'supplement', 'prenatal', 'safety', 'preparation']);
    for (const w of WEEKS) {
      expect(w.actions.length).toBeGreaterThanOrEqual(3);
      expect(w.actions.length).toBeLessThanOrEqual(5);
      for (const a of w.actions) {
        expect(validCategories.has(a.category)).toBe(true);
      }
      for (const s of w.sources) {
        expect(SOURCES[s]).toBeDefined();
      }
    }
  });

  it('setiap minggu memiliki metadata reviu klinis', () => {
    for (const w of WEEKS) {
      expect(w.review.status).toBeTruthy();
      expect(w.review.reviewDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('setiap minggu punya alternatif vegetarian dan vegan', () => {
    for (const w of WEEKS) {
      expect(w.nutrition.vegetarian.length).toBeGreaterThan(0);
      expect(w.nutrition.vegan.length).toBeGreaterThan(0);
    }
  });

  it('getWeekContent membatasi ke 1-40', () => {
    expect(getWeekContent(1).week).toBe(1);
    expect(getWeekContent(40).week).toBe(40);
    expect(getWeekContent(99).week).toBe(40);
    expect(getWeekContent(0).week).toBe(1);
  });
});

describe('tanda bahaya', () => {
  it('memiliki tiga tingkat keparahan yang disepakati', () => {
    expect(DANGER_GROUPS.map((g) => g.tier)).toEqual(['emergency', 'today', 'info']);
  });

  it('setiap tingkat memiliki tanda, panduan, dan arahan tindakan', () => {
    for (const g of DANGER_GROUPS) {
      expect(g.signs.length).toBeGreaterThan(0);
      expect(g.action.length).toBeGreaterThan(0);
      for (const s of g.signs) {
        expect(s.guidance.length).toBeGreaterThan(0);
      }
    }
  });

  it('tingkat darurat mengarah ke layanan profesional, bukan diagnosa', () => {
    const em = DANGER_GROUPS[0];
    expect(em.action).toMatch(/119|fasilitas kesehatan/);
  });
});
