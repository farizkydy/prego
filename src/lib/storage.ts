import type { DateMode } from './gestation';

export type DietPreference = 'none' | 'vegetarian' | 'vegan' | 'other';

export interface Appointment {
  id: string;
  type: string;
  date: string; // ISO
  time?: string;
  note?: string;
  done: boolean;
}

export interface PregoState {
  version: 1;
  onboarded: boolean;
  disclaimerAck: boolean;
  dateMode: DateMode | null;
  dateValue: string | null;
  dietPreference: DietPreference | null;
  checklist: Record<number, Record<string, string>>; // week -> actionId -> completedAt ISO
  appointments: Appointment[];
  remindersEnabled: boolean;
  updatedAt: string;
}

export const STORAGE_KEY = 'prego.state.v1';

export function defaultState(): PregoState {
  return {
    version: 1,
    onboarded: false,
    disclaimerAck: false,
    dateMode: null,
    dateValue: null,
    dietPreference: null,
    checklist: {},
    appointments: [],
    remindersEnabled: false,
    updatedAt: new Date().toISOString()
  };
}

function isValidState(raw: unknown): raw is PregoState {
  if (typeof raw !== 'object' || raw === null) return false;
  const s = raw as Partial<PregoState>;
  return (
    s.version === 1 &&
    typeof s.onboarded === 'boolean' &&
    typeof s.disclaimerAck === 'boolean' &&
    Array.isArray(s.appointments) &&
    s.checklist !== null &&
    typeof s.checklist === 'object'
  );
}

export interface Storage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function loadState(storage: Storage): PregoState {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!isValidState(parsed)) return defaultState();
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function saveState(storage: Storage, state: PregoState): void {
  storage.setItem(STORAGE_KEY, JSON.stringify({ ...state, updatedAt: new Date().toISOString() }));
}

export function deleteAllData(storage: Storage): void {
  storage.removeItem(STORAGE_KEY);
}

export function exportJSON(state: PregoState): string {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
}

export function downloadExport(state: PregoState): void {
  const blob = new Blob([exportJSON(state)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'prego-data.json';
  a.click();
  URL.revokeObjectURL(url);
}
