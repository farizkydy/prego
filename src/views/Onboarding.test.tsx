import { describe, expect, it } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppProvider } from '../state/AppContext';
import { Onboarding } from './Onboarding';
import { expectNoA11yViolations } from '../test/a11y';
import { renderView } from '../test/render';

function setup() {
  window.localStorage.clear();
  window.location.hash = '';
  renderView(
    <AppProvider>
      <Onboarding onExitDemo={() => undefined} />
    </AppProvider>
  );
}

describe('Onboarding', () => {
  it('langkah 1: tombol lanjut terkunci sampai disclaimer dicentang', async () => {
    setup();
    const lanjut = screen.getByRole('button', { name: 'Lanjut' });
    expect(lanjut).toBeDisabled();
    await userEvent.click(screen.getByRole('checkbox'));
    expect(lanjut).toBeEnabled();
  });

  it('alur lengkap: disclaimer → tanggal → preferensi → selesai', async () => {
    setup();
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    fireEvent.change(screen.getByLabelText('Tanggal hari pertama haid terakhir'), { target: { value: '2026-06-01' } });
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    await userEvent.click(screen.getByRole('radio', { name: /vegetarian/i }));
    await userEvent.click(screen.getByRole('button', { name: /mulai perjalanan saya/i }));

    const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
    expect(saved.onboarded).toBe(true);
    expect(saved.disclaimerAck).toBe(true);
    expect(saved.dateMode).toBe('hpht');
    expect(saved.dateValue).toBe('2026-06-01');
    expect(saved.dietPreference).toBe('vegetarian');
  });

  it('menolak HPHT masa depan dengan pesan error', async () => {
    setup();
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    fireEvent.change(screen.getByLabelText('Tanggal hari pertama haid terakhir'), { target: { value: '2030-01-01' } });
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/masa depan/i);
    expect(screen.queryByText('Preferensi makan Anda?')).toBeNull();
  });

  it('menolak tanggal kosong', async () => {
    setup();
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/wajib diisi/i);
  });

  it('bisa memilih mode HPL dan melanjutkan', async () => {
    setup();
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    await userEvent.click(screen.getByRole('radio', { name: /HPL/i }));
    fireEvent.change(screen.getByLabelText('Tanggal perkiraan lahir'), { target: { value: '2027-02-20' } });
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    expect(await screen.findByText('Preferensi makan Anda?')).toBeVisible();
  });

  it('navigasi kembali dari langkah 2 ke 1 mempertahankan persetujuan', async () => {
    setup();
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Lanjut' }));
    await userEvent.click(screen.getByRole('button', { name: 'Kembali' }));
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('bebas pelanggaran aksesibilitas dasar', async () => {
    setup();
    await expectNoA11yViolations(document.body);
  });

  it('menyimpan preferensi saat profil sudah ada (edit ulang)', async () => {
    window.localStorage.setItem(
      'prego.state.v1',
      JSON.stringify({
        version: 1,
        onboarded: false,
        disclaimerAck: true,
        dateMode: 'hpht',
        dateValue: '2026-06-01',
        dietPreference: null,
        checklist: {},
        appointments: [],
        remindersEnabled: false,
        updatedAt: '2026-08-22T00:00:00Z'
      })
    );
    renderView(
      <AppProvider>
        <Onboarding onExitDemo={() => undefined} />
      </AppProvider>
    );
    expect(screen.getByText('Preferensi makan Anda?')).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: /mulai perjalanan saya/i }));
    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem('prego.state.v1') ?? '{}');
      expect(saved.onboarded).toBe(true);
    });
  });
});
