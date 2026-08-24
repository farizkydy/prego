import { useState, type FormEvent } from 'react';
import { useApp } from '../state/AppContext';
import { validateDate, type DateMode, type ValidationResult } from '../lib/gestation';
import { DISCLAIMER_LONG } from '../content/dangerSigns';
import type { DietPreference } from '../lib/storage';
import { ShieldIcon } from '../components/icons';

const DIET_OPTIONS: { value: DietPreference; label: string; hint: string }[] = [
  { value: 'none', label: 'Tanpa preferensi', hint: 'Tampilkan semua rekomendasi' },
  { value: 'vegetarian', label: 'Vegetarian', hint: 'Alternatif tanpa daging/ikan' },
  { value: 'vegan', label: 'Vegan', hint: 'Alternatif tanpa hewani sepenuhnya' },
  { value: 'other', label: 'Preferensi lain', hint: 'Saya atur sendiri pola makan saya' }
];

const MODE_OPTIONS: { value: DateMode; label: string; hint: string }[] = [
  { value: 'hpht', label: 'HPHT', hint: 'Hari pertama haid terakhir — paling akurat bila Anda ingat' },
  { value: 'hpl', label: 'HPL', hint: 'Hari perkiraan lahir — gunakan bila HPHT tidak diketahui atau sudah ada hasil USG' }
];

