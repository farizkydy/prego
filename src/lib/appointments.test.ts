import { describe, expect, it } from 'vitest';
import type { Appointment } from './storage';
import {
  addAppointment,
  createAppointment,
  removeAppointment,
  sortAppointments,
  toggleAppointmentDone,
  updateAppointment,
  upcomingAppointments
} from './appointments';

const T = (iso: string) => new Date(`${iso}T09:00:00`);

function apt(date: string, id = 'x', done = false, type = 'Kontrol ANC'): Appointment {
  return { id, type, date, done, time: undefined, note: undefined };
}

describe('appointments', () => {
  it('createAppointment menghasilkan id unik dan belum selesai', () => {
    const a = createAppointment({ type: 'USG', date: '2026-09-01' });
    const b = createAppointment({ type: 'USG', date: '2026-09-01' });
    expect(a.id).not.toBe(b.id);
    expect(a.done).toBe(false);
  });

  it('menambah dan menghapus jadwal', () => {
    let list = addAppointment([], apt('2026-09-01', 'a'));
    list = addAppointment(list, apt('2026-09-10', 'b'));
    expect(list).toHaveLength(2);
    list = removeAppointment(list, 'a');
    expect(list.map((x) => x.id)).toEqual(['b']);
  });

  it('mengubah jadwal (edit)', () => {
    const list = updateAppointment([apt('2026-09-01', 'a')], 'a', { date: '2026-09-05', note: 'bawa lab' });
    expect(list[0].date).toBe('2026-09-05');
    expect(list[0].note).toBe('bawa lab');
  });

  it('toggle selesai dan urutan: belum selesai dulu lalu tanggal terdekat', () => {
    let list = [apt('2026-09-10', 'a', true), apt('2026-09-02', 'b'), apt('2026-09-01', 'c')];
    list = toggleAppointmentDone(list, 'b');
    expect(list.find((x) => x.id === 'b')?.done).toBe(true);
    const sorted = sortAppointments(list);
    expect(sorted.map((x) => x.id)).toEqual(['c', 'b', 'a']);
  });

  it('upcomingAppointments: hanya yang belum selesai dalam rentang', () => {
    const list = [
      apt('2026-08-22', 'hari-ini'),
      apt('2026-08-25', '3-hari'),
      apt('2026-09-15', 'jauh'),
      apt('2026-08-20', 'lewat'),
      apt('2026-08-24', 'selesai', true)
    ];
    const up = upcomingAppointments(list, T('2026-08-22'), 7);
    expect(up.map((u) => u.appointment.id)).toEqual(['hari-ini', '3-hari']);
    expect(up[0].daysAway).toBe(0);
    expect(up[0].urgent).toBe(true);
    expect(up[1].urgent).toBe(false);
  });
});
