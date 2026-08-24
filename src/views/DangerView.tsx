import { DANGER_GROUPS, DISCLAIMER_LONG } from '../content/dangerSigns';
import { AlertIcon, PhoneIcon } from '../components/icons';

const TIER_STYLE: Record<string, { badge: string; border: string; label: string }> = {
  emergency: {
    badge: 'bg-prego-danger text-white',
    border: 'border-prego-danger/40',
    label: 'Gawat darurat'
  },
  today: {
    badge: 'bg-prego-gold text-prego-ink',
    border: 'border-prego-gold/50',
    label: 'Perlu diperiksa hari ini'
  },
  info: {
    badge: 'bg-prego-sage text-white',
    border: 'border-prego-sage/40',
    label: 'Pantau dan diskusikan'
  }
};

export function DangerView() {
  return (
    <div className="space-y-4">
      <section className="bg-prego-paper rounded-2xl border border-prego-line shadow-card p-4">
        <h1 className="text-xl font-bold text-prego-ink flex items-center gap-2">
          <AlertIcon className="w-6 h-6 text-prego-danger" />
          Tanda Bahaya Kehamilan
        </h1>
        <p className="text-sm text-prego-muted mt-1 leading-relaxed">
          Daftar ini alat bantu pengenalan, bukan diagnosa. Bila ragu, selalu pilih tindakan yang lebih cepat:
          hubungi tenaga kesehatan.
        </p>
        <div className="mt-3 bg-prego-blush rounded-xl p-3 text-sm text-prego-danger font-semibold flex items-center gap-2">
          <PhoneIcon className="w-5 h-5 shrink-0" />
          Kegawatdaruratan: 119 atau langsung ke IGD terdekat
        </div>
      </section>

      {DANGER_GROUPS.map((group) => {
        const style = TIER_STYLE[group.tier];
        return (
          <section
            key={group.tier}
            aria-labelledby={`tier-${group.tier}`}
            className={`bg-prego-paper rounded-2xl border ${style.border} shadow-card p-4`}
          >
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${style.badge}`}>
                {style.label}
              </span>
              <h2 id={`tier-${group.tier}`} className="text-base font-bold text-prego-ink">
                {group.label}
              </h2>
            </div>
            <p className="text-sm text-prego-muted mt-2 leading-relaxed">{group.description}</p>
            <ul className="mt-3 divide-y divide-prego-line">
              {group.signs.map((sign) => (
                <li key={sign.id} className="py-2.5">
                  <details>
                    <summary className="font-semibold text-prego-ink cursor-pointer list-none flex items-center justify-between gap-2">
                      <span>{sign.title}</span>
                    </summary>
                    <p className="text-sm text-prego-muted mt-1.5 leading-relaxed">{sign.guidance}</p>
                  </details>
                </li>
              ))}
            </ul>
            <p className={`text-sm mt-3 rounded-xl px-3 py-2 font-medium ${group.tier === 'emergency' ? 'bg-prego-blush text-prego-danger' : 'bg-prego-cream text-prego-ink'}`}>
              {group.action}
            </p>
          </section>
        );
      })}

      <p className="text-xs text-prego-muted text-center leading-relaxed px-4">{DISCLAIMER_LONG}</p>
    </div>
  );
}
