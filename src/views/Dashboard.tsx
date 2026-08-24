import { useMemo } from 'react';
import { useApp } from '../state/AppContext';
import { contentWeek, type GestationInfo } from '../lib/gestation';
import { getWeekContent } from '../content/weeks';
import { weekProgress } from '../lib/checklist';
import { upcomingAppointments } from '../lib/appointments';
import { formatDateID } from '../lib/format';
import { ActionCard, SectionCard } from '../components/ui';
import { AlertIcon, ClockIcon, LeafIcon, PillIcon, StethoscopeIcon } from '../components/icons';
import { DISCLAIMER_SHORT } from '../content/dangerSigns';

function WeekHeader({ gestation, week }: { gestation: GestationInfo; week: number }) {
  const pct = Math.min(100, Math.round((gestation.totalDays / 280) * 100));
  return (
    <section className="bg-prego-plum text-white rounded-2xl p-5 shadow-card">
      <p className="text-prego-blush text-xs font-bold uppercase tracking-widest">
        {gestation.trimester === 1 ? 'Trimester 1' : gestation.trimester === 2 ? 'Trimester 2' : 'Trimester 3'}
      </p>
      <h1 className="text-3xl font-bold mt-1">
        Minggu {week}, hari ke-{gestation.day}
      </h1>
      <p className="text-prego-blush text-sm mt-1">Perkiraan lahir: {formatDateID(gestation.dueDate)}</p>
      <div className="mt-4">
        <div
          className="h-2.5 rounded-full bg-white/20 overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progres kehamilan ${pct}% dari 40 minggu`}
        >
          <div className="h-full bg-prego-pink rounded-full" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-xs text-prego-blush mt-1">{pct}% dari 40 minggu</p>
      </div>
    </section>
  );
}

