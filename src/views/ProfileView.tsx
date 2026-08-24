import { useState, type FormEvent } from 'react';
import { useApp } from '../state/AppContext';
import { formatDateID } from '../lib/format';
import { exportJSON } from '../lib/storage';
import { validateDate, type DateMode } from '../lib/gestation';
import { currentPermission, notificationsSupported, requestPermission } from '../lib/notifications';
import type { DietPreference } from '../lib/storage';
import { SectionCard } from '../components/ui';
import { ShieldIcon } from '../components/icons';

const DIET_LABELS: Record<DietPreference, string> = {
  none: 'Tanpa preferensi',
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  other: 'Preferensi lain'
};

function DownloadLink({ json }: { json: string }) {
  const href = `data:application/json;charset=utf-8,${encodeURIComponent(json)}`;
  return (
    <a
      href={href}
      download="prego-data.json"
      className="block text-center text-sm font-bold text-prego-plum border border-prego-line rounded-xl py-2.5 bg-prego-paper"
    >
      Unduh data saya (JSON)
    </a>
  );
}

export function ProfileView() {
  const { state, gestation, trySetDate, setDietPreference, setRemindersEnabled, resetProgress, deleteEverything } = useApp();
  const [editingDate, setEditingDate] = useState(false);
  const [mode, setMode] = useState<DateMode>(state.dateMode ?? 'hpht');
  const [dateValue, setDateValue] = useState(state.dateValue ?? '');
  const [dateError, setDateError] = useState<string | null>(null);
  const [showData, setShowData] = useState(false);
  const [permMsg, setPermMsg] = useState<string | null>(null);

  const submitDate = (e: FormEvent) => {
    e.preventDefault();
    const result = dateValue.trim() ? validateDate(mode, dateValue) : { ok: false as const, message: 'Tanggal wajib diisi.' };
    if (!result.ok) {
      setDateError(result.message ?? 'Tanggal tidak valid.');
      return;
    }
    trySetDate(mode, dateValue);
    setDateError(null);
    setEditingDate(false);
  };

  const enableReminders = async () => {
    if (!notificationsSupported()) {
      setPermMsg('Perangkat ini tidak mendukung notifikasi browser. Pengingat hanya tampil di dalam aplikasi.');
      return;
    }
    const result = await requestPermission();
    if (result === 'granted') {
      setRemindersEnabled(true);
      setPermMsg(null);
    } else if (result === 'denied') {
      setRemindersEnabled(false);
      setPermMsg('Izin notifikasi ditolak. Aktifkan dari pengaturan browser bila berubah pikiran.');
    } else {
      setPermMsg('Izin belum diberikan. Anda bisa mencoba lagi kapan saja.');
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold text-prego-ink">Profil & Pengaturan</h1>

      <SectionCard title="Kehamilan saya">
        {gestation && state.dateValue ? (
          <>
            <dl className="text-sm space-y-1.5">
              <div className="flex justify-between">
                <dt className="text-prego-muted">Usia kehamilan</dt>
                <dd className="font-bold text-prego-ink">Minggu {gestation.week}, hari ke-{gestation.day}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-prego-muted">Perkiraan lahir</dt>
                <dd className="font-bold text-prego-ink">{formatDateID(gestation.dueDate)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-prego-muted">Dasar perhitungan</dt>
                <dd className="font-bold text-prego-ink">
                  {state.dateMode === 'hpht' ? 'HPHT' : 'HPL'} — {formatDateID(state.dateValue)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-prego-muted">Preferensi makan</dt>
                <dd className="font-bold text-prego-ink">{DIET_LABELS[state.dietPreference ?? 'none']}</dd>
              </div>
            </dl>
            {!editingDate && (
              <button
                type="button"
                onClick={() => setEditingDate(true)}
                className="mt-3 text-sm font-bold text-prego-plum bg-prego-lilac rounded-full px-4 py-2"
              >
                Ubah tanggal
              </button>
            )}
          </>
        ) : (
          <p className="text-sm text-prego-muted">Belum ada data kehamilan tersimpan.</p>
        )}

        {editingDate && (
          <form onSubmit={submitDate} className="mt-3 space-y-3 bg-prego-cream rounded-xl p-3" noValidate>
            <fieldset>
              <legend className="text-sm font-semibold text-prego-ink mb-1">Dasar tanggal</legend>
              <div className="flex gap-2">
                {(['hpht', 'hpl'] as DateMode[]).map((m) => (
                  <label key={m} className={`flex-1 text-center text-sm font-bold rounded-xl border px-2 py-2 cursor-pointer ${mode === m ? 'border-prego-plum bg-prego-lilac text-prego-plum' : 'border-prego-line bg-prego-paper text-prego-muted'}`}>
                    <input type="radio" name="edit-mode" className="sr-only" checked={mode === m} onChange={() => setMode(m)} />
                    {m === 'hpht' ? 'HPHT' : 'HPL'}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="edit-date" className="block text-sm font-semibold text-prego-ink mb-1">Tanggal baru</label>
              <input
                id="edit-date"
                type="date"
                value={dateValue}
                onChange={(e) => {
                  setDateValue(e.target.value);
                  setDateError(null);
                }}
                className="w-full rounded-xl border border-prego-line px-3 py-2 bg-prego-paper text-prego-ink"
              />
              {dateError && <p role="alert" className="text-sm text-prego-danger mt-1 font-medium">{dateError}</p>}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setEditingDate(false)} className="px-4 py-2 rounded-xl border border-prego-line text-prego-plum font-semibold text-sm">
                Batal
              </button>
              <button type="submit" className="flex-1 bg-prego-plum text-white font-bold py-2 rounded-xl text-sm">
                Simpan tanggal
              </button>
            </div>
            <p className="text-xs text-prego-muted">Mengubah tanggal tidak menghapus progres checklist Anda.</p>
          </form>
        )}

        <div className="mt-4 border-t border-prego-line pt-3">
          <p className="text-sm font-semibold text-prego-ink mb-2">Preferensi makan</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(DIET_LABELS) as DietPreference[]).map((pref) => (
              <button
                key={pref}
                type="button"
                onClick={() => setDietPreference(pref)}
                aria-pressed={(state.dietPreference ?? 'none') === pref}
                className={`text-sm font-semibold rounded-full px-3.5 py-1.5 border ${
                  (state.dietPreference ?? 'none') === pref
                    ? 'bg-prego-plum text-white border-prego-plum'
                    : 'bg-prego-paper text-prego-muted border-prego-line'
                }`}
              >
                {DIET_LABELS[pref]}
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Pengingat">
        <p className="text-sm text-prego-muted leading-relaxed">
          Pengingat tampil di dalam aplikasi. Aktifkan notifikasi browser agar pengingat jadwal muncul di perangkat Anda.
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-prego-ink">Notifikasi browser</span>
          {state.remindersEnabled ? (
            <button
              type="button"
              onClick={() => setRemindersEnabled(false)}
              aria-pressed
              className="text-sm font-bold text-prego-danger border border-prego-danger/30 rounded-full px-4 py-1.5"
            >
              Nonaktifkan
            </button>
          ) : (
            <button
              type="button"
              onClick={enableReminders}
              className="text-sm font-bold text-white bg-prego-plum rounded-full px-4 py-1.5"
            >
              Aktifkan
            </button>
          )}
        </div>
        <p className="text-xs text-prego-muted mt-2">
          Status izin: {notificationsSupported() ? (currentPermission() === 'granted' ? 'diberikan' : 'belum') : 'tidak didukung perangkat ini'}
        </p>
        {permMsg && <p role="status" className="text-xs text-prego-plum font-medium mt-1">{permMsg}</p>}
      </SectionCard>

      <SectionCard title="Privasi & Data" icon={<ShieldIcon className="w-5 h-5" />}>
        <p className="text-sm text-prego-muted leading-relaxed">
          Semua data PREGO — tanggal kehamilan, checklist, jadwal, pengaturan — hanya tersimpan di peramban
          perangkat ini. Tidak ada data yang dikirim ke server mana pun.
        </p>
        <div className="mt-3 space-y-2">
          <button
            type="button"
            onClick={() => setShowData((v) => !v)}
            aria-expanded={showData}
            className="w-full text-sm font-bold text-prego-plum border border-prego-line rounded-xl py-2.5 bg-prego-paper"
          >
            {showData ? 'Sembunyikan data saya' : 'Lihat data saya'}
          </button>
          {showData && (
            <pre className="text-[11px] leading-relaxed bg-prego-cream border border-prego-line rounded-xl p-3 overflow-x-auto max-h-64 overflow-y-auto">
              {exportJSON(state)}
            </pre>
          )}
          <DownloadLink json={exportJSON(state)} />
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset tanggal kehamilan dan seluruh progres? Tindakan ini tidak bisa dibatalkan.')) {
                resetProgress();
              }
            }}
            className="w-full text-sm font-bold text-prego-danger border border-prego-danger/30 rounded-xl py-2.5 bg-prego-paper"
          >
            Reset tanggal & progres
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Hapus SEMUA data PREGO dari perangkat ini? Tindakan ini tidak bisa dibatalkan.')) {
                deleteEverything();
              }
            }}
            className="w-full text-sm font-bold text-white bg-prego-danger rounded-xl py-2.5"
          >
            Hapus semua data
          </button>
        </div>
      </SectionCard>

      <p className="text-xs text-prego-muted text-center leading-relaxed px-4">
        PREGO memberikan panduan umum, bukan diagnosis, resep, atau pengganti tenaga kesehatan.
      </p>
    </div>
  );
}
