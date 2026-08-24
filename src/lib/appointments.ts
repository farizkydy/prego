import type { Appointment } from './storage';
import { daysBetween, todayISO } from './gestation';

let counter = 0;

export function createAppointment(input: Omit<Appointment, 'id' | 'done'>): Appointment {
  counter += 1;
  return {
    id: `apt-${Date.now().toString(36)}-${counter}`,
    done: false,
    ...input
  };
}

export function addAppointment(list: Appointment[], apt: Appointment): Appointment[] {
  return [...list, apt];
}

export function updateAppointment(list: Appointment[], id: string, patch: Partial<Omit<Appointment, 'id'>>): Appointment[] {
  return list.map((a) => (a.id === id ? { ...a, ...patch } : a));
}

export function removeAppointment(list: Appointment[], id: string): Appointment[] {
  return list.filter((a) => a.id !== id);
}

export function toggleAppointmentDone(list: Appointment[], id: string): Appointment[] {
  return list.map((a) => (a.id === id ? { ...a, done: !a.done } : a));
}

export function sortAppointments(list: Appointment[]): Appointment[] {
  return [...list].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    const d = a.date.localeCompare(b.date);
    if (d !== 0) return d;
    return (a.time ?? '').localeCompare(b.time ?? '');
  });
}

export interface UpcomingAppointment {
  appointment: Appointment;
  daysAway: number;
  urgent: boolean;
}

export function upcomingAppointments(list: Appointment[], today: Date = new Date(), withinDays = 7): UpcomingAppointment[] {
  const todayStr = todayISO(today);
  return list
    .filter((a) => !a.done)
    .map((appointment) => ({ appointment, daysAway: daysBetween(todayStr, appointment.date) }))
    .filter((u) => u.daysAway >= 0 && u.daysAway <= withinDays)
    .map((u) => ({ ...u, urgent: u.daysAway <= 1 }))
    .sort((a, b) => a.daysAway - b.daysAway);
}
