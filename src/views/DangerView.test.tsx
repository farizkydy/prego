import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DangerView } from './DangerView';
import { expectNoA11yViolations } from '../test/a11y';
import { renderView } from '../test/render';

describe('DangerView', () => {
  it('menampilkan tiga tingkat dengan label teks (bukan warna saja)', () => {
    renderView(<DangerView />);
    expect(screen.getByText('Gawat darurat')).toBeVisible();
    expect(screen.getByText('Perlu diperiksa hari ini')).toBeVisible();
    expect(screen.getByText('Pantau dan diskusikan')).toBeVisible();
  });

  it('memaparkan nomor darurat 119', () => {
    renderView(<DangerView />);
    expect(screen.getAllByText(/119/i).length).toBeGreaterThan(0);
  });

  it('setiap tanda dapat dibuka untuk membaca panduan', async () => {
    renderView(<DangerView />);
    const first = screen.getAllByText(/perdarahan dari jalan lahir/i)[0];
    await userEvent.click(first);
    expect(screen.getByText(/segera ke rumah sakit/i)).toBeVisible();
  });

  it('menampilkan disclaimer medis', () => {
    renderView(<DangerView />);
    expect(screen.getAllByText(/bukan diagnosa|bukan diagnosis/i).length).toBeGreaterThan(0);
  });

  it('bebas pelanggaran aksesibilitas', async () => {
    renderView(<DangerView />);
    await expectNoA11yViolations(document.body);
  });
});
