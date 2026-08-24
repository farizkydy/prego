import { expect, test } from '@playwright/test';

test.describe('Mode offline (PWA)', () => {
  test('konten tetap tersedia saat offline', async ({ page, context }) => {
    await page.goto('/');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Lanjut' }).click();
    await page.getByLabel('Tanggal hari pertama haid terakhir').fill('2026-06-01');
    await page.getByRole('button', { name: 'Lanjut' }).click();
    await page.getByRole('button', { name: /mulai perjalanan saya/i }).click();
    await expect(page.getByRole('heading', { name: /minggu 12/i })).toBeVisible();

    await context.setOffline(true);
    await expect(page.getByText(/mode offline/i)).toBeVisible({ timeout: 10_000 });

    await page.reload();
    await expect(page.getByRole('heading', { name: /minggu 12/i })).toBeVisible();
    await expect(page.getByText(/perkembangan bayi/i)).toBeVisible();
  });
});