export function Dashboard({ demo = false, demoWeek = 12 }: { demo?: boolean; demoWeek?: number }) {
  const { state, gestation, toggleActionChecked, weekCompletions } = useApp();

  const week = demo ? demoWeek : gestation ? contentWeek(gestation) : 1;
  const content = useMemo(() => getWeekContent(week), [week]);
  const demoGestation: GestationInfo = useMemo(() => {
    const due = new Date();
    due.setDate(due.getDate() + (280 - (demoWeek - 1) * 7 - 2));
    return {
      week: demoWeek,
      day: 3,
      totalDays: (demoWeek - 1) * 7 + 2,
      dueDate: due.toISOString().slice(0, 10),
      trimester: demoWeek <= 13 ? 1 : demoWeek <= 27 ? 2 : 3,
      postTerm: false
    };
  }, [demoWeek]);

  const info = demo ? demoGestation : gestation ?? demoGestation;
  const completions = weekCompletions(week);
  const progress = weekProgress(completions, content.actions);
  const diet = state.dietPreference ?? 'none';
  const dietLine =
    diet === 'vegetarian' ? content.nutrition.vegetarian : diet === 'vegan' ? content.nutrition.vegan : null;
  const upcoming = useMemo(
    () => upcomingAppointments(state.appointments).slice(0, 2),
    [state.appointments]
  );

  return (
    <div className="space-y-4">
      {demo && (
        <div role="status" className="bg-prego-lilac border border-prego-plum/30 text-prego-plum text-sm font-semibold rounded-xl px-4 py-3">
          Mode contoh — Minggu {demoWeek}. Tidak ada data yang disimpan.{' '}
          <a href="#/" className="underline underline-offset-2">
            Keluar dari contoh
          </a>
        </div>
      )}

      {gestation?.postTerm && !demo && (
        <div role="alert" className="bg-prego-blush border border-prego-danger/40 rounded-xl px-4 py-3 text-sm text-prego-danger font-medium">
          Kehamilan Anda melewati 42 minggu menurut hitungan. Segera konsultasikan dengan tenaga kesehatan — pemantauan ketat diperlukan.
        </div>
      )}

      <WeekHeader gestation={info} week={demo ? demoWeek : gestation?.week ?? week} />

      <section aria-labelledby="minggu-ini">
        <div className="flex items-center justify-between mb-2 px-1">
          <h2 id="minggu-ini" className="text-lg font-bold text-prego-ink">
            Minggu ini: {content.focus}
          </h2>
        </div>
        <p className="text-sm text-prego-muted px-1 mb-2">
          {progress.done} dari {progress.total} aksi selesai
        </p>
        <ul className="space-y-2">
          {content.actions.map((action) => (
            <li key={action.id}>
              <ActionCard
                action={action}
                completed={Boolean(completions?.[action.id])}
                onToggle={() => toggleActionChecked(week, action.id)}
                disabled={demo}
              />
            </li>
          ))}
        </ul>
      </section>

      <a
        href="#/bahaya"
        className="block bg-prego-blush border border-prego-danger/30 rounded-2xl p-4 hover:border-prego-danger/60"
      >
        <span className="flex items-center gap-3">
          <AlertIcon className="w-7 h-7 text-prego-danger shrink-0" />
          <span>
            <span className="block font-bold text-prego-danger">Tanda Bahaya</span>
            <span className="block text-sm text-prego-ink">Kenali kapan harus segera ke fasilitas kesehatan.</span>
          </span>
        </span>
      </a>

      <div className="grid gap-4">
        <SectionCard title="Perubahan pada tubuh ibu" icon={<StethoscopeIcon className="w-5 h-5" />}>
          <p className="text-sm text-prego-ink leading-relaxed">{content.mother}</p>
        </SectionCard>
        <SectionCard title="Perkembangan bayi" icon={<LeafIcon className="w-5 h-5" />}>
          <p className="text-sm text-prego-ink leading-relaxed">{content.baby}</p>
        </SectionCard>
        <SectionCard title="Gizi minggu ini" icon={<LeafIcon className="w-5 h-5" />}>
          <p className="text-sm text-prego-ink leading-relaxed">{content.nutrition.focus}</p>
          <ul className="flex flex-wrap gap-2 mt-3" aria-label="Makanan yang dianjurkan">
            {content.nutrition.foods.map((food) => (
              <li key={food} className="text-xs font-semibold bg-prego-mint text-prego-darkSage rounded-full px-3 py-1">
                {food}
              </li>
            ))}
          </ul>
          {dietLine && (
            <p className="text-sm text-prego-darkSage bg-prego-mint/50 rounded-xl px-3 py-2 mt-3">
              Untuk pola {diet === 'vegetarian' ? 'vegetarian' : 'vegan'} Anda: {dietLine}
            </p>
          )}
          <p className="text-xs text-prego-muted mt-3 leading-relaxed">Keamanan makanan: {content.nutrition.safety}</p>
        </SectionCard>
        <SectionCard title="Suplemen" icon={<PillIcon className="w-5 h-5" />}>
          <p className="text-sm text-prego-ink leading-relaxed">{content.supplement}</p>
          <p className="text-xs text-prego-muted mt-2">Selalu ikuti rekomendasi tenaga kesehatan Anda. Jangan menggandakan dosis bila terlewat.</p>
        </SectionCard>
        <SectionCard title="Kontrol kehamilan" icon={<StethoscopeIcon className="w-5 h-5" />}>
          <p className="text-sm text-prego-ink leading-relaxed">{content.prenatal}</p>
          {upcoming.length > 0 && (
            <ul className="mt-3 space-y-2">
              {upcoming.map(({ appointment, daysAway, urgent }) => (
                <li
                  key={appointment.id}
                  className={`flex items-center gap-2 text-sm rounded-xl px-3 py-2 ${
                    urgent ? 'bg-prego-blush text-prego-danger font-semibold' : 'bg-prego-cream text-prego-ink'
                  }`}
                >
                  <ClockIcon className="w-4 h-4 shrink-0" />
                  {appointment.type} — {formatDateID(appointment.date)}
                  {daysAway === 0 ? ' (hari ini)' : daysAway === 1 ? ' (besok)' : ` (${daysAway} hari lagi)`}
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      <p className="text-xs text-prego-muted text-center leading-relaxed px-4">{DISCLAIMER_SHORT}</p>
    </div>
  );
}
