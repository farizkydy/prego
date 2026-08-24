import { useMemo, useState, type FormEvent } from 'react';
import { useApp } from '../state/AppContext';
import { contentWeek } from '../lib/gestation';
import { getWeekContent } from '../content/weeks';
import { historyWeeks, weekProgress } from '../lib/checklist';
import { sortAppointments, upcomingAppointments } from '../lib/appointments';
import { formatDateID } from '../lib/format';
import { ActionCard } from '../components/ui';
import { CheckIcon, ClockIcon, PlusIcon } from '../components/icons';

const APT_TYPES = ['Kontrol ANC', 'USG', 'Lab darah/urine', 'Imunisasi TT', 'Kelas ibu hamil', 'Lainnya'];

function AppointmentForm({ onDone }: { onDone: () => void }) {
  const { addApt } = useApp();
  const [type, setType] = useState(APT_TYPES[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!date) {
      setError('Tanggal wajib diisi.');
      return;
    }
    addApt({ type, date, time: time || undefined, note: note || undefined });
    onDone();
  };

  return (
    <form onSubmit={submit} className="bg-prego-lilac rounded-2xl p-4 space-y-3" noValidate aria-label="Tambah jadwal pemeriksaan">
      <div className="grid grid-cols-1 gap-3">
        <div>
          <label htmlFor="apt-type" className="block text-sm font-semibold text-prego-ink mb-1">Jenis</label>
          <select
            id="apt-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-xl border border-prego-line px-3 py-2 bg-prego-paper text-prego-ink"
          >
            {APT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="apt-date" className="block text-sm font-semibold text-prego-ink mb-1">Tanggal *</label>
            <input
              id="apt-date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                setError(null);
              }}
              className="w-full rounded-xl border border-prego-line px-3 py-2 bg-prego-paper text-prego-ink"
            />
          </div>
          <div>
            <label htmlFor="apt-time" className="block text-sm font-semibold text-prego-ink mb-1">Jam (ops.)</label>
            <input
              id="apt-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border border-prego-line px-3 py-2 bg-prego-paper text-prego-ink"
            />
          </div>
        </div>
        <div>
          <label htmlFor="apt-note" className="block text-sm font-semibold text-prego-ink mb-1">Catatan (ops.)</label>
          <input
            id="apt-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="mis. bawa hasil lab"
            className="w-full rounded-xl border border-prego-line px-3 py-2 bg-prego-paper text-prego-ink"
          />
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-prego-danger font-medium">{error}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={onDone} className="px-4 py-2.5 rounded-xl border border-prego-line text-prego-plum font-semibold text-sm">
          Batal
        </button>
        <button type="submit" className="flex-1 bg-prego-plum text-white font-bold py-2.5 rounded-xl text-sm">
          Simpan jadwal
        </button>
      </div>
    </form>
  );
}

export function ChecklistView() {
  const { state, gestation, toggleActionChecked, weekCompletions, removeApt, toggleAptDone } = useApp();
  const [adding, setAdding] = useState(false);

  const week = gestation ? contentWeek(gestation) : 1;
  const content = useMemo(() => getWeekContent(week), [week]);
  const completions = weekCompletions(week);
  const progress = weekProgress(completions, content.actions);
  const history = historyWeeks(state.checklist, week);
  const appointments = sortAppointments(state.appointments);
  const upcoming = upcomingAppointments(state.appointments, new Date(), 365).map((u) => u.appointment);

  return (
    <div className="space-y-5">
      <section aria-labelledby="aksi-minggu">
        <h1 id="aksi-minggu" className="text-xl font-bold text-prego-ink mb-1">
          Checklist Minggu {week}
        </h1>
        <div className="flex items-center gap-3 mb-3">
          <div
            className="h-2.5 flex-1 rounded-full bg-prego-line overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.round(progress.ratio * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progres minggu ini ${progress.done} dari ${progress.total}`}
          >
            <div className="h-full bg-prego-sage rounded-full transition-all" style={{ width: `${progress.ratio * 100}%` }} />
          </div>
          <span className="text-sm font-bold text-prego-darkSage flex items-center gap-1">
            <CheckIcon className="w-4 h-4" />
            {progress.done}/{progress.total}
          </span>
        </div>
        <ul className="space-y-2">
          {content.actions.map((action) => (
            <li key={action.id}>
              <ActionCard
                action={action}
                completed={Boolean(completions?.[action.id])}
                onToggle={() => toggleActionChecked(week, action.id)}
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="jadwal">
        <div className="flex items-center justify-between mb-2 px-1">
          <h2 id="jadwal" className="text-lg font-bold text-prego-ink">Jadwal pemeriksaan</h2>
          <button
            type="button"
            onClick={() => setAdding((v) => !v)}
            className="flex items-center gap-1 text-sm font-bold text-prego-plum bg-prego-lilac rounded-full px-3 py-1.5"
            aria-expanded={adding}
          >
            <PlusIcon className="w-4 h-4" />
            {adding ? 'Tutup' : 'Tambah'}
          </button>
        </div>
        {adding && <AppointmentForm onDone={() => setAdding(false)} />}
        {appointments.length === 0 && !adding && (
          <p className="text-sm text-prego-muted bg-prego-paper border border-prego-line rounded-2xl p-4">
            Belum ada jadwal. Tambahkan jadwal kontrol, USG, atau lab agar PREGO mengingatkan Anda.
          </p>
        )}
        <ul className="space-y-2 mt-2">
          {appointments.map((apt) => {
            const isUpcoming = upcoming.some((u) => u.id === apt.id);
            return (
              <li
                key={apt.id}
                className={`rounded-2xl border p-3 flex items-start gap-3 ${
                  apt.done ? 'bg-prego-mint border-prego-sage' : isUpcoming ? 'bg-prego-paper border-prego-line shadow-card' : 'bg-prego-cream border-prego-line'
                }`}
              >
                <ClockIcon className={`w-5 h-5 mt-0.5 shrink-0 ${apt.done ? 'text-prego-darkSage' : 'text-prego-plum'}`} />
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-prego-ink ${apt.done ? 'line-through' : ''}`}>
                    {apt.type} — {formatDateID(apt.date)}{apt.time ? ` ${apt.time}` : ''}
                  </p>
                  {apt.note && <p className="text-sm text-prego-muted">{apt.note}</p>}
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => toggleAptDone(apt.id)}
                    aria-pressed={apt.done}
                    className="text-xs font-bold text-prego-plum border border-prego-line rounded-full px-3 py-1"
                  >
                    {apt.done ? 'Batal' : 'Selesai'}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeApt(apt.id)}
                    className="text-xs font-bold text-prego-danger border border-prego-danger/30 rounded-full px-3 py-1"
                  >
                    Hapus
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {history.length > 0 && (
        <section aria-labelledby="riwayat">
          <h2 id="riwayat" className="text-lg font-bold text-prego-ink mb-2 px-1">Riwayat minggu sebelumnya</h2>
          <ul className="space-y-2">
            {history.map((w) => {
              const done = Object.keys(state.checklist[w] ?? {}).length;
              return (
                <li key={w} className="bg-prego-paper border border-prego-line rounded-2xl px-4 py-3 flex items-center justify-between">
                  <span className="font-semibold text-prego-ink">Minggu {w}</span>
                  <span className="text-sm text-prego-darkSage font-bold flex items-center gap-1">
                    <CheckIcon className="w-4 h-4" />
                    {done} aksi selesai
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
