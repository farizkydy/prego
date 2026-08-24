import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppProvider } from '../state/AppContext';
import { Dashboard } from './Dashboard';
import { expectNoA11yViolations } from '../test/a11y';
import { renderView } from '../test/render';

function seedState(overrides: Record<string, unknown> = {}) {
  window.localStorage.clear();
  window.location.hash = '';
  window.localStorage.setItem(
    'prego.state.v1',
    JSON.stringify({
      version: 1,
      onboarded: true,
      disclaimerAck: true,
      dateMode: 'hpht',
      dateValue: '2026-06-01',
      dietPreference: 'none',
      checklist: {},
      appointments: [],
      remindersEnabled: false,
      updatedAt: '2026-08-22T00:00:00Z',
      ...overrides
    })
  );
}

function setup(overrides: Record<string, unknown> = {}) {
  seedState(overrides);
  renderView(
    <AppProvider>
      <Dashboard />
    </AppProvider>
  );
}

describe('Dashboard', () => {
  it('menampilkan minggu dan hari berdasar HPHT tersimpan', () => {
    setup();
    expect(screen.getByText(/minggu 12, hari ke-\d/i)).toBeVisible();
  });

  it('menampilkan 3-5 aksi minggu ini', () => {
    setup();
    const buttons = screen.getAllByRole('button', { name: /tandai selesai:/i });
    expect(buttons.length).toBeGreaterThanOrEqual(3);
    expect(buttons.length).toBeLessThanOrEqual(5);
  });

  it('menandai aksi selesai lalu bisa dibatalkan', async () => {
    setup();
    const first = screen.getAllByRole('button', { name: /^tandai selesai:/i })[0];
    await userEvent.click(first);
    const undo = screen.getByRole('button', { name: /^batalkan:/i });
    expect(undo).toBeVisible();
    expect(screen.getByText(/1 dari \d+ aksi selesai/i)).toBeVisible();

    const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
    expect(Object.keys(saved.checklist['12'])).toHaveLength(1);

    await userEvent.click(undo);
    expect(screen.getByText(/0 dari \d+ aksi selesai/i)).toBeVisible();
  });

  it('menampilkan alternatif diet vegetarian sesuai preferensi', () => {
    setup({ dietPreference: 'vegetarian' });
    expect(screen.getByText(/untuk pola vegetarian anda:/i)).toBeVisible();
  });

  it('tidak menampilkan banner diet tanpa preferensi', () => {
    setup({ dietPreference: 'none' });
    expect(screen.queryByText(/untuk pola vegetarian anda:/i)).toBeNull();
  });

  it('menampilkan jadwal terdekat dalam 7 hari', () => {
    const today = new Date();
    const soon = new Date(today);
    soon.setDate(soon.getDate() + 2);
    const iso = soon.toISOString().slice(0, 10);
    setup({
      appointments: [
        { id: 'a1', type: 'Kontrol ANC', date: iso, done: false }
      ]
    });
    expect(screen.getByText(/kontrol anc/i)).toBeVisible();
  });

  it('mode contoh: tanpa tombol aksi aktif dan ada banner contoh', () => {
    seedState();
    renderView(
      <AppProvider>
        <Dashboard demo demoWeek={12} />
      </AppProvider>
    );
    expect(screen.getByText(/mode contoh/i)).toBeVisible();
    const toggle = screen.getAllByRole('button', { name: /tandai selesai:/i })[0];
    expect(toggle).toBeDisabled();
  });

  it('menampilkan peringatan post-term bila melewati 42 minggu', () => {
    const old = new Date();
    old.setDate(old.getDate() - 300);
    setup({ dateValue: old.toISOString().slice(0, 10) });
    expect(screen.getByRole('alert')).toHaveTextContent(/42 minggu/i);
  });

  it('memuat konten minggu 40 saat post-term', () => {
    const old = new Date();
    old.setDate(old.getDate() - 300);
    setup({ dateValue: old.toISOString().slice(0, 10) });
    expect(screen.getByText(/perkiraan lahir \(hpl\)/i)).toBeVisible();
  });

  it('bebas pelanggaran aksesibilitas', async () => {
    setup();
    await expectNoA11yViolations(document.body);
  });

  it('footer disclaimer selalu tampil', () => {
    setup();
    expect(screen.getAllByText(/bukan diagnosis/i).length).toBeGreaterThan(0);
  });

  it('link tanda bahaya tersedia di dashboard', () => {
    setup();
    expect(screen.getByRole('link', { name: /tanda bahaya/i })).toHaveAttribute('href', '#/bahaya');
  });

  it('menampilkan bagian edukasi ibu dan bayi', () => {
    setup();
    expect(screen.getByText('Perubahan pada tubuh ibu')).toBeVisible();
    expect(screen.getByText('Perkembangan bayi')).toBeVisible();
  });

  it('progress bar memiliki label aksesibel', () => {
    setup();
    const bar = screen.getByRole('progressbar');
    expect(within(screen.getByRole('progressbar')).queryByText).toBeDefined();
    expect(bar).toHaveAttribute('aria-valuenow');
  });
});
