import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppProvider } from '../state/AppContext';
import { ProfileView } from './ProfileView';
import { expectNoA11yViolations } from '../test/a11y';
import { renderView } from '../test/render';

function setup(overrides: Record<string, unknown> = {}) {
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
      checklist: { 12: { 'w12-a1': '2026-08-22T08:00:00Z' } },
      appointments: [],
      remindersEnabled: false,
      updatedAt: '2026-08-22T00:00:00Z',
      ...overrides
    })
  );
  return renderView(
    <AppProvider>
      <ProfileView />
    </AppProvider>
  );
}

describe('ProfileView — kontrol data lokal', () => {
  it('menampilkan ringkasan kehamilan tersimpan', () => {
    setup();
    expect(screen.getByText(/minggu 12/i)).toBeVisible();
    expect(screen.getByText(/1 juni 2026/i)).toBeVisible();
  });

  it('lihat data saya menampilkan isi penyimpanan lokal', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: /lihat data saya/i }));
    expect(screen.getByText(/"dateValue": "2026-06-01"/i)).toBeVisible();
  });

  it('ekspor data tersedia sebagai tautan unduhan', () => {
    setup();
    const link = screen.getByRole('link', { name: /unduh data saya/i });
    expect(link).toHaveAttribute('download', 'prego-data.json');
  });

  it('reset tanggal & progres mengosongkan state setelah konfirmasi', async () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);
    setup();
    await userEvent.click(screen.getByRole('button', { name: /reset tanggal & progres/i }));
    const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
    expect(saved.onboarded).toBe(false);
    expect(saved.dateValue).toBeNull();
    expect(saved.checklist).toEqual({});
    expect(confirmSpy).toHaveBeenCalled();
    confirmSpy.mockRestore();
  });

  it('reset batal saat konfirmasi ditolak', async () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);
    setup();
    await userEvent.click(screen.getByRole('button', { name: /reset tanggal & progres/i }));
    const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
    expect(saved.onboarded).toBe(true);
    confirmSpy.mockRestore();
  });

  it('hapus semua data menghilangkan kunci penyimpanan', async () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);
    setup();
    await userEvent.click(screen.getByRole('button', { name: /hapus semua data/i }));
    expect(window.localStorage.getItem('prego.state.v1')).toBeNull();
    confirmSpy.mockRestore();
  });

  it('ubah tanggal memvalidasi HPHT masa depan', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: /ubah tanggal/i }));
    const input = screen.getByLabelText(/tanggal baru/i);
    await userEvent.clear(input);
    await userEvent.type(input, '2031-01-01');
    await userEvent.click(screen.getByRole('button', { name: /simpan tanggal/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/masa depan/i);
    const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
    expect(saved.dateValue).toBe('2026-06-01');
  });

  it('ubah tanggal sukses memperbarui state', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: /ubah tanggal/i }));
    const input = screen.getByLabelText(/tanggal baru/i);
    await userEvent.clear(input);
    await userEvent.type(input, '2026-06-15');
    await userEvent.click(screen.getByRole('button', { name: /simpan tanggal/i }));
    const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
    expect(saved.dateValue).toBe('2026-06-15');
  });

  it('ganti preferensi diet tersimpan', async () => {
    setup();
    await userEvent.click(screen.getByRole('button', { name: /^vegan$/i }));
    const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
    expect(saved.dietPreference).toBe('vegan');
  });

  it('menjelaskan bahwa data hanya tersimpan di perangkat', () => {
    setup();
    expect(screen.getByText(/hanya tersimpan di peramban/i)).toBeVisible();
  });

  it('bebas pelanggaran aksesibilitas', async () => {
    setup();
    await expectNoA11yViolations(document.body);
  });
});
