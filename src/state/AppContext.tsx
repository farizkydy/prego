import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Appointment, DietPreference, PregoState } from '../lib/storage';
import { defaultState, deleteAllData, loadState, saveState } from '../lib/storage';
import { computeGestation, validateDate, type DateMode, type GestationInfo, type ValidationResult } from '../lib/gestation';
import { toggleAction, type CompletionMap } from '../lib/checklist';
import { addAppointment, removeAppointment, toggleAppointmentDone, updateAppointment } from '../lib/appointments';

export interface AppContextValue {
  state: PregoState;
  gestation: GestationInfo | null;
  trySetDate(mode: DateMode, value: string): ValidationResult;
  setDietPreference(pref: DietPreference): void;
  acceptDisclaimer(): void;
  finishOnboarding(): void;
  toggleActionChecked(week: number, actionId: string): void;
  weekCompletions(week: number): CompletionMap | undefined;
  addApt(input: Omit<Appointment, 'id' | 'done'>): void;
  updateApt(id: string, patch: Partial<Omit<Appointment, 'id'>>): void;
  removeApt(id: string): void;
  toggleAptDone(id: string): void;
  setRemindersEnabled(enabled: boolean): void;
  resetProgress(): void;
  deleteEverything(): void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PregoState>(() => loadState(window.localStorage));
  const skipNextSave = useRef(false);

  useEffect(() => {
    if (skipNextSave.current) {
      skipNextSave.current = false;
      return;
    }
    saveState(window.localStorage, state);
  }, [state]);

  const gestation = useMemo(
    () =>
      state.dateMode && state.dateValue
        ? computeGestation(state.dateMode, state.dateValue)
        : null,
    [state.dateMode, state.dateValue]
  );

  const trySetDate = useCallback((mode: DateMode, value: string): ValidationResult => {
    const result = validateDate(mode, value);
    if (result.ok) {
      setState((s) => ({ ...s, dateMode: mode, dateValue: value }));
    }
    return result;
  }, []);

  const setDietPreference = useCallback((pref: DietPreference) => {
    setState((s) => ({ ...s, dietPreference: pref }));
  }, []);

  const acceptDisclaimer = useCallback(() => {
    setState((s) => ({ ...s, disclaimerAck: true }));
  }, []);

  const finishOnboarding = useCallback(() => {
    setState((s) => ({ ...s, onboarded: true }));
  }, []);

  const toggleActionChecked = useCallback((week: number, actionId: string) => {
    setState((s) => ({ ...s, checklist: toggleAction(week, s.checklist, actionId) }));
  }, []);

  const weekCompletions = useCallback(
    (week: number) => state.checklist[week],
    [state.checklist]
  );

  const addApt = useCallback((input: Omit<Appointment, 'id' | 'done'>) => {
    setState((s) => ({
      ...s,
      appointments: addAppointment(s.appointments, {
        ...input,
        id: `apt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        done: false
      })
    }));
  }, []);

  const updateApt = useCallback((id: string, patch: Partial<Omit<Appointment, 'id'>>) => {
    setState((s) => ({ ...s, appointments: updateAppointment(s.appointments, id, patch) }));
  }, []);

  const removeApt = useCallback((id: string) => {
    setState((s) => ({ ...s, appointments: removeAppointment(s.appointments, id) }));
  }, []);

  const toggleAptDone = useCallback((id: string) => {
    setState((s) => ({ ...s, appointments: toggleAppointmentDone(s.appointments, id) }));
  }, []);

  const setRemindersEnabled = useCallback((enabled: boolean) => {
    setState((s) => ({ ...s, remindersEnabled: enabled }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((s) => ({
      ...defaultState(),
      remindersEnabled: s.remindersEnabled
    }));
  }, []);

  const deleteEverything = useCallback(() => {
    deleteAllData(window.localStorage);
    skipNextSave.current = true;
    setState(defaultState());
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      gestation,
      trySetDate,
      setDietPreference,
      acceptDisclaimer,
      finishOnboarding,
      toggleActionChecked,
      weekCompletions,
      addApt,
      updateApt,
      removeApt,
      toggleAptDone,
      setRemindersEnabled,
      resetProgress,
      deleteEverything
    }),
    [
      state,
      gestation,
      trySetDate,
      setDietPreference,
      acceptDisclaimer,
      finishOnboarding,
      toggleActionChecked,
      weekCompletions,
      addApt,
      updateApt,
      removeApt,
      toggleAptDone,
      setRemindersEnabled,
      resetProgress,
      deleteEverything
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp harus dipakai di dalam AppProvider');
  return ctx;
}