export function Onboarding({ onExitDemo }: { onExitDemo: () => void }) {
  const { state, acceptDisclaimer, trySetDate, setDietPreference, finishOnboarding } = useApp();
  const [step, setStep] = useState(state.dateValue ? 3 : state.disclaimerAck ? 2 : 1);
  const [ack, setAck] = useState(state.disclaimerAck);
  const [mode, setMode] = useState<DateMode>(state.dateMode ?? 'hpht');
  const [dateValue, setDateValue] = useState(state.dateValue ?? '');
  const [error, setError] = useState<string | null>(null);

  const submitDate = (e: FormEvent) => {
    e.preventDefault();
    const result: ValidationResult = dateValue.trim()
      ? validateDate(mode, dateValue)
      : { ok: false, code: 'invalid-format', message: 'Tanggal wajib diisi.' };
    if (!result.ok) {
      setError(result.message ?? 'Tanggal tidak valid.');
      return;
    }
    setError(null);
    trySetDate(mode, dateValue);
    setStep(3);
  };

  const finish = () => {
    if (state.dietPreference) setDietPreference(state.dietPreference);
    else setDietPreference('none');
    finishOnboarding();
  };

  return (
    <div className="space-y-4">
      <div className="bg-prego-lilac rounded-2xl p-4" role="group" aria-label="Progres onboarding">
        <ol className="flex items-center gap-2 text-xs font-semibold text-prego-plum">
          {['Pengantar', 'Tanggal', 'Preferensi'].map((label, i) => {
            const n = i + 1;
            const current = step === n;
            const done = step > n;
            return (
              <li key={label} className="flex items-center gap-1.5" aria-current={current ? 'step' : undefined}>
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    current || done ? 'bg-prego-plum text-white' : 'bg-prego-paper text-prego-muted border border-prego-line'
                  }`}
                >
                  {done ? '✓' : n}
                </span>
                <span className={current ? '' : 'sr-only'}>{label}</span>
              </li>
            );
          })}
        </ol>
      </div>

      {step === 1 && (
        <section className="bg-prego-paper rounded-2xl border border-prego-line shadow-card p-5 space-y-4">
          <div className="flex items-center gap-2 text-prego-plum">
            <ShieldIcon className="w-6 h-6" />
            <h1 className="text-xl font-bold">Selamat datang di PREGO</h1>
          </div>
          <p className="text-prego-ink leading-relaxed">
            PREGO mendampingi kehamilan pertama Anda minggu demi minggu: nutrisi, suplemen, jadwal kontrol,
            dan tanda bahaya — sesuai usia kehamilan Anda hari ini.
          </p>
          <div className="bg-prego-blush rounded-xl p-4 text-sm text-prego-ink leading-relaxed" role="note">
            {DISCLAIMER_LONG}
          </div>
          <label className="flex items-start gap-3 text-sm text-prego-ink">
            <input
              type="checkbox"
              checked={ack}
              onChange={(e) => {
                setAck(e.target.checked);
                if (e.target.checked) acceptDisclaimer();
              }}
              className="mt-0.5 w-5 h-5 accent-prego-plum"
            />
            <span>Saya mengerti bahwa PREGO memberikan panduan umum, bukan diagnosis atau pengganti tenaga kesehatan.</span>
          </label>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              disabled={!ack}
              onClick={() => setStep(2)}
              className="w-full bg-prego-plum text-white font-bold py-3 rounded-xl disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prego-plum"
            >
              Lanjut
            </button>
            <button
              type="button"
              onClick={() => {
                onExitDemo();
                window.location.hash = '#/contoh';
              }}
              className="w-full text-prego-plum font-semibold py-2 text-sm underline underline-offset-2"
            >
              Lihat contoh minggu dulu
            </button>
          </div>
        </section>
      )}

      {step === 2 && (
        <form onSubmit={submitDate} className="bg-prego-paper rounded-2xl border border-prego-line shadow-card p-5 space-y-4" noValidate>
          <h1 className="text-xl font-bold text-prego-ink">Kapan kehamilan Anda dimulai?</h1>
          <p className="text-sm text-prego-muted">Cukup satu tanggal. Data ini hanya tersimpan di perangkat Anda.</p>
          <fieldset>
            <legend className="text-sm font-semibold text-prego-ink mb-2">Pilih yang Anda ketahui</legend>
            <div className="grid gap-2">
              {MODE_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex gap-3 items-start rounded-xl border p-3 cursor-pointer ${
                    mode === opt.value ? 'border-prego-plum bg-prego-lilac' : 'border-prego-line bg-prego-paper'
                  }`}
                >
                  <input
                    type="radio"
                    name="date-mode"
                    value={opt.value}
                    checked={mode === opt.value}
                    onChange={() => {
                      setMode(opt.value);
                      setError(null);
                    }}
                    className="mt-1 accent-prego-plum"
                  />
                  <span>
                    <span className="block font-bold text-prego-ink">{opt.label}</span>
                    <span className="block text-sm text-prego-muted">{opt.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="tanggal-kehamilan" className="block text-sm font-semibold text-prego-ink mb-1">
              {mode === 'hpht' ? 'Tanggal hari pertama haid terakhir' : 'Tanggal perkiraan lahir'}
            </label>
            <input
              id="tanggal-kehamilan"
              type="date"
              value={dateValue}
              max={mode === 'hpht' ? new Date().toISOString().slice(0, 10) : undefined}
              onChange={(e) => {
                setDateValue(e.target.value);
                setError(null);
              }}
              className="w-full rounded-xl border border-prego-line px-3 py-2.5 text-prego-ink bg-prego-paper"
            />
            {error && (
              <p role="alert" className="text-sm text-prego-danger mt-2 font-medium">
                {error}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-3 rounded-xl border border-prego-line text-prego-plum font-semibold"
            >
              Kembali
            </button>
            <button
              type="submit"
              className="flex-1 bg-prego-plum text-white font-bold py-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prego-plum"
            >
              Lanjut
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <section className="bg-prego-paper rounded-2xl border border-prego-line shadow-card p-5 space-y-4">
          <h1 className="text-xl font-bold text-prego-ink">Preferensi makan Anda?</h1>
          <p className="text-sm text-prego-muted">Opsional — dipakai hanya untuk menyesuaikan saran nutrisi. Tidak ada data kesehatan lain yang dikumpulkan.</p>
          <fieldset>
            <legend className="sr-only">Preferensi diet</legend>
            <div className="grid gap-2">
              {DIET_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex gap-3 items-start rounded-xl border p-3 cursor-pointer ${
                    (state.dietPreference ?? 'none') === opt.value
                      ? 'border-prego-plum bg-prego-lilac'
                      : 'border-prego-line bg-prego-paper'
                  }`}
                >
                  <input
                    type="radio"
                    name="diet"
                    value={opt.value}
                    checked={(state.dietPreference ?? 'none') === opt.value}
                    onChange={() => setDietPreference(opt.value)}
                    className="mt-1 accent-prego-plum"
                  />
                  <span>
                    <span className="block font-bold text-prego-ink">{opt.label}</span>
                    <span className="block text-sm text-prego-muted">{opt.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-4 py-3 rounded-xl border border-prego-line text-prego-plum font-semibold"
            >
              Kembali
            </button>
            <button
              type="button"
              onClick={finish}
              className="flex-1 bg-prego-plum text-white font-bold py-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prego-plum"
            >
              Mulai perjalanan saya
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
