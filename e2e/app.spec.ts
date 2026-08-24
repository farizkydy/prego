import { expect, test } from '@playwright/test';

test.describe('Perjalanan utama PREGO (mobile)', () => {
  test('onboarding → dashboard → aksi selesai → tanda bahaya → hapus data', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /selamat datang di prego/i })).toBeVisible();

    const lanjut = page.getByRole('button', { name: 'Lanjut' });
    await expect(lanjut).toBeDisabled();
    await page.getByRole('checkbox').check();
    await lanjut.click();

    await page.getByLabel('Tanggal hari pertama haid terakhir').fill('2026-06-01');
    await page.getByRole('button', { name: 'Lanjut' }).click();

    await expect(page.getByRole('heading', { name: /preferensi makan anda\?/i })).toBeVisible();
    await page.getByRole('button', { name: /mulai perjalanan saya/i }).click();

    await expect(page.getByRole('heading', { name: /minggu 12/i })).toBeVisible();

    const aksi = page.getByRole('button', { name: /tandai selesai:/i }).first();
    await aksi.click();
    await expect(page.getByText(/1 dari \d+ aksi selesai/i)).toBeVisible();

    await page.getByRole('link', { name: /tanda bahaya/i }).first().click();
    await expect(page.getByRole('heading', { name: /tanda bahaya kehamilan/i })).toBeVisible();
    await expect(page.getByText(/119/i).first()).toBeVisible();

    await page.getByRole('link', { name: 'Profil' }).click();
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: /hapus semua data/i }).click();

    await expect(page.getByRole('heading', { name: /selamat datang di prego/i })).toBeVisible();
  });

  test('mode contoh dapat diakses tanpa menyimpan data', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /lihat contoh minggu dulu/i }).click();

    await expect(page.getByText(/mode contoh/i)).toBeVisible();
    await expect(page.getByRole('heading', { name: /minggu 12/i })).toBeVisible();

    const state = await page.evaluate(() => JSON.parse(window.localStorage.getItem('prego.state.v1') ?? 'null'));
    expect(state?.dateValue ?? null).toBeNull();
    expect(state?.onboarded ?? false).toBe(false);

    await page.getByRole('link', { name: /keluar dari contoh/i }).click();
    await expect(page.getByRole('heading', { name: /selamat datang di prego/i })).toBeVisible();
  });

  test('tambah jadwal pemeriksaan lalu muncul daftar & pengingat dashboard', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Lanjut' }).click();
    await page.getByLabel('Tanggal hari pertama haid terakhir').fill('2026-06-01');
    await page.getByRole('button', { name: 'Lanjut' }).click();
    await page.getByRole('button', { name: /mulai perjalanan saya/i }).click();

    await page.getByRole('link', { name: 'Checklist' }).click();
    await page.getByRole('button', { name: 'Tambah' }).click();

    const besok = new Date();
    besok.setDate(besok.getDate() + 1);
    await page.getByLabel('Jenis').selectOption('Kontrol ANC');
    await page.getByLabel(/tanggal \*/i).fill(besok.toISOString().slice(0, 10));
    await page.getByRole('button', { name: /simpan jadwal/i }).click();

    await expect(page.getByText(/kontrol anc/i).first()).toBeVisible();

    await page.getByRole('link', { name: 'Beranda' }).click();
    await expect(page.getByText(/kontrol anc/i).first()).toBeVisible();
  });
});
